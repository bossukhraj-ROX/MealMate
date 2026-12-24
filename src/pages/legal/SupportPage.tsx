import AppLink from '../../components/AppLink'

const helpCards = [
  {
    title: 'Purchase support',
    body: 'Help with a completed Stripe payment, a receipt, or the email used at checkout.',
  },
  {
    title: 'Download help',
    body: 'Assistance getting the 76-page cookbook PDF if the success page did not offer the file.',
  },
  {
    title: 'Opening the PDF',
    body: 'Guidance if the cookbook will not open on a phone, tablet, or laptop after download.',
  },
  {
    title: 'Order and refunds',
    body: 'Questions about a duplicate charge, a cancellation, or a faulty file under the refund policy.',
  },
]

const faqs = [
  {
    q: 'Where do I get the cookbook after paying?',
    a: 'After checkout you are taken straight to the download page. Save the PDF there. If the link expires, refresh that page to get a new one.',
  },
  {
    q: 'What if my download does not work?',
    a: 'Email rroyalhq@gmail.com with the email address you used at checkout and a short description of what happened. We will check the Stripe payment and send the file.',
  },
  {
    q: 'Will it work on my phone?',
    a: 'Yes. The cookbook is a PDF. It opens on a phone, tablet, or laptop.',
  },
  {
    q: 'Is it a subscription?',
    a: 'No. One payment of £3.99, and the PDF is yours to keep.',
  },
  {
    q: 'I accidentally paid twice.',
    a: 'Email us with the email address you used at checkout and we will look into it.',
  },
  {
    q: 'What is your refund policy?',
    a: 'See the refund policy. If the PDF does not open or is not the cookbook described on the site, email us and we will fix it or refund you.',
  },
]

export default function SupportPage() {
  return (
    <article className="sub-main">
      <section aria-labelledby="support-help-title">
        <h2 id="support-help-title">How we can help</h2>
        <div className="support-grid" style={{ marginTop: 16 }}>
          {helpCards.map((card, index) => (
            <article key={card.title} className="support-card">
              <span className="support-icon" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="support-faq-title" style={{ marginTop: 28 }}>
        <h2 id="support-faq-title">Frequently asked questions</h2>
        <div className="support-faq" style={{ marginTop: 16 }}>
          {faqs.map((item) => (
            <details key={item.q} className="support-faq-item">
              <summary>{item.q}</summary>
              <p>
                {item.q === 'What is your refund policy?' ? (
                  <>
                    See the <AppLink href="/refund">refund policy</AppLink>. If the PDF does not open or is not the cookbook described on the site, email us and we will fix it or refund you.
                  </>
                ) : item.q === 'What if my download does not work?' ? (
                  <>
                    Email{' '}
                    <a href="mailto:rroyalhq@gmail.com">rroyalhq@gmail.com</a>{' '}
                    with the email address you used at checkout and a short description of what happened. We will check the Stripe payment and send the file.
                  </>
                ) : (
                  item.a
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="support-policies-title" style={{ marginTop: 28 }}>
        <h2 id="support-policies-title">Policies</h2>
        <nav className="support-policy-links" aria-label="MealMate policies">
          <AppLink href="/refund">Refund policy</AppLink>
          <AppLink href="/privacy">Privacy policy</AppLink>
          <AppLink href="/terms">Terms of service</AppLink>
        </nav>
      </section>

      <section className="support-contact" style={{ marginTop: 28 }} aria-labelledby="support-contact-title">
        <p className="rx-kicker" style={{ color: 'rgba(255,255,255,0.5)' }}>Direct support</p>
        <h2 id="support-contact-title">Still need help?</h2>
        <p>
          If you could not find the answer above, email MealMate support and we will help as soon as we can. Include the email you used at Stripe checkout.
        </p>
        <a className="legal-email" href="mailto:rroyalhq@gmail.com">
          rroyalhq@gmail.com
        </a>
        <div className="support-contact-actions">
          <a className="btn-primary" href="mailto:rroyalhq@gmail.com">
            Email support
          </a>
          <AppLink href="/" className="btn-secondary">
            Back to home
          </AppLink>
        </div>
      </section>
    </article>
  )
}
