<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-teal-50/20">
    <!-- Hero Section -->
    <section class="hero-gradient py-12 md:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold text-nih-navy mb-4">
            Anatomy <span class="text-gradient">Ontology Explorer</span>
          </h1>
          <p class="text-lg text-nih-gray-600 max-w-3xl mx-auto">
            Explore the UBERON cross-species anatomy ontology through an interactive graph visualization. 
            Discover relationships between anatomical structures with focus on liver and hepatic systems.
          </p>
        </div>
      </div>
    </section>

    <!-- Controls Section -->
    <section class="py-6 bg-white/80 backdrop-blur-sm border-y border-nih-gray-100 sticky top-16 lg:top-20 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-wrap gap-4 items-center justify-between">
          <!-- Search -->
          <div class="flex-1 min-w-[280px] max-w-md">
            <div class="relative">
              <input 
                v-model="searchQuery" 
                @input="debouncedSearch"
                type="text" 
                placeholder="Search anatomical terms (e.g., liver, hepatocyte, bile)..."
                class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-nih-gray-200 focus:border-nih-blue-500 focus:ring-2 focus:ring-nih-blue-100 transition-all text-sm"
              />
              <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-nih-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <button 
                v-if="searchQuery" 
                @click="clearSearch"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-nih-gray-400 hover:text-nih-gray-600"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Controls -->
          <div class="flex items-center gap-4">
            <div class="flex items-center gap-2">
              <label class="text-sm text-nih-gray-600">Max Nodes:</label>
              <select 
                v-model="maxNodes" 
                @change="fetchData"
                class="px-3 py-2 rounded-lg border border-nih-gray-200 text-sm focus:border-nih-blue-500 focus:ring-2 focus:ring-nih-blue-100"
              >
                <option :value="50">50</option>
                <option :value="100">100</option>
                <option :value="200">200</option>
                <option :value="300">300</option>
                <option :value="500">500</option>
              </select>
            </div>

            <button 
              @click="resetView"
              class="px-4 py-2 rounded-lg bg-nih-gray-100 hover:bg-nih-gray-200 text-sm font-medium text-nih-gray-700 transition-colors"
            >
              Reset View
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Graph Section -->
    <section class="py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-4 gap-6">
          <!-- Main Graph -->
          <div class="lg:col-span-3">
            <div class="bg-white rounded-2xl shadow-card border border-nih-gray-100 overflow-hidden">
              <!-- Graph Header -->
              <div class="px-6 py-4 border-b border-nih-gray-100 flex items-center justify-between">
                <div>
                  <h2 class="font-semibold text-nih-navy">Ontology Graph</h2>
                  <p v-if="graphData" class="text-sm text-nih-gray-500">
                    Showing {{ graphData.nodes.length }} terms with {{ graphData.links.length }} relationships
                    <span class="text-nih-gray-400">({{ graphData.totalTerms.toLocaleString() }} total in ontology)</span>
                  </p>
                </div>
                <div class="flex items-center gap-2">
                  <button 
                    @click="zoomIn"
                    class="p-2 rounded-lg hover:bg-nih-gray-100 transition-colors"
                    title="Zoom In"
                  >
                    <svg class="w-5 h-5 text-nih-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"/>
                    </svg>
                  </button>
                  <button 
                    @click="zoomOut"
                    class="p-2 rounded-lg hover:bg-nih-gray-100 transition-colors"
                    title="Zoom Out"
                  >
                    <svg class="w-5 h-5 text-nih-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM7 10h6"/>
                    </svg>
                  </button>
                </div>
              </div>

              <!-- Graph Container -->
              <div class="relative" style="height: 600px;">
                <div v-if="loading" class="absolute inset-0 flex items-center justify-center bg-white/80 z-10">
                  <div class="flex flex-col items-center gap-3">
                    <div class="w-10 h-10 border-4 border-nih-blue-200 border-t-nih-blue-500 rounded-full animate-spin"></div>
                    <span class="text-sm text-nih-gray-600">Loading ontology data...</span>
                  </div>
                </div>
                <div v-if="error" class="absolute inset-0 flex items-center justify-center">
                  <div class="text-center">
                    <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
                      <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                      </svg>
                    </div>
                    <h3 class="font-semibold text-nih-gray-800 mb-2">Failed to load ontology</h3>
                    <p class="text-sm text-nih-gray-600 mb-4">{{ error }}</p>
                    <button @click="fetchData" class="btn-primary">Try Again</button>
                  </div>
                </div>
                <div ref="graphContainer" class="w-full h-full"></div>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="lg:col-span-1 space-y-6">
            <!-- Legend -->
            <div class="bg-white rounded-2xl shadow-card border border-nih-gray-100 p-5">
              <h3 class="font-semibold text-nih-navy mb-4">Legend</h3>
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <div class="w-4 h-4 rounded-full" style="background: #0284c7"></div>
                  <span class="text-sm text-nih-gray-600">Organ Terms</span>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-4 h-4 rounded-full" style="background: #0d9488"></div>
                  <span class="text-sm text-nih-gray-600">Uberon Slim</span>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-4 h-4 rounded-full" style="background: #7c3aed"></div>
                  <span class="text-sm text-nih-gray-600">Phenotype Terms</span>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-4 h-4 rounded-full" style="background: #059669"></div>
                  <span class="text-sm text-nih-gray-600">EFO Terms</span>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-4 h-4 rounded-full" style="background: #dc2626"></div>
                  <span class="text-sm text-nih-gray-600">Vertebrate Core</span>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-4 h-4 rounded-full" style="background: #6b7280"></div>
                  <span class="text-sm text-nih-gray-600">Other Terms</span>
                </div>
                <hr class="my-3">
                <div class="flex items-center gap-3">
                  <div class="w-8 border-t-2 border-nih-blue-400"></div>
                  <span class="text-sm text-nih-gray-600">is_a relationship</span>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-8 border-t-2 border-dashed border-orange-400"></div>
                  <span class="text-sm text-nih-gray-600">part_of relationship</span>
                </div>
              </div>
            </div>

            <!-- Selected Node Info -->
            <div v-if="selectedNode" class="bg-white rounded-2xl shadow-card border border-nih-gray-100 p-5">
              <div class="flex items-start justify-between mb-3">
                <h3 class="font-semibold text-nih-navy">Term Details</h3>
                <button @click="selectedNode = null" class="text-nih-gray-400 hover:text-nih-gray-600">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
              <div class="space-y-3">
                <div>
                  <span class="text-xs font-medium text-nih-gray-500 uppercase tracking-wide">Name</span>
                  <p class="font-medium text-nih-gray-800">{{ selectedNode.name }}</p>
                </div>
                <div>
                  <span class="text-xs font-medium text-nih-gray-500 uppercase tracking-wide">ID</span>
                  <p class="text-sm font-mono text-nih-blue-600">{{ selectedNode.id }}</p>
                </div>
                <div v-if="selectedNode.definition">
                  <span class="text-xs font-medium text-nih-gray-500 uppercase tracking-wide">Definition</span>
                  <p class="text-sm text-nih-gray-600 leading-relaxed">{{ selectedNode.definition }}</p>
                </div>
                <div v-if="selectedNode.subset && selectedNode.subset.length">
                  <span class="text-xs font-medium text-nih-gray-500 uppercase tracking-wide">Subsets</span>
                  <div class="flex flex-wrap gap-1.5 mt-1">
                    <span 
                      v-for="subset in selectedNode.subset" 
                      :key="subset"
                      class="px-2 py-0.5 bg-nih-blue-50 text-nih-blue-600 rounded text-xs"
                    >
                      {{ subset }}
                    </span>
                  </div>
                </div>
                <div>
                  <a 
                    :href="`https://www.ebi.ac.uk/ols4/ontologies/uberon/classes?obo_id=${encodeURIComponent(selectedNode.id)}`"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 text-sm text-nih-blue-500 hover:text-nih-blue-600"
                  >
                    View in OLS
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <!-- Instructions -->
            <div class="bg-gradient-to-br from-nih-blue-50 to-nih-teal/10 rounded-2xl p-5">
              <h3 class="font-semibold text-nih-navy mb-3">How to Use</h3>
              <ul class="space-y-2 text-sm text-nih-gray-600">
                <li class="flex items-start gap-2">
                  <span class="text-nih-blue-500">•</span>
                  <span><strong>Drag</strong> nodes to rearrange the graph</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="text-nih-blue-500">•</span>
                  <span><strong>Click</strong> a node to view term details</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="text-nih-blue-500">•</span>
                  <span><strong>Scroll</strong> to zoom in/out</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="text-nih-blue-500">•</span>
                  <span><strong>Search</strong> for specific anatomical terms</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import * as d3 from 'd3'

