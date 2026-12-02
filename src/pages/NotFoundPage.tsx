import AppLink from '../components/AppLink'

export default function NotFoundPage() {
  return (
    <div className="bg-ivory px-6 pb-24 pt-36 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-grey-green">MealMate</p>
      <h1 className="mt-3 font-serif text-4xl font-bold text-forest-700">This page is not on the menu.</h1>
      <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-grey-green">
        The link may be out of date. The meal plan is still on the home page.
      </p>
      <AppLink href="/" className="btn-primary mt-8">
        Back to MealMate
      </AppLink>
    </div>
  )
}
