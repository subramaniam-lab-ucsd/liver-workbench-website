<template>
  <div class="liver-viewer-container" ref="containerRef">
    <!-- Loading overlay -->
    <Transition name="fade">
      <div v-if="isLoading" class="loading-overlay">
        <div class="loading-content">
          <div class="loading-spinner">
            <div class="spinner-ring"></div>
            <div class="spinner-ring inner"></div>
          </div>
          <p class="loading-text">Loading 3D Liver Model...</p>
          <div class="loading-bar-track">
            <div class="loading-bar-fill" :style="{ width: loadingProgress + '%' }"></div>
          </div>
          <span class="loading-percent">{{ Math.round(loadingProgress) }}%</span>
        </div>
      </div>
    </Transition>

    <!-- Error overlay -->
    <div v-if="loadError" class="error-overlay">
      <div class="error-content">
        <div class="error-icon">⚠️</div>
        <p class="error-text">{{ loadError }}</p>
        <button @click="retryLoad" class="retry-btn">Retry</button>
      </div>
    </div>

    <!-- Three.js canvas -->
    <canvas ref="canvasRef" class="viewer-canvas"></canvas>

    <!-- Hover tooltip -->
    <Transition name="tooltip">
      <div
        v-if="hoveredPart && !selectedPart"
        class="hover-tooltip"
        :style="{ left: tooltipPos.x + 'px', top: tooltipPos.y + 'px' }"
      >
        <span class="tooltip-name">{{ hoveredPart.name }}</span>
        <span class="tooltip-hint">Click to inspect</span>
      </div>
    </Transition>

    <!-- Controls overlay -->
    <div class="controls-overlay">
      <div class="control-group">
        <button
          @click="resetCamera"
          class="control-btn"
          title="Reset View"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            <path d="M3 3v5h5"/>
          </svg>
        </button>
        <button
          @click="toggleAutoRotate"
          class="control-btn"
          :class="{ active: autoRotate }"
          title="Auto Rotate"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/>
            <path d="M21 3v5h-5"/>
          </svg>
        </button>
        <button
          @click="toggleWireframe"
          class="control-btn"
          :class="{ active: showWireframe }"
          title="Wireframe"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
        </button>
        <button
          @click="toggleLabels"
          class="control-btn"
          :class="{ active: showLabels }"
          title="Toggle Labels"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 7V4h16v3"/>
            <path d="M9 20h6"/>
            <path d="M12 4v16"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Legend Dropdown -->
    <div class="viewer-legend" v-if="showLabels">
      <button class="legend-toggle" @click="legendOpen = !legendOpen">
        <span class="legend-toggle-text">Anatomical Regions</span>
        <span class="legend-count">{{ annotationRegions.length }}</span>
        <svg
          class="legend-chevron"
          :class="{ open: legendOpen }"
          width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
        >
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </button>
      <Transition name="dropdown">
        <div v-if="legendOpen" class="legend-list">
          <div
            v-for="region in annotationRegions"
            :key="region.id"
            class="legend-item"
            :class="{ active: selectedPart?.id === region.id, hovered: hoveredPart?.id === region.id }"
            @click="selectRegionFromLegend(region)"
            @mouseenter="highlightRegion(region)"
            @mouseleave="unhighlightRegion()"
          >
            <span class="legend-dot" :style="{ backgroundColor: region.color }"></span>
            <span class="legend-label">{{ region.label }}</span>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

export interface AnnotationRegion {
  id: string
  label: string
  uberonId: string
  color: string
  position: THREE.Vector3
  meshName?: string
}

export interface SelectedPartInfo {
  id: string
  name: string
  uberonId: string
  position: THREE.Vector3
}

const props = defineProps<{
  modelUrl?: string
}>()

const emit = defineEmits<{
  (e: 'partSelected', part: SelectedPartInfo | null): void
  (e: 'partHovered', part: SelectedPartInfo | null): void
  (e: 'modelLoaded'): void
}>()

const containerRef = ref<HTMLDivElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)

const isLoading = ref(true)
const loadingProgress = ref(0)
const loadError = ref<string | null>(null)
const autoRotate = ref(true)
const showWireframe = ref(false)
const showLabels = ref(true)
const legendOpen = ref(false)
const hoveredPart = ref<SelectedPartInfo | null>(null)
const selectedPart = ref<SelectedPartInfo | null>(null)
const tooltipPos = ref({ x: 0, y: 0 })

