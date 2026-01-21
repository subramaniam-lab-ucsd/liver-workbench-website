<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-gradient bg-mesh relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div class="space-y-8">
            <div class="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-nih-gray-100">
              <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span class="text-sm font-medium text-nih-gray-700">NIH Common Fund Data Ecosystem</span>
            </div>
            
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span class="text-nih-navy">Advancing</span>
              <span class="text-gradient"> Liver Research</span>
              <span class="text-nih-navy"> Through Data</span>
            </h1>
            
            <p class="text-lg md:text-xl text-nih-gray-600 max-w-xl leading-relaxed">
              The Liver Workbench provides comprehensive resources for liver research, including anatomical maps, cellular atlases, disease databases, and integrated data analysis tools.
            </p>
            
            <div class="flex flex-wrap gap-4">
              <NuxtLink to="/liver-map/anatomical" class="btn-primary">
                Explore Liver Map
                <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </NuxtLink>
              <NuxtLink to="/about" class="btn-secondary">
                Learn More
              </NuxtLink>
            </div>
          </div>
          
          <div class="relative hidden lg:block">
            <div class="absolute inset-0 bg-gradient-to-br from-nih-blue-500/10 to-nih-teal/10 rounded-3xl blur-3xl"></div>
            <div class="relative bg-white rounded-3xl shadow-xl p-8 border border-nih-gray-100">
              <!-- Decorative Liver Illustration -->
              <div class="aspect-square bg-gradient-to-br from-nih-blue-50 to-nih-teal/5 rounded-2xl flex items-center justify-center">
                <div class="w-48 h-48 relative">
                  <div class="absolute inset-0 bg-gradient-to-br from-nih-blue-500 to-nih-teal rounded-[40%_60%_60%_40%/60%_40%_60%_40%] opacity-20 animate-pulse"></div>
                  <div class="absolute inset-4 bg-gradient-to-br from-nih-blue-500 to-nih-teal rounded-[40%_60%_60%_40%/60%_40%_60%_40%] opacity-40"></div>
                  <div class="absolute inset-8 bg-gradient-to-br from-nih-blue-500 to-nih-teal rounded-[40%_60%_60%_40%/60%_40%_60%_40%] flex items-center justify-center">
                    <IconLiver class="w-16 h-16 text-white" />
                  </div>
                </div>
              </div>
              
              <!-- Stats -->
              <div class="grid grid-cols-3 gap-4 mt-6">
                <div class="text-center">
                  <div class="text-2xl font-bold text-nih-blue-500">50K+</div>
                  <div class="text-xs text-nih-gray-500">Data Points</div>
                </div>
                <div class="text-center">
                  <div class="text-2xl font-bold text-nih-teal">200+</div>
                  <div class="text-xs text-nih-gray-500">Cell Types</div>
                </div>
                <div class="text-center">
                  <div class="text-2xl font-bold text-nih-navy">15+</div>
                  <div class="text-xs text-nih-gray-500">Datasets</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Decorative Elements -->
      <div class="absolute top-20 left-10 w-72 h-72 bg-nih-blue-500/5 rounded-full blur-3xl"></div>
      <div class="absolute bottom-20 right-10 w-96 h-96 bg-nih-teal/5 rounded-full blur-3xl"></div>
    </section>

    <!-- Features Section -->
    <section class="section bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="section-title">Comprehensive Research Resources</h2>
          <p class="section-subtitle mx-auto">
            Access integrated tools and data designed to accelerate liver research and discovery
          </p>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="card">
            <div class="card-body">
              <div class="feature-icon mb-6">
                <IconAnatomical class="w-7 h-7" />
              </div>
              <h3 class="text-xl font-semibold text-nih-navy mb-3">Anatomical Maps</h3>
              <p class="text-nih-gray-600 leading-relaxed">
                Explore detailed 3D anatomical representations of the liver with interactive visualization tools and spatial annotations.
              </p>
              <NuxtLink to="/liver-map/anatomical" class="inline-flex items-center gap-2 text-nih-blue-500 font-medium mt-4 hover:gap-3 transition-all">
                Explore Maps
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </NuxtLink>
            </div>
          </div>
          
          <div class="card">
            <div class="card-body">
              <div class="feature-icon mb-6">
                <IconCell class="w-7 h-7" />
              </div>
              <h3 class="text-xl font-semibold text-nih-navy mb-3">Cell Atlas</h3>
              <p class="text-nih-gray-600 leading-relaxed">
                Access comprehensive single-cell data including gene expression profiles, cell type annotations, and spatial transcriptomics.
              </p>
              <NuxtLink to="/liver-map/cell" class="inline-flex items-center gap-2 text-nih-blue-500 font-medium mt-4 hover:gap-3 transition-all">
                View Cell Atlas
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </NuxtLink>
            </div>
          </div>
          
          <div class="card">
            <div class="card-body">
              <div class="feature-icon mb-6">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-nih-navy mb-3">Disease Database</h3>
              <p class="text-nih-gray-600 leading-relaxed">
                Research liver diseases with curated datasets, genetic markers, treatment outcomes, and clinical research data.
              </p>
              <NuxtLink to="/diseases" class="inline-flex items-center gap-2 text-nih-blue-500 font-medium mt-4 hover:gap-3 transition-all">
                Browse Diseases
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </NuxtLink>
            </div>
          </div>
          
          <div class="card">
            <div class="card-body">
              <div class="feature-icon mb-6">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-nih-navy mb-3">Data Integration</h3>
              <p class="text-nih-gray-600 leading-relaxed">
                Unified data model integrating multiple data types and sources for seamless cross-analysis and research workflows.
              </p>
              <NuxtLink to="/data-model" class="inline-flex items-center gap-2 text-nih-blue-500 font-medium mt-4 hover:gap-3 transition-all">
                Learn More
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </NuxtLink>
            </div>
          </div>
          
          <div class="card">
            <div class="card-body">
              <div class="feature-icon mb-6">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-nih-navy mb-3">Query Portal</h3>
              <p class="text-nih-gray-600 leading-relaxed">
                Powerful search and query tools powered by the CFDE data ecosystem for advanced data exploration and analysis.
              </p>
              <a href="https://data.cfde.cloud" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-nih-blue-500 font-medium mt-4 hover:gap-3 transition-all">
                Open Query Portal
                <IconExternalLink class="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div class="card">
            <div class="card-body">
              <div class="feature-icon mb-6">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-nih-navy mb-3">Research Resources</h3>
              <p class="text-nih-gray-600 leading-relaxed">
                Educational materials, publications, use cases, and community resources to support liver research initiatives.
              </p>
              <NuxtLink to="/use-cases" class="inline-flex items-center gap-2 text-nih-blue-500 font-medium mt-4 hover:gap-3 transition-all">
                View Use Cases
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section bg-gradient-to-br from-nih-navy via-nih-blue-500 to-nih-teal text-white relative overflow-hidden">
      <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')] opacity-30"></div>
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">Ready to Advance Your Research?</h2>
        <p class="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
          Join researchers worldwide using Liver Workbench to accelerate discoveries in hepatology and liver science.
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <NuxtLink to="/datasets" class="inline-flex items-center justify-center px-8 py-4 text-sm font-semibold text-nih-navy bg-white rounded-lg shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-[1.02]">
            Explore Datasets
          </NuxtLink>
          <NuxtLink to="/outreach" class="inline-flex items-center justify-center px-8 py-4 text-sm font-semibold text-white border-2 border-white/30 rounded-lg transition-all duration-200 hover:bg-white/10 hover:border-white/50">
            Get Involved
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Partners Section -->
    <section class="section bg-nih-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl font-semibold text-nih-navy mb-4">Supported By</h2>
          <p class="text-nih-gray-600">Part of the NIH Common Fund Data Ecosystem</p>
        </div>
        <div class="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          <div class="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
            <div class="w-12 h-12 bg-nih-blue-500 rounded-lg flex items-center justify-center text-white font-bold">NIH</div>
            <span class="text-nih-gray-600 font-medium">National Institutes of Health</span>
          </div>
          <div class="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
            <div class="w-12 h-12 bg-nih-teal rounded-lg flex items-center justify-center text-white font-bold">CF</div>
            <span class="text-nih-gray-600 font-medium">Common Fund</span>
          </div>
          <div class="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
            <div class="w-12 h-12 bg-nih-navy rounded-lg flex items-center justify-center text-white font-bold">CFDE</div>
            <span class="text-nih-gray-600 font-medium">Data Ecosystem</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Liver Workbench - Advancing Liver Research Through Data',
  meta: [
    { name: 'description', content: 'Liver Workbench is an NIH-funded research initiative providing comprehensive liver research resources, anatomical maps, cell maps, and disease data.' }
  ]
})
</script>
