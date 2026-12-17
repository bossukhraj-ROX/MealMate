import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { book } from './data/book.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const manifestOnly = process.argv.includes('--manifest-only')

const esc = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]))

function money(pence) {
  const negative = pence < 0
  const v = Math.abs(Math.round(pence))
  const pounds = Math.floor(v / 100)
  const p = String(v % 100).padStart(2, '0')
  return `${negative ? '-' : ''}£${pounds}.${p}`
}

function recipeCost(recipe) {
  const total = recipe.ingredients.reduce((sum, item) => sum + item.p, 0)
  const each = Math.round(total / recipe.serves)
  return { total, each }
}

function images() {
  const list = [
    { file: 'cover.jpg', query: 'indian thali curry rice feast', alt: 'A table of home-cooked food' },
    { file: 'market.jpg', query: 'tomatoes onions peppers vegetables market', alt: 'Fresh vegetables' },
  ]
  for (const cuisine of book.cuisines) {
    for (const recipe of cuisine.recipes) {
      list.push({ file: `${recipe.id}.jpg`, query: recipe.imageQuery, alt: recipe.title })
    }
  }
  for (const breakfast of book.breakfasts) {
    list.push({ file: `${breakfast.id}.jpg`, query: breakfast.imageQuery, alt: breakfast.title })
  }
  return list
}

function footer(n, label) {
  return `<footer class="foot"><span>MealMate</span><span>${esc(label)}</span><b>${n}</b></footer>`
}

function brand(light = false) {
  return `<div class="brand${light ? ' light' : ''}"><img src="logo.jpg" alt="" /><span>MEALMATE</span></div>`
}

function cover() {
  return `<section class="sheet cover">
    <img class="cover-photo" src="images/cover.jpg" alt="" />
    <div class="cover-scrim"></div>
    <div class="cover-inner">
      ${brand(true)}
      <div>
        <p class="cover-kicker">A student cookbook</p>
        <h1>Discover the<br />world through<br />food.</h1>
        <p class="position">Affordable international recipes made simple for student life.</p>
        <ul class="cover-stats">
          <li><b>20</b><span>Cuisines</span></li>
          <li><b>40</b><span>Main recipes</span></li>
          <li><b>10</b><span>Breakfasts</span></li>
        </ul>
      </div>
    </div>
  </section>`
}

function tocRow(name, n, cls = '') {
  return `<div class="toc-row"><span class="toc-name ${cls}">${esc(name)}</span><span class="toc-dots"></span><span class="toc-num">${n}</span></div>`
}

function contentsPage(n, side, pages) {
  const byId = Object.fromEntries(pages.map((page) => [page.id, page.n]))
  const start = book.sections
    .filter((section) => (side === 'left' ? section.toc === 'start' : section.toc === 'back'))
    .map((section) => tocRow(section.title, byId[section.id]))
    .join('')
  const cuisines = book.cuisines
    .filter((_, index) => (side === 'left' ? index < 10 : index >= 10))
    .map((cuisine) => {
      const rows = [
        `<div class="toc-row"><span class="toc-name main"><i class="swatch" style="background:${cuisine.accent}"></i>${esc(cuisine.name)}</span><span class="toc-dots"></span><span class="toc-num">${byId[cuisine.id]}</span></div>`,
        ...cuisine.recipes.map((recipe) => tocRow(recipe.title, byId[recipe.id], 'sub')),
      ]
      return `<div class="cuisine-block">${rows.join('')}</div>`
    })
    .join('')
  const breakfasts =
    side === 'right'
      ? book.breakfasts
          .map((item, index) => tocRow(item.title, byId[index < 5 ? 'breakfasts-a' : 'breakfasts-b'], 'sub'))
          .join('')
      : ''
  const leftCol =
    side === 'left'
      ? `<p class="toc-label">Start here</p>${start}<p class="toc-label">Cuisines</p>${cuisines}`
      : `<p class="toc-label">Cuisines</p>${cuisines}`
  const rightCol =
    side === 'left'
      ? ''
      : `<p class="toc-label">Breakfasts</p>${breakfasts}<p class="toc-label">Also in the book</p>${start}${tocRow('Photograph credits', byId.credits)}`

  const columns =
    side === 'left'
      ? `<div>${leftCol}</div><div></div>`
      : `<div>${leftCol}</div><div>${rightCol}</div>`

  return `<section class="sheet">
    <header class="top">${brand()}<div class="kicker">Contents</div></header>
    <h1 class="display">${side === 'left' ? 'Contents' : 'Contents, continued'}</h1>
    <p class="lede">${side === 'left' ? 'Twenty cuisines, two dinners each: one meat, one vegetarian. Every main is a full plate.' : 'Breakfasts, the planner and the back of the book. Footer numbers match these pages.'}</p>
    <div class="toc-wrap">${side === 'left' ? `<div style="grid-column:1 / -1; display:grid; grid-template-columns: 1fr 1fr; gap:0 9mm;"><div><p class="toc-label">Start here</p>${start}</div><div><p class="toc-label">Cuisines</p>${cuisines}</div></div>` : columns}</div>
    ${footer(n, 'Contents')}
  </section>`
}