// Three.js state (non-reactive to avoid performance issues)
let scene: THREE.Scene
let camera: THREE.PerspectiveCamera
let renderer: THREE.WebGLRenderer
let controls: OrbitControls
let raycaster: THREE.Raycaster
let mouse: THREE.Vector2
let animationFrameId: number
let liverModel: THREE.Group | null = null
let meshParts: Map<string, THREE.Mesh> = new Map()
let originalMaterials: Map<string, THREE.Material | THREE.Material[]> = new Map()
let labelSprites: THREE.Sprite[] = []
let highlightedMesh: THREE.Mesh | null = null

// Annotation regions mapped to anatomical parts
const annotationRegions = ref<AnnotationRegion[]>([
  {
    id: 'right-lobe',
    label: 'Right Lobe',
    uberonId: 'UBERON:0001114',
    color: '#20558a',
    position: new THREE.Vector3(0.03, 0.02, 0.01),
  },
  {
    id: 'left-lobe',
    label: 'Left Lobe',
    uberonId: 'UBERON:0001115',
    color: '#007c91',
    position: new THREE.Vector3(-0.04, 0.02, 0.01),
  },
  {
    id: 'caudate-lobe',
    label: 'Caudate Lobe',
    uberonId: 'UBERON:0001117',
    color: '#003366',
    position: new THREE.Vector3(0.0, 0.04, -0.02),
  },
  {
    id: 'quadrate-lobe',
    label: 'Quadrate Lobe',
    uberonId: 'UBERON:0001116',
    color: '#1a6b4a',
    position: new THREE.Vector3(0.01, -0.01, 0.02),
  },
  {
    id: 'portal-vein',
    label: 'Portal Vein',
    uberonId: 'UBERON:0002017',
    color: '#60a5fa',
    position: new THREE.Vector3(0.0, -0.01, 0.0),
  },
  {
    id: 'hepatic-vein',
    label: 'Hepatic Vein',
    uberonId: 'UBERON:0001143',
    color: '#a855f7',
    position: new THREE.Vector3(0.02, 0.03, -0.01),
  },
  {
    id: 'hepatic-artery',
    label: 'Hepatic Artery',
    uberonId: 'UBERON:0001175',
    color: '#ef4444',
    position: new THREE.Vector3(-0.01, -0.02, 0.01),
  },
  {
    id: 'bile-duct',
    label: 'Bile Ducts',
    uberonId: 'UBERON:0001153',
    color: '#22c55e',
    position: new THREE.Vector3(0.015, -0.015, 0.015),
  },
  {
    id: 'gallbladder',
    label: 'Gallbladder',
    uberonId: 'UBERON:0002110',
    color: '#f59e0b',
    position: new THREE.Vector3(0.035, -0.02, 0.02),
  },
  {
    id: 'liver-parenchyma',
    label: 'Liver Parenchyma',
    uberonId: 'UBERON:0001280',
    color: '#c2410c',
    position: new THREE.Vector3(0.0, 0.01, 0.0),
  },
  {
    id: 'liver-lobule',
    label: 'Liver Lobule',
    uberonId: 'UBERON:0004647',
    color: '#be185d',
    position: new THREE.Vector3(-0.02, 0.0, 0.02),
  },
  {
    id: 'hepatic-sinusoid',
    label: 'Hepatic Sinusoid',
    uberonId: 'UBERON:0001281',
    color: '#7c3aed',
    position: new THREE.Vector3(0.025, 0.01, 0.005),
  },
])

function initScene() {
  if (!canvasRef.value || !containerRef.value) return

  const container = containerRef.value
  const canvas = canvasRef.value

  // Scene
  scene = new THREE.Scene()
  scene.background = new THREE.Color(0xf0f4f8)
  scene.fog = new THREE.FogExp2(0xf0f4f8, 0.6)

  // Camera
  camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.001,
    1000
  )
  camera.position.set(0.15, 0.1, 0.15)

  // Renderer
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  })
  renderer.setSize(container.clientWidth, container.clientHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.2
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  // Controls
  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.08
  controls.enableZoom = true
  controls.enablePan = true
  controls.autoRotate = true
  controls.autoRotateSpeed = 0.8
  controls.minDistance = 0.05
  controls.maxDistance = 0.5
  controls.target.set(0, 0, 0)

  // Raycaster
  raycaster = new THREE.Raycaster()
  mouse = new THREE.Vector2()

  // Lights
  setupLighting()

  // Environment grid plane
  addEnvironment()

  // Events
  canvas.addEventListener('mousemove', onMouseMove)
  canvas.addEventListener('click', onMouseClick)
  window.addEventListener('resize', onWindowResize)
}

