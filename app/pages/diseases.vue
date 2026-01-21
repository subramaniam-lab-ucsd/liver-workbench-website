<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-gradient bg-mesh py-16 lg:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-4xl md:text-5xl font-bold text-nih-navy mb-6">Liver Diseases</h1>
        <p class="text-xl text-nih-gray-600 max-w-2xl leading-relaxed">
          Comprehensive database of liver diseases with associated research data, genetic markers, and treatment information.
        </p>
      </div>
    </section>

    <!-- Search and Filter -->
    <section class="bg-white border-b border-nih-gray-200 sticky top-16 lg:top-20 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex flex-wrap items-center gap-4">
          <div class="flex-1 min-w-[300px]">
            <div class="relative">
              <input 
                v-model="searchQuery"
                type="text" 
                placeholder="Search diseases..." 
                class="w-full pl-10 pr-4 py-2 border border-nih-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-nih-blue-500 focus:border-transparent"
              />
              <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-nih-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </div>
          </div>
          <div class="flex gap-2">
            <button 
              v-for="cat in categories" 
              :key="cat"
              @click="activeCategory = cat"
              :class="[
                'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                activeCategory === cat 
                  ? 'bg-nih-blue-500 text-white' 
                  : 'bg-nih-gray-100 text-nih-gray-700 hover:bg-nih-gray-200'
              ]"
            >
              {{ cat }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Disease Cards -->
    <section class="section bg-nih-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="disease in filteredDiseases" :key="disease.id" class="card group">
            <div class="card-body">
              <div class="flex items-start justify-between mb-4">
                <span :class="[
                  'px-3 py-1 rounded-full text-xs font-semibold',
                  disease.category === 'Inflammatory' ? 'bg-orange-100 text-orange-600' :
                  disease.category === 'Metabolic' ? 'bg-blue-100 text-blue-600' :
                  disease.category === 'Genetic' ? 'bg-purple-100 text-purple-600' :
                  disease.category === 'Infectious' ? 'bg-red-100 text-red-600' :
                  'bg-green-100 text-green-600'
                ]">
                  {{ disease.category }}
                </span>
                <span class="text-xs text-nih-gray-500">{{ disease.id }}</span>
              </div>
              
              <h3 class="text-lg font-semibold text-nih-navy mb-2 group-hover:text-nih-blue-500 transition-colors">
                {{ disease.name }}
              </h3>
              <p class="text-sm text-nih-gray-600 mb-4 line-clamp-3">
                {{ disease.description }}
              </p>
              
              <div class="grid grid-cols-2 gap-4 mb-4">
                <div class="text-center p-3 bg-nih-gray-50 rounded-lg">
                  <span class="block text-lg font-bold text-nih-blue-500">{{ disease.datasets }}</span>
                  <span class="text-xs text-nih-gray-500">Datasets</span>
                </div>
                <div class="text-center p-3 bg-nih-gray-50 rounded-lg">
                  <span class="block text-lg font-bold text-nih-teal">{{ disease.samples }}</span>
                  <span class="text-xs text-nih-gray-500">Samples</span>
                </div>
              </div>
              
              <div class="flex flex-wrap gap-2 mb-4">
                <span v-for="marker in disease.markers.slice(0, 3)" :key="marker" class="px-2 py-1 bg-nih-blue-50 text-nih-blue-600 rounded text-xs font-medium">
                  {{ marker }}
                </span>
              </div>
              
              <button class="w-full py-2 text-sm font-medium text-nih-blue-500 border border-nih-blue-500 rounded-lg hover:bg-nih-blue-50 transition-colors">
                View Details
              </button>
            </div>
          </div>
        </div>
        
        <div v-if="filteredDiseases.length === 0" class="text-center py-12">
          <svg class="w-16 h-16 mx-auto text-nih-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <h3 class="text-lg font-semibold text-nih-navy mb-2">No diseases found</h3>
          <p class="text-nih-gray-600">Try adjusting your search or filter criteria</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Diseases - Liver Workbench',
  meta: [
    { name: 'description', content: 'Comprehensive database of liver diseases with associated research data, genetic markers, and treatment information.' }
  ]
})

