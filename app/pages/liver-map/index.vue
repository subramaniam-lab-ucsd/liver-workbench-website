<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-gradient bg-mesh py-16 lg:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-4xl md:text-5xl font-bold text-nih-navy mb-6">Liver Map</h1>
        <p class="text-xl text-nih-gray-600 max-w-2xl leading-relaxed">
          Explore comprehensive visualization tools for understanding liver anatomy and cellular composition.
        </p>
      </div>
    </section>

    <!-- Map Options -->
    <section class="section bg-white">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 gap-8">
          <!-- Anatomical Map Card -->
          <NuxtLink to="/liver-map/anatomical" class="group">
            <div class="card h-full hover:border-nih-blue-500 transition-colors">
              <div class="card-body">
                <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-nih-blue-500 to-nih-navy mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <IconAnatomical class="w-10 h-10 text-white" />
                </div>
                <h2 class="text-2xl font-bold text-nih-navy mb-4 group-hover:text-nih-blue-500 transition-colors">Anatomical Map</h2>
                <p class="text-nih-gray-600 mb-6">
                  Explore the structural organization of the liver with interactive 3D visualization, regional annotations, and spatial data integration.
                </p>
                <ul class="space-y-3 mb-6">
                  <li class="flex items-center gap-2 text-sm text-nih-gray-600">
                    <svg class="w-4 h-4 text-nih-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    8 functional segments (Couinaud)
                  </li>
                  <li class="flex items-center gap-2 text-sm text-nih-gray-600">
                    <svg class="w-4 h-4 text-nih-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    Vascular system visualization
                  </li>
                  <li class="flex items-center gap-2 text-sm text-nih-gray-600">
                    <svg class="w-4 h-4 text-nih-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    Bile duct pathways
                  </li>
                </ul>
                <span class="inline-flex items-center gap-2 text-nih-blue-500 font-semibold group-hover:gap-3 transition-all">
                  Explore Anatomical Map
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </span>
              </div>
            </div>
          </NuxtLink>

          <!-- Cell Map Card -->
          <NuxtLink to="/liver-map/cell" class="group">
            <div class="card h-full hover:border-nih-teal transition-colors">
              <div class="card-body">
                <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-nih-teal to-nih-teal-dark mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <IconCell class="w-10 h-10 text-white" />
                </div>
                <h2 class="text-2xl font-bold text-nih-navy mb-4 group-hover:text-nih-teal transition-colors">Cell Map</h2>
                <p class="text-nih-gray-600 mb-6">
                  Discover the cellular diversity of the liver with single-cell RNA sequencing data, cell type annotations, and gene expression profiles.
                </p>
                <ul class="space-y-3 mb-6">
                  <li class="flex items-center gap-2 text-sm text-nih-gray-600">
                    <svg class="w-4 h-4 text-nih-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    125,000+ cells profiled
                  </li>
                  <li class="flex items-center gap-2 text-sm text-nih-gray-600">
                    <svg class="w-4 h-4 text-nih-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    24 distinct cell types
                  </li>
                  <li class="flex items-center gap-2 text-sm text-nih-gray-600">
                    <svg class="w-4 h-4 text-nih-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    20,000+ genes analyzed
                  </li>
                </ul>
                <span class="inline-flex items-center gap-2 text-nih-teal font-semibold group-hover:gap-3 transition-all">
                  Explore Cell Map
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Liver Map - Liver Workbench',
  meta: [
    { name: 'description', content: 'Explore comprehensive visualization tools for understanding liver anatomy and cellular composition.' }
  ]
})
</script>