// Page metadata
useHead({
  title: 'Ontology Explorer - Liver Workbench',
  meta: [
    { name: 'description', content: 'Explore the UBERON anatomy ontology through an interactive graph visualization.' }
  ]
})

// State
const graphContainer = ref(null)
const loading = ref(true)
const error = ref(null)
const graphData = ref(null)
const selectedNode = ref(null)
const searchQuery = ref('')
const maxNodes = ref(200)

let simulation = null
let svg = null
let g = null
let zoom = null

// Color scale for node groups
const colorScale = d3.scaleOrdinal()
  .domain([0, 1, 2, 3, 4, 5])
  .range(['#6b7280', '#0284c7', '#0d9488', '#7c3aed', '#059669', '#dc2626'])

// Debounced search
let searchTimeout = null
const debouncedSearch = () => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    fetchData()
  }, 300)
}

const clearSearch = () => {
  searchQuery.value = ''
  fetchData()
}

// Fetch data from API
const fetchData = async () => {
  loading.value = true
  error.value = null

  try {
    const params = new URLSearchParams()
    if (searchQuery.value) params.set('search', searchQuery.value)
    params.set('maxNodes', maxNodes.value.toString())

    const response = await $fetch(`/api/ontology?${params.toString()}`)
    
    if (!response.success) {
      throw new Error(response.error || 'Unknown error')
    }

    graphData.value = response.data
    
    await nextTick()
    renderGraph()
  } catch (err) {
    error.value = err.message || 'Failed to load ontology data'
    console.error('Failed to fetch ontology:', err)
  } finally {
    loading.value = false
  }
}

