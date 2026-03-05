<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-nih-gray-100 shadow-nav">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-3 group">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-nih-blue-500 to-nih-teal flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-200">
            <IconLiver class="w-6 h-6 text-white" />
          </div>
          <div class="hidden sm:block">
            <span class="text-lg font-bold text-nih-navy">Liver Workbench</span>
            <span class="block text-xs text-nih-gray-500 -mt-0.5">NIH Research Initiative</span>
          </div>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <nav class="hidden lg:flex items-center gap-1">
          <NuxtLink to="/about" class="nav-item">About</NuxtLink>
          
          <!-- Liver Map Dropdown -->
          <div class="dropdown-trigger relative">
            <button class="nav-item flex items-center gap-1">
              Liver Map
              <IconChevronDown class="w-4 h-4 transition-transform duration-200" />
            </button>
            <div class="dropdown-menu">
              <div class="dropdown-content">
                <NuxtLink to="/liver-map/anatomical" class="dropdown-item">
                  <div class="dropdown-item-icon">
                    <IconAnatomical class="w-5 h-5" />
                  </div>
                  <div>
                    <span class="font-semibold block">Anatomical Map</span>
                    <span class="text-xs text-nih-gray-500">Explore liver anatomy</span>
                  </div>
                </NuxtLink>
                <NuxtLink to="/liver-map/cell" class="dropdown-item">
                  <div class="dropdown-item-icon">
                    <IconCell class="w-5 h-5" />
                  </div>
                  <div>
                    <span class="font-semibold block">Cell Map</span>
                    <span class="text-xs text-nih-gray-500">Cellular atlas data</span>
                  </div>
                </NuxtLink>
              </div>
            </div>
          </div>

          <NuxtLink to="/ontology" class="nav-item">Ontology</NuxtLink>
          <NuxtLink to="/data-model" class="nav-item">Data Model</NuxtLink>
          <NuxtLink to="/diseases" class="nav-item">Diseases</NuxtLink>
          <NuxtLink to="/datasets" class="nav-item">Datasets</NuxtLink>
          
          <a href="https://data.cfde.cloud" target="_blank" rel="noopener noreferrer" class="nav-item flex items-center gap-1">
            Query
            <IconExternalLink class="w-3.5 h-3.5" />
          </a>
          
          <NuxtLink to="/use-cases" class="nav-item">Use Cases</NuxtLink>
          <NuxtLink to="/outreach" class="nav-item">Outreach</NuxtLink>
        </nav>

        <!-- Mobile Menu Button -->
        <button 
          @click="mobileMenuOpen = !mobileMenuOpen" 
          class="lg:hidden p-2 text-nih-gray-600 hover:text-nih-blue-500 transition-colors"
          :aria-label="mobileMenuOpen ? 'Close menu' : 'Open menu'"
        >
          <IconMenu v-if="!mobileMenuOpen" class="w-6 h-6" />
          <IconClose v-else class="w-6 h-6" />
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="mobileMenuOpen" class="lg:hidden bg-white border-t border-nih-gray-100 shadow-lg">
        <nav class="max-w-7xl mx-auto px-4 py-4 space-y-1">
          <NuxtLink to="/about" class="block px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">About</NuxtLink>
          
          <div class="px-4 py-2">
            <span class="text-xs font-semibold text-nih-gray-400 uppercase tracking-wider">Liver Map</span>
          </div>
          <NuxtLink to="/liver-map/anatomical" class="block px-6 py-2 rounded-lg text-nih-gray-600 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Anatomical Map</NuxtLink>
          <NuxtLink to="/liver-map/cell" class="block px-6 py-2 rounded-lg text-nih-gray-600 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Cell Map</NuxtLink>
          
          <NuxtLink to="/ontology" class="block px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Ontology</NuxtLink>
          <NuxtLink to="/data-model" class="block px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Data Model</NuxtLink>
          <NuxtLink to="/diseases" class="block px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Diseases</NuxtLink>
          <NuxtLink to="/datasets" class="block px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Datasets</NuxtLink>
          
          <a href="https://data.cfde.cloud" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors">
            Query
            <IconExternalLink class="w-4 h-4" />
          </a>
          
          <NuxtLink to="/use-cases" class="block px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Use Cases</NuxtLink>
          <NuxtLink to="/outreach" class="block px-4 py-3 rounded-lg text-nih-gray-700 hover:bg-nih-blue-50 hover:text-nih-blue-500 transition-colors" @click="mobileMenuOpen = false">Outreach</NuxtLink>
        </nav>
      </div>
    </Transition>
  </header>
  
  <!-- Spacer for fixed header -->
  <div class="h-16 lg:h-20"></div>
</template>

<script setup>
const mobileMenuOpen = ref(false)

// Close mobile menu on route change
const route = useRoute()
watch(() => route.path, () => {
  mobileMenuOpen.value = false
})
</script>
