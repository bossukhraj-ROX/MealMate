import { useEffect, useRef } from 'react'
import { CloseIcon, JumpIcon } from './Icons'
import { useStudio } from '../context/StudioContext'
import { TOUR_PATH } from '../lib/tour'

export default function WorldTourModal() {
  const { tourOpen, closeTour } = useStudio()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!tourOpen) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeTour()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [tourOpen, closeTour])

  if (!tourOpen) return null

  return (
    <div
      className="tour-modal is-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) closeTour()
      }}
    >
      <div className="tour-modal-chrome">
        <div className="tour-modal-copy">
          <p className="tour-modal-kicker">Give it a go</p>
          <h2 id="tour-modal-title">MealMate World Tour</h2>
        </div>
        <div className="tour-modal-tools">
          <a className="tour-modal-full" href={TOUR_PATH} target="_blank" rel="noopener noreferrer">
            Open full screen
            <JumpIcon />
          </a>
          <button
            ref={closeRef}
            className="tour-modal-close"
            type="button"
            aria-label="Close World Tour"
            onClick={closeTour}
          >
            <CloseIcon />
          </button>
        </div>
      </div>

      <div className="tour-phone-frame">
        <iframe
          className="tour-phone-iframe"
          src={TOUR_PATH}
          title="MealMate World Tour"
          allow="autoplay"
        />
      </div>
    </div>
  )
}
