import { Mail } from 'lucide-react'
import AppLink from '../../components/AppLink'
import LegalLayout, { LegalCard } from './LegalLayout'

export default function ContactPage() {
  return (
    <LegalLayout
      kicker="Contact"
      title="We’re here to help."
      description="Questions about a purchase, a download, or the 7-Day Student Meal Plan? Send a message and we’ll help as soon as we can."
    >
      <article className="legal-card legal-contact-hero">
        <Mail className="text-forest-600" size={22} aria-hidden="true" />
        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] text-forest-500">Support, without friction</p>
        <h2 className="mt-2 font-serif text-3xl text-forest-700">Email MealMate.</h2>
        <p>For questions about purchases, downloads, or the PDF itself.</p>
        <a className="legal-email" href="mailto:mealmatesupportmms@gmail.com">
          mealmatesupportmms@gmail.com
        </a>
        <p className="!mt-3 text-sm text-grey-green">We aim to respond as soon as we can.</p>
      </article>

      <LegalCard number="01" title="A purchase">
        <p>Tell us the email you used at Stripe checkout and what you need: a receipt, a download that did not arrive, or a question about the price.</p>
      </LegalCard>
      <LegalCard number="02" title="A download">
        <p>If the success page does not offer the PDF, email us from the same address you paid with. We will check the Stripe payment and send the file.</p>
      </LegalCard>
      <LegalCard number="03" title="A faulty file">
        <p>
          If the PDF will not open, or it is not the plan described on the site, say what went wrong. Your remedies are set out in the <AppLink href="/refund" className="link-inline">refund policy</AppLink>.
        </p>
      </LegalCard>
    </LegalLayout>
  )
}
