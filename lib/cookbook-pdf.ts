import { issueSignedToken, presignUrl } from '@vercel/blob'
import { ensurePublishedPlan, PDF_PATHNAME } from './publish-plan.js'

const LEGACY_PATHNAME = 'MEAL MATE OFFICIAL PLAN .pdf'

async function signPath(pathname: string) {
  const validUntil = Date.now() + 10 * 60 * 1000
  const token = await issueSignedToken({
    pathname,
    operations: ['get'],
    validUntil,
  })
  const { presignedUrl } = await presignUrl(token, {
    pathname,
    operation: 'get',
    validUntil,
  })
  return { downloadUrl: presignedUrl, expiresAt: validUntil }
}

export async function issueCookbookPdfUrl() {
  await ensurePublishedPlan()
  try {
    return await signPath(PDF_PATHNAME)
  } catch (error) {
    console.error('Primary cookbook PDF path could not be signed', error)
    return signPath(LEGACY_PATHNAME)
  }
}
