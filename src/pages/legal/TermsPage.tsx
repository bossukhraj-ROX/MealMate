import AppLink from '../../components/AppLink'
import { SALE } from '../../data/sale'
import { useSaleActive } from '../../hooks/useSale'
import LegalLayout, { LegalCard } from './LegalLayout'

export default function TermsPage() {
  const sale = useSaleActive()

  return (
    <LegalLayout
      kicker="Terms"
      title="Terms & Conditions"
      description="A clear agreement for buying the MealMate 7-Day Student Meal Plan: one digital PDF, one payment, and the rights that still apply."
    >
      <LegalCard number="01" title="About MealMate">
        <p>
          MealMate (“we”, “us”) sells one digital product on this website: the 7-Day Student Meal Plan. It is a PDF with seven days of breakfast, lunch and dinner, 21 recipes, one organised shopping list, and a Christmas section: a dinner for one to four people, a vegetarian main, a Christmas Day timeline, and a short leftover week with a shopping list. No physical goods are shipped. The trader’s geographical address is not published on this page.
        </p>
      </LegalCard>
      <LegalCard number="02" title="Acceptance of these Terms">
        <p>
          By using this website or buying the plan, you agree to these Terms. If you do not agree, please do not buy. A consumer is someone buying mainly for themselves, not for a business.
        </p>
      </LegalCard>
      <LegalCard number="03" title="Price and payment">
        <p>
          The list price is £3.99, paid once through Stripe. There is no subscription and no delivery charge.
          {sale
            ? ` Until ${SALE.endsProse}, promotion code ${SALE.code} takes the checkout total to ${SALE.salePrice} if you enter it. Without the code, the amount taken is ${SALE.listPrice}.`
            : ' The price on the buy button is the amount taken at checkout.'}{' '}
          We will not add a fee after you click buy. Stripe processes the payment. MealMate does not receive your full card number.
        </p>
      </LegalCard>
      <LegalCard number="04" title="Instant download">
        <p>
          The plan is digital content. Supply starts when the download is made available after Stripe confirms payment. Before supply starts, checkout needs your express consent to immediate supply and your acknowledgement that you lose the 14-day cancellation right once supply starts. The note beside the buy buttons explains that choice. The acknowledgement is collected at checkout, not by the button on this website alone.
        </p>
      </LegalCard>
      <LegalCard number="05" title="Your licence">
        <p>
          You receive a personal, non-exclusive, non-transferable licence to download the PDF and use it for your own cooking. You do not receive ownership of the recipes, layout, or MealMate name. Please do not resell, republish, or share the file as your own product.
        </p>
      </LegalCard>
      <LegalCard number="06" title="If the PDF is faulty">
        <p>
          Under the Consumer Rights Act 2015, digital content must be of satisfactory quality, fit for a purpose you made known, and as described. If it is not, you can require a corrected file, or a price reduction which can be the full amount you paid. Those remedies still apply after you consent to immediate supply. See the <AppLink href="/refund" className="link-inline">refund policy</AppLink>.
        </p>
      </LegalCard>
      <LegalCard number="07" title="Cooking">
        <p>
          The plan is general meal guidance, not medical, allergy, or nutrition advice. Check ingredients yourself, especially if you have an allergy or a dietary need. You are responsible for safe storage and cooking.
        </p>
      </LegalCard>
      <LegalCard number="08" title="Liability and law">
        <p>
          Nothing in these Terms removes a right the law does not allow a seller to remove. Subject to that, our liability for a claim about the plan is limited to the price you paid. These Terms are governed by the law of England and Wales. Questions: <a className="link-inline" href="mailto:mealmatesupportmms@gmail.com">mealmatesupportmms@gmail.com</a>.
        </p>
      </LegalCard>
    </LegalLayout>
  )
}
