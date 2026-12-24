import AppLink from '../components/AppLink'

export default function NotFoundPage() {
  return (
    <div className="sub-main">
      <div className="success-panel">
        <p>The cookbook is still on the home page.</p>
        <AppLink href="/" className="btn-primary" style={{ marginTop: 18 }}>
          Back to MealMate
        </AppLink>
      </div>
    </div>
  )
}
