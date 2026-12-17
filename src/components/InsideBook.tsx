import FoodImage from './FoodImage'
import {
  breakfasts,
  freezerRule,
  pantry,
  pantryShop,
  reuseStories,
  shopTips,
  substitutions,
  weekNote,
  weekPlan,
  weekShop,
} from '../data/cookbook'

export default function InsideBook() {
  return (
    <section className="section inside" id="inside">
      <div className="wrap">
        <p className="kicker">What’s inside the 76-page cookbook</p>
        <h2>Breakfasts, one shop, and the back of the book.</h2>
        <p className="lede">
          Ten breakfasts for one, a worked student week across four countries, two aisle-by-aisle lists, honest swaps, a pantry, and a way to eat the pot twice.
        </p>

        <div className="spread breakfast-spread">
          <figure className="feature-photo">
            <FoodImage
              name="punjabi-chole"
              alt="Punjabi chole in a bowl, with cool yoghurt, red onion and warm flatbread."
            />
            <figcaption>
              <p className="kicker">Breakfast spotlight</p>
              <strong>Punjabi chole with cool yoghurt and flatbread</strong>
              <p>
                Chickpeas in a tomato masala, served with cool yoghurt, red onion and a warm pitta or paratha. About 25 minutes, for one.
              </p>
            </figcaption>
          </figure>

          <div>
            <h3>Ten student breakfasts</h3>
            <p className="body-copy">
              Each one is for one person. Figures in the book are rough own-brand bands, not a café receipt. Every breakfast is vegetarian.
            </p>
            <ol className="breakfast-list">
              {breakfasts.map((item, index) => (
                <li key={item.id} className={index === 0 ? 'is-spot' : undefined}>
                  <FoodImage name={item.id} alt="" />
                  <span>
                    <strong>{item.title}</strong>
                    <em>{item.time}</em>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="spread week-spread">
          <figure className="guide-photo">
            <FoodImage
              name="guide-shop"
              alt="Rice, red lentils, lemons, onions, garlic, ginger and ground spices arranged on a wooden board."
            />
          </figure>
          <div>
            <p className="kicker">A budget week</p>
            <h3>One shop, four countries</h3>
            <p className="body-copy">
              Indian, Lebanese, Mexican and Spanish, from one basket. Cook in fours. Fridge what you will eat tomorrow and freeze the rest the same night.
            </p>
            <p className="estimate">
              <b>About £{weekShop.pounds}</b>
              <span>Rough basket if the pantry is already in the cupboard.</span>
            </p>
          </div>
        </div>

        <ol className="week-list">
          {weekPlan.map((day) => (
            <li key={day.day}>
              <b>{day.day}</b>
              <span>
                <em>Breakfast</em>
                {day.breakfast}
              </span>
              <span>
                <em>Lunch</em>
                {day.lunch}
              </span>
              <span>
                <em>Dinner</em>
                {day.dinner}
              </span>
            </li>
          ))}
        </ol>
        <p className="body-copy week-note">
          {weekNote.replace(' The basket and the estimate are on the next page.', ' The basket is listed below.')}
        </p>

        <div className="baskets">
          <ShopList
            title="The week’s basket"
            note={`About £${weekShop.pounds}. The shop for that week.`}
            list={weekShop}
          />
          <ShopList
            title="The first pantry shop"
            note={`About £${pantryShop.pounds}. Buy the jars once. Later weeks are mostly fresh food.`}
            list={pantryShop}
          />
        </div>

        <div className="spread guide-block">
          <figure className="guide-photo">
            <FoodImage
              name="guide-swaps"
              alt="Small bowls of chickpeas, yoghurt, herbs, spices and a block of cheese on a wooden board."
            />
          </figure>
          <div>
            <p className="kicker">Substitutions</p>
            <h3>When you can’t find it</h3>
            <p className="body-copy">
              A substitute changes the dish. These are the honest ones, for UK supermarket shelves. Each recipe also has a swap for that pot.
            </p>
          </div>
        </div>
        <div className="swap-list">
          {substitutions.map((row) => (
            <div key={row.item} className="swap-row">
              <strong>{row.item}</strong>
              <span>{row.use}</span>
              <em>{row.note}</em>
            </div>
          ))}
        </div>

        <div className="spread guide-block">
          <figure className="guide-photo">
            <FoodImage
              name="guide-pantry"
              alt="Jars of pasta, rice, lentils and ground spices with broccoli, onion, garlic and a red pepper."
            />
          </figure>
          <div>
            <p className="kicker">Pantry</p>
            <h3>Buy once, cook twenty cuisines</h3>
            <p className="body-copy">
              Salt, cumin, rice, oats, tinned tomatoes and two oils unlock more than one chapter. A teaspoon in a recipe is costed as a share of the jar.
            </p>
            <ul className="pantry-list">
              {pantry.map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  <span>{item.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="tip-list">
          {shopTips.map((tip) => (
            <li key={tip.title}>
              <strong>{tip.title}</strong>
              <span>{tip.body}</span>
            </li>
          ))}
        </ul>

        <div className="spread guide-block">
          <figure className="guide-photo">
            <FoodImage
              name="guide-fresh"
              alt="Tomatoes, red peppers, basil, garlic and a bowl of tomato sauce on a wooden board."
            />
          </figure>
          <div>
            <p className="kicker">Waste less</p>
            <h3>Use it twice</h3>
            <p className="body-copy">
              The saving is the second meal from a pot you already cooked, kept cold and reheated once. Not a new recipe, and not rice left on the counter.
            </p>
          </div>
        </div>
        <div className="reuse-list">
          {reuseStories.map((story) => (
            <article key={story.title}>
              <h3>{story.title}</h3>
              <p>{story.body}</p>
            </article>
          ))}
        </div>
        <aside className="callout">
          <strong>Fridge tomorrow, freezer after that.</strong>
          <p>{freezerRule}</p>
        </aside>
      </div>
    </section>
  )
}

function ShopList({
  title,
  note,
  list,
}: {
  title: string
  note: string
  list: { aisles: { name: string; items: { item: string; qty: string }[] }[] }
}) {
  return (
    <article className="basket">
      <h3>{title}</h3>
      <p className="body-copy">{note}</p>
      {list.aisles.map((aisle) => (
        <div key={aisle.name}>
          <p className="aisle">{aisle.name}</p>
          <ul>
            {aisle.items.map((item) => (
              <li key={item.item}>
                <span>{item.item}</span>
                <span>{item.qty}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </article>
  )
}
