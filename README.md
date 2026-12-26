# MEALMATE

A premium international cookbook brand.

## Project

MEALMATE helps everyday home cooks plan affordable, practical meals.

## First product

The MealMate cookbook: 20 cuisines, 40 main recipes, breakfasts, a planner and shopping lists. Rebuild the PDF with `bash scripts/build-meal-plan-pdf.sh`.

## Technology

- Frontend: React + TypeScript + Tailwind CSS (Vite)
- Hosting: Vercel
- Payments: Stripe (not yet connected)

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server
npm run build    # build for production
```

## Project structure

```
src/
├── components/      # Navbar, Hero, Problem, HowItWorks, MealPlan,
│                    # WhatsIncluded, ProductPreview, Pricing, FAQ, Footer
├── data/            # Meal plan and FAQ content
├── hooks/           # Scroll reveal animation hook
├── App.tsx          # Root component assembling all sections
├── main.tsx         # Entry point
└── index.css        # Tailwind + global styles
```

## Design system

- **Primary**: Bright lime green (#4ADE80), matching Level Reply
- **Background**: White (#FFFFFF)
- **Accent**: Lime highlight (#84F56C) with readable green text on light backgrounds (#16A34A)
- **Typography**: Fraunces (editorial headings) + Inter (body text)
- **Spacing**: 8px grid system
- **Responsive**: Mobile-first with breakpoints at sm, md, and lg