function guide(page, inner) {
  return `<section class="sheet guide">
    <header class="top">${brand()}<div class="kicker">${esc(page.kicker)}</div></header>
    <h1 class="display">${esc(page.title)}</h1>
    ${page.lede ? `<p class="lede">${esc(page.lede)}</p>` : ''}
    <div class="body${page.lede ? '' : ' tall'}">${inner}</div>
    ${footer(page.n, page.kicker)}
  </section>`
}

function welcome(page) {
  const rules = book.safety
    .map((rule, index) => `<li><i>${index + 1}</i><p><b>${esc(rule.title)}.</b> ${esc(rule.body)}</p></li>`)
    .join('')
  return guide(page, `<div class="cols-2">
      <div>
        <div class="prose">${book.welcome.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <div class="panel">
          <h2>Scale the pot</h2>
          <p>Recipes serve 4 unless a page says otherwise. For two, halve. For one, cook the full pot and box it — that is the point of the planner. For six, multiply by 1½, then taste before you add more salt or chilli. A tin does not halve neatly: cook the sauce you need and freeze the rest the same night.</p>
        </div>
      </div>
      <div>
        <h2 class="sec">Food safety, every time</h2>
        <ol class="numlist">${rules}</ol>
      </div>
    </div>`)
}

function pantry(page) {
  const cards = book.pantry
    .map((item) => `<article class="pantry-card"><b>${esc(item.name)}</b><span>${esc(item.note)}</span></article>`)
    .join('')
  return guide(page, `<div class="pantry-grid">${cards}</div>
    <p class="tiny">Buy the jar once. A teaspoon in a recipe is costed as a share of that jar, not a new jar every time. The pantry shopping list is the actual first shop.</p>`)
}

function shop(page) {
  const tips = book.shopTips
    .map((tip, index) => `<li><i>${index + 1}</i><p><b>${esc(tip.title)}.</b> ${esc(tip.body)}</p></li>`)
    .join('')
  return guide(
    page,
    `<div class="banner"><img src="images/market.jpg" alt="" /></div>
     <div class="cols-2">
       <ol class="numlist">${tips}</ol>
       <div>
         <div class="callout"><b>Yellow stickers</b><p>${esc(book.yellowSticker)}</p></div>
         <div class="panel" style="margin-top:3.5mm"><h2>World food aisle</h2><p>${esc(book.worldFood)}</p></div>
       </div>
     </div>`,
  )
}

