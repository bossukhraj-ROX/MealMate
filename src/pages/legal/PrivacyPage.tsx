import LegalLayout from './LegalLayout'
import TraderIdentity from '../../components/TraderIdentity'

export default function PrivacyPage() {
  return (
    <LegalLayout
      kicker="Privacy"
      title="Privacy policy"
      description="This notice explains what personal data MealMate uses when you buy the 7-Day Student Meal Plan, why we use it, and the rights you have under UK GDPR."
      toc={[
        { id: 'who', label: 'Who we are' },
        { id: 'collect', label: 'What we collect' },
        { id: 'why', label: 'Why we use it' },
        { id: 'share', label: 'Who we share it with' },
        { id: 'keep', label: 'How long we keep it' },
        { id: 'transfers', label: 'Transfers outside the UK' },
        { id: 'rights', label: 'Your rights' },
        { id: 'children', label: 'Children' },
        { id: 'changes', label: 'Changes' },
      ]}
    >
      <section id="who">
        <h2>Who we are</h2>
        <TraderIdentity />
        <p>
          For UK GDPR, MealMate (&quot;we&quot;, &quot;us&quot;) is the controller of the personal data described here. Stripe is a separate controller for the card payment itself. We do not run a customer account on this website.
        </p>
      </section>

      <section id="collect">
        <h2>What we collect</h2>
        <p>Buying happens on Stripe, not in a form on this site. We never receive or store your full card number, expiry date, or security code.</p>
        <p>When a payment succeeds, Stripe creates a Checkout session. The success page sends that session ID to our server at <code>/api/download</code>. The server asks Stripe whether the session is paid. From the session we can see the details Stripe returns, which typically include:</p>
        <ul>
          <li>the email address you gave Stripe</li>
          <li>your name, if you entered one</li>
          <li>the amount and currency (£3.99)</li>
          <li>whether the payment is paid</li>
          <li>the Checkout session ID</li>
        </ul>
        <p>We use that information only to confirm the purchase and to give you a download link for the PDF. The link lasts 10 minutes. We do not copy the session into our own customer database.</p>
        <p>If you email mealmatesupportmms@gmail.com, we receive your email address, what you write, and any attachment you send.</p>
        <p>This site does not set its own analytics or advertising cookies. Your browser does request fonts from Google Fonts and some photographs from Pexels, and it connects to Vercel, which hosts the site. Those requests include your IP address and the usual technical data a browser sends so the file can be delivered. Vercel also processes connection data, including IP address, to run and protect the site.</p>
      </section>

      <section id="why">
        <h2>Why we use it</h2>
        <ul>
          <li>To take payment and supply the PDF. The lawful basis is contract (UK GDPR Article 6(1)(b)).</li>
          <li>To keep payment and supply records for UK tax. The lawful basis is legal obligation (Article 6(1)(c)).</li>
          <li>To answer support emails, limit the download to people who have paid, and keep the site secure. The lawful basis is legitimate interests (Article 6(1)(f)). The interest is running this small shop. We do not use the data for advertising.</li>
        </ul>
        <p>We do not sell personal data, and we do not send marketing emails.</p>
      </section>

      <section id="share">
        <h2>Who we share it with</h2>
        <ul>
          <li>
            Stripe, which takes the payment. Their privacy notice is at{' '}
            <a href="https://stripe.com/gb/privacy">stripe.com/gb/privacy</a>.
          </li>
          <li>Vercel, which hosts the website, runs the download check, and stores the PDF.</li>
          <li>Google and Pexels, only because your browser requests fonts and photographs from them.</li>
          <li>A public authority, if the law requires us to share something.</li>
        </ul>
      </section>

      <section id="keep">
        <h2>How long we keep it</h2>
        <p>There is no MealMate account to delete, and we do not keep a separate list of customers.</p>
        <p>
          The payment record stays in Stripe. As a sole trader, MealMate has to keep tax records for at least 5 years after the 31 January submission deadline for the tax year they relate to. HM Revenue &amp; Customs explains that rule at{' '}
          <a href="https://www.gov.uk/self-employed-records/how-long-to-keep-your-records">gov.uk/self-employed-records</a>.
        </p>
        <p>Each download link expires after 10 minutes. Refreshing the success page can create a new one while Stripe still shows the payment as paid. We do not store a copy of each link.</p>
        <p>We keep support emails for up to 24 months after the last message in the thread, unless we need a particular email for longer to deal with a complaint, a refund, or a legal claim.</p>
        <p>Hosting logs are kept by Vercel under its own settings. We do not use them to build a profile of you.</p>
      </section>

      <section id="transfers">
        <h2>Transfers outside the UK</h2>
        <p>
          Stripe, Vercel, and Google are based in, or use servers in, countries outside the UK, including the United States. Where personal data leaves the UK, the transfer relies on that provider’s UK safeguard, such as the UK International Data Transfer Addendum to the EU standard contractual clauses, or on a UK adequacy regulation where one applies.
        </p>
      </section>

      <section id="rights">
        <h2>Your rights</h2>
        <p>Where they apply, you can ask us to:</p>
        <ul>
          <li>confirm whether we hold personal data about you, and for a copy of it</li>
          <li>correct it</li>
          <li>delete it</li>
          <li>restrict how it is used</li>
          <li>give you a portable copy of data you provided</li>
          <li>object to use based on legitimate interests</li>
        </ul>
        <p>
          Email mealmatesupportmms@gmail.com. We may need the email address you used at checkout so we can find the payment in Stripe. We will reply within one month.
        </p>
        <p>
          You can complain to the Information Commissioner’s Office at{' '}
          <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk/make-a-complaint</a> or on 0303 123 1113. We would like the chance to put things right first.
        </p>
      </section>

      <section id="children">
        <h2>Children</h2>
        <p>The plan is written for university students and young adults. It is not aimed at children under 13. If you believe we have personal data about a child, email us and we will delete it.</p>
      </section>

      <section id="changes">
        <h2>Changes</h2>
        <p>If this notice changes, we will update this page and the date at the top.</p>
      </section>
    </LegalLayout>
  )
}
