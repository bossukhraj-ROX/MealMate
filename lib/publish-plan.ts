import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { get, put } from '@vercel/blob'

/** Path the download route has always signed. */
export const PDF_PATHNAME = 'MEALMATE PLAN.pdf'

/**
 * The file currently stored for buyers. The signed path above does not match
 * it, so the updated plan is written to both names.
 */
const LEGACY_PATHNAME = 'MEAL MATE OFFICIAL PLAN .pdf'
const VERSION_PATH = 'mealmate-plan.version'
const PLAN_VERSION = 'world-kitchen-2026-1'

async function readBundledPlan(): Promise<Buffer> {
  const here = path.dirname(fileURLToPath(import.meta.url))
  const candidates = [
    path.join(process.cwd(), 'pdf', 'mealmate-plan.pdf'),
    path.join(here, '..', 'pdf', 'mealmate-plan.pdf'),
  ]
  const missed: string[] = []
  for (const candidate of candidates) {
    try {
      return await readFile(candidate)
    } catch {
      missed.push(candidate)
    }
  }
  throw new Error(`Bundled meal plan PDF was not found. Tried ${missed.join(', ')}`)
}

/**
 * The plan is a static Blob file. Production publishes the bundled PDF the
 * first time a paid download runs after a new version, then keeps signing the
 * same path. Preview deployments do not write to the store.
 */
export async function ensurePublishedPlan(): Promise<void> {
  if (process.env.VERCEL_ENV !== 'production') return

  try {
    const current = await get(VERSION_PATH, { access: 'public', useCache: false })
    if (current?.statusCode === 200 && current.stream) {
      const text = await new Response(current.stream).text()
      if (text.trim() === PLAN_VERSION) return
    }

    const bytes = await readBundledPlan()
    const pdf = {
      access: 'public' as const,
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/pdf',
    }
    await Promise.all([
      put(PDF_PATHNAME, bytes, pdf),
      put(LEGACY_PATHNAME, bytes, pdf),
    ])
    await put(VERSION_PATH, PLAN_VERSION, {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'text/plain',
    })
  } catch (error) {
    console.error('Could not publish the updated meal plan to Blob', error)
  }
}
