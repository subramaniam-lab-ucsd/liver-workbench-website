<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-gradient bg-mesh py-16 lg:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-4xl md:text-5xl font-bold text-nih-navy mb-6">Outreach</h1>
        <p class="text-xl text-nih-gray-600 max-w-2xl leading-relaxed">
          Connect with the Liver Workbench community through events, workshops, publications, and collaborative opportunities.
        </p>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="section bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-12">
          <!-- Contact Form -->
          <div>
            <h2 class="text-2xl font-bold text-nih-navy mb-6">Get in Touch</h2>
            <p class="text-nih-gray-600 mb-8">
              Have questions about Liver Workbench? Want to collaborate? We'd love to hear from you.
            </p>
            
            <form class="space-y-6">
              <div class="grid md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-nih-gray-700 mb-2">First Name</label>
                  <input type="text" class="w-full px-4 py-3 border border-nih-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-nih-blue-500 focus:border-transparent transition-shadow" placeholder="John" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-nih-gray-700 mb-2">Last Name</label>
                  <input type="text" class="w-full px-4 py-3 border border-nih-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-nih-blue-500 focus:border-transparent transition-shadow" placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-nih-gray-700 mb-2">Email</label>
                <input type="email" class="w-full px-4 py-3 border border-nih-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-nih-blue-500 focus:border-transparent transition-shadow" placeholder="john.doe@institution.edu" />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-nih-gray-700 mb-2">Institution</label>
                <input type="text" class="w-full px-4 py-3 border border-nih-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-nih-blue-500 focus:border-transparent transition-shadow" placeholder="University Medical Center" />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-nih-gray-700 mb-2">Topic</label>
                <select class="w-full px-4 py-3 border border-nih-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-nih-blue-500 focus:border-transparent transition-shadow bg-white">
                  <option>General Inquiry</option>
                  <option>Data Access Request</option>
                  <option>Collaboration Opportunity</option>
                  <option>Technical Support</option>
                  <option>Press/Media</option>
                </select>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-nih-gray-700 mb-2">Message</label>
                <textarea rows="4" class="w-full px-4 py-3 border border-nih-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-nih-blue-500 focus:border-transparent transition-shadow resize-none" placeholder="How can we help you?"></textarea>
              </div>
              
              <button type="submit" class="btn-primary w-full">
                Send Message
              </button>
            </form>
          </div>
          
          <!-- Contact Info -->
          <div class="space-y-8">
            <div class="bg-nih-gray-50 rounded-2xl p-8">
              <h3 class="text-lg font-semibold text-nih-navy mb-6">Contact Information</h3>
              
              <div class="space-y-4">
                <div class="flex items-start gap-4">
                  <div class="w-10 h-10 rounded-lg bg-nih-blue-100 flex items-center justify-center flex-shrink-0">
                    <svg class="w-5 h-5 text-nih-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <div>
                    <span class="block text-sm text-nih-gray-500">Email</span>
                    <a href="mailto:contact@liverworkbench.org" class="text-nih-blue-500 hover:underline">contact@liverworkbench.org</a>
                  </div>
                </div>
                
                <div class="flex items-start gap-4">
                  <div class="w-10 h-10 rounded-lg bg-nih-teal/20 flex items-center justify-center flex-shrink-0">
                    <svg class="w-5 h-5 text-nih-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                  </div>
                  <div>
                    <span class="block text-sm text-nih-gray-500">Address</span>
                    <span class="text-nih-gray-700">National Institutes of Health<br/>Bethesda, MD 20892</span>
                  </div>
                </div>
                
                <div class="flex items-start gap-4">
                  <div class="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <IconGitHub class="w-5 h-5 text-purple-500" />
                  </div>
                  <div>
                    <span class="block text-sm text-nih-gray-500">GitHub</span>
                    <a href="#" class="text-nih-blue-500 hover:underline">github.com/liver-workbench</a>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Newsletter -->
            <div class="bg-gradient-to-br from-nih-navy to-nih-blue-500 rounded-2xl p-8 text-white">
              <h3 class="text-lg font-semibold mb-2">Stay Updated</h3>
              <p class="text-white/80 text-sm mb-6">Subscribe to our newsletter for updates on new datasets, features, and events.</p>
              <div class="flex gap-2">
                <input type="email" placeholder="Enter your email" class="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-colors" />
                <button class="px-6 py-2 bg-white text-nih-navy font-semibold rounded-lg hover:bg-white/90 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Upcoming Events -->
    <section class="section bg-nih-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="section-title text-center mb-12">Upcoming Events</h2>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="event in events" :key="event.title" class="card group">
            <div class="card-body">
              <div class="flex items-start gap-4 mb-4">
                <div class="bg-nih-blue-500 text-white rounded-xl p-3 text-center min-w-[60px]">
                  <span class="block text-2xl font-bold">{{ event.day }}</span>
                  <span class="block text-xs uppercase">{{ event.month }}</span>
                </div>
                <div>
                  <span :class="[
                    'inline-block px-2 py-0.5 rounded text-xs font-medium mb-2',
                    event.type === 'Workshop' ? 'bg-green-100 text-green-600' :
                    event.type === 'Webinar' ? 'bg-blue-100 text-blue-600' :
                    'bg-purple-100 text-purple-600'
                  ]">
                    {{ event.type }}
                  </span>
                  <h3 class="font-semibold text-nih-navy group-hover:text-nih-blue-500 transition-colors">
                    {{ event.title }}
                  </h3>
                </div>
              </div>
              <p class="text-sm text-nih-gray-600 mb-4">{{ event.description }}</p>
              <div class="flex items-center gap-4 text-sm text-nih-gray-500">
                <span class="flex items-center gap-1">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  {{ event.time }}
                </span>
                <span class="flex items-center gap-1">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  {{ event.location }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Publications -->
    <section class="section bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="section-title text-center mb-4">Publications</h2>
        <p class="section-subtitle text-center mx-auto mb-12">
          Recent publications using Liver Workbench data and tools
        </p>
        
        <div class="space-y-4">
          <div v-for="pub in publications" :key="pub.title" class="bg-nih-gray-50 rounded-xl p-6 hover:bg-nih-blue-50/50 transition-colors">
            <div class="flex flex-col lg:flex-row lg:items-center gap-4">
              <div class="flex-1">
                <h3 class="font-semibold text-nih-navy mb-2">{{ pub.title }}</h3>
                <p class="text-sm text-nih-gray-600 mb-2">{{ pub.authors }}</p>
                <p class="text-sm text-nih-gray-500">
                  <span class="font-medium text-nih-teal">{{ pub.journal }}</span> • {{ pub.year }} • {{ pub.citation }}
                </p>
              </div>
              <a :href="pub.link" target="_blank" rel="noopener" class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-nih-blue-500 border border-nih-blue-500 rounded-lg hover:bg-nih-blue-50 transition-colors whitespace-nowrap">
                View Paper
                <IconExternalLink class="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Resources -->
    <section class="section bg-gradient-to-r from-nih-blue-50 to-nih-teal/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="section-title text-center mb-12">Resources & Materials</h2>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
            <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-nih-blue-100 flex items-center justify-center">
              <svg class="w-8 h-8 text-nih-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
            </div>
            <h3 class="font-semibold text-nih-navy mb-2">Documentation</h3>
            <p class="text-sm text-nih-gray-600">Comprehensive guides and API docs</p>
          </div>
          
          <div class="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
            <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-nih-teal/20 flex items-center justify-center">
              <svg class="w-8 h-8 text-nih-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
              </svg>
            </div>
            <h3 class="font-semibold text-nih-navy mb-2">Video Tutorials</h3>
            <p class="text-sm text-nih-gray-600">Step-by-step video guides</p>
          </div>
          
          <div class="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
            <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-purple-100 flex items-center justify-center">
              <svg class="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"/>
              </svg>
            </div>
            <h3 class="font-semibold text-nih-navy mb-2">Downloads</h3>
            <p class="text-sm text-nih-gray-600">Slides, posters, and media</p>
          </div>
          
          <div class="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
            <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-green-100 flex items-center justify-center">
              <svg class="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="font-semibold text-nih-navy mb-2">FAQ</h3>
            <p class="text-sm text-nih-gray-600">Common questions answered</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Outreach - Liver Workbench',
  meta: [
    { name: 'description', content: 'Connect with the Liver Workbench community through events, workshops, publications, and collaborative opportunities.' }
  ]
})