function setupLighting() {
  // Ambient light — brighter for light theme
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7)
  scene.add(ambientLight)

  // Main directional light
  const mainLight = new THREE.DirectionalLight(0xffffff, 1.0)
  mainLight.position.set(0.2, 0.3, 0.2)
  mainLight.castShadow = true
  mainLight.shadow.mapSize.width = 2048
  mainLight.shadow.mapSize.height = 2048
  mainLight.shadow.camera.near = 0.01
  mainLight.shadow.camera.far = 2
  mainLight.shadow.camera.left = -0.2
  mainLight.shadow.camera.right = 0.2
  mainLight.shadow.camera.top = 0.2
  mainLight.shadow.camera.bottom = -0.2
  scene.add(mainLight)

  // Fill light
  const fillLight = new THREE.DirectionalLight(0xd4e8f7, 0.6)
  fillLight.position.set(-0.2, 0.1, -0.1)
  scene.add(fillLight)

  // Rim light
  const rimLight = new THREE.DirectionalLight(0xffeedd, 0.35)
  rimLight.position.set(0, -0.1, -0.2)
  scene.add(rimLight)

  // Top light for overall illumination
  const topLight = new THREE.DirectionalLight(0xffffff, 0.4)
  topLight.position.set(0, 0.5, 0)
  scene.add(topLight)

  // Hemisphere light for natural feel — sky blue to warm ground
  const hemiLight = new THREE.HemisphereLight(0xdceefb, 0xf5ebe0, 0.45)
  scene.add(hemiLight)
}

function addEnvironment() {
  // Subtle ground ring — light tint
  const ringGeometry = new THREE.RingGeometry(0.08, 0.15, 64)
  const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0xc8d6e5,
    transparent: true,
    opacity: 0.25,
    side: THREE.DoubleSide,
  })
  const ring = new THREE.Mesh(ringGeometry, ringMaterial)
  ring.rotation.x = -Math.PI / 2
  ring.position.y = -0.05
  scene.add(ring)

  // Particle system for ambiance — subtle dots
  const particleCount = 150
  const particleGeometry = new THREE.BufferGeometry()
  const positions = new Float32Array(particleCount * 3)
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 0.6
    positions[i * 3 + 1] = (Math.random() - 0.5) * 0.4
    positions[i * 3 + 2] = (Math.random() - 0.5) * 0.6
  }
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const particleMaterial = new THREE.PointsMaterial({
    color: 0x9ab3cc,
    size: 0.0008,
    transparent: true,
    opacity: 0.35,
    blending: THREE.NormalBlending,
  })
  const particles = new THREE.Points(particleGeometry, particleMaterial)
  scene.add(particles)
}

