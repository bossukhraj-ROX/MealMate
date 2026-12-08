import type { VercelRequest, VercelResponse } from '@vercel/node'
import { list } from '@vercel/blob'

/**
 * Temporary preview helper. Lists public blob pathnames and URLs so the
 * existing meal-plan PDF can be downloaded and extended. Remove before merge.
 */
export default async function handler(_req: VercelRequest, res: VercelResponse) {
  const { blobs } = await list()
  return res.status(200).json(
    blobs.map((blob) => ({
      pathname: blob.pathname,
      url: blob.url,
      size: blob.size,
      contentType: blob.contentType,
    })),
  )
}
