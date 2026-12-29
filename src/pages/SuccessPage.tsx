import { useState, useEffect, useCallback } from 'react'
import { Download, ArrowRight, CheckCircle2, AlertCircle, Loader2, Home } from 'lucide-react'
import { cookbookPath, unlockWithSession } from '../lib/unlock'

type Status = 'loading' | 'success' | 'error'

type ErrorReason = 'missing' | 'invalid' | 'unpaid' | 'expired' | 'server'

const errorMessages: Record<ErrorReason, string> = {
  missing: "We couldn't find your payment details. Please use the link from your email receipt or return to the home page to start again.",
  invalid: 'Your payment session could not be verified. Please check your email for a receipt or try again.',
  unpaid: 'Your payment has not been completed yet. Please complete your purchase to download the cookbook.',
  expired: 'Your download link has expired. Please refresh the page to get a new one, or return to the home page to start again.',
  server: 'Something went wrong on our end. Please try again in a moment, or return to the home page.',
}

export default function SuccessPage() {
  const [status, setStatus] = useState<Status>('loading')
  const [errorReason, setErrorReason] = useState<ErrorReason>('server')
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)

  const verifyAndFetch = useCallback(async () => {
    const params = new URLSearchParams(window.location.search)
    const sessionId = params.get('session_id')

    if (!sessionId) {
      setStatus('error')
      setErrorReason('missing')
      return
    }

    try {
      const [downloadResult, unlockResult] = await Promise.allSettled([
        fetch('/api/download', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId }),
        }),
        unlockWithSession(sessionId),
      ])

      if (unlockResult.status === 'fulfilled') {
        window.location.replace(cookbookPath(unlockResult.value.token))
        return
      }

      if (downloadResult.status !== 'fulfilled') {
        setErrorReason('server')
        setStatus('error')
        return
      }

      const response = downloadResult.value
      if (!response.ok) {
        if (response.status === 402) {
          setErrorReason('unpaid')
        } else if (response.status === 404) {
          setErrorReason('invalid')
        } else if (response.status === 410) {
          setErrorReason('expired')
        } else {
          setErrorReason('server')
        }
        setStatus('error')
        return
      }

      const data = await response.json()
      setDownloadUrl(data.downloadUrl)
      setStatus('success')
    } catch {
      setErrorReason('server')
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    verifyAndFetch()
  }, [verifyAndFetch])

  const goHome = () => {
    window.location.href = '/'
  }

  return (
    <div className="sub-main">
      <div className="success-panel">
        {status === 'loading' && (
          <>
            <Loader2 size={48} className="animate-spin" style={{ margin: '0 auto 16px', color: 'var(--forest)' }} />
            <h1>Verifying your payment...</h1>
            <p>We're confirming everything with Stripe. This only takes a moment.</p>
          </>
        )}

        {status === 'success' && (
          <>
            <CheckCircle2 size={48} style={{ margin: '0 auto 16px', color: 'var(--forest)' }} />
            <h1>Payment successful</h1>
            <p>Your MealMate cookbook is ready: 20 cuisines, 40 main recipes, breakfasts, a planner and shopping lists.</p>
            {downloadUrl && (
              <a href={downloadUrl} download="MEALMATE-Cookbook.pdf" className="btn-primary" style={{ marginTop: 18 }}>
                Download your MealMate plan
                <Download size={20} />
              </a>
            )}
            <p className="success-note">
              Your download link is valid for 10 minutes. If it expires, just refresh this page to get a new one.
            </p>
            <button onClick={goHome} className="btn-secondary" style={{ marginTop: 16 }}>
              <Home size={16} />
              Back to home
            </button>
          </>
        )}

        {status === 'error' && (
          <>
            <AlertCircle size={48} style={{ margin: '0 auto 16px', color: '#dc2626' }} />
            <h1>Something went wrong</h1>
            <p>{errorMessages[errorReason]}</p>
            <div className="support-contact-actions" style={{ justifyContent: 'center' }}>
              <button onClick={verifyAndFetch} className="btn-primary">
                Try again
                <ArrowRight size={18} />
              </button>
              <button onClick={goHome} className="btn-secondary">
                Back to home
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