async function loadModel() {
  const loader = new GLTFLoader()
  const modelUrl = props.modelUrl || 'https://cdn.humanatlas.io/digital-objects/ref-organ/liver-female/v1.2/assets/3d-vh-f-liver.glb'

  try {
    const gltf = await new Promise<any>((resolve, reject) => {
      loader.load(
        modelUrl,
        (gltf: any) => resolve(gltf),
        (progress: any) => {
          if (progress.total > 0) {
            loadingProgress.value = (progress.loaded / progress.total) * 100
          } else {
            loadingProgress.value = Math.min(loadingProgress.value + 2, 90)
          }
        },
        (error: any) => reject(error)
      )
    })

    liverModel = gltf.scene as THREE.Group

    // Center and scale the model
    const box = new THREE.Box3().setFromObject(liverModel)
    const center = box.getCenter(new THREE.Vector3())
    const size = box.getSize(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)
    const scale = 0.1 / maxDim
    liverModel.scale.setScalar(scale)
    liverModel.position.sub(center.multiplyScalar(scale))

    // Process meshes
    let meshIndex = 0
    liverModel.traverse((child: THREE.Object3D) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh
        mesh.castShadow = true
        mesh.receiveShadow = true

        // Store original material
        originalMaterials.set(mesh.uuid, (mesh.material as THREE.Material).clone())
        
        // Enhance material
        if (mesh.material instanceof THREE.MeshStandardMaterial) {
          mesh.material.roughness = 0.6
          mesh.material.metalness = 0.1
          mesh.material.envMapIntensity = 0.8
        }

        // Map mesh to a region based on index
        const regionIndex = meshIndex % annotationRegions.value.length
        const region = annotationRegions.value[regionIndex]
        if (region) {
          meshParts.set(region.id, mesh)
          mesh.userData.regionId = region.id
          mesh.userData.regionLabel = region.label
          mesh.userData.uberonId = region.uberonId
        }

        meshIndex++
      }
    })

    scene.add(liverModel)

    // Create labels
    if (showLabels.value) {
      createLabels()
    }

    // Update camera to focus on model
    const newBox = new THREE.Box3().setFromObject(liverModel)
    const newCenter = newBox.getCenter(new THREE.Vector3())
    controls.target.copy(newCenter)
    camera.position.set(
      newCenter.x + 0.12,
      newCenter.y + 0.08,
      newCenter.z + 0.12
    )

    loadingProgress.value = 100
    isLoading.value = false
    emit('modelLoaded')
  } catch (error: any) {
    loadError.value = `Failed to load 3D model: ${error.message || 'Unknown error'}`
    isLoading.value = false
  }
}

function createLabels() {
  // Remove existing labels
  labelSprites.forEach(sprite => scene.remove(sprite))
  labelSprites = []

  if (!liverModel) return

  for (const region of annotationRegions.value) {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')!
    canvas.width = 512
    canvas.height = 128

    // Draw label background — light theme
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)'
    const metrics = ctx.measureText(region.label)
    const textWidth = Math.max(metrics.width, 100)
    const padding = 24
    const rectWidth = textWidth + padding * 2
    const rectX = (512 - rectWidth) / 2
    
    // Rounded rect
    const radius = 16
    ctx.beginPath()
    ctx.moveTo(rectX + radius, 32)
    ctx.lineTo(rectX + rectWidth - radius, 32)
    ctx.quadraticCurveTo(rectX + rectWidth, 32, rectX + rectWidth, 32 + radius)
    ctx.lineTo(rectX + rectWidth, 96 - radius)
    ctx.quadraticCurveTo(rectX + rectWidth, 96, rectX + rectWidth - radius, 96)
    ctx.lineTo(rectX + radius, 96)
    ctx.quadraticCurveTo(rectX, 96, rectX, 96 - radius)
    ctx.lineTo(rectX, 32 + radius)
    ctx.quadraticCurveTo(rectX, 32, rectX + radius, 32)
    ctx.closePath()
    ctx.fill()

    // Border
    ctx.strokeStyle = region.color
    ctx.lineWidth = 3
    ctx.stroke()

    // Drop shadow effect (outer glow)
    ctx.shadowColor = 'rgba(0, 0, 0, 0.12)'
    ctx.shadowBlur = 8
    ctx.shadowOffsetY = 2

    // Dot
    ctx.fillStyle = region.color
    ctx.beginPath()
    ctx.arc(rectX + 18, 64, 6, 0, Math.PI * 2)
    ctx.fill()

    // Reset shadow for text
    ctx.shadowColor = 'transparent'
    ctx.shadowBlur = 0
    ctx.shadowOffsetY = 0

    // Text — dark on light
    ctx.fillStyle = '#1e293b'
    ctx.font = 'bold 22px Inter, sans-serif'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText(region.label, rectX + 32, 64)

    const texture = new THREE.CanvasTexture(canvas)
    texture.needsUpdate = true

    const spriteMaterial = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: false,
      opacity: 0.9,
    })
    const sprite = new THREE.Sprite(spriteMaterial)
    sprite.position.copy(region.position)
    sprite.scale.set(0.06, 0.015, 1)
    sprite.userData.regionId = region.id

    scene.add(sprite)
    labelSprites.push(sprite)
  }
}

