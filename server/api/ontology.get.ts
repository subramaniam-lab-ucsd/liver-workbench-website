import { readFileSync } from 'fs'
import { join } from 'path'

interface OntologyTerm {
    id: string
    name: string
    def?: string
    is_a?: string[]
    part_of?: string[]
    subset?: string[]
    synonym?: string[]
    xref?: string[]
}

interface GraphNode {
    id: string
    name: string
    definition?: string
    subset?: string[]
    group: number
}

interface GraphLink {
    source: string
    target: string
    type: 'is_a' | 'part_of'
}

interface GraphData {
    nodes: GraphNode[]
    links: GraphLink[]
    totalTerms: number
}

function parseOboFile(content: string): OntologyTerm[] {
    const terms: OntologyTerm[] = []
    const termBlocks = content.split(/\n\[Term\]\n/).slice(1) // Skip header

    for (const block of termBlocks) {
        const lines = block.split('\n')
        const term: OntologyTerm = {
            id: '',
            name: '',
            is_a: [],
            part_of: [],
            subset: [],
            synonym: [],
            xref: []
        }

        for (const line of lines) {
            if (line.startsWith('[')) break // Next section

            const colonIndex = line.indexOf(':')
            if (colonIndex === -1) continue

            const key = line.substring(0, colonIndex).trim()
            const value = line.substring(colonIndex + 1).trim()

            switch (key) {
                case 'id':
                    term.id = value
                    break
                case 'name':
                    term.name = value
                    break
                case 'def':
                    // Extract definition from quotes
                    const defMatch = value.match(/"([^"]*)"/)
                    if (defMatch) term.def = defMatch[1]
                    break
                case 'is_a':
                    // Extract parent ID (before the !)
                    const isaMatch = value.match(/^(\S+)/)
                    if (isaMatch) term.is_a!.push(isaMatch[1])
                    break
                case 'relationship':
                    // Extract relationship type and target
                    const relMatch = value.match(/^(\S+)\s+(\S+)/)
                    if (relMatch && relMatch[1] === 'part_of') {
                        term.part_of!.push(relMatch[2])
                    }
                    break
                case 'subset':
                    term.subset!.push(value)
                    break
                case 'synonym':
                    const synMatch = value.match(/"([^"]*)"/)
                    if (synMatch) term.synonym!.push(synMatch[1])
                    break
                case 'xref':
                    term.xref!.push(value.split(' ')[0])
                    break
            }
        }

        if (term.id && term.name) {
            terms.push(term)
        }
    }

    return terms
}

function buildGraphData(terms: OntologyTerm[], searchTerm?: string, maxNodes: number = 200): GraphData {
    // Filter terms if search is provided
    let filteredTerms = terms

    if (searchTerm && searchTerm.length > 0) {
        const search = searchTerm.toLowerCase()
        filteredTerms = terms.filter(t =>
            t.name.toLowerCase().includes(search) ||
            t.id.toLowerCase().includes(search) ||
            (t.def && t.def.toLowerCase().includes(search))
        )
    }

    // Get a subset focused on liver-related terms if no search
    if (!searchTerm) {
        const liverTerms = terms.filter(t =>
            t.name.toLowerCase().includes('liver') ||
            t.name.toLowerCase().includes('hepat') ||
            t.name.toLowerCase().includes('hepato') ||
            t.name.toLowerCase().includes('bile') ||
            t.name.toLowerCase().includes('gallbladder') ||
            t.subset?.includes('organ_slim')
        )
        filteredTerms = liverTerms.length > 0 ? liverTerms : terms.slice(0, maxNodes)
    }

    // Create ID to term map for quick lookup
    const termMap = new Map(terms.map(t => [t.id, t]))

    // Collect all nodes and their related nodes
    const nodeSet = new Set<string>()
    const links: GraphLink[] = []

    for (const term of filteredTerms.slice(0, maxNodes)) {
        nodeSet.add(term.id)

        // Add is_a relationships
        for (const parentId of term.is_a || []) {
            if (termMap.has(parentId)) {
                nodeSet.add(parentId)
                links.push({ source: term.id, target: parentId, type: 'is_a' })
            }
        }

        // Add part_of relationships
        for (const parentId of term.part_of || []) {
            if (termMap.has(parentId)) {
                nodeSet.add(parentId)
                links.push({ source: term.id, target: parentId, type: 'part_of' })
            }
        }
    }

    // Determine node groups based on subset
    const subsetGroups: Record<string, number> = {
        'organ_slim': 1,
        'uberon_slim': 2,
        'pheno_slim': 3,
        'efo_slim': 4,
        'vertebrate_core': 5
    }

    const nodes: GraphNode[] = []
    for (const id of nodeSet) {
        const term = termMap.get(id)
        if (term) {
            let group = 0
            for (const subset of term.subset || []) {
                if (subsetGroups[subset]) {
                    group = subsetGroups[subset]
                    break
                }
            }
            nodes.push({
                id: term.id,
                name: term.name,
                definition: term.def,
                subset: term.subset,
                group
            })
        }
    }

    return {
        nodes,
        links,
        totalTerms: terms.length
    }
}

export default defineEventHandler(async (event) => {
    const query = getQuery(event)
    const searchTerm = query.search as string | undefined
    const maxNodes = parseInt(query.maxNodes as string) || 200

    try {
        // Read the OBO file from the project root
        const oboPath = join(process.cwd(), 'uberon-basic.obo')
        const content = readFileSync(oboPath, 'utf-8')

        // Parse the OBO file
        const terms = parseOboFile(content)

        // Build graph data
        const graphData = buildGraphData(terms, searchTerm, maxNodes)

        return {
            success: true,
            data: graphData
        }
    } catch (error: any) {
        return {
            success: false,
            error: error.message || 'Failed to parse ontology file'
        }
    }
})