const searchQuery = ref('')
const activeCategory = ref('All')
const categories = ['All', 'Inflammatory', 'Metabolic', 'Genetic', 'Infectious']

const diseases = [
  {
    id: 'MONDO:0005154',
    name: 'Non-alcoholic Fatty Liver Disease (NAFLD)',
    category: 'Metabolic',
    description: 'A condition characterized by excess fat buildup in the liver not caused by alcohol consumption. Can progress to more severe conditions.',
    datasets: 12,
    samples: 2450,
    markers: ['PNPLA3', 'TM6SF2', 'MBOAT7', 'HSD17B13']
  },
  {
    id: 'MONDO:0013282',
    name: 'Non-alcoholic Steatohepatitis (NASH)',
    category: 'Inflammatory',
    description: 'An aggressive form of fatty liver disease marked by liver inflammation which can progress to cirrhosis and liver failure.',
    datasets: 8,
    samples: 1820,
    markers: ['CK-18', 'ALT', 'AST', 'NFS']
  },
  {
    id: 'MONDO:0005155',
    name: 'Cirrhosis',
    category: 'Inflammatory',
    description: 'Late-stage liver scarring caused by many forms of liver diseases and conditions, such as hepatitis and chronic alcoholism.',
    datasets: 15,
    samples: 3200,
    markers: ['Albumin', 'Bilirubin', 'INR', 'Platelets']
  },
  {
    id: 'MONDO:0005231',
    name: 'Hepatitis B',
    category: 'Infectious',
    description: 'A serious liver infection caused by the hepatitis B virus that can cause both acute and chronic disease.',
    datasets: 6,
    samples: 980,
    markers: ['HBsAg', 'HBeAg', 'HBV DNA', 'Anti-HBc']
  },
  {
    id: 'MONDO:0005230',
    name: 'Hepatitis C',
    category: 'Infectious',
    description: 'A viral infection that causes liver inflammation, sometimes leading to serious liver damage.',
    datasets: 9,
    samples: 1540,
    markers: ['HCV RNA', 'Anti-HCV', 'Genotype', 'ALT']
  },
  {
    id: 'MONDO:0019391',
    name: 'Wilson Disease',
    category: 'Genetic',
    description: 'A rare inherited disorder that causes copper to accumulate in the liver, brain, and other vital organs.',
    datasets: 3,
    samples: 320,
    markers: ['ATP7B', 'Ceruloplasmin', 'Copper', 'KF Rings']
  },
  {
    id: 'MONDO:0011550',
    name: 'Hemochromatosis',
    category: 'Genetic',
    description: 'A condition in which too much iron builds up in the body, potentially damaging the liver and other organs.',
    datasets: 4,
    samples: 580,
    markers: ['HFE', 'Ferritin', 'Transferrin Saturation', 'Iron']
  },
  {
    id: 'MONDO:0004992',
    name: 'Hepatocellular Carcinoma',
    category: 'Neoplastic',
    description: 'The most common type of primary liver cancer, often occurring in people with chronic liver diseases.',
    datasets: 18,
    samples: 4100,
    markers: ['AFP', 'PIVKA-II', 'TP53', 'CTNNB1']
  },
  {
    id: 'MONDO:0006672',
    name: 'Primary Biliary Cholangitis',
    category: 'Inflammatory',
    description: 'A chronic disease in which the bile ducts in the liver are slowly destroyed, leading to liver damage.',
    datasets: 5,
    samples: 720,
    markers: ['AMA', 'ALP', 'GGT', 'IgM']
  }
]

const filteredDiseases = computed(() => {
  return diseases.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                          d.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesCategory = activeCategory.value === 'All' || d.category === activeCategory.value
    return matchesSearch && matchesCategory
  })
})
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