function onMouseMove(event: MouseEvent) {
  if (!containerRef.value || !canvasRef.value) return

  const rect = canvasRef.value.getBoundingClientRect()
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1

  tooltipPos.value = {
    x: event.clientX - rect.left + 15,
    y: event.clientY - rect.top - 10,
  }

  // Raycast
  raycaster.setFromCamera(mouse, camera)
  
  if (liverModel) {
    const intersects = raycaster.intersectObject(liverModel, true)
    
    const firstHit = intersects[0]
    if (firstHit) {
      const mesh = firstHit.object as THREE.Mesh
      if (mesh.userData.regionId) {
        canvasRef.value.style.cursor = 'pointer'
        
        // Highlight
        if (highlightedMesh !== mesh) {
          // Reset previous
          if (highlightedMesh && highlightedMesh !== meshParts.get(selectedPart.value?.id || '')) {
            resetMeshMaterial(highlightedMesh)
          }
          
          highlightedMesh = mesh
          highlightMesh(mesh)
          
          hoveredPart.value = {
            id: mesh.userData.regionId,
            name: mesh.userData.regionLabel,
            uberonId: mesh.userData.uberonId,
            position: firstHit.point,
          }
          emit('partHovered', hoveredPart.value)
        }
      }
    } else {
      if (highlightedMesh && highlightedMesh !== meshParts.get(selectedPart.value?.id || '')) {
        resetMeshMaterial(highlightedMesh)
      }
      highlightedMesh = null
      hoveredPart.value = null
      emit('partHovered', null)
      if (canvasRef.value) canvasRef.value.style.cursor = 'grab'
    }
  }
}

function highlightMesh(mesh: THREE.Mesh) {
  if (mesh.material instanceof THREE.MeshStandardMaterial) {
    const mat = mesh.material.clone()
    mat.emissive = new THREE.Color(0x3388ff)
    mat.emissiveIntensity = 0.4
    mat.transparent = true
    mat.opacity = 0.95
    mesh.material = mat
  }
}

function resetMeshMaterial(mesh: THREE.Mesh) {
  const original = originalMaterials.get(mesh.uuid)
  if (original) {
    mesh.material = (original as THREE.Material).clone()
  }
}

function onMouseClick() {
  if (!hoveredPart.value) {
    if (selectedPart.value) {
      // Deselect
      const prevMesh = meshParts.get(selectedPart.value.id)
      if (prevMesh) resetMeshMaterial(prevMesh)
      selectedPart.value = null
      emit('partSelected', null)
    }
    return
  }

  // Deselect previous
  if (selectedPart.value) {
    const prevMesh = meshParts.get(selectedPart.value.id)
    if (prevMesh) resetMeshMaterial(prevMesh)
  }

  selectedPart.value = { ...hoveredPart.value }
  
  // Highlight selected
  const mesh = meshParts.get(selectedPart.value.id)
  if (mesh) {
    selectMesh(mesh)
  }

  // Zoom to part
  zoomToPart(selectedPart.value.position)
  
  emit('partSelected', selectedPart.value)
}

function selectMesh(mesh: THREE.Mesh) {
  if (mesh.material instanceof THREE.MeshStandardMaterial) {
    const mat = mesh.material.clone()
    mat.emissive = new THREE.Color(0x44aaff)
    mat.emissiveIntensity = 0.6
    mat.transparent = true
    mat.opacity = 1.0
    mesh.material = mat
  }
}

function zoomToPart(position: THREE.Vector3) {
  const targetPos = position.clone()
  const cameraOffset = new THREE.Vector3(0.06, 0.04, 0.06)
  const newCameraPos = targetPos.clone().add(cameraOffset)

  // Animate
  const startPos = camera.position.clone()
  const startTarget = controls.target.clone()
  const duration = 800
  const startTime = Date.now()

  function animateZoom() {
    const elapsed = Date.now() - startTime
    const t = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - t, 3) // ease-out cubic

    camera.position.lerpVectors(startPos, newCameraPos, eased)
    controls.target.lerpVectors(startTarget, targetPos, eased)

    if (t < 1) {
      requestAnimationFrame(animateZoom)
    }
  }
  animateZoom()
}

function selectRegionFromLegend(region: AnnotationRegion) {
  // Deselect previous
  if (selectedPart.value) {
    const prevMesh = meshParts.get(selectedPart.value.id)
    if (prevMesh) resetMeshMaterial(prevMesh)
  }

  selectedPart.value = {
    id: region.id,
    name: region.label,
    uberonId: region.uberonId,
    position: region.position,
  }

  const mesh = meshParts.get(region.id)
  if (mesh) selectMesh(mesh)

  zoomToPart(region.position)
  emit('partSelected', selectedPart.value)
}

