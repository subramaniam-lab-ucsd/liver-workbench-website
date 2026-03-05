<template>
  <div class="annotation-panel">
    <!-- No selection state -->
    <div v-if="!selectedPart" class="empty-state">
      <div class="empty-icon">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          <line x1="11" y1="8" x2="11" y2="14"/>
          <line x1="8" y1="11" x2="14" y2="11"/>
        </svg>
      </div>
      <h3 class="empty-title">Select a Region</h3>
      <p class="empty-description">
        Click on any part of the 3D liver model or select from the anatomical regions list to view detailed ontology information.
      </p>
    </div>

    <!-- Selected part details -->
    <div v-else class="detail-view">
      <!-- Header -->
      <div class="detail-header">
        <div class="detail-header-top">
          <div class="detail-color-bar" :style="{ backgroundColor: getRegionColor(selectedPart.id) }"></div>
          <div class="detail-header-content">
            <h3 class="detail-title">{{ selectedPart.name }}</h3>
            <div class="detail-uberon-badge">
              <span class="uberon-icon">🧬</span>
              <code class="uberon-id">{{ selectedPart.uberonId }}</code>
            </div>
          </div>
          <button class="close-btn" @click="$emit('close')" title="Close details">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Loading ontology data -->
      <div v-if="isLoadingOntology" class="ontology-loading">
        <div class="mini-spinner"></div>
        <span>Loading ontology data...</span>
      </div>

      <!-- Ontology content -->
      <div v-else-if="ontologyTerm" class="detail-sections">
        <!-- Definition -->
        <div class="detail-section" v-if="ontologyTerm.def">
          <h4 class="section-label">
            <span class="section-icon">📖</span>
            Definition
          </h4>
          <p class="section-text">{{ ontologyTerm.def }}</p>
        </div>

        <!-- Synonyms -->
        <div class="detail-section" v-if="ontologyTerm.synonyms && ontologyTerm.synonyms.length > 0">
          <h4 class="section-label">
            <span class="section-icon">🏷️</span>
            Synonyms
          </h4>
          <div class="tag-list">
            <span
              v-for="(syn, i) in ontologyTerm.synonyms.slice(0, 6)"
              :key="i"
              class="tag"
            >
              {{ syn }}
            </span>
            <span v-if="ontologyTerm.synonyms.length > 6" class="tag tag-more">
              +{{ ontologyTerm.synonyms.length - 6 }} more
            </span>
          </div>
        </div>

        <!-- Hierarchy -->
        <div class="detail-section">
          <h4 class="section-label">
            <span class="section-icon">🌿</span>
            Ontology Hierarchy
          </h4>
          <div class="hierarchy-tree">
            <div v-for="parent in ontologyTerm.isA" :key="parent" class="hierarchy-item parent">
              <span class="hierarchy-connector">↑</span>
              <span class="hierarchy-text">{{ cleanRelation(parent) }}</span>
            </div>
            <div class="hierarchy-item current">
              <span class="hierarchy-connector">●</span>
              <span class="hierarchy-text current-name">{{ ontologyTerm.name }}</span>
              <code class="hierarchy-id">{{ ontologyTerm.id }}</code>
            </div>
            <div v-for="part in ontologyTerm.partOf" :key="part" class="hierarchy-item child">
              <span class="hierarchy-connector">↳</span>
              <span class="hierarchy-label">part of</span>
              <span class="hierarchy-text">{{ cleanRelation(part) }}</span>
            </div>
          </div>
        </div>

        <!-- Cross-references -->
        <div class="detail-section" v-if="ontologyTerm.xrefs && ontologyTerm.xrefs.length > 0">
          <h4 class="section-label">
            <span class="section-icon">🔗</span>
            Cross-references
          </h4>
          <div class="xref-grid">
            <a
              v-for="(xref, i) in ontologyTerm.xrefs.slice(0, 12)"
              :key="i"
              :href="getXrefUrl(xref)"
              target="_blank"
              rel="noopener"
              class="xref-badge"
            >
              {{ xref.split(':')[0] }}
              <span class="xref-id">{{ xref.split(':').slice(1).join(':') }}</span>
            </a>
            <span v-if="ontologyTerm.xrefs.length > 12" class="xref-more">
              +{{ ontologyTerm.xrefs.length - 12 }} more
            </span>
          </div>
        </div>

        <!-- Subsets -->
        <div class="detail-section" v-if="ontologyTerm.subsets && ontologyTerm.subsets.length > 0">
          <h4 class="section-label">
            <span class="section-icon">📂</span>
            Subsets
          </h4>
          <div class="tag-list">
            <span
              v-for="(subset, i) in ontologyTerm.subsets"
              :key="i"
              class="tag subset-tag"
            >
              {{ subset.replace(/_/g, ' ') }}
            </span>
          </div>
        </div>

        <!-- External definitions -->
        <div class="detail-section" v-if="ontologyTerm.externalDefinitions && ontologyTerm.externalDefinitions.length > 0">
          <h4 class="section-label">
            <span class="section-icon">📚</span>
            External Definitions
          </h4>
          <div v-for="(extDef, i) in ontologyTerm.externalDefinitions" :key="i" class="ext-def">
            <p class="section-text">{{ extDef }}</p>
          </div>
        </div>

        <!-- Function notes -->
        <div class="detail-section" v-if="ontologyTerm.functionNotes && ontologyTerm.functionNotes.length > 0">
          <h4 class="section-label">
            <span class="section-icon">⚙️</span>
            Function
          </h4>
          <p v-for="(note, i) in ontologyTerm.functionNotes" :key="i" class="section-text">
            {{ note }}
          </p>
        </div>

        <!-- Taxon notes -->
        <div class="detail-section" v-if="ontologyTerm.taxonNotes && ontologyTerm.taxonNotes.length > 0">
          <h4 class="section-label">
            <span class="section-icon">🧪</span>
            Taxonomic Notes
          </h4>
          <p v-for="(note, i) in ontologyTerm.taxonNotes" :key="i" class="section-text taxon-note">
            {{ note }}
          </p>
        </div>

        <!-- Homology notes -->
        <div class="detail-section" v-if="ontologyTerm.homologyNotes && ontologyTerm.homologyNotes.length > 0">
          <h4 class="section-label">
            <span class="section-icon">🧬</span>
            Homology
          </h4>
          <p v-for="(note, i) in ontologyTerm.homologyNotes" :key="i" class="section-text homology-note">
            {{ note }}
          </p>
        </div>

        <!-- OBO link -->
        <div class="detail-section">
          <a
            :href="`https://www.ebi.ac.uk/ols4/ontologies/uberon/classes?obo_id=${encodeURIComponent(ontologyTerm.id)}`"
            target="_blank"
            rel="noopener"
            class="ols-link"
          >
            <span>View in OLS (Ontology Lookup Service)</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        </div>
      </div>

      <!-- No ontology data found -->
      <div v-else class="no-data">
        <p>No ontology data found for this region.</p>
        <p class="no-data-sub">The term <code>{{ selectedPart.uberonId }}</code> was not found in the loaded OBO file.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'

