import LegalLayout, { LegalCard } from './LegalLayout'

export default function PrivacyPage() {
  return (
    <LegalLayout
      kicker="Privacy"
      title="Privacy Policy"
      description="What MealMate uses when you buy the plan through Stripe, why we use it, and the rights you have under UK GDPR."
    >
      <LegalCard number="01" title="Who we are">
        <p>
          MealMate (“we”, “us”) is the controller of the personal data described here. We are a sole trader in the United Kingdom selling one digital PDF. We do not publish a personal name or address on this page. Email <a className="link-inline" href="mailto:mealmatesupportmms@gmail.com">mealmatesupportmms@gmail.com</a> about your data.
        </p>
      </LegalCard>
      <LegalCard number="02" title="What we collect">
        <p>There is no account and no form on this site. Payment happens on Stripe. We never receive your full card number, expiry date, or security code.</p>
        <p>When a payment succeeds, our server asks Stripe whether that Checkout session is paid. From the session we can see what Stripe returns, which typically includes:</p>
        <ul>
          <li>the email address you gave Stripe</li>
          <li>your name, if you entered one</li>
          <li>the amount and currency you paid</li>
          <li>whether the payment is paid</li>
          <li>the Checkout session ID</li>
        </ul>
      </LegalCard>
      <LegalCard number="03" title="Why we use it">
        <p>We use that information to confirm the payment, provide the download, answer a support email, and keep the tax records a sole trader has to keep. The lawful bases are performing the contract with you and meeting a legal obligation. Stripe is a separate controller for the card payment itself.</p>
      </LegalCard>
      <LegalCard number="04" title="How long we keep it">
        <p>
          The download check uses the Checkout session when you open the success page. Support emails are kept while we need them to resolve the question. Tax records are kept for at least 5 years after the 31 January submission deadline for the tax year they relate to.
        </p>
      </LegalCard>
      <LegalCard number="05" title="Your rights">
        <p>
          Under UK GDPR you can ask for a copy of your personal data, a correction, deletion, or a restriction, and you can object to some uses. You can also complain to the Information Commissioner’s Office. Email us first and we will help.
        </p>
      </LegalCard>
      <LegalCard number="06" title="Children">
        <p>The plan is written for adults buying their own food. It is not aimed at children under 13. If you believe we have personal data about a child, email us and we will delete it.</p>
      </LegalCard>
    </LegalLayout>
  )
}