function substitutions(page) {
  const rows = book.substitutions
    .map((row) => `<tr><td>${esc(row.item)}</td><td>${esc(row.use)}</td><td>${esc(row.note)}</td></tr>`)
    .join('')
  return guide(
    page,
    `<table class="clean"><thead><tr><th>If you can’t find</th><th>Use</th><th>What changes</th></tr></thead><tbody>${rows}</tbody></table>
     <p class="tiny">Swaps on each recipe are for that dish. This table is the cupboard version. A vegetarian recipe in this book is its own meal — don’t just delete the meat from the other one.</p>`,
  )
}

function waste(page) {
  const cards = book.reuseStories
    .map((story) => `<article class="panel"><h2>${esc(story.title)}</h2><p>${esc(story.body)}</p></article>`)
    .join('')
  return guide(page, `<div class="cols-2">${cards}</div><div class="callout"><b>The freezer is the second fridge</b><p>${esc(book.freezerRule)}</p></div>`)
}

function breakfastPage(page, items) {
  const cards = items
    .map((item) => {
      const cost = recipeCost(item)
      return `<article class="bf-card">
        <img src="images/${esc(item.id)}.jpg" alt="" />
        <div class="bf-body">
          <h3>${esc(item.title)}</h3>
          <p class="bf-meta">${esc(item.time)} · serves ${item.serves} · ${money(cost.each)} est. a serving · ${esc(item.diet)}</p>
          <p class="bf-ing">${item.ingredients.map((ing) => `<b>${esc(ing.qty)}</b> ${esc(ing.item)}`).join(' · ')}</p>
          <ol class="bf-steps">${item.steps.map((step, index) => `<li><b>${index + 1}</b> ${esc(step)}</li>`).join('')}</ol>
        </div>
      </article>`
    })
    .join('')
  return `<section class="sheet">
    <header class="top">${brand()}<div class="kicker">Breakfasts</div></header>
    <h1 class="display">${esc(page.title)}</h1>
    <p class="lede">${esc(page.lede)}</p>
    <div class="bf-list">${cards}</div>
    ${footer(page.n, 'Breakfasts')}
  </section>`
}

function lunch(page) {
  const cards = book.lunches
    .map((item) => `<article class="panel"><h2>${esc(item.title)}</h2><p>${esc(item.body)}</p></article>`)
    .join('')
  return guide(page, `<div class="cols-2">${cards}</div>`)
}

function planner(page) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const rows = days
    .map(
      (day) => `<tr>
        <td>${day}</td>
        <td><span class="write-line"></span><span class="write-line"></span></td>
        <td><span class="write-line"></span><span class="write-line"></span></td>
        <td><span class="write-line"></span><span class="write-line"></span></td>
        <td><span class="write-line"></span></td>
      </tr>`,
    )
    .join('')
  return guide(
    page,
    `<table class="week roomy">
      <thead><tr><th>Day</th><th>Breakfast</th><th>Lunch</th><th>Dinner</th><th>Fridge or freezer</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="tiny">Write the recipe and its page. Rice and chicken you will not eat tomorrow go in the freezer the same night, not the back of the fridge.</p>`,
  )
}

function filledWeek(page) {
  const rows = book.week
    .map(
      (day) => `<tr>
        <td>${esc(day.day)}</td>
        <td class="meal"><b>${esc(day.breakfast)}</b><span>${esc(day.breakfastNote)}</span></td>
        <td class="meal"><b>${esc(day.lunch)}</b><span>${esc(day.lunchNote)}</span></td>
        <td class="meal"><b>${esc(day.dinner)}</b><span>${esc(day.dinnerNote)}</span></td>
        <td class="meal"><b>${esc(day.keep)}</b></td>
      </tr>`,
    )
    .join('')
  return guide(
    page,
    `<table class="week">
      <thead><tr><th>Day</th><th>Breakfast</th><th>Lunch</th><th>Dinner</th><th>That night</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="callout"><b>${esc(book.weekTitle)}</b><p>${esc(book.weekNote)}</p></div>`,
  )
}

