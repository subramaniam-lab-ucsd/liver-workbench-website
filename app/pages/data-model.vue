<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-gradient bg-mesh py-16 lg:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-4xl md:text-5xl font-bold text-nih-navy mb-6">Data Model</h1>
        <p class="text-xl text-nih-gray-600 max-w-2xl leading-relaxed">
          Understanding the unified data architecture that powers the Liver Workbench platform.
        </p>
      </div>
    </section>

    <!-- Data Model Overview -->
    <section class="section bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span class="inline-block px-3 py-1 bg-nih-blue-50 text-nih-blue-500 rounded-full text-sm font-semibold mb-4">Architecture</span>
            <h2 class="text-3xl font-bold text-nih-navy mb-6">Integrated Data Framework</h2>
            <p class="text-nih-gray-600 leading-relaxed mb-6">
              The Liver Workbench data model is designed to integrate diverse data types from multiple sources into a unified, queryable framework. Our architecture follows FAIR principles and is compatible with the NIH Common Fund Data Ecosystem standards.
            </p>
            <p class="text-nih-gray-600 leading-relaxed">
              The model supports various data modalities including genomics, transcriptomics, proteomics, imaging data, and clinical metadata, enabling comprehensive cross-analysis capabilities.
            </p>
          </div>
          <div class="bg-nih-gray-100 rounded-2xl p-8">
            <!-- Schema Diagram Placeholder -->
            <div class="bg-white rounded-xl p-6 shadow-sm">
              <div class="space-y-4">
                <div class="flex items-center gap-4 p-4 bg-nih-blue-50 rounded-lg">
                  <div class="w-12 h-12 bg-nih-blue-500 rounded-lg flex items-center justify-center text-white font-bold">S</div>
                  <div>
                    <span class="font-semibold text-nih-navy">Subject</span>
                    <span class="block text-sm text-nih-gray-500">Patient/Sample metadata</span>
                  </div>
                </div>
                <div class="flex items-center justify-center">
                  <svg class="w-6 h-6 text-nih-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
                  </svg>
                </div>
                <div class="flex items-center gap-4 p-4 bg-nih-teal/10 rounded-lg">
                  <div class="w-12 h-12 bg-nih-teal rounded-lg flex items-center justify-center text-white font-bold">B</div>
                  <div>
                    <span class="font-semibold text-nih-navy">Biosample</span>
                    <span class="block text-sm text-nih-gray-500">Tissue/Cell samples</span>
                  </div>
                </div>
                <div class="flex items-center justify-center">
                  <svg class="w-6 h-6 text-nih-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
                  </svg>
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div class="p-4 bg-purple-50 rounded-lg">
                    <div class="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-sm mb-2">A</div>
                    <span class="font-semibold text-nih-navy text-sm">Assay</span>
                  </div>
                  <div class="p-4 bg-green-50 rounded-lg">
                    <div class="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white font-bold text-sm mb-2">F</div>
                    <span class="font-semibold text-nih-navy text-sm">File</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Entity Types -->
    <section class="section bg-nih-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="section-title">Core Entities</h2>
          <p class="section-subtitle mx-auto">
            The fundamental building blocks of our data model
          </p>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="entity in entities" :key="entity.name" class="card">
            <div class="card-body">
              <div class="w-12 h-12 rounded-xl mb-4 flex items-center justify-center text-white font-bold" :style="{ backgroundColor: entity.color }">
                {{ entity.abbr }}
              </div>
              <h3 class="text-lg font-semibold text-nih-navy mb-2">{{ entity.name }}</h3>
              <p class="text-sm text-nih-gray-600 mb-4">{{ entity.description }}</p>
              <div class="space-y-2">
                <div v-for="attr in entity.attributes" :key="attr" class="flex items-center gap-2 text-sm">
                  <span class="w-1.5 h-1.5 bg-nih-blue-500 rounded-full"></span>
                  <span class="text-nih-gray-600">{{ attr }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Standards -->
    <section class="section bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl font-bold text-nih-navy mb-8">Standards & Interoperability</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="p-6 bg-nih-blue-50 rounded-2xl text-center">
            <div class="text-3xl font-bold text-nih-blue-500 mb-2">FAIR</div>
            <p class="text-sm text-nih-gray-600">Findable, Accessible, Interoperable, Reusable</p>
          </div>
          <div class="p-6 bg-nih-teal/10 rounded-2xl text-center">
            <div class="text-3xl font-bold text-nih-teal mb-2">C2M2</div>
            <p class="text-sm text-nih-gray-600">Crosscut Metadata Model</p>
          </div>
          <div class="p-6 bg-purple-50 rounded-2xl text-center">
            <div class="text-3xl font-bold text-purple-500 mb-2">JSON-LD</div>
            <p class="text-sm text-nih-gray-600">Linked Data Format</p>
          </div>
          <div class="p-6 bg-green-50 rounded-2xl text-center">
            <div class="text-3xl font-bold text-green-500 mb-2">OBO</div>
            <p class="text-sm text-nih-gray-600">Open Biomedical Ontologies</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Data Model - Liver Workbench',
  meta: [
    { name: 'description', content: 'Understanding the unified data architecture that powers the Liver Workbench platform.' }
  ]
})

const entities = [
  {
    name: 'Subject',
    abbr: 'S',
    color: '#20558a',
    description: 'Represents individual donors or patients from which samples are derived.',
    attributes: ['Subject ID', 'Demographics', 'Clinical History', 'Consent Status']
  },
  {
    name: 'Biosample',
    abbr: 'B',
    color: '#007c91',
    description: 'Physical samples collected from subjects for analysis.',
    attributes: ['Sample ID', 'Tissue Type', 'Collection Date', 'Processing Method']
  },
  {
    name: 'Assay',
    abbr: 'A',
    color: '#a855f7',
    description: 'Experimental procedures applied to biosamples.',
    attributes: ['Assay Type', 'Protocol', 'Platform', 'Quality Metrics']
  },
  {
    name: 'File',
    abbr: 'F',
    color: '#22c55e',
    description: 'Data files generated from assay experiments.',
    attributes: ['File Format', 'Size', 'Checksum', 'Access URL']
  },
  {
    name: 'Anatomy',
    abbr: 'AT',
    color: '#f97316',
    description: 'Anatomical terms and spatial coordinates.',
    attributes: ['UBERON ID', 'Coordinates', 'Region Name', 'Hierarchy']
  },
  {
    name: 'Disease',
    abbr: 'D',
    color: '#ef4444',
    description: 'Disease annotations and clinical classifications.',
    attributes: ['MONDO ID', 'ICD Code', 'Severity', 'Diagnosis Date']
  }
]
</script>
