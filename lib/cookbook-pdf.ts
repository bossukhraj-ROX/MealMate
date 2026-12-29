import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { get } from '@vercel/blob'
import { ensurePublishedPlan, PDF_PATHNAME } from './publish-plan.js'

async function readBundledPlan(): Promise<Buffer> {
  const here = path.dirname(fileURLToPath(import.meta.url))
  const candidates = [
    path.join(process.cwd(), 'pdf', 'mealmate-plan.pdf'),
    path.join(here, '..', 'pdf', 'mealmate-plan.pdf'),
  ]
  for (const candidate of candidates) {
    try {
      return await readFile(candidate)
    } catch {
      // Try the next known location.
    }
  }
  throw new Error('Bundled meal plan PDF was not found')
}

export async function readCookbookPdf(): Promise<Buffer> {
  await ensurePublishedPlan()
  try {
    const stored = await get(PDF_PATHNAME, { access: 'public', useCache: false })
    if (stored?.statusCode === 200 && stored.stream) {
      return Buffer.from(await new Response(stored.stream).arrayBuffer())
    }
  } catch (error) {
    console.error('Could not read the published cookbook PDF from Blob', error)
  }
  return readBundledPlan()
}
