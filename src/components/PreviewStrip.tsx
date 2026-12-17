import FoodImage from './FoodImage'

const cards = [
  { image: 'punjabi-chole', title: 'Punjabi chole', line: 'Cool yoghurt, flatbread', alt: 'Punjabi chole with yoghurt and flatbread' },
  { image: 'guide-shop', title: 'One shop', line: 'Four countries, about £28', alt: 'Rice, lentils, lemons and spices' },
  { image: 'guide-pantry', title: 'Pantry staples', line: 'Buy the jars once', alt: 'Pantry jars, spices and vegetables' },
  { image: 'guide-swaps', title: 'Honest swaps', line: 'UK supermarket shelves', alt: 'Bowls of spices, yoghurt and cheese' },
]

export default function PreviewStrip() {
  return (
    <section className="px-6 pb-8 lg:px-10" aria-label="Inside the PDF">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {cards.map((card) => (
          <article key={card.image} className="glass-card overflow-hidden">
            <FoodImage name={card.image} alt={card.alt} className="aspect-[16/10] w-full object-cover" />
            <div className="p-3">
              <h3 className="font-serif text-lg font-semibold text-forest-700">{card.title}</h3>
              <p className="text-sm text-grey-green">{card.line}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
