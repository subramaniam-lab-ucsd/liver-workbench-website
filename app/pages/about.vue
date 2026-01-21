<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-gradient bg-mesh py-16 lg:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl">
          <h1 class="text-4xl md:text-5xl font-bold text-nih-navy mb-6">About Liver Workbench</h1>
          <p class="text-xl text-nih-gray-600 leading-relaxed">
            Advancing liver research through comprehensive data integration, visualization tools, and collaborative infrastructure.
          </p>
        </div>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="section bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span class="inline-block px-3 py-1 bg-nih-blue-50 text-nih-blue-500 rounded-full text-sm font-semibold mb-4">Our Mission</span>
            <h2 class="text-3xl font-bold text-nih-navy mb-6">Empowering Liver Research Worldwide</h2>
            <p class="text-nih-gray-600 leading-relaxed mb-6">
              The Liver Workbench is an NIH-funded initiative designed to accelerate discoveries in hepatology by providing researchers with integrated access to comprehensive liver data, visualization tools, and analytical resources.
            </p>
            <p class="text-nih-gray-600 leading-relaxed mb-6">
              Our platform bridges the gap between disparate data sources, enabling seamless exploration of anatomical, cellular, and disease-related information in a unified environment.
            </p>
            <p class="text-nih-gray-600 leading-relaxed">
              As part of the NIH Common Fund Data Ecosystem (CFDE), we are committed to FAIR data principles—ensuring that all research data is Findable, Accessible, Interoperable, and Reusable.
            </p>
          </div>
          <div class="bg-gradient-to-br from-nih-blue-50 to-nih-teal/10 rounded-3xl p-8 lg:p-12">
            <div class="space-y-6">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-nih-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold text-nih-navy mb-1">Open Science</h3>
                  <p class="text-sm text-nih-gray-600">Promoting transparency and reproducibility in liver research</p>
                </div>
              </div>
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-nih-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold text-nih-navy mb-1">Collaboration</h3>
                  <p class="text-sm text-nih-gray-600">Connecting researchers across institutions and disciplines</p>
                </div>
              </div>
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-nih-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold text-nih-navy mb-1">Innovation</h3>
                  <p class="text-sm text-nih-gray-600">Leveraging cutting-edge technology for data visualization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="section bg-nih-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="section-title">Our Team</h2>
          <p class="section-subtitle mx-auto">
            A multidisciplinary team of researchers, developers, and data scientists
          </p>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="member in team" :key="member.name" class="card">
            <div class="card-body text-center">
              <div class="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-nih-blue-100 to-nih-teal/20 flex items-center justify-center">
                <span class="text-2xl font-bold text-nih-blue-500">{{ member.initials }}</span>
              </div>
              <h3 class="font-semibold text-nih-navy">{{ member.name }}</h3>
              <p class="text-sm text-nih-gray-500 mb-2">{{ member.role }}</p>
              <p class="text-xs text-nih-gray-400">{{ member.institution }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Funding Section -->
    <section class="section bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-gradient-to-r from-nih-blue-50 to-nih-teal/10 rounded-3xl p-8 lg:p-12">
          <div class="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 class="text-2xl font-bold text-nih-navy mb-4">Funding & Support</h2>
              <p class="text-nih-gray-600 leading-relaxed mb-6">
                The Liver Workbench is funded by the National Institutes of Health (NIH) as part of the Common Fund Data Ecosystem initiative. This support enables us to develop and maintain critical infrastructure for the liver research community.
              </p>
              <div class="flex items-center gap-4">
                <div class="px-4 py-2 bg-white rounded-lg shadow-sm">
                  <span class="text-xs text-nih-gray-500">Grant Number</span>
                  <span class="block font-mono font-semibold text-nih-navy">OT2-OD-XXXXXX</span>
                </div>
                <div class="px-4 py-2 bg-white rounded-lg shadow-sm">
                  <span class="text-xs text-nih-gray-500">Program</span>
                  <span class="block font-semibold text-nih-navy">NIH Common Fund</span>
                </div>
              </div>
            </div>
            <div class="flex justify-center">
              <div class="bg-white rounded-2xl shadow-lg p-8 inline-flex items-center gap-6">
                <div class="w-16 h-16 bg-nih-blue-500 rounded-xl flex items-center justify-center">
                  <span class="text-white font-bold text-xl">NIH</span>
                </div>
                <div>
                  <span class="block font-semibold text-nih-navy">National Institutes of Health</span>
                  <span class="text-sm text-nih-gray-500">Common Fund Data Ecosystem</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'About - Liver Workbench',
  meta: [
    { name: 'description', content: 'Learn about the Liver Workbench initiative, our mission, team, and NIH funding support.' }
  ]
})

const team = [
  { name: 'Dr. Jane Smith', initials: 'JS', role: 'Principal Investigator', institution: 'University Medical Center' },
  { name: 'Dr. Michael Chen', initials: 'MC', role: 'Co-Investigator', institution: 'Research Institute' },
  { name: 'Dr. Sarah Johnson', initials: 'SJ', role: 'Data Scientist Lead', institution: 'Data Science Division' },
  { name: 'Dr. Robert Williams', initials: 'RW', role: 'Software Architect', institution: 'Technology Center' }
]
</script>