function shopList(page, list) {
  const total = list.aisles.reduce((sum, aisle) => sum + aisle.items.reduce((inner, item) => inner + item.p, 0), 0)
  const blocks = list.aisles
    .map((aisle) => {
      const rows = aisle.items
        .map(
          (item) => `<div class="shop-row"><span class="box"></span><span>${esc(item.item)}${item.note ? ` <span class="qty">— ${esc(item.note)}</span>` : ''}</span><span class="qty">${esc(item.qty)}</span><span class="price">${money(item.p)}</span></div>`,
        )
        .join('')
      return `<p class="shop-aisle">${esc(aisle.name)}</p>${rows}`
    })
    .join('')
  return guide(
    page,
    `${blocks}
     <div class="total-bar"><span>${esc(list.totalLabel)}</span><b>${money(total)}</b></div>
     <p class="tiny">${esc(list.disclaimer)}</p>`,
  )
}

function opener(page, cuisine) {
  const cards = cuisine.recipes
    .map((recipe) => {
      const cost = recipeCost(recipe)
      return `<article class="dish-card">
        <img src="images/${esc(recipe.id)}.jpg" alt="" />
        <div class="txt">
          <p class="tag">${esc(recipe.diet)}</p>
          <h3>${esc(recipe.title)}</h3>
          <p class="meta">${esc(recipe.prep)} prep · ${esc(recipe.cook)} cook<br />Serves ${recipe.serves} · ${money(cost.each)} est. a serving</p>
        </div>
      </article>`
    })
    .join('')
  const chips = cuisine.shopOnce.map((item) => `<span class="chip">${esc(item)}</span>`).join('')
  return `<section class="sheet" style="--accent:${cuisine.accent};--wash:${cuisine.wash}">
    <div class="opener-hero">
      <div class="stripe"></div>
      <img src="images/${esc(cuisine.hero)}.jpg" alt="" />
      <div class="shade"></div>
      <div class="opener-copy">
        <p class="eyebrow">${esc(cuisine.region)} · two dinners</p>
        <h1>${esc(cuisine.name)}</h1>
      </div>
    </div>
    <div class="opener-main">
      <p class="intro">${esc(cuisine.intro)}</p>
      <div class="pair">${cards}</div>
      <div class="shared">
        <h2 class="sec">Buy once for both</h2>
        <div class="chips">${chips}</div>
      </div>
      <div class="tech">
        <b>${esc(cuisine.technique.title)}</b>
        <p>${esc(cuisine.technique.body)}</p>
      </div>
    </div>
    ${footer(page.n, cuisine.name)}
  </section>`
}

function recipePage(page, cuisine, recipe) {
  const cost = recipeCost(recipe)
  const ingredients = recipe.ingredients
    .map((item) => `<li><span class="qty">${esc(item.qty)}</span><span>${esc(item.item)}</span></li>`)
    .join('')
  const steps = recipe.steps
    .map((step, index) => `<li><i>${index + 1}</i><p>${esc(step)}</p></li>`)
    .join('')
  return `<section class="sheet" style="--accent:${cuisine.accent};--wash:${cuisine.wash}">
    <div class="hero">
      <div class="stripe"></div>
      <img src="images/${esc(recipe.id)}.jpg" alt="" />
      <div class="shade"></div>
      <div class="hero-copy">
        <p class="eyebrow">${esc(cuisine.name)} · ${esc(recipe.diet)}</p>
        <h2>${esc(recipe.title)}</h2>
        <p class="dek">${esc(recipe.blurb)}</p>
      </div>
    </div>
    <div class="badges">
      <div><b>${esc(recipe.prep)}</b><span>Prep</span></div>
      <div><b>${esc(recipe.cook)}</b><span>Cook</span></div>
      <div><b>${recipe.serves}</b><span>Serves</span></div>
      <div><b>${money(cost.each)}</b><span>Est. / serving</span></div>
    </div>
    <div class="cook">
      <div>
        <h3>Ingredients</h3>
        <ul class="ings">${ingredients}</ul>
      </div>
      <div>
        <h3>Method</h3>
        <ol class="steps">${steps}</ol>
      </div>
    </div>
    <aside class="notes">
      <div><b>Cost</b><p>About ${money(cost.total)} for the pot, ${money(cost.each)} a serving. UK supermarket estimate, not a guaranteed price.</p></div>
      <div><b>Swap</b><p>${esc(recipe.swap)}</p></div>
      <div class="wide"><b>Diet &amp; allergens</b><p>${esc(recipe.dietNotes)}</p></div>
      <div class="wide"><b>Keep &amp; reheat</b><p>${esc(recipe.keep)}</p></div>
      <div class="wide"><b>Tip</b><p>${esc(recipe.tip)}</p></div>
    </aside>
    ${footer(page.n, `${cuisine.name} · ${recipe.title}`)}
  </section>`
}

