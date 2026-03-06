<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-gradient bg-mesh py-16 lg:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center gap-2 mb-4">
          <NuxtLink to="/" class="text-nih-gray-500 hover:text-nih-blue-500 transition-colors">Home</NuxtLink>
          <span class="text-nih-gray-400">/</span>
          <NuxtLink to="/liver-map" class="text-nih-gray-500 hover:text-nih-blue-500 transition-colors">Liver Map</NuxtLink>
          <span class="text-nih-gray-400">/</span>
          <span class="text-nih-navy">Anatomical Map</span>
        </div>
        <h1 class="text-4xl md:text-5xl font-bold text-nih-navy mb-6">Anatomical Map</h1>
        <p class="text-xl text-nih-gray-600 max-w-2xl leading-relaxed">
          Explore the detailed anatomical structure of the liver with interactive 3D visualization and Uberon ontology annotations.
        </p>
      </div>
    </section>

    <!-- Interactive 3D Viewer -->
    <section class="section bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-3 gap-8">
          <!-- 3D Viewer -->
          <div class="lg:col-span-2">
            <ClientOnly>
              <LiverViewer3D
                ref="viewerRef"
                @partSelected="onPartSelected"
                @partHovered="onPartHovered"
                @modelLoaded="onModelLoaded"
              />
            </ClientOnly>

            <!-- Controls Bar -->
            <div class="mt-6 flex flex-wrap items-center gap-3">
              <button
                @click="handleResetView"
                class="px-4 py-2 bg-nih-blue-500 text-white rounded-lg text-sm font-medium hover:bg-nih-blue-600 transition-all hover:shadow-md active:scale-[0.98]"
              >
                <span class="flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3v5h5"/>
                  </svg>
                  Reset View
                </span>
              </button>
              <button
                @click="handleToggleRotate"
                class="px-4 py-2 bg-white border border-nih-gray-300 text-nih-gray-700 rounded-lg text-sm font-medium hover:bg-nih-gray-50 transition-all hover:shadow-sm"
                :class="{ '!bg-nih-blue-50 !border-nih-blue-200 !text-nih-blue-600': isAutoRotating }"
              >
                <span class="flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/>
                  </svg>
                  Auto Rotate
                </span>
              </button>
              <button
                @click="handleToggleWireframe"
                class="px-4 py-2 bg-white border border-nih-gray-300 text-nih-gray-700 rounded-lg text-sm font-medium hover:bg-nih-gray-50 transition-all hover:shadow-sm"
                :class="{ '!bg-nih-blue-50 !border-nih-blue-200 !text-nih-blue-600': isWireframe }"
              >
                <span class="flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2L2 7l10 5 10-5-10-5z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 17l10 5 10-5"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 12l10 5 10-5"/>
                  </svg>
                  Wireframe
                </span>
              </button>
              <button
                @click="handleToggleLabels"
                class="px-4 py-2 bg-white border border-nih-gray-300 text-nih-gray-700 rounded-lg text-sm font-medium hover:bg-nih-gray-50 transition-all hover:shadow-sm"
                :class="{ '!bg-nih-blue-50 !border-nih-blue-200 !text-nih-blue-600': areLabelsVisible }"
              >
                <span class="flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7V4h16v3"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20h6"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16"/>
                  </svg>
                  Labels
                </span>
              </button>
              <div class="ml-auto flex items-center gap-2 text-xs text-nih-gray-400">
                <span class="flex items-center gap-1">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 16v-4"/>
                    <path d="M12 8h.01"/>
                  </svg>
                  Drag to rotate · Scroll to zoom · Click to inspect
                </span>
              </div>
            </div>
          </div>

          <!-- Sidebar: Annotation Panel + Region List -->
          <div class="space-y-6">
            <!-- Annotation Details Card -->
            <div class="card overflow-hidden" style="max-height: 520px;">
              <LiverAnnotationPanel
                :selectedPart="selectedPart"
                :ontologyTerms="ontologyTerms"
                :regionColors="regionColorMap"
                @close="clearSelection"
              />
            </div>

            <!-- Region Selector Card -->
            <div class="card overflow-hidden">
              <button
                class="w-full flex items-center gap-2 p-5 text-left transition-colors hover:bg-nih-gray-50/50"
                @click="regionsOpen = !regionsOpen"
              >
                <span class="w-6 h-6 rounded-lg bg-gradient-to-br from-nih-blue-500 to-nih-teal flex items-center justify-center flex-shrink-0">
                  <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                  </svg>
                </span>
                <span class="font-semibold text-nih-navy flex-1">Anatomical Regions</span>
                <span class="text-[10px] font-bold text-nih-blue-500 bg-nih-blue-50 rounded-full px-2 py-0.5">{{ regions.length }}</span>
                <svg
                  class="w-4 h-4 text-nih-gray-400 transition-transform duration-200"
                  :class="{ 'rotate-180': regionsOpen }"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              <Transition name="collapse">
                <div v-if="regionsOpen" class="regions-list-wrapper">
                  <ul class="space-y-1.5 px-5 pb-5 max-h-[320px] overflow-y-auto" style="scrollbar-width: thin;">
                    <li
                      v-for="region in regions"
                      :key="region.id"
                      class="flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-200"
                      :class="{
                        'bg-nih-blue-50 shadow-sm ring-1 ring-nih-blue-200': selectedPart?.id === region.id,
                        'bg-nih-gray-50 hover:bg-nih-blue-50/50': selectedPart?.id !== region.id
                      }"
                      @click="selectRegion(region)"
                    >
                      <div class="flex items-center gap-3">
                        <div
                          class="w-3 h-3 rounded-full ring-2 ring-offset-1 transition-all"
                          :style="{ backgroundColor: region.color }"
                          :class="{ 'ring-nih-blue-300': selectedPart?.id === region.id, 'ring-transparent': selectedPart?.id !== region.id }"
                        ></div>
                        <div>
                          <span class="text-sm font-medium text-nih-gray-700 block leading-tight">{{ region.label }}</span>
                          <span class="text-[10px] text-nih-gray-400 font-mono">{{ region.uberonId }}</span>
                        </div>
                      </div>
                      <svg class="w-4 h-4 text-nih-gray-400 transition-transform" :class="{ 'translate-x-0.5 text-nih-blue-500': selectedPart?.id === region.id }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                      </svg>
                    </li>
                  </ul>
                </div>
              </Transition>
            </div>

            <!-- Quick Stats -->
            <div class="card">
              <div class="card-body">
                <h3 class="font-semibold text-nih-navy mb-4 flex items-center gap-2">
                  <span class="w-6 h-6 rounded-lg bg-gradient-to-br from-nih-blue-500 to-nih-teal flex items-center justify-center">
                    <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                    </svg>
                  </span>
                  Quick Stats
                </h3>
                <div class="space-y-4">
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-nih-gray-600">Ontology Source</span>
                    <span class="font-semibold text-nih-navy text-sm">Uberon</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-nih-gray-600">Annotated Regions</span>
                    <span class="font-semibold text-nih-navy text-sm">{{ regions.length }}</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-nih-gray-600">OBO Terms Loaded</span>
                    <span class="font-semibold text-nih-navy text-sm">{{ ontologyTerms.length }}</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-nih-gray-600">3D Model</span>
                    <span class="text-xs px-2 py-0.5 rounded-full font-medium" :class="modelLoaded ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'">
                      {{ modelLoaded ? 'Loaded' : 'Loading...' }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Description Section -->
    <section class="section bg-nih-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 class="text-2xl font-bold text-nih-navy mb-6">Understanding Liver Anatomy</h2>
            <p class="text-nih-gray-600 leading-relaxed mb-4">
              The liver is the largest solid organ in the human body, weighing approximately 1.5 kg in adults. It is located in the upper right quadrant of the abdomen, beneath the diaphragm.
            </p>
            <p class="text-nih-gray-600 leading-relaxed mb-4">
              The anatomical map provides detailed visualization of the liver's structural organization, including the two main lobes (right and left), eight functional segments (Couinaud classification), and the complex network of blood vessels and bile ducts.
            </p>
            <p class="text-nih-gray-600 leading-relaxed">
              Each region is annotated using the <strong>Uberon multi-species anatomy ontology</strong>, providing standardized identifiers and cross-references to other anatomical databases including FMA, NCIT, MESH, and more.
            </p>
          </div>
          <div>
            <h2 class="text-2xl font-bold text-nih-navy mb-6">Key Features</h2>
            <ul class="space-y-4">
              <li class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full bg-nih-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span class="text-nih-gray-600">Interactive 3D rotation, zoom, and pan with smooth camera transitions</span>
              </li>
              <li class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full bg-nih-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span class="text-nih-gray-600">Clickable anatomical regions with Uberon ontology annotations</span>
              </li>
              <li class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full bg-nih-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span class="text-nih-gray-600">Detailed ontology information including definitions, synonyms, and cross-references</span>
              </li>
              <li class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full bg-nih-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span class="text-nih-gray-600">Links to OLS, FMA, NCIT, MESH, and Wikipedia for further exploration</span>
              </li>
              <li class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full bg-nih-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span class="text-nih-gray-600">3D model from the Human Reference Atlas (HuBMAP)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'

useHead({
  title: 'Anatomical Map - Liver Workbench',
  meta: [
    { name: 'description', content: 'Explore the detailed anatomical structure of the liver with interactive 3D visualization, Uberon ontology annotations, and spatial data.' }
  ]
})

interface OboTerm {
  id: string
  name: string
  def?: string
  synonyms: string[]
  xrefs: string[]
  isA: string[]
  partOf: string[]
  subsets: string[]
  depictions: string[]
  externalDefinitions: string[]
  homologyNotes: string[]
  taxonNotes: string[]
  functionNotes: string[]
}

interface SelectedPartInfo {
  id: string
  name: string
  uberonId: string
  position: any
}

interface Region {
  id: string
  label: string
  uberonId: string
  color: string
}

const viewerRef = ref<any>(null)
const selectedPart = ref<SelectedPartInfo | null>(null)
const ontologyTerms = ref<OboTerm[]>([])
const modelLoaded = ref(false)
const isAutoRotating = ref(true)
const isWireframe = ref(false)
const areLabelsVisible = ref(true)
const regionsOpen = ref(false)

const regions: Region[] = [
  { id: 'right-lobe', label: 'Right Lobe', uberonId: 'UBERON:0001114', color: '#20558a' },
  { id: 'left-lobe', label: 'Left Lobe', uberonId: 'UBERON:0001115', color: '#007c91' },
  { id: 'caudate-lobe', label: 'Caudate Lobe', uberonId: 'UBERON:0001117', color: '#003366' },
  { id: 'quadrate-lobe', label: 'Quadrate Lobe', uberonId: 'UBERON:0001116', color: '#1a6b4a' },
  { id: 'portal-vein', label: 'Portal Vein', uberonId: 'UBERON:0002017', color: '#60a5fa' },
  { id: 'hepatic-vein', label: 'Hepatic Vein', uberonId: 'UBERON:0001143', color: '#a855f7' },
  { id: 'hepatic-artery', label: 'Hepatic Artery', uberonId: 'UBERON:0001175', color: '#ef4444' },
  { id: 'bile-duct', label: 'Bile Ducts', uberonId: 'UBERON:0001153', color: '#22c55e' },
  { id: 'gallbladder', label: 'Gallbladder', uberonId: 'UBERON:0002110', color: '#f59e0b' },
  { id: 'liver-parenchyma', label: 'Liver Parenchyma', uberonId: 'UBERON:0001280', color: '#c2410c' },
  { id: 'liver-lobule', label: 'Liver Lobule', uberonId: 'UBERON:0004647', color: '#be185d' },
  { id: 'hepatic-sinusoid', label: 'Hepatic Sinusoid', uberonId: 'UBERON:0001281', color: '#7c3aed' },
]

const regionColorMap = computed(() => {
  const map: Record<string, string> = {}
  for (const r of regions) {
    map[r.id] = r.color
  }
  return map
})

// Fetch ontology data
async function fetchOntologyData() {
  try {
    const response = await $fetch<{ terms: OboTerm[] }>('/api/liver-ontology')
    ontologyTerms.value = response.terms
  } catch (error) {
    console.error('Failed to fetch ontology data:', error)
  }
}

function onPartSelected(part: SelectedPartInfo | null) {
  selectedPart.value = part
}

function onPartHovered(_part: SelectedPartInfo | null) {
  // Could add hover effects in sidebar
}

function onModelLoaded() {
  modelLoaded.value = true
}

function clearSelection() {
  selectedPart.value = null
  if (viewerRef.value) {
    viewerRef.value.resetCamera()
  }
}

function selectRegion(region: Region) {
  if (viewerRef.value) {
    const viewerRegions = viewerRef.value.annotationRegions
    const matchedRegion = viewerRegions.find((r: any) => r.id === region.id)
    if (matchedRegion) {
      viewerRef.value.selectRegionFromLegend(matchedRegion)
    }
  }
}

function handleResetView() {
  if (viewerRef.value) viewerRef.value.resetCamera()
}

function handleToggleRotate() {
  isAutoRotating.value = !isAutoRotating.value
  if (viewerRef.value) viewerRef.value.toggleAutoRotate()
}

function handleToggleWireframe() {
  isWireframe.value = !isWireframe.value
  if (viewerRef.value) viewerRef.value.toggleWireframe()
}

function handleToggleLabels() {
  areLabelsVisible.value = !areLabelsVisible.value
  if (viewerRef.value) viewerRef.value.toggleLabels()
}

onMounted(() => {
  fetchOntologyData()
})
</script>

<style scoped>
.collapse-enter-active {
  transition: all 0.3s ease;
  overflow: hidden;
}
.collapse-leave-active {
  transition: all 0.25s ease;
  overflow: hidden;
}
.collapse-enter-from,
.collapse-leave-to {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
}
.collapse-enter-to,
.collapse-leave-from {
  max-height: 500px;
  opacity: 1;
}
</style>
