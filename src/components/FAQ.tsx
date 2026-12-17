import { useState } from 'react'
import AppLink from './AppLink'
import { faqs, subscriptionFaqAnswer } from '../data/content'
import { useSaleActive } from '../hooks/useSale'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)
  const sale = useSaleActive()

  return (
    <section className="section" id="faq">
      <div className="wrap faq-wrap">
        <p className="kicker">FAQ</p>
        <h2>Before you pay.</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const open = openIndex === index
            const answer = faq.q === 'Is it a subscription?' ? subscriptionFaqAnswer(sale) : faq.a
            return (
              <div key={faq.q} className="faq-item">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-mark" aria-hidden="true">
                      {open ? '–' : '+'}
                    </span>
                  </button>
                </h3>
                {open && (
                  <div className="faq-answer">
                    <p>{answer}</p>
                    {faq.link && (
                      <p>
                        <AppLink href={faq.link.href} className="link-inline">
                          {faq.link.label}
                        </AppLink>
                      </p>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
