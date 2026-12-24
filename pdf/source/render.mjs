import { writeFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { book } from './data/book.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const manifestOnly = process.argv.includes('--manifest-only')

const esc = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]))

function recipeCost(recipe) {
  const total = recipe.ingredients.reduce((sum, item) => sum + item.p, 0)
  const each = Math.round(total / recipe.serves)
  return { total, each }
}

function poundBand(pence) {
  const pounds = Math.max(0, pence) / 100
  if (pounds < 1) return 'under £1'
  const low = Math.floor(pounds)
  const high = Math.max(low + 1, Math.ceil(pounds))
  return `£${low}–£${high}`
}

function servingBand(pence) {
  if (pence < 100) return 'Under £1'
  if (pence < 200) return '£1–£2'
  if (pence < 300) return '£2–£3'
  const low = Math.floor(pence / 100)
  return `£${low}–£${low + 1}`
}

function servingPhrase(pence) {
  if (pence < 100) return 'under £1 a serving'
  if (pence < 200) return 'under £2 a serving'
  return `about ${servingBand(pence)} a serving`
}

function costNote(total, each) {
  const pot = total < 100 ? 'under £1' : poundBand(total)
  return `Rough estimate: ${pot} for the pot (${servingPhrase(each)}) — fits comfortably within a £15–£25 weekly household budget. A UK supermarket guide, not a guaranteed price.`
}

function basketBand(pence) {
  const pounds = pence / 100
  const low = Math.floor(pounds / 5) * 5
  const high = low + 5
  return `About £${low}–£${high}`
}

