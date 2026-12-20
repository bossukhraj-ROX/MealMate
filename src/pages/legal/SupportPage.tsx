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
    a: 'Email mealmatesupportmms@gmail.com with the email address you used at checkout and a short description of what happened. We will check the Stripe payment and send the file.',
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
    <article className="support-sheet px-4 pb-28 pt-10 lg:px-6 lg:pb-20 lg:pt-44">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-500">Support</p>
        <h1 className="mt-3 text-balance font-serif text-4xl font-bold text-forest-700 sm:text-5xl">
          Support Centre
        </h1>
        <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-grey-green">
          Need help with a purchase, an instant download, or a question about MealMate? Start here, then email us if you still need a hand.
        </p>

        <section className="mt-10" aria-labelledby="support-help-title">
          <h2 id="support-help-title" className="font-serif text-2xl font-bold text-forest-700">
            How we can help
          </h2>
          <div className="support-grid mt-5">
            {helpCards.map((card) => (
              <article key={card.title} className="legal-card">
                <h3 className="font-serif text-xl font-bold text-forest-700">{card.title}</h3>
                <p className="mt-2">{card.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="support-faq-title">
          <h2 id="support-faq-title" className="font-serif text-2xl font-bold text-forest-700">
            Frequently asked questions
          </h2>
          <div className="support-faq mt-5">
            {faqs.map((item) => (
              <details key={item.q} className="support-faq-item">
                <summary>{item.q}</summary>
                <p>
                  {item.q === 'What is your refund policy?' ? (
                    <>
                      See the <AppLink href="/refund" className="link-inline">refund policy</AppLink>. If the PDF does not open or is not the cookbook described on the site, email us and we will fix it or refund you.
                    </>
                  ) : item.q === 'What if my download does not work?' ? (
                    <>
                      Email{' '}
                      <a className="link-inline" href="mailto:mealmatesupportmms@gmail.com">
                        mealmatesupportmms@gmail.com
                      </a>{' '}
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

        <section className="mt-12" aria-labelledby="support-policies-title">
          <h2 id="support-policies-title" className="font-serif text-2xl font-bold text-forest-700">
            Policies
          </h2>
          <nav className="support-policy-links mt-4" aria-label="MealMate policies">
            <AppLink href="/refund" className="link-inline">Refund policy</AppLink>
            <AppLink href="/privacy" className="link-inline">Privacy policy</AppLink>
            <AppLink href="/terms" className="link-inline">Terms of service</AppLink>
          </nav>
        </section>

        <section className="legal-card support-contact mt-12" aria-labelledby="support-contact-title">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest-500">Direct support</p>
          <h2 id="support-contact-title" className="mt-2 font-serif text-3xl text-forest-700">
            Still need help?
          </h2>
          <p className="mt-3">
            If you could not find the answer above, email MealMate support and we will help as soon as we can. Include the email you used at Stripe checkout.
          </p>
          <a className="legal-email" href="mailto:mealmatesupportmms@gmail.com">
            mealmatesupportmms@gmail.com
          </a>
          <div className="support-contact-actions">
            <a className="btn-primary" href="mailto:mealmatesupportmms@gmail.com">
              Email support
            </a>
            <AppLink href="/" className="btn-secondary">
              Back to home
            </AppLink>
          </div>
        </section>
      </div>
    </article>
  )
}
