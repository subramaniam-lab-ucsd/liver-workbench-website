<template>
  <footer class="bg-nih-navy text-white">
    <!-- Main Footer Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        <!-- Brand Column -->
        <div class="lg:col-span-1">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-nih-blue-400 to-nih-teal flex items-center justify-center">
              <IconLiver class="w-6 h-6 text-white" />
            </div>
            <span class="text-xl font-bold">Liver Workbench</span>
          </div>
          <p class="text-nih-gray-400 text-sm leading-relaxed mb-6">
            An NIH-funded research initiative providing comprehensive liver research resources, data visualization tools, and collaborative research infrastructure.
          </p>
          <div class="flex items-center gap-4">
            <a href="#" class="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <IconTwitter class="w-4 h-4" />
            </a>
            <a href="#" class="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <IconGitHub class="w-4 h-4" />
            </a>
            <a href="#" class="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <IconLinkedIn class="w-4 h-4" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-sm font-semibold uppercase tracking-wider text-nih-gray-300 mb-4">Quick Links</h4>
          <ul class="space-y-3">
            <li><NuxtLink to="/about" class="footer-link text-sm">About Us</NuxtLink></li>
            <li><NuxtLink to="/liver-map/anatomical" class="footer-link text-sm">Anatomical Map</NuxtLink></li>
            <li><NuxtLink to="/liver-map/cell" class="footer-link text-sm">Cell Map</NuxtLink></li>
            <li><NuxtLink to="/data-model" class="footer-link text-sm">Data Model</NuxtLink></li>
            <li><NuxtLink to="/diseases" class="footer-link text-sm">Diseases</NuxtLink></li>
          </ul>
        </div>

        <!-- Resources -->
        <div>
          <h4 class="text-sm font-semibold uppercase tracking-wider text-nih-gray-300 mb-4">Resources</h4>
          <ul class="space-y-3">
            <li><NuxtLink to="/datasets" class="footer-link text-sm">Datasets</NuxtLink></li>
            <li><a href="https://data.cfde.cloud" target="_blank" rel="noopener" class="footer-link text-sm flex items-center gap-1">Query Portal <IconExternalLink class="w-3 h-3" /></a></li>
            <li><NuxtLink to="/use-cases" class="footer-link text-sm">Use Cases</NuxtLink></li>
            <li><NuxtLink to="/outreach" class="footer-link text-sm">Outreach</NuxtLink></li>
            <li><a href="#" class="footer-link text-sm">API Documentation</a></li>
          </ul>
        </div>

        <!-- NIH Info -->
        <div>
          <h4 class="text-sm font-semibold uppercase tracking-wider text-nih-gray-300 mb-4">NIH Resources</h4>
          <ul class="space-y-3">
            <li><a href="https://www.nih.gov" target="_blank" rel="noopener" class="footer-link text-sm flex items-center gap-1">NIH Main Site <IconExternalLink class="w-3 h-3" /></a></li>
            <li><a href="https://commonfund.nih.gov" target="_blank" rel="noopener" class="footer-link text-sm flex items-center gap-1">NIH Common Fund <IconExternalLink class="w-3 h-3" /></a></li>
            <li><a href="https://www.nlm.nih.gov" target="_blank" rel="noopener" class="footer-link text-sm flex items-center gap-1">NLM <IconExternalLink class="w-3 h-3" /></a></li>
            <li><a href="https://www.ncbi.nlm.nih.gov" target="_blank" rel="noopener" class="footer-link text-sm flex items-center gap-1">NCBI <IconExternalLink class="w-3 h-3" /></a></li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <div class="flex items-center gap-6">
            <img src="https://www.nih.gov/sites/all/themes/nih/images/nih-logo-color.png" alt="NIH Logo" class="h-8 opacity-80" />
            <p class="text-sm text-nih-gray-400">
              Funded by the National Institutes of Health
            </p>
          </div>
          <div class="flex items-center gap-6 text-sm text-nih-gray-400">
            <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" class="hover:text-white transition-colors">Accessibility</a>
            <a href="#" class="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
        <div class="mt-4 pt-4 border-t border-white/5 text-center md:text-left">
          <p class="text-xs text-nih-gray-500">
            © {{ currentYear }} Liver Workbench. A project of the NIH Common Fund Data Ecosystem. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>