interface SelectedPartInfo {
  id: string
  name: string
  uberonId: string
  position: any
}

interface OboTerm {
  id: string
  name: string
  def?: string
  synonyms: string[]
  xrefs: string[]
  isA: string[]
  partOf: string[]
  subsets: string[]
  depictions: string[]
  externalDefinitions: string[]
  homologyNotes: string[]
  taxonNotes: string[]
  functionNotes: string[]
}

const props = defineProps<{
  selectedPart: SelectedPartInfo | null
  ontologyTerms: OboTerm[]
  regionColors: Record<string, string>
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const isLoadingOntology = ref(false)

const ontologyTerm = computed<OboTerm | null>(() => {
  if (!props.selectedPart) return null
  return props.ontologyTerms.find(t => t.id === props.selectedPart!.uberonId) || null
})

function getRegionColor(id: string): string {
  return props.regionColors[id] || '#4488ff'
}

function cleanRelation(rel: string): string {
  // Extract the name from "UBERON:XXXX ! name" format
  const match = rel.match(/!\s*(.+)$/)
  return match ? match[1] : rel
}

function getXrefUrl(xref: string): string {
  const [prefix, id] = xref.split(':')
  const prefixMap: Record<string, string> = {
    'FMA': `https://bioportal.bioontology.org/ontologies/FMA/?p=classes&conceptid=http%3A%2F%2Fpurl.org%2Fsig%2Font%2Ffma%2Ffma${id}`,
    'Wikipedia': `https://en.wikipedia.org/wiki/${id}`,
    'NCIT': `https://ncit.nci.nih.gov/ncitbrowser/ConceptReport.jsp?dictionary=NCI_Thesaurus&code=${id}`,
    'MESH': `https://meshb.nlm.nih.gov/record/ui?ui=${id}`,
    'MA': `https://www.informatics.jax.org/vocab/gxd/anatomy/MA:${id}`,
    'SCTID': `https://browser.ihtsdotools.org/?perspective=full&conceptId1=${id}`,
    'EMAPA': `https://www.informatics.jax.org/vocab/gxd/anatomy/EMAPA:${id}`,
  }
  return prefixMap[prefix] || `https://www.ebi.ac.uk/ols4/search?q=${encodeURIComponent(xref)}`
}
</script>

<style scoped>
.annotation-panel {
  height: 100%;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: rgba(32, 85, 138, 0.3) transparent;
}

/* Empty State */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px 24px;
  min-height: 300px;
}

.empty-icon {
  width: 72px;
  height: 72px;
  border-radius: 20px;
  background: linear-gradient(135deg, rgba(32, 85, 138, 0.1), rgba(0, 124, 145, 0.1));
  display: flex;
  align-items: center;
  justify-content: center;
  color: #20558a;
  margin-bottom: 20px;
  animation: pulse-soft 3s ease-in-out infinite;
}

@keyframes pulse-soft {
  0%, 100% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.05); opacity: 1; }
}

