import { useState } from 'react'
import AppLink from './AppLink'
import { faqs, subscriptionFaqAnswer } from '../data/content'
import { useSaleActive } from '../hooks/useSale'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const sale = useSaleActive()

  return (
    <section className="rx-faq" id="faq" aria-labelledby="faq-heading">
      <div className="rx-faq-panel">
        <div className="rx-faq-intro">
          <p className="rx-kicker">FAQ</p>
          <h2 className="rx-display rx-display-sm" id="faq-heading">Quick answers</h2>
          <p className="rx-lede">
            Still stuck? Email <a href="mailto:rroyalhq@gmail.com">rroyalhq@gmail.com</a> or visit <AppLink href="/support">Support</AppLink>.
          </p>
        </div>
        <div className="faq-list rx-faq-list">
          {faqs.map((faq, index) => {
            const open = openIndex === index
            const answer = faq.q === 'Is it a subscription?' ? subscriptionFaqAnswer(sale) : faq.a
            return (
              <article key={faq.q} className="faq-item">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span>{faq.q}</span>
                  <span className="faq-plus" aria-hidden="true">+</span>
                </button>
                <div className="faq-answer" hidden={!open}>
                  <p>{answer}</p>
                  {faq.link && (
                    <p>
                      <AppLink href={faq.link.href}>{faq.link.label}</AppLink>
                    </p>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
