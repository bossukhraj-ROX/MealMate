import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import AppLink from './AppLink'
import { faqs, subscriptionFaqAnswer } from '../data/content'
import { useSaleActive } from '../hooks/useSale'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const sale = useSaleActive()

  return (
    <section id="faq" className="px-6 py-14 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="section-label text-center">FAQ</p>
        <h2 className="section-heading text-center">Quick answers</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((faq, index) => {
            const open = openIndex === index
            const answer = faq.q === 'Is it a subscription?' ? subscriptionFaqAnswer(sale) : faq.a
            return (
              <div key={faq.q} className="glass-panel overflow-hidden rounded-2xl">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-serif text-lg font-semibold text-forest-700">{faq.q}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest-50 text-forest-500">
                      {open ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                </h3>
                {open && (
                  <div className="px-5 pb-4 text-sm leading-relaxed text-grey-green">
                    <p>{answer}</p>
                    {faq.link && (
                      <p className="mt-2">
                        <AppLink href={faq.link.href} className="link-inline text-sm">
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