.empty-title {
  font-size: 18px;
  font-weight: 700;
  color: #0a1628;
  margin-bottom: 8px;
}

.empty-description {
  font-size: 13px;
  color: #6b7280;
  line-height: 1.6;
  max-width: 280px;
}

/* Detail View */
.detail-view {
  padding: 0;
}

.detail-header {
  position: sticky;
  top: 0;
  z-index: 2;
  background: white;
  border-bottom: 1px solid #e5e7eb;
}

.detail-header-top {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px 20px;
}

.detail-color-bar {
  width: 4px;
  height: 40px;
  border-radius: 2px;
  flex-shrink: 0;
  margin-top: 2px;
}

.detail-header-content {
  flex: 1;
  min-width: 0;
}

.detail-title {
  font-size: 17px;
  font-weight: 700;
  color: #0a1628;
  margin-bottom: 6px;
  line-height: 1.2;
}

.detail-uberon-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  background: linear-gradient(135deg, #eff6ff, #f0fdf4);
  border: 1px solid #dbeafe;
  border-radius: 6px;
}

.uberon-icon {
  font-size: 12px;
}

.uberon-id {
  font-size: 11px;
  font-weight: 600;
  color: #20558a;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
}

.close-btn {
  width: 28px;
  height: 28px;
  border: none;
  background: #f3f4f6;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.15s;
}

.close-btn:hover {
  background: #e5e7eb;
  color: #374151;
}

/* Loading */
.ontology-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 40px;
  color: #6b7280;
  font-size: 13px;
}

.mini-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid #e5e7eb;
  border-top-color: #20558a;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Detail Sections */
.detail-sections {
  padding: 8px 0;
}

.detail-section {
  padding: 12px 20px;
  border-bottom: 1px solid #f3f4f6;
}

.detail-section:last-child {
  border-bottom: none;
}

.section-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  font-weight: 700;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-bottom: 8px;
}

.section-icon {
  font-size: 13px;
}

.section-text {
  font-size: 13px;
  color: #374151;
  line-height: 1.65;
}

.taxon-note,
.homology-note {
  font-size: 12px;
  color: #4b5563;
  padding: 10px 12px;
  background: #f9fafb;
  border-radius: 8px;
  border-left: 3px solid #d1d5db;
  margin-bottom: 8px;
}

.homology-note {
  border-left-color: #7c3aed;
}

/* Tags */
.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag {
  display: inline-block;
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 500;
  color: #374151;
  background: #f3f4f6;
  border-radius: 100px;
  border: 1px solid #e5e7eb;
}

.tag-more {
  color: #6b7280;
  font-style: italic;
}

.subset-tag {
  background: #eff6ff;
  color: #1d4ed8;
  border-color: #dbeafe;
}

/* Hierarchy */
.hierarchy-tree {
  padding: 4px 0;
}

.hierarchy-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 0;
  font-size: 12px;
}

.hierarchy-connector {
  width: 18px;
  text-align: center;
  color: #9ca3af;
  font-size: 13px;
  flex-shrink: 0;
}

.hierarchy-text {
  color: #4b5563;
}

.hierarchy-text.current-name {
  color: #0a1628;
  font-weight: 700;
}

.hierarchy-label {
  font-size: 10px;
  color: #9ca3af;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.hierarchy-id {
  font-size: 10px;
  color: #9ca3af;
  font-family: monospace;
  margin-left: auto;
}

.hierarchy-item.current {
  background: linear-gradient(90deg, rgba(32, 85, 138, 0.05), transparent);
  border-radius: 6px;
  padding: 6px 8px;
  margin: 2px -8px;
}

/* Cross-references */
.xref-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.xref-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 600;
  color: #20558a;
  background: #eff6ff;
  border: 1px solid #dbeafe;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.15s;
}

.xref-badge:hover {
  background: #dbeafe;
  border-color: #93c5fd;
  transform: translateY(-1px);
}

.xref-id {
  font-weight: 400;
  color: #6b7280;
  font-family: monospace;
  font-size: 10px;
}

.xref-more {
  font-size: 11px;
  color: #9ca3af;
  padding: 3px 8px;
}

/* OLS Link */
.ols-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 10px 16px;
  background: linear-gradient(135deg, #eff6ff, #f0fdf4);
  border: 1px solid #dbeafe;
  border-radius: 10px;
  color: #20558a;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s;
}

.ols-link:hover {
  background: linear-gradient(135deg, #dbeafe, #dcfce7);
  border-color: #93c5fd;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(32, 85, 138, 0.15);
}

/* No Data */
.no-data {
  padding: 40px 24px;
  text-align: center;
  color: #6b7280;
  font-size: 13px;
}

.no-data-sub {
  margin-top: 8px;
  font-size: 11px;
  color: #9ca3af;
}

.no-data code {
  background: #f3f4f6;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 11px;
}

/* Ext Def */
.ext-def {
  padding: 8px 12px;
  background: #f9fafb;
  border-radius: 8px;
  margin-bottom: 6px;
  border-left: 3px solid #d1d5db;
}

.ext-def .section-text {
  font-size: 12px;
}
</style>