const events = [
  {
    day: '15',
    month: 'Feb',
    type: 'Workshop',
    title: 'Introduction to Liver Workbench',
    description: 'Hands-on workshop covering data access, visualization tools, and basic analysis workflows.',
    time: '10:00 AM EST',
    location: 'Virtual'
  },
  {
    day: '28',
    month: 'Feb',
    type: 'Webinar',
    title: 'Single-Cell Analysis Best Practices',
    description: 'Learn optimal approaches for analyzing single-cell liver data using our atlas resources.',
    time: '2:00 PM EST',
    location: 'Virtual'
  },
  {
    day: '10',
    month: 'Mar',
    type: 'Conference',
    title: 'AASLD Symposium',
    description: 'Join us at our booth and presentation on liver data resources at AASLD 2025.',
    time: 'All Day',
    location: 'Boston, MA'
  }
]

const publications = [
  {
    title: 'A comprehensive single-cell atlas of the adult human liver',
    authors: 'Smith J, Chen M, Johnson S, et al.',
    journal: 'Nature',
    year: '2024',
    citation: 'doi: 10.1038/xxxxx',
    link: '#'
  },
  {
    title: 'Spatial transcriptomics reveals hepatic zonation patterns in NAFLD progression',
    authors: 'Park M, Rodriguez E, Williams R, et al.',
    journal: 'Cell',
    year: '2024',
    citation: 'doi: 10.1016/xxxxx',
    link: '#'
  },
  {
    title: 'Machine learning identifies novel biomarkers for early NASH detection',
    authors: 'Chen S, Kumar A, Thompson B, et al.',
    journal: 'Hepatology',
    year: '2024',
    citation: 'doi: 10.1002/xxxxx',
    link: '#'
  }
]
</script>
