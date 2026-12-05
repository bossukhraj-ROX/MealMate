import LegalLayout from './LegalLayout'
import { useSaleActive } from '../../hooks/useSale'
import { SALE } from '../../data/sale'
import TraderIdentity from '../../components/TraderIdentity'
import AppLink from '../../components/AppLink'

export default function TermsPage() {
  const sale = useSaleActive()

  return (
    <LegalLayout
      kicker="Terms"
      title="Terms of service"
      description="These terms cover a one-off purchase of the MealMate 7-Day Student Meal Plan by a consumer in the United Kingdom."
      toc={[
        { id: 'who', label: 'Who you are buying from' },
        { id: 'product', label: 'The product' },
        { id: 'price', label: 'Price and payment' },
        { id: 'cancel', label: 'Instant download and cancellation' },
        { id: 'faulty', label: 'If the PDF is faulty' },
        { id: 'use', label: 'How you may use the file' },
        { id: 'kitchen', label: 'Cooking and allergens' },
        { id: 'liability', label: 'Liability' },
        { id: 'complaints', label: 'Complaints and law' },
      ]}
    >
      <section id="who">
        <h2>Who you are buying from</h2>
        <TraderIdentity />
        <p>
          A consumer, for these terms, is someone buying mainly for themselves and not for a business. If you are buying for a business, your statutory consumer rights may not apply. The description of the PDF still does.
        </p>
      </section>

      <section id="product">
        <h2>The product</h2>
        <p>You are buying one digital PDF, the 7-Day Student Meal Plan. It includes:</p>
        <ul>
          <li>a 7-day plan with breakfast, lunch, and dinner</li>
          <li>21 recipes with step-by-step instructions</li>
          <li>a shopping list grouped by supermarket aisle</li>
          <li>a quantity calculator for one to four people</li>
          <li>a substitution guide and an ingredient reuse map</li>
          <li>a kitchen essentials checklist</li>
        </ul>
        <p>There is no account and no subscription. The sample days on the website are a preview. The PDF is the product.</p>
        <p>
          After Stripe confirms payment, the success page offers the download. That link lasts 10 minutes. If it expires, refresh the success page. If Stripe still shows the payment as paid, we will issue a new link. The file can be opened on a phone or laptop, or printed.
        </p>
      </section>

      <section id="price">
        <h2>Price and payment</h2>
        <p>
          {sale
            ? `The list price is ${SALE.listPrice}, paid once through Stripe. Until ${SALE.endsProse}, enter promotion code ${SALE.code} at checkout to pay ${SALE.salePrice}. If you do not enter the code, the amount taken is ${SALE.listPrice}. There is no delivery charge, because the file is a download. We will not add a fee after you click buy.`
            : 'The price is £3.99, paid once through Stripe. There is no delivery charge, because the file is a download. The price on the buy button is the amount taken at checkout. We will not add a fee after you click buy.'}
        </p>
        <p>The contract is formed when Stripe confirms that the payment has succeeded. If the payment does not succeed, there is no contract and no download.</p>
      </section>

      <section id="cancel">
        <h2>Instant download and the 14-day cancellation right</h2>
        <p>
          The plan is digital content, not supplied on a disc or other physical item. Under the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013, you normally have 14 days to cancel this kind of distance contract.
        </p>
        <p>We must not start supplying the PDF during those 14 days unless both of these are true:</p>
        <ul>
          <li>you have given express consent to immediate supply, and</li>
          <li>you have acknowledged that you will lose the 14-day right to cancel once supply begins.</li>
        </ul>
        <p>
          The sentence next to each buy button — “By buying you agree to instant download and acknowledge you lose your 14-day cancellation right” — is how this website asks for that consent and acknowledgement. Click buy only if you agree. The right is lost only if supply then actually begins. The <AppLink href="/refund">refund policy</AppLink> explains this in full, including when a missing confirmation email means you can still cancel.
        </p>
      </section>

      <section id="faulty">
        <h2>If the PDF is faulty</h2>
        <p>
          Agreeing to an instant download does not remove your rights under the Consumer Rights Act 2015. Digital content must be of satisfactory quality, fit for a particular purpose that you made known to us and that we accepted, and as described.
        </p>
        <p>
          If it is not, you can require a repair or a replacement. For this PDF, that usually means a corrected file. We must provide it within a reasonable time, without significant inconvenience, and at our cost. You can require a price reduction — which can be the full £3.99 — if repair and replacement are impossible, or if we do not repair or replace within a reasonable time and without significant inconvenience. Any refund is paid within 14 days of us agreeing you are entitled to it, back to the same payment method, with no fee.
        </p>
        <p>
          Email mealmatesupportmms@gmail.com and say what is wrong. Include the email address you used at checkout. These rights are separate from the 14-day cancellation right, and they are set out again in the <AppLink href="/refund">refund policy</AppLink>.
        </p>
      </section>

      <section id="use">
        <h2>How you may use the file</h2>
        <p>
          You may use and print the PDF for yourself and for people you cook for at home. You may not sell it, upload it, or share it publicly.
        </p>
      </section>

      <section id="kitchen">
        <h2>Cooking and allergens</h2>
        <p>
          The plan is general cooking guidance for students. It is not medical, nutritional, or dietary advice. Recipes use ordinary supermarket ingredients. If you have an allergy or intolerance, check the labels on what you buy and use your own judgement in the kitchen.
        </p>
      </section>

      <section id="liability">
        <h2>Liability</h2>
        <p>
          Nothing in these terms limits liability for death or personal injury caused by negligence, for fraud, or for any other liability that UK law does not allow us to limit. Your rights under the Consumer Rights Act 2015 are not affected.
        </p>
        <p>
          Subject to that, and only to the extent the law allows, our liability for a claim about the plan is limited to the price you paid.
        </p>
      </section>

      <section id="complaints">
        <h2>Complaints and the law that applies</h2>
        <p>
          Email us first at mealmatesupportmms@gmail.com. We are not a member of an alternative dispute resolution scheme. You can still use the UK courts, including the small-claims process.
        </p>
        <p>
          These terms are governed by the law of England and Wales. If you live in Scotland or Northern Ireland, you keep any mandatory protections of the law where you live, and you may bring a claim in your local courts.
        </p>
      </section>
    </LegalLayout>
  )
}