function highlightRegion(region: AnnotationRegion) {
  const mesh = meshParts.get(region.id)
  if (mesh && mesh !== meshParts.get(selectedPart.value?.id || '')) {
    highlightMesh(mesh)
  }
}

function unhighlightRegion() {
  if (highlightedMesh && highlightedMesh !== meshParts.get(selectedPart.value?.id || '')) {
    resetMeshMaterial(highlightedMesh)
    highlightedMesh = null
  }
}

function resetCamera() {
  if (!liverModel) return
  const box = new THREE.Box3().setFromObject(liverModel)
  const center = box.getCenter(new THREE.Vector3())
  
  const startPos = camera.position.clone()
  const startTarget = controls.target.clone()
  const endPos = new THREE.Vector3(center.x + 0.12, center.y + 0.08, center.z + 0.12)
  const duration = 600
  const startTime = Date.now()

  // Deselect
  if (selectedPart.value) {
    const prevMesh = meshParts.get(selectedPart.value.id)
    if (prevMesh) resetMeshMaterial(prevMesh)
    selectedPart.value = null
    emit('partSelected', null)
  }

  function animateReset() {
    const elapsed = Date.now() - startTime
    const t = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - t, 3)

    camera.position.lerpVectors(startPos, endPos, eased)
    controls.target.lerpVectors(startTarget, center, eased)

    if (t < 1) requestAnimationFrame(animateReset)
  }
  animateReset()
}

function toggleAutoRotate() {
  autoRotate.value = !autoRotate.value
  controls.autoRotate = autoRotate.value
}

function toggleWireframe() {
  showWireframe.value = !showWireframe.value
  if (liverModel) {
    liverModel.traverse((child: THREE.Object3D) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh
        if (mesh.material instanceof THREE.MeshStandardMaterial) {
          mesh.material.wireframe = showWireframe.value
        }
      }
    })
  }
}

function toggleLabels() {
  showLabels.value = !showLabels.value
  labelSprites.forEach(sprite => {
    sprite.visible = showLabels.value
  })
}

function retryLoad() {
  loadError.value = null
  isLoading.value = true
  loadingProgress.value = 0
  loadModel()
}

function onWindowResize() {
  if (!containerRef.value) return
  const width = containerRef.value.clientWidth
  const height = containerRef.value.clientHeight
  camera.aspect = width / height
  camera.updateProjectionMatrix()
  renderer.setSize(width, height)
}

function animate() {
  animationFrameId = requestAnimationFrame(animate)
  controls.update()

  // Rotate particles subtly
  const particles = scene.children.find(c => c instanceof THREE.Points)
  if (particles) {
    particles.rotation.y += 0.0002
  }

  // Billboard labels
  labelSprites.forEach(sprite => {
    sprite.lookAt(camera.position)
  })

  renderer.render(scene, camera)
}

onMounted(async () => {
  await nextTick()
  initScene()
  loadModel()
  animate()
})

onBeforeUnmount(() => {
  cancelAnimationFrame(animationFrameId)
  if (canvasRef.value) {
    canvasRef.value.removeEventListener('mousemove', onMouseMove)
    canvasRef.value.removeEventListener('click', onMouseClick)
  }
  window.removeEventListener('resize', onWindowResize)
  renderer?.dispose()
  controls?.dispose()
})

// Expose for parent component
defineExpose({
  resetCamera,
  toggleAutoRotate,
  toggleWireframe,
  toggleLabels,
  selectRegionFromLegend,
  annotationRegions,
})
</script>

<style scoped>
.liver-viewer-container {
  position: relative;
  width: 100%;
  aspect-ratio: 4/3;
  border-radius: 16px;
  overflow: hidden;
  background: #f0f4f8;
  border: 1px solid #d1dbe6;
  box-shadow: 
    0 4px 24px rgba(0, 0, 0, 0.06),
    0 1px 4px rgba(0, 0, 0, 0.04);
}

.viewer-canvas {
  width: 100%;
  height: 100%;
  display: block;
  cursor: grab;
}

.viewer-canvas:active {
  cursor: grabbing;
}

/* Loading */
.loading-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(240, 244, 248, 0.95);
  z-index: 20;
  backdrop-filter: blur(8px);
}

