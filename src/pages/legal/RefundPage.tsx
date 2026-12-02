import LegalLayout from './LegalLayout'
import TraderIdentity from '../../components/TraderIdentity'
import AppLink from '../../components/AppLink'

export default function RefundPage() {
  return (
    <LegalLayout
      kicker="Refunds"
      title="Refund policy"
      description="You can change your mind within 14 days unless you have expressly agreed to an instant download and acknowledged that you lose that right. If the PDF is faulty or not as described, the Consumer Rights Act 2015 still applies."
      toc={[
        { id: 'short', label: 'In short' },
        { id: 'who', label: 'Who to contact' },
        { id: 'cancel', label: 'Changing your mind' },
        { id: 'lost', label: 'When the 14-day right is lost' },
        { id: 'confirm', label: 'If we do not confirm it' },
        { id: 'faulty', label: 'If the file is faulty' },
        { id: 'how', label: 'How to ask' },
      ]}
    >
      <section id="short">
        <h2>In short</h2>
        <p>
          The 7-Day Student Meal Plan is a digital download, not a physical product. You normally have 14 days to cancel and get your money back. You lose that cancellation right only if you expressly consent to immediate supply and acknowledge that you lose it, and we then supply the file. A faulty or misdescribed PDF is a different question: the Consumer Rights Act 2015 still gives you remedies, including a refund where the Act says so.
        </p>
      </section>

      <section id="who">
        <h2>Who to contact</h2>
        <TraderIdentity />
      </section>

      <section id="cancel">
        <h2>Changing your mind</h2>
        <p>
          Under the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013, a consumer who buys digital content at a distance normally has 14 days to cancel, starting the day after the contract is made. The contract is made when Stripe confirms that your payment has succeeded.
        </p>
        <p>
          If the cancellation right still applies, email mealmatesupportmms@gmail.com within the 14 days and say that you want to cancel. We will refund the £3.99 without undue delay, and in any event within 14 days of your email, back through Stripe to the original payment method. We will not charge a fee for that refund.
        </p>
      </section>

      <section id="lost">
        <h2>When the 14-day right is lost</h2>
        <p>
          Regulation 37 says we must not begin supply of digital content during the cancellation period unless you have given express consent to immediate supply and you have acknowledged that the right to cancel will be lost. You cease to have that right only if supply then begins.
        </p>
        <p>
          On this website, the sentence next to each buy button is that request: “By buying you agree to instant download and acknowledge you lose your 14-day cancellation right.” Buying is how you give that consent and acknowledgement. Do not buy if you do not agree. If you do agree, and the download is then supplied, you cannot cancel under the 14-day right simply because you changed your mind.
        </p>
        <p>
          A pre-ticked box, or text you never had a chance to see, would not be express consent. The sentence has to be readable next to the button you actually press.
        </p>
      </section>

      <section id="confirm">
        <h2>If we do not confirm your consent</h2>
        <p>
          For a distance contract, we also have to confirm the contract on a durable medium, such as the email receipt. Where you have given the consent and acknowledgement above, that confirmation must include them (regulation 16(3)).
        </p>
        <p>
          If you did not give express consent, or you did not acknowledge the loss of the right, or we fail to confirm that consent and acknowledgement, regulation 37(4) says you bear no cost for the download supplied during the cancellation period. In plain terms: you can cancel within 14 days and we refund the £3.99, even if you already downloaded the file.
        </p>
      </section>

      <section id="faulty">
        <h2>If the file is faulty or not as described</h2>
        <p>
          These rights come from the Consumer Rights Act 2015. They are not the 14-day cancellation right, and you do not lose them by agreeing to an instant download.
        </p>
        <p>The PDF must be:</p>
        <ul>
          <li>of satisfactory quality (section 34)</li>
          <li>fit for a particular purpose that you told us about and that we accepted (section 35)</li>
          <li>as described (section 36)</li>
        </ul>
        <p>
          If it is not, you can require a repair or a replacement (section 43). For a PDF, that usually means we send a corrected file. We must do that within a reasonable time, without significant inconvenience to you, and at our cost. You cannot insist on one of those options if it is impossible, or if it is disproportionate compared with the other.
        </p>
        <p>
          You can require a price reduction (section 44) if repair and replacement are both impossible, or if you asked for a repair or replacement and we do not provide it within a reasonable time and without significant inconvenience. The reduction can be the full price, so it can be a refund of the £3.99. What is appropriate depends on what went wrong and what use you have already had.
        </p>
        <p>
          A refund under section 44 must be paid without undue delay, and within 14 days of us agreeing that you are entitled to it. It goes back by the same payment method, unless you expressly agree otherwise. We will not charge a fee for it.
        </p>
        <p>
          Digital content does not have the same short-term right to reject that applies to faulty goods. The route above — repair or replacement, then a price reduction which can be a full refund — is the route the Act gives you.
        </p>
      </section>

      <section id="how">
        <h2>How to ask</h2>
        <p>
          Email <a href="mailto:mealmatesupportmms@gmail.com">mealmatesupportmms@gmail.com</a> with the email address you used at checkout, the date you paid, and whether you want to cancel or you think the file is faulty. If it is faulty, tell us what is wrong so we can repair or replace it.
        </p>
        <p>
          The buying terms are in the <AppLink href="/terms">terms of service</AppLink>. How we handle personal data is in the <AppLink href="/privacy">privacy policy</AppLink>.
        </p>
      </section>
    </LegalLayout>
  )
}
