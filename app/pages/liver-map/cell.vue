<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-gradient bg-mesh py-16 lg:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center gap-2 mb-4">
          <NuxtLink to="/" class="text-nih-gray-500 hover:text-nih-blue-500 transition-colors">Home</NuxtLink>
          <span class="text-nih-gray-400">/</span>
          <span class="text-nih-blue-500">Liver Map</span>
          <span class="text-nih-gray-400">/</span>
          <span class="text-nih-navy">Cell Map</span>
        </div>
        <h1 class="text-4xl md:text-5xl font-bold text-nih-navy mb-6">Cell Map</h1>
        <p class="text-xl text-nih-gray-600 max-w-2xl leading-relaxed">
          Explore the cellular landscape of the liver with single-cell resolution data and comprehensive cell type annotations.
        </p>
      </div>
    </section>

    <!-- Cell Atlas Viewer -->
    <section class="section bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-3 gap-8">
          <!-- UMAP Viewer -->
          <div class="lg:col-span-2">
            <div class="bg-nih-gray-900 rounded-2xl aspect-[4/3] flex items-center justify-center relative overflow-hidden">
              <!-- Simulated UMAP dots -->
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="relative w-full h-full p-8">
                  <div v-for="(dot, i) in umapDots" :key="i" 
                    class="absolute w-2 h-2 rounded-full opacity-70 transition-transform hover:scale-150"
                    :style="{ 
                      left: dot.x + '%', 
                      top: dot.y + '%', 
                      backgroundColor: dot.color 
                    }"
                  ></div>
                </div>
              </div>
              <div class="relative text-center p-8 bg-nih-gray-900/80 rounded-xl backdrop-blur-sm">
                <div class="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-nih-blue-500 to-nih-teal flex items-center justify-center">
                  <IconCell class="w-10 h-10 text-white" />
                </div>
                <h3 class="text-xl font-semibold text-white mb-2">Cell Atlas Viewer</h3>
                <p class="text-nih-gray-400 mb-4">UMAP visualization of single-cell data</p>
                <span class="inline-flex items-center gap-2 px-4 py-2 bg-nih-teal/20 text-nih-teal rounded-full text-sm font-medium">
                  200+ Cell Types Identified
                </span>
              </div>
            </div>
            
            <!-- Controls -->
            <div class="mt-6 flex flex-wrap gap-3">
              <button class="px-4 py-2 bg-nih-teal text-white rounded-lg text-sm font-medium hover:bg-nih-teal-dark transition-colors">
                Color by Cell Type
              </button>
              <button class="px-4 py-2 bg-white border border-nih-gray-300 text-nih-gray-700 rounded-lg text-sm font-medium hover:bg-nih-gray-50 transition-colors">
                Gene Expression
              </button>
              <button class="px-4 py-2 bg-white border border-nih-gray-300 text-nih-gray-700 rounded-lg text-sm font-medium hover:bg-nih-gray-50 transition-colors">
                Spatial View
              </button>
              <button class="px-4 py-2 bg-white border border-nih-gray-300 text-nih-gray-700 rounded-lg text-sm font-medium hover:bg-nih-gray-50 transition-colors">
                Export Data
              </button>
            </div>
          </div>
          
          <!-- Sidebar -->
          <div class="space-y-6">
            <div class="card">
              <div class="card-body">
                <h3 class="font-semibold text-nih-navy mb-4">Cell Types</h3>
                <ul class="space-y-2 max-h-64 overflow-y-auto">
                  <li v-for="cell in cellTypes" :key="cell.name" class="flex items-center justify-between p-2 bg-nih-gray-50 rounded-lg hover:bg-nih-teal/5 cursor-pointer transition-colors">
                    <div class="flex items-center gap-3">
                      <div class="w-3 h-3 rounded-full" :style="{ backgroundColor: cell.color }"></div>
                      <span class="text-sm font-medium text-nih-gray-700">{{ cell.name }}</span>
                    </div>
                    <span class="text-xs text-nih-gray-500">{{ cell.count }}</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div class="card">
              <div class="card-body">
                <h3 class="font-semibold text-nih-navy mb-4">Dataset Info</h3>
                <div class="space-y-3">
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-nih-gray-600">Total Cells</span>
                    <span class="font-semibold text-nih-navy">125,432</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-nih-gray-600">Cell Types</span>
                    <span class="font-semibold text-nih-navy">24</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-nih-gray-600">Genes</span>
                    <span class="font-semibold text-nih-navy">20,000+</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-nih-gray-600">Samples</span>
                    <span class="font-semibold text-nih-navy">48</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="card">
              <div class="card-body">
                <h3 class="font-semibold text-nih-navy mb-4">Search Gene</h3>
                <div class="relative">
                  <input type="text" placeholder="Enter gene symbol..." class="w-full px-4 py-2 border border-nih-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-nih-teal focus:border-transparent" />
                  <button class="absolute right-2 top-1/2 -translate-y-1/2">
                    <svg class="w-5 h-5 text-nih-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Data Overview -->
    <section class="section bg-nih-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl font-bold text-nih-navy mb-8">Single-Cell RNA Sequencing Data</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="card">
            <div class="card-body text-center">
              <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
                </svg>
              </div>
              <h3 class="font-semibold text-nih-navy mb-2">Hepatocytes</h3>
              <p class="text-2xl font-bold text-purple-500 mb-1">45,230</p>
              <p class="text-sm text-nih-gray-500">cells identified</p>
            </div>
          </div>
          
          <div class="card">
            <div class="card-body text-center">
              <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
              </div>
              <h3 class="font-semibold text-nih-navy mb-2">Endothelial</h3>
              <p class="text-2xl font-bold text-blue-500 mb-1">28,150</p>
              <p class="text-sm text-nih-gray-500">cells identified</p>
            </div>
          </div>
          
          <div class="card">
            <div class="card-body text-center">
              <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <h3 class="font-semibold text-nih-navy mb-2">Immune Cells</h3>
              <p class="text-2xl font-bold text-green-500 mb-1">32,890</p>
              <p class="text-sm text-nih-gray-500">cells identified</p>
            </div>
          </div>
          
          <div class="card">
            <div class="card-body text-center">
              <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <h3 class="font-semibold text-nih-navy mb-2">Stellate Cells</h3>
              <p class="text-2xl font-bold text-orange-500 mb-1">19,162</p>
              <p class="text-sm text-nih-gray-500">cells identified</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Cell Map - Liver Workbench',
  meta: [
    { name: 'description', content: 'Explore the cellular landscape of the liver with single-cell resolution data and comprehensive cell type annotations.' }
  ]
})

const cellTypes = [
  { name: 'Hepatocytes', color: '#a855f7', count: '45.2K' },
  { name: 'Endothelial Cells', color: '#3b82f6', count: '28.1K' },
  { name: 'Kupffer Cells', color: '#22c55e', count: '18.4K' },
  { name: 'Stellate Cells', color: '#f97316', count: '19.1K' },
  { name: 'Cholangiocytes', color: '#eab308', count: '8.2K' },
  { name: 'NK Cells', color: '#ef4444', count: '6.4K' }
]

// Generate random UMAP-like dots
const umapDots = Array.from({ length: 100 }, () => ({
  x: 15 + Math.random() * 70,
  y: 15 + Math.random() * 70,
  color: ['#a855f7', '#3b82f6', '#22c55e', '#f97316', '#eab308', '#ef4444'][Math.floor(Math.random() * 6)]
}))
</script>
