<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-gradient bg-mesh py-16 lg:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-4xl md:text-5xl font-bold text-nih-navy mb-6">Use Cases</h1>
        <p class="text-xl text-nih-gray-600 max-w-2xl leading-relaxed">
          Discover how researchers are using Liver Workbench to advance liver science and clinical translation.
        </p>
      </div>
    </section>

    <!-- Featured Use Case -->
    <section class="section bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-gradient-to-br from-nih-navy via-nih-blue-500 to-nih-teal rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden">
          <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')] opacity-30"></div>
          <div class="relative grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <span class="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-sm font-medium mb-4">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
                Featured Research
              </span>
              <h2 class="text-3xl font-bold mb-4">Single-Cell Analysis Reveals Novel NASH Biomarkers</h2>
              <p class="text-white/80 leading-relaxed mb-6">
                Using the Liver Workbench cell atlas, researchers identified a novel population of stressed hepatocytes that serve as early biomarkers for NASH progression, enabling earlier intervention strategies.
              </p>
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <span class="font-bold">DR</span>
                </div>
                <div>
                  <span class="font-semibold">Dr. Research Team</span>
                  <span class="block text-sm text-white/70">University Medical Center</span>
                </div>
              </div>
            </div>
            <div class="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <div class="grid grid-cols-2 gap-4">
                <div class="text-center p-4 bg-white/10 rounded-xl">
                  <span class="block text-3xl font-bold">3</span>
                  <span class="text-sm text-white/70">New Biomarkers</span>
                </div>
                <div class="text-center p-4 bg-white/10 rounded-xl">
                  <span class="block text-3xl font-bold">85%</span>
                  <span class="text-sm text-white/70">Accuracy</span>
                </div>
                <div class="text-center p-4 bg-white/10 rounded-xl">
                  <span class="block text-3xl font-bold">50K+</span>
                  <span class="text-sm text-white/70">Cells Analyzed</span>
                </div>
                <div class="text-center p-4 bg-white/10 rounded-xl">
                  <span class="block text-3xl font-bold">Nature</span>
                  <span class="text-sm text-white/70">Published</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Use Case Categories -->
    <section class="section bg-nih-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="section-title">Research Applications</h2>
          <p class="section-subtitle mx-auto">
            See how different research domains leverage our platform
          </p>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="useCase in useCases" :key="useCase.title" class="card group">
            <div class="card-body">
              <div class="w-14 h-14 rounded-2xl mb-6 flex items-center justify-center" :style="{ backgroundColor: useCase.color + '15' }">
                <span class="text-2xl" v-html="useCase.icon"></span>
              </div>
              <h3 class="text-xl font-semibold text-nih-navy mb-3 group-hover:text-nih-blue-500 transition-colors">
                {{ useCase.title }}
              </h3>
              <p class="text-nih-gray-600 mb-4">
                {{ useCase.description }}
              </p>
              <ul class="space-y-2 mb-6">
                <li v-for="example in useCase.examples" :key="example" class="flex items-start gap-2 text-sm">
                  <svg class="w-4 h-4 text-nih-teal flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span class="text-nih-gray-600">{{ example }}</span>
                </li>
              </ul>
              <button class="text-nih-blue-500 font-medium text-sm flex items-center gap-2 hover:gap-3 transition-all">
                Learn more
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="section bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="section-title text-center mb-12">What Researchers Say</h2>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="testimonial in testimonials" :key="testimonial.name" class="bg-nih-gray-50 rounded-2xl p-6">
            <div class="flex gap-1 mb-4">
              <svg v-for="i in 5" :key="i" class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            </div>
            <p class="text-nih-gray-600 italic mb-6">"{{ testimonial.quote }}"</p>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-nih-blue-500 to-nih-teal flex items-center justify-center text-white font-semibold text-sm">
                {{ testimonial.initials }}
              </div>
              <div>
                <span class="font-semibold text-nih-navy text-sm">{{ testimonial.name }}</span>
                <span class="block text-xs text-nih-gray-500">{{ testimonial.role }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section bg-gradient-to-r from-nih-blue-50 to-nih-teal/10">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-2xl font-bold text-nih-navy mb-4">Have a Use Case to Share?</h2>
        <p class="text-nih-gray-600 mb-6">
          We'd love to hear how you're using Liver Workbench in your research. Contact us to be featured on this page.
        </p>
        <NuxtLink to="/outreach" class="btn-primary">
          Get in Touch
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Use Cases - Liver Workbench',
  meta: [
    { name: 'description', content: 'Discover how researchers are using Liver Workbench to advance liver science and clinical translation.' }
  ]
})

const useCases = [
  {
    title: 'Disease Mechanism Discovery',
    icon: '🔬',
    color: '#20558a',
    description: 'Uncover molecular pathways driving liver disease progression using integrated multi-omics analysis.',
    examples: [
      'NAFLD to NASH progression markers',
      'Fibrosis pathway identification',
      'Drug target discovery'
    ]
  },
  {
    title: 'Biomarker Development',
    icon: '🎯',
    color: '#007c91',
    description: 'Identify and validate diagnostic and prognostic biomarkers for liver diseases.',
    examples: [
      'Non-invasive diagnosis panels',
      'Treatment response prediction',
      'Disease staging markers'
    ]
  },
  {
    title: 'Drug Development',
    icon: '💊',
    color: '#a855f7',
    description: 'Accelerate pharmaceutical research with comprehensive preclinical and clinical data.',
    examples: [
      'Target validation studies',
      'Safety signal assessment',
      'Clinical trial design'
    ]
  },
  {
    title: 'Single-Cell Analysis',
    icon: '🧬',
    color: '#22c55e',
    description: 'Explore cellular heterogeneity and identify rare cell populations in liver tissue.',
    examples: [
      'Cell type annotation',
      'Gene expression profiling',
      'Cell-cell interaction mapping'
    ]
  },
  {
    title: 'Spatial Biology',
    icon: '🗺️',
    color: '#f97316',
    description: 'Understand tissue architecture and spatial organization of the liver.',
    examples: [
      'Lobule zonation patterns',
      'Immune infiltration mapping',
      'Tumor microenvironment'
    ]
  },
  {
    title: 'Clinical Research',
    icon: '🏥',
    color: '#ef4444',
    description: 'Translate basic research findings into clinical applications and patient care.',
    examples: [
      'Patient stratification',
      'Outcome prediction models',
      'Personalized medicine'
    ]
  }
]

const testimonials = [
  {
    name: 'Dr. Sarah Chen',
    initials: 'SC',
    role: 'Hepatology Researcher, Stanford',
    quote: 'The cell atlas has been invaluable for our NASH research. We identified a new hepatocyte subpopulation that we never would have found otherwise.'
  },
  {
    name: 'Dr. Michael Park',
    initials: 'MP',
    role: 'Computational Biologist, MIT',
    quote: 'The integrated data model makes cross-dataset analysis so much easier. What used to take weeks now takes hours.'
  },
  {
    name: 'Dr. Emily Rodriguez',
    initials: 'ER',
    role: 'Clinical Researcher, Mayo Clinic',
    quote: 'Being able to link molecular data to clinical outcomes has accelerated our biomarker validation studies significantly.'
  }
]
</script>