.loading-content {
  text-align: center;
}

.loading-spinner {
  position: relative;
  width: 64px;
  height: 64px;
  margin: 0 auto 20px;
}

.spinner-ring {
  position: absolute;
  inset: 0;
  border: 3px solid transparent;
  border-top-color: #4488ff;
  border-radius: 50%;
  animation: spin 1.2s linear infinite;
}

.spinner-ring.inner {
  inset: 8px;
  border-top-color: #007c91;
  animation-duration: 0.8s;
  animation-direction: reverse;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-text {
  color: #374151;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 16px;
  letter-spacing: 0.5px;
}

.loading-bar-track {
  width: 200px;
  height: 4px;
  background: #d1dbe6;
  border-radius: 2px;
  margin: 0 auto 8px;
  overflow: hidden;
}

.loading-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #4488ff, #007c91);
  border-radius: 2px;
  transition: width 0.3s ease;
}

.loading-percent {
  color: #6b7280;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

/* Error */
.error-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(240, 244, 248, 0.95);
  z-index: 20;
}

.error-content {
  text-align: center;
  padding: 32px;
}

.error-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.error-text {
  color: #374151;
  font-size: 14px;
  margin-bottom: 20px;
  max-width: 300px;
}

.retry-btn {
  padding: 8px 24px;
  background: linear-gradient(135deg, #4488ff, #007c91);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
}

.retry-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(68, 136, 255, 0.4);
}

/* Tooltip */
.hover-tooltip {
  position: absolute;
  z-index: 10;
  pointer-events: none;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  border: 1px solid #d1dbe6;
  border-radius: 10px;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.tooltip-name {
  color: #1e293b;
  font-weight: 600;
  font-size: 13px;
}

.tooltip-hint {
  color: #9ca3af;
  font-size: 11px;
}

/* Controls */
.controls-overlay {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 5;
}

.control-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  border: 1px solid #d1dbe6;
  border-radius: 12px;
  padding: 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.control-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s;
}

.control-btn:hover {
  background: #eff6ff;
  color: #20558a;
}

.control-btn.active {
  background: #dbeafe;
  color: #2563eb;
}

/* Legend Dropdown */
.viewer-legend {
  position: absolute;
  bottom: 16px;
  left: 16px;
  z-index: 5;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  border: 1px solid #d1dbe6;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  min-width: 200px;
}

.legend-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 10px 14px;
  background: none;
  border: none;
  cursor: pointer;
  transition: background 0.15s;
  border-radius: 12px;
}

.legend-toggle:hover {
  background: #f3f6fa;
}

.legend-toggle-text {
  color: #374151;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.3px;
}

.legend-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 18px;
  padding: 0 5px;
  font-size: 10px;
  font-weight: 700;
  color: #2563eb;
  background: #dbeafe;
  border-radius: 100px;
}

.legend-chevron {
  margin-left: auto;
  color: #9ca3af;
  transition: transform 0.25s ease;
  flex-shrink: 0;
}

.legend-chevron.open {
  transform: rotate(180deg);
}

.legend-list {
  max-height: 220px;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #c8d6e5 transparent;
  padding: 0 6px 8px;
  border-top: 1px solid #e5e7eb;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s;
}

.legend-item:first-child {
  margin-top: 6px;
}

.legend-item:hover,
.legend-item.hovered {
  background: #eff6ff;
}

.legend-item.active {
  background: #dbeafe;
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.legend-label {
  color: #4b5563;
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
}

.legend-item.active .legend-label {
  color: #1e293b;
}

/* Dropdown transition */
.dropdown-enter-active {
  transition: all 0.25s ease;
  overflow: hidden;
}
.dropdown-leave-active {
  transition: all 0.2s ease;
  overflow: hidden;
}
.dropdown-enter-from,
.dropdown-leave-to {
  max-height: 0;
  opacity: 0;
  padding-top: 0;
  padding-bottom: 0;
}
.dropdown-enter-to,
.dropdown-leave-from {
  max-height: 240px;
  opacity: 1;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.tooltip-enter-active {
  transition: all 0.15s ease;
}
.tooltip-leave-active {
  transition: all 0.1s ease;
}
.tooltip-enter-from,
.tooltip-leave-to {
  opacity: 0;
  transform: translateY(4px);
}
</style>
