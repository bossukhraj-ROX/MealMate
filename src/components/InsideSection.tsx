import FoodImage from './FoodImage'

const cards = [
  { image: 'punjabi-chole', title: 'Punjabi chole', line: 'Cool yoghurt, flatbread', alt: 'Punjabi chole with yoghurt and flatbread' },
  { image: 'guide-shop', title: 'One shop', line: 'Four countries, about £28', alt: 'Rice, lentils, lemons and spices' },
  { image: 'guide-pantry', title: 'Pantry staples', line: 'Buy the jars once', alt: 'Pantry jars, spices and vegetables' },
  { image: 'guide-swaps', title: 'Honest swaps', line: 'UK supermarket shelves', alt: 'Bowls of spices, yoghurt and cheese' },
]

export default function InsideSection() {
  return (
    <section className="inside-section" id="inside" aria-labelledby="inside-title">
      <p className="rx-kicker">Inside the PDF</p>
      <h2 className="rx-display rx-display-sm" id="inside-title">Breakfasts, a planner, and a real shop.</h2>
      <p className="rx-lede">Ten breakfasts, a weekly planner, pantry notes and honest supermarket swaps sit beside the twenty cuisine chapters.</p>
      <div className="inside-grid" style={{ marginTop: 22 }}>
        {cards.map((card) => (
          <article key={card.image} className="inside-card">
            <FoodImage name={card.image} alt={card.alt} />
            <div className="inside-card-body">
              <h3>{card.title}</h3>
              <p>{card.line}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
