export default function HowItWorks() {
  return (
    <section className="rx-steps" id="how-it-works" aria-labelledby="steps-title">
      <div className="rx-steps-head">
        <p className="rx-kicker">Instant digital delivery</p>
        <h2 className="rx-display" id="steps-title">From checkout to the kitchen in seconds.</h2>
        <p className="rx-lede">Three simple steps. No account, no subscription — just pay once and download the cookbook.</p>
      </div>
      <ol className="rx-steps-grid">
        <li className="rx-step">
          <div className="rx-step-top"><span className="rx-step-num">01</span><span className="rx-step-line" aria-hidden="true" /></div>
          <h3>Instant PDF download</h3>
          <p>Pay once and the 76-page cookbook opens on your phone, tablet, or laptop straight after checkout.</p>
        </li>
        <li className="rx-step">
          <div className="rx-step-top"><span className="rx-step-num">02</span><span className="rx-step-line" aria-hidden="true" /></div>
          <h3>Budget-friendly everyday meals</h3>
          <p>Twenty cuisines written for a UK supermarket shop, with mains that land around £1–£2 a serving.</p>
        </li>
        <li className="rx-step">
          <div className="rx-step-top"><span className="rx-step-num">03</span></div>
          <h3>Lifetime access</h3>
          <p>One payment of £3.99. No account, no renewal, and the PDF stays yours to keep and cook from.</p>
        </li>
      </ol>
    </section>
  )
}
