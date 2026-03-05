import { readFileSync } from 'fs'
import { resolve } from 'path'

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

function parseOboForLiver(oboContent: string): OboTerm[] {
    // Liver-related UBERON IDs we want to extract
    const liverRelatedIds = new Set([
        'UBERON:0002107', // liver
        'UBERON:0001113', // lobe of liver
        'UBERON:0001114', // right lobe of liver
        'UBERON:0001115', // left lobe of liver
        'UBERON:0001116', // quadrate lobe of liver
        'UBERON:0001117', // caudate lobe of liver
        'UBERON:0001280', // liver parenchyma
        'UBERON:0001281', // hepatic sinusoid
        'UBERON:0001143', // hepatic vein
        'UBERON:0002017', // portal vein
        'UBERON:0004647', // liver lobule
        'UBERON:0006727', // liver left lateral lobe
        'UBERON:0006728', // liver left medial lobe
        'UBERON:0006729', // liver perisinusoidal space
        'UBERON:0001282', // lumen of hepatic sinusoid (portal triad)
        'UBERON:0015796', // liver blood vessel
        'UBERON:0008836', // liver bud
        'UBERON:0005172', // abdomen element
        'UBERON:0002423', // hepatobiliary system
        'UBERON:0001175', // hepatic artery
        'UBERON:0001279', // portal triad
        'UBERON:0009548', // hepatic acinus
        'UBERON:0004848', // bile duct  
        'UBERON:0001262', // wall of common bile duct
        'UBERON:0001152', // cystic duct
        'UBERON:0001174', // common hepatic duct
        'UBERON:0001153', // hepatic duct
        'UBERON:0001177', // common bile duct
        'UBERON:0001154', // vermiform appendix
        'UBERON:0001227', // biliary system
        'UBERON:0004058', // biliary tree
        'UBERON:0001173', // biliary bud
        'UBERON:0009706', // liver trabecula
        'UBERON:0015797', // liver reticuloendothelial system
        'UBERON:0015800', // liver blood vessel
        'UBERON:0016503', // liver stroma
        'UBERON:0035807', // liver lobule periportal region
        'UBERON:0035808', // liver lobule centrilobular region
        'UBERON:0035809', // liver lobule midzonal region
        'UBERON:0035810', // liver serosa
        'UBERON:0035811', // liver subserosa
        'UBERON:0005173', // right lobe parenchyma
        'UBERON:0005174', // left lobe parenchyma
        'UBERON:0004683', // liver papillary process
        'UBERON:0001277', // intestinal villus (gallbladder)
        'UBERON:0002110', // gallbladder
    ])

    const terms: OboTerm[] = []
    const blocks = oboContent.split('\n[Term]\n')

    for (const block of blocks) {
        const lines = block.split('\n')
        let id = ''
        let name = ''
        let def = ''
        const synonyms: string[] = []
        const xrefs: string[] = []
        const isA: string[] = []
        const partOf: string[] = []
        const subsets: string[] = []
        const depictions: string[] = []
        const externalDefinitions: string[] = []
        const homologyNotes: string[] = []
        const taxonNotes: string[] = []
        const functionNotes: string[] = []

        for (const line of lines) {
            if (line.startsWith('id: ')) id = line.substring(4).trim()
            else if (line.startsWith('name: ')) name = line.substring(6).trim()
            else if (line.startsWith('def: ')) {
                const match = line.match(/def: "([^"]*)"/)
                if (match) def = match[1]
            }
            else if (line.startsWith('synonym: ')) {
                const match = line.match(/synonym: "([^"]*)"/)
                if (match) synonyms.push(match[1])
            }
            else if (line.startsWith('xref: ')) xrefs.push(line.substring(6).trim())
            else if (line.startsWith('is_a: ')) isA.push(line.substring(6).trim())
            else if (line.startsWith('subset: ')) subsets.push(line.substring(8).trim())
            else if (line.includes('relationship: part_of')) {
                const match = line.match(/part_of\s+(UBERON:\d+)/)
                if (match) partOf.push(match[1])
            }
            else if (line.includes('property_value: depiction')) {
                const match = line.match(/"([^"]*)"/)
                if (match) depictions.push(match[1])
            }
            else if (line.includes('property_value: external_definition')) {
                const match = line.match(/"([^"]*)"/)
                if (match) externalDefinitions.push(match[1])
            }
            else if (line.includes('property_value: homology_notes')) {
                const match = line.match(/"([^"]*)"/)
                if (match) homologyNotes.push(match[1])
            }
            else if (line.includes('property_value: taxon_notes')) {
                const match = line.match(/"([^"]*)"/)
                if (match) taxonNotes.push(match[1])
            }
            else if (line.includes('property_value: function_notes')) {
                const match = line.match(/"([^"]*)"/)
                if (match) functionNotes.push(match[1])
            }
        }

        if (liverRelatedIds.has(id)) {
            terms.push({
                id,
                name,
                def,
                synonyms,
                xrefs,
                isA,
                partOf,
                subsets,
                depictions,
                externalDefinitions,
                homologyNotes,
                taxonNotes,
                functionNotes,
            })
        }
    }

    return terms
}

export default defineEventHandler(async () => {
    try {
        const oboPath = resolve(process.cwd(), 'uberon-basic.obo')
        const oboContent = readFileSync(oboPath, 'utf-8')
        const terms = parseOboForLiver(oboContent)
        return { terms }
    } catch (error: any) {
        throw createError({
            statusCode: 500,
            statusMessage: `Failed to parse OBO file: ${error.message}`,
        })
    }
})
