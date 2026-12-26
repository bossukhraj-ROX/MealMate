import { useStudio } from '../context/StudioContext'

export default function WorldTourSection() {
  const { openTour } = useStudio()

  return (
    <section className="world-tour-section" id="try" aria-labelledby="world-tour-title">
      <div className="world-tour-panel">
        <div className="world-tour-copy">
          <p className="rx-kicker">Give it a go</p>
          <h2 className="rx-display rx-display-sm" id="world-tour-title">
            Try the World Tour
          </h2>
          <p className="rx-lede">
            Tap a dinner problem, pick five cuisines, and see a week of meals sorted — a short, phone-first taste of MealMate, with sound.
          </p>
          <div className="world-tour-actions">
            <button className="world-tour-launch" type="button" onClick={openTour}>
              Give it a go
            </button>
            <a className="world-tour-full" href="/tour/">
              Open full screen
            </a>
          </div>
        </div>

        <button className="world-tour-phone" type="button" onClick={openTour} aria-label="Play the MealMate World Tour">
          <span className="world-tour-phone-notch" aria-hidden="true" />
          <span className="world-tour-phone-screen">
            <span className="world-tour-phone-kicker">MealMate</span>
            <span className="world-tour-phone-title">Discover the world through food.</span>
            <span className="world-tour-phone-play">Play with sound</span>
          </span>
        </button>
      </div>
    </section>
  )
}
