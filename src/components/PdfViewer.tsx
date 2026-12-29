import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import * as pdfjs from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl

export default function PdfViewer({ data }: { data: ArrayBuffer }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    const task = pdfjs.getDocument({ data: data.slice(0) })
    task.promise
      .then((doc) => {
        if (!cancelled) setPageCount(doc.numPages)
        return doc
      })
      .catch(() => {
        if (!cancelled) setError('The cookbook PDF could not be opened on this device.')
      })
    return () => {
      cancelled = true
      task.destroy()
    }
  }, [data])

  useEffect(() => {
    if (!pageCount) return
    let cancelled = false
    const canvas = canvasRef.current
    if (!canvas) return

    const task = pdfjs.getDocument({ data: data.slice(0) })
    task.promise
      .then(async (doc) => {
        const pdfPage = await doc.getPage(page)
        if (cancelled) return
        const viewport = pdfPage.getViewport({ scale: 1.35 })
        const context = canvas.getContext('2d')
        if (!context) return
        canvas.width = viewport.width
        canvas.height = viewport.height
        await pdfPage.render({ canvasContext: context, viewport, canvas }).promise
      })
      .catch(() => {
        if (!cancelled) setError('The cookbook PDF could not be opened on this device.')
      })

    return () => {
      cancelled = true
      task.destroy()
    }
  }, [data, page, pageCount])

  if (error) return <p className="cookbook-note">{error}</p>

  return (
    <div className="cookbook-pdf">
      <div className="cookbook-pdf-toolbar">
        <button type="button" className="btn-secondary" onClick={() => setPage((n) => Math.max(1, n - 1))} disabled={page <= 1}>
          <ChevronLeft size={16} />
          Previous
        </button>
        <p>
          Page {page}
          {pageCount ? ` of ${pageCount}` : ''}
        </p>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setPage((n) => Math.min(pageCount || n, n + 1))}
          disabled={!pageCount || page >= pageCount}
        >
          Next
          <ChevronRight size={16} />
        </button>
      </div>
      <canvas ref={canvasRef} className="cookbook-pdf-canvas" />
    </div>
  )
}
