import { FormEvent, useEffect, useMemo, useState } from 'react'
import { Download, ShoppingBasket } from 'lucide-react'
import AppLink from '../components/AppLink'
import { STRIPE_PAYMENT_LINK } from '../lib/checkout'
import PdfViewer from '../components/PdfViewer'
import {
  cacheCookbookPdf,
  ensureIosLaunchUrl,
  fetchCookbookPdf,
  fetchCookbookRecipes,
  readCachedCookbookPdf,
  readCachedRecipes,
  readShoppingList,
  clearUnlock,
  isStandaloneApp,
  readTokenFromUrl,
  readUnlock,
  restoreWithEmail,
  saveShoppingList,
  saveUnlock,
  stripTokenFromUrl,
  unlockWithSession,
  verifyUnlock,
  type CookbookRecipePayload,
  type ShoppingItem,
} from '../lib/unlock'

type CookbookRecipe = CookbookRecipePayload['breakfasts'][number]

type View = 'home' | 'cuisine' | 'recipe' | 'pdf' | 'shop'
type Status = 'loading' | 'locked' | 'ready' | 'error'

export default function CookbookPage({ onUnlocked }: { onUnlocked: () => void }) {
  const [status, setStatus] = useState<Status>('loading')
  const [error, setError] = useState('')
  const [email, setEmail] = useState('')
  const [view, setView] = useState<View>('home')
  const [cuisineId, setCuisineId] = useState<string | null>(null)
  const [recipeId, setRecipeId] = useState<string | null>(null)
  const [pdfData, setPdfData] = useState<ArrayBuffer | null>(null)
  const [pdfError, setPdfError] = useState('')
  const [shopping, setShopping] = useState<ShoppingItem[]>(() => readShoppingList())
  const [book, setBook] = useState<CookbookRecipePayload | null>(() => readCachedRecipes())
  const [recipesLoading, setRecipesLoading] = useState(false)

  const cuisine = cuisineId ? book?.cuisines.find((item) => item.id === cuisineId) : undefined
  const recipe = recipeId
    ? [...(book?.cuisines.flatMap((item) => item.recipes) || []), ...(book?.breakfasts || [])].find((item) => item.id === recipeId)
    : undefined

  useEffect(() => {
    let cancelled = false

    async function boot() {
      const params = new URLSearchParams(window.location.search)
      const sessionId = params.get('session_id')
      const urlToken = readTokenFromUrl()
      try {
        if (sessionId) {
          await unlockWithSession(sessionId)
        } else if (urlToken) {
          try {
            const verified = await verifyUnlock(urlToken)
            if (verified.status === 'rejected') {
              clearUnlock()
              stripTokenFromUrl()
              if (!cancelled) {
                setError('This cookbook link is not valid. Restore it with your purchase email.')
                setStatus('locked')
              }
              return
            }
            if (verified.status === 'ok') saveUnlock({ token: verified.token, email: verified.email })
          } catch {
            // A network failure must not wipe a saved unlock or block the cached cookbook.
          }
        }
        const unlock = readUnlock() || (urlToken ? { token: urlToken, email: '' } : null)
        if (!unlock) {
          if (!cancelled) setStatus('locked')
          return
        }
        try {
          const verified = await verifyUnlock(unlock.token)
          if (verified.status === 'rejected') {
            clearUnlock()
            if (!cancelled) setStatus('locked')
            return
          }
          if (verified.status === 'ok') saveUnlock({ token: verified.token, email: verified.email })
        } catch {
          // Offline reopen still uses the saved unlock and cached cookbook.
        }
        const current = readUnlock() || unlock
        if (ensureIosLaunchUrl(current.token)) return
        if (isStandaloneApp() || sessionId) stripTokenFromUrl()
        if (!sessionId && !isStandaloneApp()) saveUnlock(current)
        if (!cancelled) {
          setStatus('ready')
          onUnlocked()
        }
        await loadRecipes(current.token, cancelled)
        void loadPdf(current.token, cancelled)
      } catch (err) {
        const unlock = readUnlock()
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Could not unlock the cookbook.')
          setStatus(unlock ? 'ready' : 'error')
        }
        if (unlock) {
          await loadRecipes(unlock.token, cancelled)
          void loadPdf(unlock.token, cancelled)
        }
      }
    }

    boot()
    return () => {
      cancelled = true
    }
  }, [onUnlocked])

  async function loadRecipes(token: string, cancelled = false) {
    if (!cancelled) setRecipesLoading(true)
    try {
      const payload = await fetchCookbookRecipes(token)
      if (!cancelled) setBook(payload)
    } catch {
      const cached = readCachedRecipes()
      if (cached && !cancelled) setBook(cached)
    } finally {
      if (!cancelled) setRecipesLoading(false)
    }
  }

  async function loadPdf(token: string, cancelled = false) {
    const cached = await readCachedCookbookPdf()
    if (cached) {
      if (!cancelled) setPdfData(cached)
      return
    }
    try {
      const buffer = await fetchCookbookPdf(token)
      await cacheCookbookPdf(buffer)
      if (!cancelled) setPdfData(buffer)
    } catch (err) {
      if (!cancelled) setPdfError(err instanceof Error ? err.message : 'Could not open the cookbook PDF.')
    }
  }

  async function onRestore(event: FormEvent) {
    event.preventDefault()
    setError('')
    setStatus('loading')
    try {
      const result = await restoreWithEmail(email)
      if (ensureIosLaunchUrl(result.token)) return
      setStatus('ready')
      onUnlocked()
      await loadRecipes(result.token)
      await loadPdf(result.token)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not restore the cookbook.')
      setStatus('locked')
    }
  }

  function addRecipeToList(target: CookbookRecipe) {
    const next = [...shopping]
    for (const ingredient of target.ingredients) {
      const id = `${target.id}:${ingredient.qty}:${ingredient.item}`
      if (next.some((item) => item.id === id)) continue
      next.push({
        id,
        qty: ingredient.qty,
        item: ingredient.item,
        recipeId: target.id,
        recipeTitle: target.title,
        checked: false,
      })
    }
    setShopping(next)
    saveShoppingList(next)
  }

  function toggleItem(id: string) {
    const next = shopping.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    setShopping(next)
    saveShoppingList(next)
  }

  function downloadPdf() {
    if (!pdfData) return
    const blob = new Blob([pdfData], { type: 'application/pdf' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'MEALMATE-Cookbook.pdf'
    link.click()
    URL.revokeObjectURL(url)
  }

  const remaining = useMemo(() => shopping.filter((item) => !item.checked).length, [shopping])

  if (status === 'loading') {
    return (
      <div className="sub-main">
        <div className="success-panel">
          <h1>Opening My Cookbook</h1>
          <p>Checking this device for your MealMate purchase.</p>
        </div>
      </div>
    )
  }

  if (status === 'locked' || status === 'error') {
    return (
      <div className="sub-main">
        <div className="success-panel">
          <h1>Restore my cookbook</h1>
          <p>
            {isStandaloneApp()
              ? 'This Home Screen app is locked. Enter the email you used at checkout and MealMate will unlock it here.'
              : 'Enter the email you used at checkout. MealMate checks Stripe and unlocks the cookbook on this device.'}
          </p>
          <form className="cookbook-restore" onSubmit={onRestore}>
            <label htmlFor="restore-email">Purchase email</label>
            <input
              id="restore-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <button type="submit" className="btn-primary">Restore my cookbook</button>
          </form>
          {error && <p className="cookbook-error">{error}</p>}
          <div className="cookbook-locked-actions">
            <AppLink href="/" className="btn-secondary">Back to MealMate</AppLink>
            <a className="btn-primary" href={STRIPE_PAYMENT_LINK}>Get MealMate · £3.99</a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="sub-main cookbook-app">
      <nav className="cookbook-tabs" aria-label="My Cookbook">
        <button type="button" className={view === 'home' || view === 'cuisine' || view === 'recipe' ? 'is-active' : ''} onClick={() => { setView('home'); setCuisineId(null); setRecipeId(null) }}>
          Recipes
        </button>
        <button type="button" className={view === 'pdf' ? 'is-active' : ''} onClick={() => setView('pdf')}>
          PDF
        </button>
        <button type="button" className={view === 'shop' ? 'is-active' : ''} onClick={() => setView('shop')}>
          Shopping list{remaining ? ` (${remaining})` : ''}
        </button>
      </nav>

      {view === 'home' && (
        <section>
          {recipesLoading && !book && <p className="cookbook-note">Loading your recipes…</p>}
          {!recipesLoading && !book && (
            <div className="cookbook-note">
              <p>Recipes are not on this device yet. Reconnect once to load them.</p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  const unlock = readUnlock()
                  if (unlock) void loadRecipes(unlock.token)
                }}
              >
                Try again
              </button>
            </div>
          )}
          <div className="cookbook-grid">
            {(book?.cuisines || []).map((item) => (
              <button
                key={item.id}
                type="button"
                className="cookbook-cuisine"
                onClick={() => {
                  setCuisineId(item.id)
                  setView('cuisine')
                }}
              >
                <img src={`/images/${item.recipes[0].id}.webp`} alt="" />
                <span>{item.name}</span>
                <small>{item.region}</small>
              </button>
            ))}
          </div>
          <h2 className="cookbook-section-title">Breakfasts</h2>
          <div className="cookbook-recipe-list">
            {(book?.breakfasts || []).map((item) => (
              <button
                key={item.id}
                type="button"
                className="cookbook-recipe-row"
                onClick={() => {
                  setRecipeId(item.id)
                  setView('recipe')
                }}
              >
                <strong>{item.title}</strong>
                <span>{item.time}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {view === 'cuisine' && cuisine && (
        <section>
          <button type="button" className="cookbook-back" onClick={() => setView('home')}>All cuisines</button>
          <h2>{cuisine.name}</h2>
          <p>{cuisine.intro}</p>
          <div className="cookbook-recipe-list">
            {cuisine.recipes.map((item) => (
              <button
                key={item.id}
                type="button"
                className="cookbook-recipe-row"
                onClick={() => {
                  setRecipeId(item.id)
                  setView('recipe')
                }}
              >
                <strong>{item.title}</strong>
                <span>{item.diet}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {view === 'recipe' && recipe && (
        <section className="cookbook-recipe">
          <button
            type="button"
            className="cookbook-back"
            onClick={() => setView(cuisineId ? 'cuisine' : 'home')}
          >
            Back
          </button>
          <h2>{recipe.title}</h2>
          <p className="cookbook-meta">
            {[recipe.diet, recipe.serves ? `Serves ${recipe.serves}` : '', recipe.prep && recipe.cook ? `Prep ${recipe.prep} · Cook ${recipe.cook}` : recipe.time]
              .filter(Boolean)
              .join(' · ')}
          </p>
          {recipe.blurb && <p>{recipe.blurb}</p>}
          <h3>Ingredients</h3>
          <ul>
            {recipe.ingredients.map((ingredient) => (
              <li key={`${ingredient.qty}-${ingredient.item}`}>
                <strong>{ingredient.qty}</strong> {ingredient.item}
              </li>
            ))}
          </ul>
          <h3>Method</h3>
          <ol>
            {recipe.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <button type="button" className="btn-primary" onClick={() => addRecipeToList(recipe)}>
            <ShoppingBasket size={18} />
            Add ingredients to shopping list
          </button>
        </section>
      )}

      {view === 'pdf' && (
        <section>
          <div className="cookbook-pdf-actions">
            <button type="button" className="btn-primary" onClick={downloadPdf} disabled={!pdfData}>
              Download the PDF
              <Download size={18} />
            </button>
          </div>
          {pdfData ? <PdfViewer data={pdfData} /> : <p className="cookbook-note">{pdfError || 'Loading the cookbook PDF…'}</p>}
        </section>
      )}

      {view === 'shop' && (
        <section>
          <h2>Shopping list</h2>
          <p>Tick items off in the shop. This list stays on this device.</p>
          {shopping.length === 0 ? (
            <p className="cookbook-note">Add a recipe’s ingredients from the recipe page.</p>
          ) : (
            <ul className="cookbook-shop">
              {shopping.map((item) => (
                <li key={item.id}>
                  <label>
                    <input type="checkbox" checked={item.checked} onChange={() => toggleItem(item.id)} />
                    <span className={item.checked ? 'is-checked' : ''}>
                      <strong>{item.qty}</strong> {item.item}
                      <small>{item.recipeTitle}</small>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  )
}