function shortCreator(value) {
  let creator = String(value || 'Photographer unnamed')
  creator = creator.replace(/<[^>]+>/g, ' ')
  creator = creator.replace(/https?:\/\/\S+/g, ' ')
  creator = creator.split(/[|·(]| would |appreciate|This file|This image/i)[0]
  creator = creator.replace(/\s+/g, ' ').trim()
  if (creator.length > 42) creator = `${creator.slice(0, 40).trim()}…`
  return creator || 'Photographer unnamed'
}

function sourceHost(value) {
  try {
    return new URL(value).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

function creditsPage(page, credits) {
  const blocks = credits
    .map((credit) => {
      const host = sourceHost(credit.source)
      return `<p class="credit"><b>${esc(credit.alt)}</b>${esc(shortCreator(credit.creator))} · ${esc(credit.license)}${host ? ` · ${esc(host)}` : ''}</p>`
    })
    .join('')
  return `<section class="sheet">
    <header class="top">${brand()}<div class="kicker">Credits</div></header>
    <h1 class="display">Photographs</h1>
    <p class="lede">Pictures are stored in the file, so the book opens offline. Costs are late-2026 UK supermarket estimates, not a till receipt. These are home recipes for a student kitchen, not a test-kitchen claim.</p>
    <div class="credit-grid">${blocks}</div>
    ${footer(page.n, 'Credits')}
  </section>`
}

function warn(label, text, max) {
  if (String(text).length > max) console.warn(`LONG ${label} (${String(text).length}>${max})`)
}

function audit() {
  if (book.cuisines.length !== 20) throw new Error(`Expected 20 cuisines, found ${book.cuisines.length}`)
  const meatWords = /\b(chicken|beef|pork|lamb|bacon|chorizo|fish sauce|shrimp|prawn|anchovy|drumstick|mince|sausage)\b/i
  for (const cuisine of book.cuisines) {
    if (cuisine.recipes.length !== 2) throw new Error(`${cuisine.name} needs 2 recipes`)
    const diets = cuisine.recipes.map((recipe) => recipe.diet).sort()
    if (diets.join() !== 'Meat,Vegetarian') throw new Error(`${cuisine.name} needs one meat and one vegetarian recipe`)
    for (const recipe of cuisine.recipes) {
      if (!recipe.ingredients.length || !recipe.steps.length) throw new Error(`${recipe.title} is incomplete`)
      if (recipe.steps.length > 7) throw new Error(`${recipe.title} has ${recipe.steps.length} steps`)
      if (recipe.ingredients.length > 18) throw new Error(`${recipe.title} has too many ingredients`)
      warn(recipe.title + ' blurb', recipe.blurb, 140)
      warn(recipe.title + ' swap', recipe.swap, 220)
      warn(recipe.title + ' diet', recipe.dietNotes, 280)
      warn(recipe.title + ' keep', recipe.keep, 460)
      warn(recipe.title + ' tip', recipe.tip, 180)
      recipe.steps.forEach((step, index) => warn(`${recipe.title} step ${index + 1}`, step, 320))
      const blob = recipe.ingredients.map((item) => item.item).join(' ')
      if (recipe.diet === 'Vegetarian' && meatWords.test(blob)) {
        throw new Error(`${recipe.title} is marked vegetarian but an ingredient looks like meat: ${blob.match(meatWords)[0]}`)
      }
      const cost = recipeCost(recipe)
      if (cost.total < 80) throw new Error(`${recipe.title} cost looks too low (${cost.total}p)`)
      if (cost.each > 350) console.warn(`PRICEY ${recipe.title} ${money(cost.each)} a serving`)
    }
  }
  if (book.breakfasts.length !== 10) throw new Error('Expected 10 breakfasts')
}

function buildPages() {
  const pages = [{ id: 'cover', kind: 'cover' }]
  pages.push({ id: 'contents-a', kind: 'contents', side: 'left' })
  pages.push({ id: 'contents-b', kind: 'contents', side: 'right' })
  for (const section of book.sections) pages.push({ id: section.id, kind: section.kind, kicker: section.kicker, title: section.title, lede: section.lede })
  for (const cuisine of book.cuisines) {
    pages.push({ id: cuisine.id, kind: 'opener', cuisine })
    for (const recipe of cuisine.recipes) pages.push({ id: recipe.id, kind: 'recipe', cuisine, recipe })
  }
  pages.push({ id: 'credits', kind: 'credits', kicker: 'Credits' })
  pages.forEach((page, index) => {
    page.n = index + 1
  })
  return pages
}

function renderPage(page, pages, credits) {
  if (page.kind === 'cover') return cover()
  if (page.kind === 'contents') return contentsPage(page.n, page.side, pages)
  if (page.kind === 'welcome') return welcome(page)
  if (page.kind === 'pantry') return pantry(page)
  if (page.kind === 'shop') return shop(page)
  if (page.kind === 'subs') return substitutions(page)
  if (page.kind === 'waste') return waste(page)
  if (page.kind === 'breakfasts') {
    const items = page.id === 'breakfasts-a' ? book.breakfasts.slice(0, 5) : book.breakfasts.slice(5)
    return breakfastPage(page, items)
  }
  if (page.kind === 'lunch') return lunch(page)
  if (page.kind === 'planner') return planner(page)
  if (page.kind === 'week') return filledWeek(page)
  if (page.kind === 'week-shop') return shopList(page, book.weekShop)
  if (page.kind === 'pantry-shop') return shopList(page, book.pantryShop)
  if (page.kind === 'opener') return opener(page, page.cuisine)
  if (page.kind === 'recipe') return recipePage(page, page.cuisine, page.recipe)
  if (page.kind === 'credits') return creditsPage(page, credits)
  throw new Error(`Unknown page ${page.kind}`)
}

const manifest = images()
writeFileSync(path.join(here, 'image-manifest.json'), JSON.stringify(manifest, null, 2))
if (manifestOnly) {
  console.log(`Wrote manifest with ${manifest.length} images`)
  process.exit(0)
}

audit()
const creditsPath = path.join(here, 'credits.json')
if (!existsSync(creditsPath)) throw new Error('Missing pdf/source/credits.json. Run scripts/fetch-cookbook-images.py')
const credits = JSON.parse(readFileSync(creditsPath, 'utf8'))
for (const image of manifest) {
  const file = path.join(here, 'images', image.file)
  if (!existsSync(file)) throw new Error(`Missing image ${image.file}`)
}
const pages = buildPages()
const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8" />
  <title>MealMate — Discover the world through food</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
${pages.map((page) => renderPage(page, pages, credits)).join('\n')}
</body>
</html>`
writeFileSync(path.join(here, 'cookbook.html'), html)
console.log(`PAGES ${pages.length}`)
for (const page of pages) {
  const label = page.recipe?.title || page.cuisine?.name || page.title || page.kind
  console.log(`${String(page.n).padStart(3, ' ')}  ${label}`)
}
