<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-gradient bg-mesh py-16 lg:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-4xl md:text-5xl font-bold text-nih-navy mb-6">Datasets</h1>
        <p class="text-xl text-nih-gray-600 max-w-2xl leading-relaxed">
          Access curated datasets from leading liver research initiatives and public repositories.
        </p>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="bg-white border-b border-nih-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div class="text-center">
            <span class="block text-3xl font-bold text-nih-blue-500">{{ datasets.length }}</span>
            <span class="text-sm text-nih-gray-500">Total Datasets</span>
          </div>
          <div class="text-center">
            <span class="block text-3xl font-bold text-nih-teal">48K+</span>
            <span class="text-sm text-nih-gray-500">Total Samples</span>
          </div>
          <div class="text-center">
            <span class="block text-3xl font-bold text-purple-500">12</span>
            <span class="text-sm text-nih-gray-500">Data Sources</span>
          </div>
          <div class="text-center">
            <span class="block text-3xl font-bold text-green-500">8</span>
            <span class="text-sm text-nih-gray-500">Data Types</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Dataset List -->
    <section class="section bg-nih-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="space-y-6">
          <div v-for="dataset in datasets" :key="dataset.id" class="card">
            <div class="p-6 lg:p-8">
              <div class="flex flex-col lg:flex-row lg:items-start gap-6">
                <!-- Dataset Icon -->
                <div class="w-16 h-16 rounded-2xl flex-shrink-0 flex items-center justify-center" :style="{ backgroundColor: dataset.color + '20' }">
                  <svg class="w-8 h-8" :style="{ color: dataset.color }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/>
                  </svg>
                </div>
                
                <!-- Content -->
                <div class="flex-1">
                  <div class="flex flex-wrap items-center gap-3 mb-2">
                    <h3 class="text-xl font-semibold text-nih-navy">{{ dataset.name }}</h3>
                    <span :class="[
                      'px-2 py-0.5 rounded-full text-xs font-medium',
                      dataset.access === 'Open' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                    ]">
                      {{ dataset.access }} Access
                    </span>
                  </div>
                  
                  <p class="text-sm text-nih-gray-500 mb-3">{{ dataset.source }} • {{ dataset.id }}</p>
                  <p class="text-nih-gray-600 mb-4">{{ dataset.description }}</p>
                  
                  <!-- Tags -->
                  <div class="flex flex-wrap gap-2 mb-4">
                    <span v-for="tag in dataset.tags" :key="tag" class="px-3 py-1 bg-nih-gray-100 text-nih-gray-600 rounded-full text-xs font-medium">
                      {{ tag }}
                    </span>
                  </div>
                  
                  <!-- Metrics -->
                  <div class="flex flex-wrap gap-6 text-sm">
                    <div>
                      <span class="text-nih-gray-500">Samples:</span>
                      <span class="font-semibold text-nih-navy ml-1">{{ dataset.samples.toLocaleString() }}</span>
                    </div>
                    <div>
                      <span class="text-nih-gray-500">Size:</span>
                      <span class="font-semibold text-nih-navy ml-1">{{ dataset.size }}</span>
                    </div>
                    <div>
                      <span class="text-nih-gray-500">Updated:</span>
                      <span class="font-semibold text-nih-navy ml-1">{{ dataset.updated }}</span>
                    </div>
                  </div>
                </div>
                
                <!-- Actions -->
                <div class="flex flex-col gap-2 lg:w-40">
                  <a :href="dataset.link" target="_blank" rel="noopener" class="btn-primary text-center text-sm py-2">
                    <span>Access Data</span>
                    <IconExternalLink class="w-3.5 h-3.5 ml-1 inline" />
                  </a>
                  <button class="btn-secondary text-center text-sm py-2">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section bg-white">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-2xl font-bold text-nih-navy mb-4">Can't Find What You Need?</h2>
        <p class="text-nih-gray-600 mb-6">
          Use our advanced query portal to search across all integrated datasets or contact us to request specific data access.
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <a href="https://data.cfde.cloud" target="_blank" rel="noopener" class="btn-primary">
            Open Query Portal
            <IconExternalLink class="w-4 h-4 ml-2" />
          </a>
          <NuxtLink to="/outreach" class="btn-secondary">
            Contact Us
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Datasets - Liver Workbench',
  meta: [
    { name: 'description', content: 'Access curated datasets from leading liver research initiatives and public repositories.' }
  ]
})

const datasets = [
  {
    id: 'LW-DS-001',
    name: 'Human Liver Cell Atlas',
    source: 'Human Cell Atlas',
    description: 'Comprehensive single-cell RNA sequencing atlas of the adult human liver, covering major cell types and their transcriptional states.',
    samples: 12500,
    size: '45 GB',
    updated: 'Jan 2025',
    access: 'Open',
    color: '#20558a',
    tags: ['scRNA-seq', 'Cell Atlas', 'Adult', 'Healthy'],
    link: 'https://data.humancellatlas.org'
  },
  {
    id: 'LW-DS-002',
    name: 'NAFLD Progression Cohort',
    source: 'Liver Workbench',
    description: 'Longitudinal multi-omics dataset tracking NAFLD progression from healthy to NASH, including transcriptomics, proteomics, and metabolomics.',
    samples: 3200,
    size: '120 GB',
    updated: 'Dec 2024',
    access: 'Controlled',
    color: '#007c91',
    tags: ['Multi-omics', 'NAFLD', 'NASH', 'Longitudinal'],
    link: '#'
  },
  {
    id: 'LW-DS-003',
    name: 'Hepatocellular Carcinoma Genomics',
    source: 'GDC / TCGA',
    description: 'Integrated genomic characterization of hepatocellular carcinoma including whole-exome sequencing, copy number, and methylation data.',
    samples: 4800,
    size: '850 GB',
    updated: 'Nov 2024',
    access: 'Open',
    color: '#a855f7',
    tags: ['WES', 'CNV', 'Methylation', 'HCC'],
    link: 'https://portal.gdc.cancer.gov'
  },
  {
    id: 'LW-DS-004',
    name: 'Liver Spatial Transcriptomics',
    source: 'Liver Workbench',
    description: 'High-resolution spatial transcriptomics data mapping gene expression to specific locations within the liver lobule architecture.',
    samples: 480,
    size: '65 GB',
    updated: 'Jan 2025',
    access: 'Open',
    color: '#22c55e',
    tags: ['Spatial', 'Visium', 'Lobule', 'Zonation'],
    link: '#'
  },
  {
    id: 'LW-DS-005',
    name: 'Hepatitis Viral Integration Sites',
    source: 'NCBI / GEO',
    description: 'Comprehensive mapping of HBV integration sites in hepatocellular carcinoma with associated clinical outcomes.',
    samples: 950,
    size: '12 GB',
    updated: 'Oct 2024',
    access: 'Open',
    color: '#ef4444',
    tags: ['HBV', 'Integration', 'WGS', 'Clinical'],
    link: 'https://www.ncbi.nlm.nih.gov/geo/'
  },
  {
    id: 'LW-DS-006',
    name: 'Liver Proteome Atlas',
    source: 'ProteomicsDB',
    description: 'Mass spectrometry-based protein expression atlas of human liver covering over 10,000 proteins across healthy and diseased states.',
    samples: 2100,
    size: '180 GB',
    updated: 'Nov 2024',
    access: 'Open',
    color: '#f97316',
    tags: ['Proteomics', 'MS', 'Expression', 'Disease'],
    link: 'https://www.proteomicsdb.org'
  }
]
</script>
