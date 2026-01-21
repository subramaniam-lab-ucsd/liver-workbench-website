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
          <span class="text-nih-navy">Anatomical Map</span>
        </div>
        <h1 class="text-4xl md:text-5xl font-bold text-nih-navy mb-6">Anatomical Map</h1>
        <p class="text-xl text-nih-gray-600 max-w-2xl leading-relaxed">
          Explore the detailed anatomical structure of the liver with interactive 3D visualization and spatial annotations.
        </p>
      </div>
    </section>

    <!-- Interactive Map Placeholder -->
    <section class="section bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-3 gap-8">
          <!-- Map Viewer -->
          <div class="lg:col-span-2">
            <div class="bg-nih-gray-100 rounded-2xl aspect-[4/3] flex items-center justify-center border-2 border-dashed border-nih-gray-300">
              <div class="text-center p-8">
                <div class="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-nih-blue-500 to-nih-teal flex items-center justify-center">
                  <IconAnatomical class="w-12 h-12 text-white" />
                </div>
                <h3 class="text-xl font-semibold text-nih-navy mb-2">3D Anatomical Viewer</h3>
                <p class="text-nih-gray-600 mb-4">Interactive 3D visualization of liver anatomy</p>
                <span class="inline-flex items-center gap-2 px-4 py-2 bg-nih-blue-50 text-nih-blue-500 rounded-full text-sm font-medium">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                  </svg>
                  Coming Soon
                </span>
              </div>
            </div>
            
            <!-- Controls -->
            <div class="mt-6 flex flex-wrap gap-3">
              <button class="px-4 py-2 bg-nih-blue-500 text-white rounded-lg text-sm font-medium hover:bg-nih-blue-600 transition-colors">
                Rotate View
              </button>
              <button class="px-4 py-2 bg-white border border-nih-gray-300 text-nih-gray-700 rounded-lg text-sm font-medium hover:bg-nih-gray-50 transition-colors">
                Reset Position
              </button>
              <button class="px-4 py-2 bg-white border border-nih-gray-300 text-nih-gray-700 rounded-lg text-sm font-medium hover:bg-nih-gray-50 transition-colors">
                Toggle Labels
              </button>
              <button class="px-4 py-2 bg-white border border-nih-gray-300 text-nih-gray-700 rounded-lg text-sm font-medium hover:bg-nih-gray-50 transition-colors">
                Download
              </button>
            </div>
          </div>
          
          <!-- Sidebar -->
          <div class="space-y-6">
            <div class="card">
              <div class="card-body">
                <h3 class="font-semibold text-nih-navy mb-4">Anatomical Regions</h3>
                <ul class="space-y-2">
                  <li v-for="region in regions" :key="region.name" class="flex items-center justify-between p-3 bg-nih-gray-50 rounded-lg hover:bg-nih-blue-50 cursor-pointer transition-colors">
                    <div class="flex items-center gap-3">
                      <div class="w-3 h-3 rounded-full" :style="{ backgroundColor: region.color }"></div>
                      <span class="text-sm font-medium text-nih-gray-700">{{ region.name }}</span>
                    </div>
                    <svg class="w-4 h-4 text-nih-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                    </svg>
                  </li>
                </ul>
              </div>
            </div>
            
            <div class="card">
              <div class="card-body">
                <h3 class="font-semibold text-nih-navy mb-4">Quick Stats</h3>
                <div class="space-y-4">
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-nih-gray-600">Total Segments</span>
                    <span class="font-semibold text-nih-navy">8</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-nih-gray-600">Lobes</span>
                    <span class="font-semibold text-nih-navy">2 (Right & Left)</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-nih-gray-600">Annotation Points</span>
                    <span class="font-semibold text-nih-navy">156</span>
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
              Use the interactive viewer to explore spatial relationships between different anatomical structures and understand the liver's functional organization.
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
                <span class="text-nih-gray-600">Interactive 3D rotation and zoom capabilities</span>
              </li>
              <li class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full bg-nih-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span class="text-nih-gray-600">Detailed annotations for each anatomical segment</span>
              </li>
              <li class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full bg-nih-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span class="text-nih-gray-600">Color-coded regional visualization</span>
              </li>
              <li class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full bg-nih-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span class="text-nih-gray-600">Integration with cellular and molecular data</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Anatomical Map - Liver Workbench',
  meta: [
    { name: 'description', content: 'Explore the detailed anatomical structure of the liver with interactive 3D visualization and spatial annotations.' }
  ]
})

const regions = [
  { name: 'Right Lobe', color: '#20558a' },
  { name: 'Left Lobe', color: '#007c91' },
  { name: 'Caudate Lobe', color: '#003366' },
  { name: 'Portal Vein', color: '#60a5fa' },
  { name: 'Hepatic Artery', color: '#ef4444' },
  { name: 'Bile Ducts', color: '#22c55e' }
]
</script>
