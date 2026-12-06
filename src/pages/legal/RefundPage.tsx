import AppLink from '../../components/AppLink'
import LegalLayout, { LegalCard } from './LegalLayout'

export default function RefundPage() {
  return (
    <LegalLayout
      kicker="Refunds"
      title="Refund Policy"
      description="You can change your mind within 14 days unless you have expressly agreed to an instant download and acknowledged that you lose that right. A faulty PDF is a separate question."
    >
      <LegalCard number="01" title="In short">
        <p>
          The 7-Day Student Meal Plan is a digital download, not a physical product. You normally have 14 days to cancel and get your money back. You lose that cancellation right only if you expressly consent to immediate supply and acknowledge that you lose it, and we then supply the file.
        </p>
      </LegalCard>
      <LegalCard number="02" title="Who to contact">
        <p>
          Email <a className="link-inline" href="mailto:mealmatesupportmms@gmail.com">mealmatesupportmms@gmail.com</a> and say that you want to cancel or that the file is faulty. Include the email you used at checkout.
        </p>
      </LegalCard>
      <LegalCard number="03" title="Changing your mind">
        <p>
          If the cancellation right still applies, email us within 14 days. We refund the amount you paid, without a fee, back through Stripe to the original payment method, without undue delay and within 14 days of your email.
        </p>
      </LegalCard>
      <LegalCard number="04" title="When the 14-day right is lost">
        <p>
          For a digital download, regulation 37 of the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013 says you lose the right to cancel only when, before supply begins, you give express consent to immediate supply and acknowledge that you will lose the right, and we then supply the file. The note beside the buy button explains that choice. Checkout is where that consent and acknowledgement are collected.
        </p>
      </LegalCard>
      <LegalCard number="05" title="If that consent is missing">
        <p>
          If you did not give express consent, or you did not acknowledge the loss of the right, or we fail to confirm it, you bear no cost for the download supplied during the cancellation period. You can cancel within 14 days and we refund what you paid, even if you already downloaded the file.
        </p>
      </LegalCard>
      <LegalCard number="06" title="If the file is faulty">
        <p>
          A faulty or misdescribed PDF is covered by the Consumer Rights Act 2015 even after the cancellation right is lost. You can require a corrected file. If that is not provided within a reasonable time and without significant inconvenience, you can require a price reduction, which can be a full refund of the amount you paid. Read the <AppLink href="/terms" className="link-inline">terms</AppLink> for the same route.
        </p>
      </LegalCard>
    </LegalLayout>
  )
}