function images() {
  const list = [
    { file: 'cover.jpg', query: 'indian thali curry rice feast', alt: 'A table of home-cooked food' },
    { file: 'market.jpg', query: 'tomatoes onions peppers vegetables market', alt: 'Fresh vegetables' },
    { file: 'guide-pantry.jpg', query: 'pantry jars', alt: 'Pantry jars and vegetables' },
    { file: 'guide-shop.jpg', query: 'shopping ingredients', alt: 'Rice, lentils, lemons and spices' },
    { file: 'guide-swaps.jpg', query: 'spice bowls', alt: 'Bowls of spices and dairy' },
    { file: 'guide-fresh.jpg', query: 'fresh vegetables', alt: 'Tomatoes, peppers and herbs' },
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

function icon(name) {
  const paths = {
    prep: 'M12 7v5l3 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18',
    cook: 'M8.5 14.5c.4 3.2 6.6 3.2 7 0V7h-7v7.5zM10 7V4.5M14 7V4.5M12 14.5V18',
    serves: 'M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4',
    budget: 'M16.6 7.4c-.9-1.9-2.8-3.1-5.2-3.1-3.4 0-5.6 2.4-5.6 5.6 0 2.5 1.3 4.2 3.5 5.3L7 19.6h9.8M7.3 11.8h8.2',
    meat: 'M5 14.5c1.2-5 6.5-7.2 13-4.2-1.4 5.2-6.8 7.4-13 4.2zM8.2 13.2c.8.7 1.8.6 2.6-.2',
    leaf: 'M6 18.5C12 17 16.5 11 19 5 13.5 6.2 8.5 10.5 6 18.5zM9 15.5c1.6-1.6 3.4-3.2 6-4.6',
    swap: 'M7 8h11l-3.2-3.2M17 16H6l3.2 3.2',
    allergens: 'M12 9.2v4.2M12 16.8h.01M12 4l8.2 15H3.8L12 4z',
    keep: 'M5 9h14v9.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9zM5 9l1.8-3.5h10.4L19 9M9 13.2h6',
    tip: 'M9.2 18h5.6M10 20.5h4M12 3.8a5.4 5.4 0 0 1 2.6 10c-.5.4-.9.9-.9 1.7h-3.4c0-.8-.4-1.3-.9-1.7A5.4 5.4 0 0 1 12 3.8z',
  }
  return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
}

function dietPill(diet) {
  const veg = diet === 'Vegetarian'
  return `<span class="diet-pill ${veg ? 'veg' : 'meat'}">${icon(veg ? 'leaf' : 'meat')}${veg ? 'Vegetarian' : 'Meat'}</span>`
}

function leadIn(step) {
  const period = step.indexOf('. ')
  if (period >= 12 && period <= 52) {
    return { lead: step.slice(0, period + 1), rest: step.slice(period + 2).trim() }
  }
  const words = step.split(' ')
  const count = words.length > 7 ? 3 : 2
  const lead = words.slice(0, count).join(' ')
  return { lead, rest: words.slice(count).join(' ') }
}

function ingredientGroup(item) {
  const text = `${item.qty} ${item.item}`.toLowerCase()
  if (/to serve|rice|pitta|couscous|bulgur|noodle|tortilla|bread|naan/.test(text)) return 'To serve'
  if (/(^|\s)(tsp|pinch)\b/.test(text) && /salt|pepper|cumin|coriander|turmeric|paprika|masala|oregano|thyme|cinnamon|chilli|allspice|berbere|nutmeg|curry powder|garam|harissa|sesame/.test(text)) {
    return 'Spices'
  }
  return 'For the pot'
}

function ingredientList(items) {
  const order = ['For the pot', 'Spices', 'To serve']
  const buckets = Object.fromEntries(order.map((name) => [name, []]))
  for (const item of items) buckets[ingredientGroup(item)].push(item)
  return order
    .filter((name) => buckets[name].length)
    .map(
      (name) => `<p class="ing-label">${esc(name)}</p><ul class="ings">${buckets[name]
        .map((item) => `<li><span class="qty">${esc(item.qty)}</span><span>${esc(item.item)}</span></li>`)
        .join('')}</ul>`,
    )
    .join('')
}

function flag(id) {
  const draw = {
    indian: '<rect width="12" height="2.67" fill="#FF9933"/><rect y="2.67" width="12" height="2.66" fill="#fff"/><rect y="5.33" width="12" height="2.67" fill="#138808"/><circle cx="6" cy="4" r="0.7" fill="#000080"/>',
    jamaican: '<rect width="12" height="8" fill="#009B3A"/><polygon points="0,0 6,4 0,8" fill="#000"/><polygon points="12,0 6,4 12,8" fill="#000"/><polygon points="6,0.6 11.2,4 6,7.4 0.8,4" fill="#FED100"/>',
    mexican: '<rect width="4" height="8" fill="#006847"/><rect x="4" width="4" height="8" fill="#fff"/><rect x="8" width="4" height="8" fill="#CE1126"/>',
    italian: '<rect width="4" height="8" fill="#009246"/><rect x="4" width="4" height="8" fill="#fff"/><rect x="8" width="4" height="8" fill="#CE2B37"/>',
    chinese: '<rect width="12" height="8" fill="#DE2910"/><polygon points="2.2,1.2 2.5,2.1 3.4,2.1 2.7,2.6 3,3.5 2.2,3 1.4,3.5 1.7,2.6 1,2.1 1.9,2.1" fill="#FFDE00"/>',
    thai: '<rect width="12" height="1.6" fill="#A51931"/><rect y="1.6" width="12" height="1.6" fill="#fff"/><rect y="3.2" width="12" height="1.6" fill="#2D2A4A"/><rect y="4.8" width="12" height="1.6" fill="#fff"/><rect y="6.4" width="12" height="1.6" fill="#A51931"/>',
    greek: '<rect width="12" height="8" fill="#0D5EAF"/><rect y="0.9" width="12" height="0.9" fill="#fff"/><rect y="2.7" width="12" height="0.9" fill="#fff"/><rect y="4.5" width="12" height="0.9" fill="#fff"/><rect y="6.3" width="12" height="0.9" fill="#fff"/><rect width="4.4" height="4.4" fill="#0D5EAF"/><rect x="1.8" width="0.8" height="4.4" fill="#fff"/><rect y="1.8" width="4.4" height="0.8" fill="#fff"/>',
    japanese: '<rect width="12" height="8" fill="#fff"/><circle cx="6" cy="4" r="2.1" fill="#BC002D"/>',
    nigerian: '<rect width="4" height="8" fill="#008751"/><rect x="4" width="4" height="8" fill="#fff"/><rect x="8" width="4" height="8" fill="#008751"/>',
    moroccan: '<rect width="12" height="8" fill="#C1272D"/><polygon points="6,1.6 6.5,3.2 8.2,3.2 6.8,4.2 7.3,5.8 6,4.8 4.7,5.8 5.2,4.2 3.8,3.2 5.5,3.2" fill="#006233"/>',
    korean: '<rect width="12" height="8" fill="#fff"/><circle cx="6" cy="4" r="1.7" fill="#CD2E3A"/><path d="M6 2.3a1.7 1.7 0 0 1 0 3.4 0.85 0.85 0 0 0 0-1.7 0.85 0.85 0 0 1 0-1.7z" fill="#0047A0"/>',
    turkish: '<rect width="12" height="8" fill="#E30A17"/><circle cx="5" cy="4" r="1.8" fill="#fff"/><circle cx="5.6" cy="4" r="1.45" fill="#E30A17"/>',
    lebanese: '<rect width="12" height="2.2" fill="#EE161F"/><rect y="2.2" width="12" height="3.6" fill="#fff"/><rect y="5.8" width="12" height="2.2" fill="#EE161F"/><polygon points="6,3 6.5,4.4 6,5.6 5.5,4.4" fill="#00A651"/>',
    spanish: '<rect width="12" height="2" fill="#AA151B"/><rect y="2" width="12" height="4" fill="#F1BF00"/><rect y="6" width="12" height="2" fill="#AA151B"/>',
    vietnamese: '<rect width="12" height="8" fill="#DA251D"/><polygon points="6,1.8 6.6,3.6 8.5,3.6 7,4.7 7.6,6.5 6,5.4 4.4,6.5 5,4.7 3.5,3.6 5.4,3.6" fill="#FF0"/>',
    ethiopian: '<rect width="12" height="2.67" fill="#078930"/><rect y="2.67" width="12" height="2.66" fill="#FCDD09"/><rect y="5.33" width="12" height="2.67" fill="#DA121A"/><circle cx="6" cy="4" r="0.8" fill="#0F47AF"/>',
    polish: '<rect width="12" height="4" fill="#fff"/><rect y="4" width="12" height="4" fill="#DC143C"/>',
    brazilian: '<rect width="12" height="8" fill="#009C3B"/><polygon points="6,1.1 11,4 6,6.9 1,4" fill="#FFDF00"/><circle cx="6" cy="4" r="1.35" fill="#002776"/>',
    malaysian: '<rect width="12" height="8" fill="#fff"/><rect width="12" height="1.15" fill="#CC0001"/><rect y="2.3" width="12" height="1.15" fill="#CC0001"/><rect y="4.6" width="12" height="1.15" fill="#CC0001"/><rect y="6.85" width="12" height="1.15" fill="#CC0001"/><rect width="6" height="4.6" fill="#010066"/><circle cx="2.6" cy="2.2" r="0.9" fill="#FFCC00"/>',
    french: '<rect width="4" height="8" fill="#0055A4"/><rect x="4" width="4" height="8" fill="#fff"/><rect x="8" width="4" height="8" fill="#EF4135"/>',
  }
  return `<span class="flag">${`<svg viewBox="0 0 12 8">${draw[id] || ''}</svg>`}</span>`
}

function footer(n, label) {
  return `<footer class="foot"><span class="foot-brand"><img src="logo.jpg" alt="" /><span>MealMate</span><span class="edition">· Dec 2026</span></span><span>${esc(label)}</span><b>${n}</b></footer>`
}

function brand(light = false) {
  return `<div class="brand${light ? ' light' : ''}"><img src="logo.jpg" alt="" /><span>MEALMATE</span></div>`
}

function cover() {
  const features = [
    [icon('serves'), 'Meat and vegetarian', 'Two complete mains for every cuisine.'],
    [icon('prep'), 'A clear weekly plan', 'Cook in fours, then eat the leftovers safely.'],
    [icon('budget'), 'Rough UK budgets', 'Supermarket bands, not penny promises.'],
  ]
  return `<section class="sheet cover">
    <header class="cover-mast">
      ${brand(false)}
      <p class="cover-tag">20 cuisines<br />40 main recipes<br />10 breakfasts</p>
    </header>
    <div class="cover-split">
      <div class="cover-copy">
        <p class="cover-kicker">An international cookbook</p>
        <h1>Discover the world through food.</h1>
        <p class="position">Affordable international recipes made simple for everyday home cooking.</p>
        <ul class="cover-features">
          ${features.map(([mark, title, body]) => `<li><span class="badge">${mark}</span><div><b>${title}</b><span>${body}</span></div></li>`).join('')}
        </ul>
      </div>
      <img class="cover-hero" src="images/cover.jpg" alt="" />
    </div>
    <ul class="cover-stats">
      <li><span class="badge">${icon('serves')}</span><div><b>20</b><span>Cuisines</span></div></li>
      <li><span class="badge">${icon('cook')}</span><div><b>40</b><span>Main recipes</span></div></li>
      <li><span class="badge">${icon('prep')}</span><div><b>10</b><span>Breakfasts</span></div></li>
    </ul>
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
        `<div class="toc-row"><span class="toc-name main">${flag(cuisine.id)}${esc(cuisine.name)}</span><span class="toc-dots"></span><span class="toc-num">${byId[cuisine.id]}</span></div>`,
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
      : `<p class="toc-label">Breakfasts</p>${breakfasts}<p class="toc-label">Also in the book</p>${start}${tocRow('A note from MealMate', byId.credits)}`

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

function guide(page, inner, extras = {}) {
  const photo = extras.photo
    ? `<div class="guide-photo"><img src="images/${extras.photo}" alt="" /></div>`
    : ''
  const note = extras.note ? `<div class="guide-note">${extras.note}</div>` : ''
  const cls = photo ? ' with-photo' : ''
  return `<section class="sheet guide">
    <header class="top">${brand()}<div class="kicker">${esc(page.kicker)}</div></header>
    <h1 class="display">${esc(page.title)}</h1>
    ${page.lede ? `<p class="lede">${esc(page.lede)}</p>` : ''}
    <div class="body${page.lede ? '' : ' tall'}${cls}">${inner}</div>
    ${note}
    ${photo}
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
  return guide(page, `<div class="pantry-grid">${cards}</div>`, {
    photo: 'guide-pantry.jpg',
    note: '<b>Buy the jar once.</b> A teaspoon in a recipe is a share of that jar. The pantry shopping list is the first shop.',
  })
}

function shop(page) {
  const tips = book.shopTips
    .map((tip, index) => `<li><i>${index + 1}</i><p><b>${esc(tip.title)}.</b> ${esc(tip.body)}</p></li>`)
    .join('')
  return guide(
    page,
    `<div class="cols-2">
       <ol class="numlist">${tips}</ol>
       <div>
         <div class="callout"><b>Yellow stickers</b><p>${esc(book.yellowSticker)}</p></div>
         <div class="panel" style="margin-top:3.5mm"><h2>World food aisle</h2><p>${esc(book.worldFood)}</p></div>
       </div>
     </div>`,
    {
      photo: 'guide-shop.jpg',
      note: '<b>One list, one trip.</b> Phone in hand, top to bottom. A second trip for a missing onion is where the money goes.',
    },
  )
}

function swapBadge(item) {
  const kind = {
    Gochujang: 'spice',
    Doubanjiang: 'spice',
    Berbere: 'spice',
    'Japanese curry block': 'spice',
    Saffron: 'spice',
    Paneer: 'dairy',
    'Twaróg': 'dairy',
    'Single cream': 'dairy',
    Tamarind: 'citrus',
    'Preserved lemon': 'citrus',
    'Scotch bonnet': 'veg',
    Plantain: 'veg',
    Injera: 'grain',
    'Couscous or bulgur': 'grain',
    'Fish sauce': 'sauce',
    Mirin: 'sauce',
    'Dendê oil': 'sauce',
    'Kecap manis': 'sauce',
  }[item] || 'spice'
  const label = { spice: 'Spice', dairy: 'Dairy', citrus: 'Acid', veg: 'Veg', grain: 'Grain', sauce: 'Sauce' }[kind]
  const marks = {
    spice: '<path d="M12 3.2l1.5 3.8 4 .6-3 2.6.9 3.9L12 12.2 8.6 14.1l.9-3.9-3-2.6 4-.6L12 3.2z" fill="currentColor"/>',
    dairy: '<path d="M9 3.5h6l.8 4.2V18a2 2 0 0 1-2 2H10.2a2 2 0 0 1-2-2V7.7L9 3.5z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8.2 9.2h7.6" stroke="currentColor" stroke-width="1.7"/>',
    citrus: '<circle cx="12" cy="13" r="6.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 6.8V3.4M9.4 4.6 12 6.6l2.6-2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    veg: '<path d="M6.2 17.8C11.2 16 15 11.2 18 5.2 13.2 6.8 9.2 11 6.2 17.8z" fill="currentColor"/>',
    grain: '<path d="M12 20.5V4M12 8c2.6-1.6 4.6-1.5 6.4.2-2 1-4 1.6-6.4.6M12 12.2c-2.6-1.6-4.6-1.5-6.4.2 2 1 4 1.6 6.4.6M12 16.4c2.6-1.6 4.6-1.5 6.4.2-2 1-4 1.6-6.4.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    sauce: '<path d="M10 3h4v2.6l1.6 1.8V18a2 2 0 0 1-2 2h-3.2a2 2 0 0 1-2-2V7.4L10 5.6V3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  }
  return `<span class="cat cat-${kind}"><svg viewBox="0 0 24 24" aria-hidden="true">${marks[kind]}</svg><b>${label}</b></span>`
}

function substitutions(page) {
  const rows = book.substitutions
    .map((row) => `<tr><td class="swap-item">${swapBadge(row.item)}<span>${esc(row.item)}</span></td><td>${esc(row.use)}</td><td>${esc(row.note)}</td></tr>`)
    .join('')
  return guide(
    page,
    `<table class="clean swaps"><thead><tr><th>If you can’t find</th><th>Use</th><th>What changes</th></tr></thead><tbody>${rows}</tbody></table>`,
    {
      photo: 'guide-swaps.jpg',
      note: '<b>How to use this.</b> Swaps on each recipe are for that dish. A vegetarian recipe here is its own meal.',
    },
  )
}

function waste(page) {
  const cards = book.reuseStories
    .map((story) => `<article class="panel"><h2>${esc(story.title)}</h2><p>${esc(story.body)}</p></article>`)
    .join('')
  return guide(page, `<div class="cols-2">${cards}</div>`, {
    photo: 'guide-fresh.jpg',
    note: `<b>The freezer is the second fridge.</b> ${esc(book.freezerRule)}`,
  })
}

function breakfastPage(page, items) {
  const cards = items
    .map((item) => {
      const cost = recipeCost(item)
      return `<article class="bf-card">
        <img src="images/${esc(item.id)}.jpg" alt="" />
        <div class="bf-body">
          <h3>${esc(item.title)}</h3>
          <p class="bf-meta">${esc(item.time)} · serves ${item.serves} · Est. ${servingBand(cost.each)} a serving · ${esc(item.diet)}</p>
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
    <div class="guide-note simple-note"><b>Keeping it simple is key.</b> One person, ordinary shops, and a meal you can cook before the day runs away.</div>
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

function weekPhoto(label) {
  const pairs = [
    [/chole/i, 'punjabi-chole.jpg'],
    [/toastie/i, 'cheese-chilli-toastie.jpg'],
    [/tikka/i, 'chicken-tikka-masala.jpg'],
    [/omelette/i, 'masala-omelette.jpg'],
    [/mujadara/i, 'mujadara.jpg'],
    [/yoghurt/i, 'yoghurt-honey-orange.jpg'],
    [/porridge/i, 'apple-cinnamon-porridge.jpg'],
    [/black bean/i, 'black-bean-breakfast-taco.jpg'],
    [/tinga/i, 'chicken-tinga-tacos.jpg'],
    [/pancake/i, 'banana-oat-pancakes.jpg'],
    [/shakshuka/i, 'shakshuka-for-one.jpg'],
    [/tortilla/i, 'tortilla-de-patatas.jpg'],
  ]
  const hit = pairs.find(([pattern]) => pattern.test(label))
  return hit ? hit[1] : 'cover.jpg'
}

function glanceCell(name, note) {
  return `<td class="meal glance"><img src="images/${weekPhoto(name)}" alt="" /><div><b>${esc(name)}</b><span>${esc(note)}</span></div></td>`
}

function filledWeek(page) {
  const rows = book.week
    .map(
      (day) => `<tr>
        <td>${esc(day.day)}</td>
        ${glanceCell(day.breakfast, day.breakfastNote)}
        ${glanceCell(day.lunch, day.lunchNote)}
        ${glanceCell(day.dinner, day.dinnerNote)}
      </tr>`,
    )
    .join('')
  return guide(
    page,
    `<table class="week glance-week">
      <thead><tr><th></th><th>Breakfast</th><th>Lunch</th><th>Dinner</th></tr></thead>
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
          (item) => `<div class="shop-row"><span class="box"></span><span>${esc(item.item)}${item.note ? ` <span class="qty">— ${esc(item.note)}</span>` : ''}</span><span class="qty">${esc(item.qty)}</span><span class="price">${servingBand(item.p)}</span></div>`,
        )
        .join('')
      return `<p class="shop-aisle">${esc(aisle.name)}</p>${rows}`
    })
    .join('')
  return guide(
    page,
    `${blocks}
     <div class="total-bar"><span>${esc(list.totalLabel)}</span><b>${basketBand(total)}</b></div>
     <p class="tiny">${esc(list.disclaimer)}</p>`,
  )
}

function opener(page, cuisine) {
  const cards = cuisine.recipes
    .map((recipe) => {
      const cost = recipeCost(recipe)
      const kind = recipe.diet === 'Vegetarian' ? 'veg' : 'meat'
      return `<article class="dish-card ${kind}">
        <img src="images/${esc(recipe.id)}.jpg" alt="" />
        <div class="txt">
          ${dietPill(recipe.diet)}
          <h3>${esc(recipe.title)}</h3>
          <p class="meta">${esc(recipe.prep)} prep · ${esc(recipe.cook)} cook<br />Serves ${recipe.serves} · Est. ${servingBand(cost.each)} / serving</p>
        </div>
      </article>`
    })
    .join('')
  const chips = cuisine.shopOnce.map((item) => `<span class="chip">${esc(item)}</span>`).join('')
  return `<section class="sheet" style="--accent:${cuisine.accent};--wash:${cuisine.wash}">
    <div class="opener-hero">
      <div class="stripe"></div>
      <img src="images/${esc(cuisine.hero)}.jpg" alt="" />
    </div>
    <div class="opener-main">
      <div class="opener-id">${flag(cuisine.id)}<div><p class="eyebrow">${esc(cuisine.region)} · two dinners</p><h1>${esc(cuisine.name)}</h1></div></div>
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
  const kind = recipe.diet === 'Vegetarian' ? 'veg' : 'meat'
  const steps = recipe.steps
    .map((step, index) => {
      const { lead, rest } = leadIn(step)
      return `<li><i>${index + 1}</i><p><b>${esc(lead)}</b> ${esc(rest)}</p></li>`
    })
    .join('')
  return `<section class="sheet recipe is-${kind}" style="--accent:${cuisine.accent};--wash:${cuisine.sage || '#E5EFE6'}">
    <header class="top">${brand()}<div class="crumb">${flag(cuisine.id)}<span>${esc(cuisine.name)}</span>${dietPill(recipe.diet)}</div></header>
    <h2 class="recipe-title">${esc(recipe.title)}</h2>
    <p class="recipe-dek">${esc(recipe.blurb)}</p>
    <div class="hero">
      <img src="images/${esc(recipe.id)}.jpg" alt="" />
    </div>
    <div class="badges">
      <div>${icon('prep')}<b>${esc(recipe.prep)}</b><span>Prep</span></div>
      <div>${icon('cook')}<b>${esc(recipe.cook)}</b><span>Cook</span></div>
      <div>${icon('serves')}<b>${recipe.serves}</b><span>Serves</span></div>
      <div>${icon('budget')}<b>${servingBand(cost.each)}</b><span>Est. / serving</span></div>
    </div>
    <div class="cook">
      <div class="ing-card">
        <h3>Ingredients</h3>
        ${ingredientList(recipe.ingredients)}
      </div>
      <div class="method">
        <h3>Method</h3>
        <ol class="steps">${steps}</ol>
      </div>
    </div>
    <aside class="notes">
      <div class="wide"><b>${icon('budget')} Cost</b><p>${esc(costNote(cost.total, cost.each))}</p></div>
      <div class="wide"><b>${icon('swap')} Swap</b><p>${esc(recipe.swap)}</p></div>
      <div class="wide"><b>${icon('allergens')} Diet &amp; allergens</b><p>${esc(recipe.dietNotes)}</p></div>
      <div class="wide"><b>${icon('keep')} Keep &amp; reheat</b><p>${esc(recipe.keep)}</p></div>
      <div class="wide"><b>${icon('tip')} Tip</b><p>${esc(recipe.tip)}</p></div>
    </aside>
    ${footer(page.n, `${cuisine.name} · ${recipe.title}`)}
  </section>`
}

function creditsPage(page) {
  return `<section class="sheet">
    <header class="top">${brand()}<div class="kicker">Colophon</div></header>
    <h1 class="display">A note from MealMate</h1>
    <p class="lede">Discover the world through food. Affordable international recipes made simple for everyday home cooking.</p>
    <div class="body">
      <div class="cols-2">
        <div class="panel"><h2>This edition</h2><p>December 2026. Twenty cuisines, forty main recipes and ten breakfasts for a UK home kitchen. Photographs in this book are MealMate studio images, made for this edition.</p></div>
        <div class="panel"><h2>About the costs</h2><p>The bands are rough UK supermarket guides, not a till receipt and not a promise. Recipes are practical home versions. This book does not claim a test kitchen cooked every pot.</p></div>
      </div>
      <div class="callout" style="margin-top:8mm"><b>Cook with care.</b><p>Cool food fast, keep the fridge at 5°C or below, and reheat until piping hot, only once.</p></div>
    </div>
    ${footer(page.n, 'Colophon')}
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
      if (cost.each > 350) console.warn(`PRICEY ${recipe.title} ${servingBand(cost.each)} a serving`)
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

function renderPage(page, pages) {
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
  if (page.kind === 'credits') return creditsPage(page)
  throw new Error(`Unknown page ${page.kind}`)
}

const manifest = images()
writeFileSync(path.join(here, 'image-manifest.json'), JSON.stringify(manifest, null, 2))
if (manifestOnly) {
  console.log(`Wrote manifest with ${manifest.length} images`)
  process.exit(0)
}

audit()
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
${pages.map((page) => renderPage(page, pages)).join('\n')}
</body>
</html>`
writeFileSync(path.join(here, 'cookbook.html'), html)
console.log(`PAGES ${pages.length}`)
for (const page of pages) {
  const label = page.recipe?.title || page.cuisine?.name || page.title || page.kind
  console.log(`${String(page.n).padStart(3, ' ')}  ${label}`)
}