// Render the D3 graph
const renderGraph = () => {
  if (!graphContainer.value || !graphData.value) return

  // Clear existing
  d3.select(graphContainer.value).selectAll('*').remove()

  const container = graphContainer.value
  const width = container.clientWidth
  const height = container.clientHeight

  // Create SVG
  svg = d3.select(container)
    .append('svg')
    .attr('width', width)
    .attr('height', height)
    .attr('viewBox', [0, 0, width, height])

  // Create main group for zoom/pan
  g = svg.append('g')

  // Zoom behavior
  zoom = d3.zoom()
    .scaleExtent([0.1, 4])
    .on('zoom', (event) => {
      g.attr('transform', event.transform)
    })

  svg.call(zoom)

  // Create arrow markers for links
  svg.append('defs').selectAll('marker')
    .data(['is_a', 'part_of'])
    .join('marker')
    .attr('id', d => `arrow-${d}`)
    .attr('viewBox', '0 -5 10 10')
    .attr('refX', 20)
    .attr('refY', 0)
    .attr('markerWidth', 6)
    .attr('markerHeight', 6)
    .attr('orient', 'auto')
    .append('path')
    .attr('fill', d => d === 'is_a' ? '#60a5fa' : '#fb923c')
    .attr('d', 'M0,-5L10,0L0,5')

  // Create links
  const link = g.append('g')
    .attr('class', 'links')
    .selectAll('line')
    .data(graphData.value.links)
    .join('line')
    .attr('stroke', d => d.type === 'is_a' ? '#60a5fa' : '#fb923c')
    .attr('stroke-opacity', 0.6)
    .attr('stroke-width', 1.5)
    .attr('stroke-dasharray', d => d.type === 'part_of' ? '5,5' : null)
    .attr('marker-end', d => `url(#arrow-${d.type})`)

  // Create node groups
  const node = g.append('g')
    .attr('class', 'nodes')
    .selectAll('g')
    .data(graphData.value.nodes)
    .join('g')
    .attr('class', 'node')
    .style('cursor', 'pointer')
    .call(d3.drag()
      .on('start', dragstarted)
      .on('drag', dragged)
      .on('end', dragended))
    .on('click', (event, d) => {
      selectedNode.value = d
    })

  // Add circles to nodes
  node.append('circle')
    .attr('r', 8)
    .attr('fill', d => colorScale(d.group))
    .attr('stroke', '#fff')
    .attr('stroke-width', 2)
    .attr('class', 'transition-all duration-200')

  // Add labels to nodes
  node.append('text')
    .text(d => d.name.length > 20 ? d.name.substring(0, 20) + '...' : d.name)
    .attr('x', 12)
    .attr('y', 4)
    .attr('font-size', '10px')
    .attr('fill', '#374151')
    .attr('pointer-events', 'none')

  // Add hover effects
  node.on('mouseenter', function(event, d) {
    d3.select(this).select('circle')
      .attr('r', 12)
      .attr('stroke-width', 3)
  })
  .on('mouseleave', function(event, d) {
    d3.select(this).select('circle')
      .attr('r', 8)
      .attr('stroke-width', 2)
  })

  // Create simulation
  simulation = d3.forceSimulation(graphData.value.nodes)
    .force('link', d3.forceLink(graphData.value.links)
      .id(d => d.id)
      .distance(80))
    .force('charge', d3.forceManyBody().strength(-200))
    .force('center', d3.forceCenter(width / 2, height / 2))
    .force('collision', d3.forceCollide().radius(30))
    .on('tick', () => {
      link
        .attr('x1', d => d.source.x)
        .attr('y1', d => d.source.y)
        .attr('x2', d => d.target.x)
        .attr('y2', d => d.target.y)

      node
        .attr('transform', d => `translate(${d.x},${d.y})`)
    })

  // Drag functions
  function dragstarted(event, d) {
    if (!event.active) simulation.alphaTarget(0.3).restart()
    d.fx = d.x
    d.fy = d.y
  }

  function dragged(event, d) {
    d.fx = event.x
    d.fy = event.y
  }

  function dragended(event, d) {
    if (!event.active) simulation.alphaTarget(0)
    d.fx = null
    d.fy = null
  }
}

// Zoom controls
const zoomIn = () => {
  if (svg) {
    svg.transition().call(zoom.scaleBy, 1.3)
  }
}

const zoomOut = () => {
  if (svg) {
    svg.transition().call(zoom.scaleBy, 0.7)
  }
}

const resetView = () => {
  if (svg) {
    svg.transition().call(zoom.transform, d3.zoomIdentity)
  }
  selectedNode.value = null
}

// Initialize
onMounted(() => {
  fetchData()
})

// Handle window resize
onMounted(() => {
  const resizeObserver = new ResizeObserver(() => {
    if (graphData.value) {
      renderGraph()
    }
  })
  
  if (graphContainer.value) {
    resizeObserver.observe(graphContainer.value)
  }

  onUnmounted(() => {
    resizeObserver.disconnect()
    if (simulation) simulation.stop()
  })
})
</script>

<style scoped>
.node:hover circle {
  filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.5));
}
</style>
