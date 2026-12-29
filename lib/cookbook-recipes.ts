/* Generated from pdf/source/data. Do not edit by hand. */
export type CookbookIngredient = { qty: string; item: string }

export type CookbookRecipe = {
  id: string
  title: string
  diet: string
  serves: number
  prep?: string
  cook?: string
  time?: string
  blurb?: string
  ingredients: CookbookIngredient[]
  steps: string[]
}

export type CookbookCuisine = {
  id: string
  name: string
  region: string
  intro: string
  recipes: CookbookRecipe[]
}

export const cookbookCuisines: CookbookCuisine[] = [
  {
    "id": "indian",
    "name": "Indian",
    "region": "South Asia",
    "intro": "A tomato-and-cream chicken curry, and spinach with paneer. Both want the same onions, ginger, garlic and garam masala. Cook the rice in a separate pan so a thick sauce stays thick.",
    "recipes": [
      {
        "id": "chicken-tikka-masala",
        "title": "Chicken tikka masala",
        "diet": "Meat",
        "serves": 4,
        "prep": "20 min",
        "cook": "35 min",
        "blurb": "Yoghurt-marinated chicken in a tomato and cream sauce, with rice.",
        "ingredients": [
          {
            "qty": "600g",
            "item": "boneless skinless chicken thighs, in chunks"
          },
          {
            "qty": "150g",
            "item": "natural yoghurt"
          },
          {
            "qty": "3",
            "item": "garlic cloves, grated"
          },
          {
            "qty": "20g",
            "item": "ginger, grated"
          },
          {
            "qty": "1 tsp",
            "item": "ground cumin"
          },
          {
            "qty": "1 tsp",
            "item": "ground coriander"
          },
          {
            "qty": "1 tsp",
            "item": "garam masala"
          },
          {
            "qty": "1 tsp",
            "item": "mild chilli powder"
          },
          {
            "qty": "½ tsp",
            "item": "turmeric"
          },
          {
            "qty": "1 tsp",
            "item": "fine salt"
          },
          {
            "qty": "2 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "2",
            "item": "onions, finely sliced"
          },
          {
            "qty": "400g",
            "item": "tin chopped tomatoes"
          },
          {
            "qty": "1 tbsp",
            "item": "tomato purée"
          },
          {
            "qty": "1 tsp",
            "item": "sugar"
          },
          {
            "qty": "100ml",
            "item": "single cream"
          },
          {
            "qty": "300g",
            "item": "basmati rice"
          },
          {
            "qty": "a handful",
            "item": "coriander, plus a lemon wedge"
          }
        ],
        "steps": [
          "Stir the yoghurt with half the garlic and ginger, the cumin, ground coriander, chilli powder, turmeric, ½ tsp salt and 1 tbsp oil. Fold in the chicken and leave it for 15 minutes.",
          "Heat the remaining oil in a wide pan. Brown the chicken in two batches for about 3 minutes, until coloured. It finishes in the sauce. Lift it out.",
          "Fry the onions with a pinch of salt for 8–10 minutes, until the edges turn gold. Add the rest of the garlic and ginger for one minute.",
          "Stir in the tomato purée, tomatoes, sugar and ½ tsp salt. Simmer 8 minutes, until the sauce is thicker than when it went in.",
          "Return the chicken and any juices. Simmer 10 minutes. Cut a thick piece: no pink in the middle. 75°C if you have a thermometer.",
          "Off a hard boil, stir in the cream and garam masala and cook 2 minutes on low. Boil the rinsed rice in plenty of salted water for 10–12 minutes, drain, and serve with coriander and lemon."
        ]
      },
      {
        "id": "palak-paneer",
        "title": "Palak paneer",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "15 min",
        "cook": "25 min",
        "blurb": "Spinach cooked down with spices, with fried paneer and rice.",
        "ingredients": [
          {
            "qty": "450g",
            "item": "paneer, cubed (two 226g blocks)"
          },
          {
            "qty": "500g",
            "item": "frozen spinach"
          },
          {
            "qty": "1",
            "item": "onion, chopped"
          },
          {
            "qty": "3",
            "item": "garlic cloves, grated"
          },
          {
            "qty": "15g",
            "item": "ginger, grated"
          },
          {
            "qty": "1",
            "item": "green chilli, chopped"
          },
          {
            "qty": "1 tsp",
            "item": "cumin"
          },
          {
            "qty": "1 tsp",
            "item": "garam masala"
          },
          {
            "qty": "½ tsp",
            "item": "turmeric"
          },
          {
            "qty": "1 tsp",
            "item": "fine salt"
          },
          {
            "qty": "2 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "3 tbsp",
            "item": "single cream or yoghurt"
          },
          {
            "qty": "½",
            "item": "lemon"
          },
          {
            "qty": "300g",
            "item": "basmati rice"
          }
        ],
        "steps": [
          "Heat 1 tbsp oil and fry the paneer until the edges are gold. Set it aside. It only needs colour.",
          "Chop the spinach small once it has thawed enough to cut. You do not need a blender. Heat the rest of the oil, fry the cumin for 20 seconds, then the onion for about 6 minutes until soft.",
          "Add garlic, ginger and chilli for one minute. Add the spinach, turmeric, salt and 4 tbsp water. Cover and cook 8 minutes, stirring once, until the spinach is soft.",
          "Stir in the garam masala and cream. Fold in the paneer and simmer 4 minutes on low, so the cheese warms through without turning rubbery.",
          "Add a squeeze of lemon and taste for salt. Boil the rice in salted water for 10–12 minutes and drain.",
          "Serve the spinach with the rice. The paneer is the protein in the bowl."
        ]
      }
    ]
  },
  {
    "id": "jamaican",
    "name": "Jamaican",
    "region": "Caribbean",
    "intro": "Oven jerk chicken with rice and peas, and a coconut vegetable stew in the Ital tradition. Allspice, thyme and scotch bonnet do the seasoning. A little goes a long way with the chilli.",
    "recipes": [
      {
        "id": "jerk-chicken-rice-peas",
        "title": "Jerk chicken with rice and peas",
        "diet": "Meat",
        "serves": 4,
        "prep": "20 min",
        "cook": "45 min",
        "blurb": "Roasted chicken in a homemade jerk rub, with coconut rice and kidney beans.",
        "ingredients": [
          {
            "qty": "1kg",
            "item": "bone-in chicken thighs"
          },
          {
            "qty": "3",
            "item": "garlic cloves"
          },
          {
            "qty": "15g",
            "item": "ginger"
          },
          {
            "qty": "4",
            "item": "spring onions"
          },
          {
            "qty": "½",
            "item": "scotch bonnet, seeds removed"
          },
          {
            "qty": "1 tsp",
            "item": "allspice"
          },
          {
            "qty": "1 tsp",
            "item": "dried thyme"
          },
          {
            "qty": "1 tsp",
            "item": "paprika"
          },
          {
            "qty": "1 tbsp",
            "item": "brown sugar"
          },
          {
            "qty": "1 tbsp",
            "item": "soy sauce"
          },
          {
            "qty": "1 tbsp",
            "item": "vegetable oil, plus 1 tsp"
          },
          {
            "qty": "1 tbsp",
            "item": "lime juice"
          },
          {
            "qty": "1 tsp",
            "item": "fine salt"
          },
          {
            "qty": "300g",
            "item": "long-grain rice, rinsed"
          },
          {
            "qty": "400g",
            "item": "tin kidney beans, drained"
          },
          {
            "qty": "200ml",
            "item": "coconut milk"
          },
          {
            "qty": "250ml",
            "item": "water"
          }
        ],
        "steps": [
          "Heat the oven to 200°C fan (220°C conventional / gas 7). Finely chop the garlic, ginger, spring onions and scotch bonnet. Mix with the allspice, thyme, paprika, sugar, soy, 1 tbsp oil, lime and salt. Rub it over the chicken, under the skin if you can.",
          "Roast skin-side up for 40–45 minutes. The thickest part should be 75°C, with no pink at the bone. Rest 5 minutes.",
          "Put the rice, beans, coconut milk, water, a pinch of thyme and ½ tsp salt in a saucepan.",
          "Boil, then cover and cook on low for 15 minutes. Take it off the heat and leave the lid on for 5 minutes. Do not stir while it cooks.",
          "Fluff the rice and taste for salt. Serve a thigh with a ladle of rice and peas.",
          "Wash the board, knife and hands after the raw chicken, before you touch the rice."
        ]
      },
      {
        "id": "ital-pumpkin-stew",
        "title": "Ital pumpkin stew",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "15 min",
        "cook": "35 min",
        "blurb": "Pumpkin, sweet potato and kidney beans in coconut, thyme and allspice.",
        "ingredients": [
          {
            "qty": "700g",
            "item": "pumpkin or butternut, in 3cm chunks"
          },
          {
            "qty": "2",
            "item": "sweet potatoes, in chunks"
          },
          {
            "qty": "1",
            "item": "onion, sliced"
          },
          {
            "qty": "3",
            "item": "garlic cloves"
          },
          {
            "qty": "4",
            "item": "spring onions"
          },
          {
            "qty": "½",
            "item": "scotch bonnet, seeds removed"
          },
          {
            "qty": "1 tsp",
            "item": "dried thyme"
          },
          {
            "qty": "1 tsp",
            "item": "allspice"
          },
          {
            "qty": "2 × 400g",
            "item": "tins kidney beans, drained"
          },
          {
            "qty": "200ml",
            "item": "coconut milk"
          },
          {
            "qty": "200ml",
            "item": "water"
          },
          {
            "qty": "1 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "1 tsp",
            "item": "fine salt"
          },
          {
            "qty": "300g",
            "item": "long-grain rice"
          },
          {
            "qty": "1",
            "item": "lime"
          }
        ],
        "steps": [
          "Heat the oil and fry the onion for 5 minutes. Add garlic, spring onion, thyme, allspice and scotch bonnet for 1 minute.",
          "Add the pumpkin, sweet potato, beans, coconut milk, water and salt. The liquid should almost cover the vegetables. Add a splash of water if it does not.",
          "Cover and simmer 20–25 minutes, until a piece of sweet potato is tender when you pierce it. Stir once so the bottom does not catch.",
          "Taste for salt. If it is watery, simmer uncovered for 3 minutes. Finish with lime.",
          "Boil the rice in salted water for 11–12 minutes and drain.",
          "Serve the stew on the rice. Strict Ital cooking often skips salt. This version is salted, because it is dinner."
        ]
      }
    ]
  },
  {
    "id": "mexican",
    "name": "Mexican",
    "region": "Mexico",
    "intro": "Shredded chicken in a smoky tomato sauce, and black bean enchiladas baked in salsa verde. Cumin, onion and a warming method for tortillas cover both.",
    "recipes": [
      {
        "id": "chicken-tinga-tacos",
        "title": "Chicken tinga tacos",
        "diet": "Meat",
        "serves": 4,
        "prep": "15 min",
        "cook": "30 min",
        "blurb": "Shredded chicken in chipotle-tomato sauce, piled into warm tortillas.",
        "ingredients": [
          {
            "qty": "500g",
            "item": "boneless skinless chicken thighs"
          },
          {
            "qty": "1½",
            "item": "onions"
          },
          {
            "qty": "3",
            "item": "garlic cloves"
          },
          {
            "qty": "400g",
            "item": "tin chopped tomatoes"
          },
          {
            "qty": "1 tbsp",
            "item": "tomato purée"
          },
          {
            "qty": "1 tsp",
            "item": "chipotle paste, or smoked paprika plus a pinch of chilli"
          },
          {
            "qty": "1 tsp",
            "item": "dried oregano"
          },
          {
            "qty": "1 tsp",
            "item": "ground cumin"
          },
          {
            "qty": "1 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "¾ tsp",
            "item": "fine salt"
          },
          {
            "qty": "8",
            "item": "small corn tortillas"
          },
          {
            "qty": "a handful",
            "item": "coriander"
          },
          {
            "qty": "1",
            "item": "lime"
          },
          {
            "qty": "2 tbsp",
            "item": "soured cream or yoghurt"
          }
        ],
        "steps": [
          "Put the chicken in a saucepan, cover with water, and add a pinch of salt and half an onion. Simmer 15 minutes. Lift the chicken out, keep 150ml of the liquid, and shred the meat with two forks.",
          "Heat the oil. Fry the rest of the sliced onion for 6 minutes until soft. Add garlic, oregano and cumin for 30 seconds.",
          "Add the tomatoes, tomato purée, chipotle or paprika, salt and the 150ml cooking liquid. Simmer 8 minutes until it looks like a thick sauce, not a soup.",
          "Stir in the chicken and cook 3 minutes. Taste. It should be savoury and a little smoky. Check a piece is hot through.",
          "Warm the tortillas in a dry pan, about 20 seconds a side, and wrap them in a tea towel.",
          "Serve with chopped onion, coriander, lime and soured cream. Wash your hands and the board after the raw chicken, before you chop the garnish."
        ]
      },
      {
        "id": "black-bean-enchiladas",
        "title": "Black bean enchiladas",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "20 min",
        "cook": "25 min",
        "blurb": "Black beans rolled in tortillas, baked under salsa verde and cheese.",
        "ingredients": [
          {
            "qty": "2 × 400g",
            "item": "tins black beans, drained"
          },
          {
            "qty": "1",
            "item": "onion, chopped"
          },
          {
            "qty": "2",
            "item": "garlic cloves"
          },
          {
            "qty": "1 tsp",
            "item": "ground cumin"
          },
          {
            "qty": "1 tsp",
            "item": "smoked paprika"
          },
          {
            "qty": "½ tsp",
            "item": "chilli powder"
          },
          {
            "qty": "½ tsp",
            "item": "fine salt"
          },
          {
            "qty": "1 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "300g",
            "item": "salsa verde, from a jar"
          },
          {
            "qty": "8",
            "item": "soft wheat tortillas"
          },
          {
            "qty": "150g",
            "item": "cheddar, grated"
          },
          {
            "qty": "4 tbsp",
            "item": "soured cream or yoghurt"
          },
          {
            "qty": "a handful",
            "item": "coriander, plus 1 lime"
          }
        ],
        "steps": [
          "Heat the oven to 190°C fan (210°C conventional / gas 6). Fry the onion in the oil for 6 minutes. Add garlic, cumin, paprika and chilli for 30 seconds.",
          "Add the beans, salt and 4 tbsp of the salsa. Mash about half the beans so the filling holds. Warm it for 2 minutes.",
          "Spread a thin layer of salsa in a baking dish. Fill each tortilla with beans and a pinch of cheese, roll it, and sit it seam-down in the dish.",
          "Pour over the rest of the salsa and scatter the remaining cheese.",
          "Bake 18–20 minutes, until the cheese has melted and the sauce bubbles at the edges.",
          "Rest 5 minutes. Add soured cream, coriander and lime. The middle of a roll should be steaming hot."
        ]
      }
    ]
  },
  {
    "id": "italian",
    "name": "Italian",
    "region": "Italy",
    "intro": "A weeknight ragù with a proper soffritto, and spinach and ricotta cannelloni baked in tomato. Neither is a jar of sauce on pasta. Salt the pasta water.",
    "recipes": [
      {
        "id": "beef-ragu",
        "title": "Weeknight beef ragù",
        "diet": "Meat",
        "serves": 4,
        "prep": "15 min",
        "cook": "45 min",
        "blurb": "Mince simmered with soffritto, tomato and a splash of milk, with spaghetti.",
        "ingredients": [
          {
            "qty": "500g",
            "item": "beef mince"
          },
          {
            "qty": "1",
            "item": "onion, finely chopped"
          },
          {
            "qty": "1",
            "item": "carrot, finely chopped"
          },
          {
            "qty": "1",
            "item": "celery stick, finely chopped"
          },
          {
            "qty": "2",
            "item": "garlic cloves"
          },
          {
            "qty": "1 tbsp",
            "item": "olive oil"
          },
          {
            "qty": "1 tbsp",
            "item": "tomato purée"
          },
          {
            "qty": "400g",
            "item": "tin chopped tomatoes"
          },
          {
            "qty": "100ml",
            "item": "milk"
          },
          {
            "qty": "1",
            "item": "bay leaf"
          },
          {
            "qty": "1 tsp",
            "item": "dried oregano"
          },
          {
            "qty": "¾ tsp",
            "item": "fine salt, plus pepper"
          },
          {
            "qty": "360g",
            "item": "spaghetti"
          },
          {
            "qty": "20g",
            "item": "parmesan or a vegetarian hard cheese"
          }
        ],
        "steps": [
          "Heat the oil. Fry the onion, carrot and celery with a pinch of salt for 8 minutes, until soft rather than crisp and brown.",
          "Add the mince, break it up, and cook until no pink remains. If a pool of fat appears, spoon off about a tablespoon and leave the rest.",
          "Stir in the garlic, tomato purée and oregano for 1 minute. Add the tomatoes, milk, bay and ½ tsp salt. The milk is there to round the sauce.",
          "Simmer 30 minutes, stirring now and then, until the sauce sits on a spoon. Add a splash of water if it sticks. A Sunday pot can go longer. This is the weeknight length, and the tomato should taste cooked.",
          "Taste for salt and pepper. Remove the bay. Boil the spaghetti in well-salted water until tender, about 9–11 minutes. Save a cup of the water.",
          "Toss the pasta, sauce and a splash of pasta water together. Serve with the cheese."
        ]
      },
      {
        "id": "spinach-ricotta-cannelloni",
        "title": "Spinach and ricotta cannelloni",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "25 min",
        "cook": "30 min",
        "blurb": "Pasta tubes filled with spinach and ricotta, baked under tomato and mozzarella.",
        "ingredients": [
          {
            "qty": "250g",
            "item": "dried cannelloni tubes"
          },
          {
            "qty": "250g",
            "item": "ricotta"
          },
          {
            "qty": "250g",
            "item": "frozen spinach, thawed and squeezed dry"
          },
          {
            "qty": "1",
            "item": "egg"
          },
          {
            "qty": "40g",
            "item": "vegetarian hard cheese or parmesan"
          },
          {
            "qty": "a pinch",
            "item": "nutmeg, salt and pepper"
          },
          {
            "qty": "500g",
            "item": "passata"
          },
          {
            "qty": "1",
            "item": "garlic clove, crushed"
          },
          {
            "qty": "1 tsp",
            "item": "olive oil"
          },
          {
            "qty": "½ tsp",
            "item": "dried oregano"
          },
          {
            "qty": "125g",
            "item": "mozzarella, torn"
          }
        ],
        "steps": [
          "Heat the oven to 190°C fan (210°C conventional / gas 6). Squeeze the spinach in a clean tea towel until it stops dripping. Wet spinach makes a watery filling.",
          "Mix the spinach, ricotta, egg, half the hard cheese, nutmeg, ½ tsp salt and some pepper.",
          "Stir the garlic, oil, oregano and a pinch of salt into the passata. Spread a third of it in a baking dish.",
          "Fill the tubes with the spinach mixture. A teaspoon pushed in from both ends is easier than a piping bag. Lay them in one layer.",
          "Pour over the rest of the sauce. Scatter the mozzarella and the remaining hard cheese.",
          "Bake 25–30 minutes, until a tube is tender when pierced and the top is bubbling. Rest 5 minutes before you scoop."
        ]
      }
    ]
  },
  {
    "id": "chinese",
    "name": "Chinese",
    "region": "China",
    "intro": "A quick kung pao with peanuts, and mapo tofu built on chilli bean paste rather than mince. Both are rice suppers. Have the sauce mixed before the pan gets hot.",
    "recipes": [
      {
        "id": "kung-pao-chicken",
        "title": "Kung pao chicken",
        "diet": "Meat",
        "serves": 4,
        "prep": "15 min",
        "cook": "20 min",
        "blurb": "Stir-fried chicken with peanuts, chilli and a glossy soy-vinegar sauce.",
        "ingredients": [
          {
            "qty": "500g",
            "item": "boneless skinless chicken thighs, bite-sized"
          },
          {
            "qty": "2 tbsp",
            "item": "soy sauce, split"
          },
          {
            "qty": "2 tsp",
            "item": "cornflour, split"
          },
          {
            "qty": "2 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "3",
            "item": "garlic cloves, sliced"
          },
          {
            "qty": "15g",
            "item": "ginger, sliced"
          },
          {
            "qty": "4",
            "item": "spring onions, in 3cm lengths"
          },
          {
            "qty": "1",
            "item": "red pepper, chopped"
          },
          {
            "qty": "40g",
            "item": "roasted unsalted peanuts"
          },
          {
            "qty": "1 tsp",
            "item": "chilli flakes"
          },
          {
            "qty": "½ tsp",
            "item": "Sichuan pepper, optional"
          },
          {
            "qty": "1 tbsp",
            "item": "rice vinegar"
          },
          {
            "qty": "1 tsp",
            "item": "sugar"
          },
          {
            "qty": "3 tbsp",
            "item": "water"
          },
          {
            "qty": "300g",
            "item": "jasmine rice"
          }
        ],
        "steps": [
          "Mix the chicken with 1 tbsp soy and 1 tsp cornflour. Leave 10 minutes. Stir the remaining soy, vinegar, sugar, cornflour and water in a cup.",
          "Boil the rinsed rice in plenty of salted water for 11 minutes. Drain.",
          "Heat the oil in a wok or large frying pan until it shimmers. Fry the chicken in two batches, about 3 minutes, until coloured. Lift it out.",
          "Fry the garlic, ginger and chilli for 20 seconds. Add the pepper and spring onion for 2 minutes. They should stay a little crisp.",
          "Return the chicken, pour in the sauce and stir for 1 minute until it turns glossy. Cut a thick piece: no pink.",
          "Stir in the peanuts and the Sichuan pepper if you have it. Serve over the rice straight away."
        ]
      },
      {
        "id": "mapo-tofu",
        "title": "Mapo tofu",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "10 min",
        "cook": "15 min",
        "blurb": "Firm tofu in a chilli-bean sauce, with rice. A meat-free home version.",
        "ingredients": [
          {
            "qty": "2 × 396g",
            "item": "packs firm tofu, in 2cm cubes"
          },
          {
            "qty": "1 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "3",
            "item": "garlic cloves, finely chopped"
          },
          {
            "qty": "15g",
            "item": "ginger, finely chopped"
          },
          {
            "qty": "1½ tbsp",
            "item": "chilli bean paste (doubanjiang or toban djan)"
          },
          {
            "qty": "1 tsp",
            "item": "Sichuan pepper, or ½ tsp black pepper"
          },
          {
            "qty": "200ml",
            "item": "vegetable stock, from half a cube"
          },
          {
            "qty": "1 tbsp",
            "item": "soy sauce"
          },
          {
            "qty": "1 tsp",
            "item": "sugar"
          },
          {
            "qty": "1 tsp",
            "item": "cornflour, mixed with 1 tbsp water"
          },
          {
            "qty": "4",
            "item": "spring onions, sliced"
          },
          {
            "qty": "300g",
            "item": "jasmine rice"
          }
        ],
        "steps": [
          "Boil the rice in salted water for 11 minutes and drain.",
          "Heat the oil. Fry the garlic and ginger for 20 seconds. Add the chilli bean paste and stir for 30 seconds, until the oil turns red.",
          "Pour in the stock, soy and sugar. Bring it to a simmer.",
          "Slide in the tofu. Stir once, gently, then leave it for 4 minutes so it heats through without breaking up.",
          "Stir the cornflour water, pour it in, and simmer 1 minute until the sauce looks glossy. Add the spring onion and Sichuan pepper.",
          "Taste. It should be hot, salty and savoury. Serve over the rice."
        ]
      }
    ]
  },
  {
    "id": "thai",
    "name": "Thai",
    "region": "Thailand",
    "intro": "A jar-paste green curry, which is how a weeknight curry actually gets made, and a tofu pad thai with tamarind, egg and peanuts. They do not share a sauce. They share lime, chilli and the habit of tasting at the end.",
    "recipes": [
      {
        "id": "thai-green-chicken-curry",
        "title": "Thai green chicken curry",
        "diet": "Meat",
        "serves": 4,
        "prep": "15 min",
        "cook": "25 min",
        "blurb": "Chicken and vegetables in coconut milk and green curry paste, with rice.",
        "ingredients": [
          {
            "qty": "500g",
            "item": "boneless skinless chicken thighs"
          },
          {
            "qty": "3 tbsp",
            "item": "Thai green curry paste"
          },
          {
            "qty": "400ml",
            "item": "tin coconut milk"
          },
          {
            "qty": "1 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "150g",
            "item": "green beans, trimmed"
          },
          {
            "qty": "1",
            "item": "small aubergine or courgette, in chunks"
          },
          {
            "qty": "1 tbsp",
            "item": "fish sauce"
          },
          {
            "qty": "1 tsp",
            "item": "sugar"
          },
          {
            "qty": "1",
            "item": "lime"
          },
          {
            "qty": "a handful",
            "item": "coriander or Thai basil"
          },
          {
            "qty": "300g",
            "item": "jasmine rice"
          }
        ],
        "steps": [
          "Boil the rice in salted water for 11 minutes and drain.",
          "Heat the oil. Fry the curry paste for 1 minute, until it smells fragrant and the oil separates a little.",
          "Stir in the thick part of the coconut milk and cook 2 minutes. Add the rest of the tin, the fish sauce and the sugar.",
          "Add the chicken and simmer 12 minutes. Cut a piece: no pink, juices clear, 75°C if you can check.",
          "Add the beans and aubergine for the last 6 minutes, so they stay tender rather than mushy.",
          "Take it off the heat, add lime until it stops tasting flat, then the herbs. Serve with the rice."
        ]
      },
      {
        "id": "tofu-pad-thai",
        "title": "Tofu pad thai",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "20 min",
        "cook": "15 min",
        "blurb": "Rice noodles with tofu, egg, tamarind and peanuts. No fish sauce.",
        "ingredients": [
          {
            "qty": "200g",
            "item": "flat rice noodles"
          },
          {
            "qty": "400g",
            "item": "firm tofu, cubed and patted dry"
          },
          {
            "qty": "2",
            "item": "eggs"
          },
          {
            "qty": "2 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "3",
            "item": "garlic cloves, chopped"
          },
          {
            "qty": "4",
            "item": "spring onions"
          },
          {
            "qty": "100g",
            "item": "bean sprouts, or shredded cabbage"
          },
          {
            "qty": "30g",
            "item": "roasted unsalted peanuts"
          },
          {
            "qty": "1",
            "item": "lime"
          },
          {
            "qty": "1 tbsp",
            "item": "tamarind paste"
          },
          {
            "qty": "1 tbsp",
            "item": "soy sauce"
          },
          {
            "qty": "1 tbsp",
            "item": "brown sugar"
          },
          {
            "qty": "1 tsp",
            "item": "chilli flakes"
          }
        ],
        "steps": [
          "Soak the noodles in warm, not boiling, water until they bend but are not soft, usually 8–10 minutes. Drain. Mix the tamarind, soy, sugar, chilli and 2 tbsp water in a cup.",
          "Heat 1 tbsp oil. Fry the tofu until the sides are gold, about 4 minutes. Set it aside.",
          "Add the rest of the oil, the garlic and the white parts of the spring onions for 20 seconds. Push them aside, crack in the eggs and scramble until just set.",
          "Add the noodles and the sauce. Toss on a high heat for 2 minutes, until the noodles take up the sauce.",
          "Add the tofu, sprouts and the green parts of the spring onions. Toss for 30 seconds.",
          "Serve with peanuts, lime and more chilli if you want it. Eat it now. It does not improve in the pan."
        ]
      }
    ]
  },
  {
    "id": "greek",
    "name": "Greek",
    "region": "Greece",
    "intro": "Chicken souvlaki with a proper tzatziki, and gigantes plaki — butter beans baked in tomato and olive oil with feta. Oregano, lemon and olive oil run through both.",
    "recipes": [
      {
        "id": "chicken-souvlaki",
        "title": "Chicken souvlaki",
        "diet": "Meat",
        "serves": 4,
        "prep": "20 min",
        "cook": "15 min",
        "blurb": "Oregano chicken in pitta with tomato salad and cucumber yoghurt.",
        "ingredients": [
          {
            "qty": "600g",
            "item": "boneless skinless chicken thighs, in strips"
          },
          {
            "qty": "2 tbsp",
            "item": "olive oil, plus 1 tsp"
          },
          {
            "qty": "1",
            "item": "lemon"
          },
          {
            "qty": "3",
            "item": "garlic cloves"
          },
          {
            "qty": "1 tsp",
            "item": "dried oregano"
          },
          {
            "qty": "½ tsp",
            "item": "fine salt, plus a pinch"
          },
          {
            "qty": "150g",
            "item": "cucumber"
          },
          {
            "qty": "200g",
            "item": "natural yoghurt"
          },
          {
            "qty": "4",
            "item": "pitta breads"
          },
          {
            "qty": "2",
            "item": "tomatoes, chopped"
          },
          {
            "qty": "¼",
            "item": "red onion, thinly sliced"
          },
          {
            "qty": "a handful",
            "item": "parsley or mint"
          }
        ],
        "steps": [
          "Mix the chicken with 2 tbsp oil, the juice of half the lemon, 2 crushed garlic cloves, the oregano and ½ tsp salt. Leave 15 minutes.",
          "Grate the cucumber, sprinkle with a pinch of salt, and squeeze it dry. Stir it into the yoghurt with the remaining garlic. That is the tzatziki. Keep it cold.",
          "Grill or pan-fry the chicken in one layer, about 4 minutes a side, until no pink remains and a thick piece is 75°C. Do not crowd the pan.",
          "Toss the tomato, onion and herbs with 1 tsp oil, a pinch of salt and the rest of the lemon.",
          "Warm the pittas for 30 seconds a side in a dry pan.",
          "Fill each pitta with chicken, salad and yoghurt."
        ]
      },
      {
        "id": "gigantes-plaki",
        "title": "Gigantes plaki",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "10 min",
        "cook": "40 min",
        "blurb": "Butter beans baked in tomato, olive oil and oregano, with feta and bread.",
        "ingredients": [
          {
            "qty": "2 × 400g",
            "item": "tins butter beans, drained"
          },
          {
            "qty": "1",
            "item": "onion, chopped"
          },
          {
            "qty": "1",
            "item": "carrot, diced"
          },
          {
            "qty": "1",
            "item": "celery stick, diced"
          },
          {
            "qty": "3",
            "item": "garlic cloves"
          },
          {
            "qty": "400g",
            "item": "tin chopped tomatoes"
          },
          {
            "qty": "1 tbsp",
            "item": "tomato purée"
          },
          {
            "qty": "3 tbsp",
            "item": "olive oil"
          },
          {
            "qty": "1 tsp",
            "item": "dried oregano"
          },
          {
            "qty": "½ tsp",
            "item": "sugar"
          },
          {
            "qty": "¾ tsp",
            "item": "fine salt"
          },
          {
            "qty": "a handful",
            "item": "parsley"
          },
          {
            "qty": "150g",
            "item": "feta"
          },
          {
            "qty": "4",
            "item": "slices of bread"
          }
        ],
        "steps": [
          "Heat the oven to 180°C fan (200°C conventional / gas 6).",
          "Heat 2 tbsp oil. Fry the onion, carrot and celery for 8 minutes until soft. Add the garlic and oregano for 30 seconds.",
          "Add the tomatoes, tomato purée, sugar, salt and beans. Simmer 5 minutes.",
          "Tip it into a baking dish. Dot the feta on top, drizzle the last spoon of oil, and bake 25 minutes until the edges bubble.",
          "Rest 5 minutes. Stir in the parsley. If the tomatoes were very thick, add a splash of water before baking so the beans stay saucy.",
          "Serve with bread. Use pasteurised feta, which is what UK supermarkets usually sell."
        ]
      }
    ]
  },
  {
    "id": "japanese",
    "name": "Japanese",
    "region": "Japan",
    "intro": "Chicken katsu with a curry roux, which is the ordinary home method, and a miso-glazed aubergine bowl with simmered tofu. Buy the curry block and a tub of miso. Both keep.",
    "recipes": [
      {
        "id": "chicken-katsu-curry",
        "title": "Chicken katsu curry",
        "diet": "Meat",
        "serves": 4,
        "prep": "20 min",
        "cook": "30 min",
        "blurb": "Crisp chicken and a Japanese curry sauce from half a roux block, with rice.",
        "ingredients": [
          {
            "qty": "500g",
            "item": "boneless skinless chicken thighs"
          },
          {
            "qty": "3 tbsp",
            "item": "plain flour"
          },
          {
            "qty": "1",
            "item": "egg"
          },
          {
            "qty": "60g",
            "item": "breadcrumbs"
          },
          {
            "qty": "150ml",
            "item": "vegetable oil, for shallow frying"
          },
          {
            "qty": "1",
            "item": "onion, sliced"
          },
          {
            "qty": "1",
            "item": "carrot, sliced"
          },
          {
            "qty": "½",
            "item": "apple, grated"
          },
          {
            "qty": "1",
            "item": "garlic clove"
          },
          {
            "qty": "10g",
            "item": "ginger"
          },
          {
            "qty": "1 tbsp",
            "item": "vegetable oil, for the sauce"
          },
          {
            "qty": "50g",
            "item": "Japanese curry roux, half a block"
          },
          {
            "qty": "500ml",
            "item": "water"
          },
          {
            "qty": "300g",
            "item": "jasmine or short-grain rice"
          }
        ],
        "steps": [
          "Heat the oven to 160°C fan so the chicken can wait. Pat the chicken dry, salt it lightly, dust it in flour, dip it in beaten egg, then press on the breadcrumbs.",
          "Pour oil to about 5mm in a frying pan. Heat until a breadcrumb sizzles at once but the oil is not smoking. Fry 4–5 minutes a side, until deep gold and 75°C inside. Drain on a plate. Stay at the pan.",
          "In a saucepan, heat 1 tbsp oil. Fry the onion and carrot for 6 minutes. Add garlic, ginger and apple for 1 minute.",
          "Add 500ml water and bring it to a simmer. Turn the heat down, break in the curry roux and stir until it dissolves. Simmer 8 minutes. Loosen with water if it is thicker than gravy.",
          "Boil the rice for 11 minutes, or follow the packet for short-grain. Drain.",
          "Slice the chicken and serve on the rice with the sauce. Keep the rest of the curry block in the packet for another night."
        ]
      },
      {
        "id": "miso-aubergine-bowl",
        "title": "Miso aubergine rice bowl",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "10 min",
        "cook": "35 min",
        "blurb": "Roasted aubergine with a miso glaze, simmered tofu and rice.",
        "ingredients": [
          {
            "qty": "2",
            "item": "aubergines, halved lengthways"
          },
          {
            "qty": "3 tbsp",
            "item": "vegetable oil, split"
          },
          {
            "qty": "2 tbsp",
            "item": "miso"
          },
          {
            "qty": "1 tbsp",
            "item": "mirin, or 1 tsp sugar plus 1 tsp water"
          },
          {
            "qty": "1 tsp",
            "item": "sugar"
          },
          {
            "qty": "400g",
            "item": "firm tofu, in thick slabs"
          },
          {
            "qty": "1 tbsp",
            "item": "soy sauce"
          },
          {
            "qty": "150ml",
            "item": "water"
          },
          {
            "qty": "2",
            "item": "spring onions, sliced"
          },
          {
            "qty": "1 tsp",
            "item": "sesame seeds"
          },
          {
            "qty": "300g",
            "item": "jasmine or short-grain rice"
          }
        ],
        "steps": [
          "Heat the oven to 200°C fan (220°C conventional / gas 7). Score the aubergine flesh in a cross, without cutting through the skin. Brush with 2 tbsp oil and a pinch of salt. Roast cut-side up for 25 minutes, until the flesh is soft.",
          "Mix the miso, mirin and sugar. Spread it on the aubergine and roast 6–8 minutes more, until the top bubbles. Stay nearby. Miso burns at the end.",
          "Boil the rice for 11 minutes and drain.",
          "Simmer the tofu in the soy and 150ml water for 6 minutes, turning once, until it has taken on the colour. Lift it out.",
          "Slice the tofu. Sit the aubergine and tofu on the rice.",
          "Scatter the spring onion and sesame. The aubergine should be creamy when you press it."
        ]
      }
    ]
  },
  {
    "id": "nigerian",
    "name": "Nigerian",
    "region": "West Africa",
    "intro": "Tomato jollof with roast drumsticks, and ewa riro — black-eyed beans in pepper sauce — with fried plantain. Long-grain rice, not basmati. Cook the pepper base until it tastes sweet.",
    "recipes": [
      {
        "id": "jollof-chicken",
        "title": "Jollof with chicken",
        "diet": "Meat",
        "serves": 4,
        "prep": "20 min",
        "cook": "45 min",
        "blurb": "Tomato rice cooked in a pepper base, with roast drumsticks.",
        "ingredients": [
          {
            "qty": "8",
            "item": "chicken drumsticks, about 1kg"
          },
          {
            "qty": "1 tbsp",
            "item": "vegetable oil, plus 1 tsp"
          },
          {
            "qty": "1 tsp",
            "item": "fine salt"
          },
          {
            "qty": "1",
            "item": "onion"
          },
          {
            "qty": "1",
            "item": "red pepper"
          },
          {
            "qty": "3",
            "item": "garlic cloves"
          },
          {
            "qty": "15g",
            "item": "ginger"
          },
          {
            "qty": "400g",
            "item": "tin chopped tomatoes"
          },
          {
            "qty": "1 tbsp",
            "item": "tomato purée"
          },
          {
            "qty": "1 tsp",
            "item": "dried thyme"
          },
          {
            "qty": "1 tsp",
            "item": "curry powder"
          },
          {
            "qty": "½ tsp",
            "item": "chilli powder, or a quarter scotch bonnet"
          },
          {
            "qty": "1",
            "item": "stock cube"
          },
          {
            "qty": "300g",
            "item": "long-grain rice, rinsed"
          },
          {
            "qty": "350ml",
            "item": "water"
          }
        ],
        "steps": [
          "Heat the oven to 200°C fan (220°C conventional / gas 7). Rub the drumsticks with 1 tsp oil and ½ tsp salt. Roast 35–40 minutes, until 75°C at the bone and no pink remains.",
          "Chop the onion, pepper, garlic and ginger very small. A blender helps and is not required.",
          "Heat the rest of the oil. Fry the onion for 5 minutes. Add the pepper, garlic and ginger for 3 minutes. Add the tomato purée and cook 2 minutes, until the colour deepens.",
          "Add the tomatoes, thyme, curry powder, chilli, stock cube and ½ tsp salt. Simmer 10 minutes, until the sauce is thicker than tinned tomato and tastes cooked.",
          "Stir in the rice and 350ml water. The liquid should sit just above the rice. Cover and cook on low for 20 minutes. Do not stir, or it turns to porridge.",
          "Lid on, off the heat, for 5 minutes. Fluff from the edges. Serve with the drumsticks. A little crust on the bottom is welcome. Black is not."
        ]
      },
      {
        "id": "ewa-riro-plantain",
        "title": "Ewa riro with plantain",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "10 min",
        "cook": "30 min",
        "blurb": "Black-eyed beans in a pepper and tomato sauce, with fried ripe plantain.",
        "ingredients": [
          {
            "qty": "2 × 400g",
            "item": "tins black-eyed beans, drained"
          },
          {
            "qty": "1",
            "item": "onion, chopped"
          },
          {
            "qty": "1",
            "item": "red pepper, chopped"
          },
          {
            "qty": "3",
            "item": "garlic cloves"
          },
          {
            "qty": "200g",
            "item": "chopped tomatoes"
          },
          {
            "qty": "1 tbsp",
            "item": "tomato purée"
          },
          {
            "qty": "¼–½",
            "item": "scotch bonnet, to taste"
          },
          {
            "qty": "1 tsp",
            "item": "curry powder"
          },
          {
            "qty": "1 tsp",
            "item": "dried thyme"
          },
          {
            "qty": "¾ tsp",
            "item": "fine salt"
          },
          {
            "qty": "3 tbsp",
            "item": "vegetable oil, split"
          },
          {
            "qty": "4",
            "item": "ripe plantains"
          }
        ],
        "steps": [
          "Chop the onion, pepper, garlic and scotch bonnet very small, or blend them with the tomatoes if you have a blender.",
          "Heat 2 tbsp oil. Fry that mixture for 8 minutes, until it smells sweet and the raw edge has gone. Add the tomato purée, curry powder and thyme for 1 minute.",
          "Add the beans, salt and 100ml water. Simmer 12 minutes, mashing a few beans so the sauce turns thick. Taste for salt and heat.",
          "Peel the plantains and slice them on a diagonal, about 1cm thick. Ripe plantain is yellow with black spots and fries sweeter. Green plantain is starchier and needs longer.",
          "Heat 1 tbsp oil. Fry the plantain in batches until deep gold, about 2 minutes a side. Do not crowd the pan.",
          "Serve the beans with the plantain. This is the meal. Iru, fermented locust bean, is traditional and optional — the stew is complete without it, and this version has no crayfish."
        ]
      }
    ]
  },
  {
    "id": "moroccan",
    "name": "Moroccan",
    "region": "North Africa",
    "intro": "Chicken with apricot and chickpeas, and a separate squash and red-lentil tagine with harissa. Both sit on couscous. They share cumin and cinnamon and then go different ways.",
    "recipes": [
      {
        "id": "chicken-apricot-tagine",
        "title": "Chicken and apricot tagine",
        "diet": "Meat",
        "serves": 4,
        "prep": "15 min",
        "cook": "40 min",
        "blurb": "Chicken, chickpeas and dried apricots in a cumin and cinnamon sauce.",
        "ingredients": [
          {
            "qty": "700g",
            "item": "boneless skinless chicken thighs"
          },
          {
            "qty": "1",
            "item": "onion, sliced"
          },
          {
            "qty": "3",
            "item": "garlic cloves"
          },
          {
            "qty": "15g",
            "item": "ginger"
          },
          {
            "qty": "1 tsp",
            "item": "ground cumin"
          },
          {
            "qty": "1 tsp",
            "item": "ground cinnamon"
          },
          {
            "qty": "1 tsp",
            "item": "turmeric"
          },
          {
            "qty": "1 tbsp",
            "item": "olive oil"
          },
          {
            "qty": "400g",
            "item": "tin chickpeas, drained"
          },
          {
            "qty": "60g",
            "item": "dried apricots, halved"
          },
          {
            "qty": "400g",
            "item": "tin chopped tomatoes"
          },
          {
            "qty": "1 tsp",
            "item": "honey"
          },
          {
            "qty": "¾ tsp",
            "item": "fine salt"
          },
          {
            "qty": "200g",
            "item": "couscous"
          },
          {
            "qty": "250ml",
            "item": "boiling water"
          },
          {
            "qty": "a handful",
            "item": "coriander, plus a lemon wedge"
          }
        ],
        "steps": [
          "Heat the oil in a wide pan. Brown the chicken in two batches, about 3 minutes. Lift it out.",
          "Fry the onion for 6 minutes. Add garlic, ginger, cumin, cinnamon and turmeric for 30 seconds.",
          "Add the tomatoes, chickpeas, apricots, honey, salt, chicken and 100ml water. Cover and simmer 25 minutes. The thickest piece should be 75°C, with no pink.",
          "Uncover for 5 minutes if the sauce is thin. Stir in the coriander and a squeeze of lemon. Taste.",
          "Put the couscous in a bowl with ½ tsp salt. Pour over 250ml boiling water, cover for 5 minutes, then fluff with a fork.",
          "Serve the tagine on the couscous. A quarter of a preserved lemon, rinsed and chopped, is the traditional lift if you already own a jar. Do not buy one for a single dinner."
        ]
      },
      {
        "id": "squash-lentil-tagine",
        "title": "Squash and lentil tagine",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "15 min",
        "cook": "30 min",
        "blurb": "Red lentils, squash and chickpeas with harissa, on couscous.",
        "ingredients": [
          {
            "qty": "600g",
            "item": "butternut squash, in 2cm chunks"
          },
          {
            "qty": "200g",
            "item": "red lentils, rinsed"
          },
          {
            "qty": "400g",
            "item": "tin chickpeas, drained"
          },
          {
            "qty": "1",
            "item": "onion, chopped"
          },
          {
            "qty": "3",
            "item": "garlic cloves"
          },
          {
            "qty": "1 tsp",
            "item": "ground cumin"
          },
          {
            "qty": "1 tsp",
            "item": "ground cinnamon"
          },
          {
            "qty": "1 tsp",
            "item": "paprika"
          },
          {
            "qty": "1 tsp",
            "item": "harissa, or ½ tsp chilli flakes"
          },
          {
            "qty": "400g",
            "item": "tin chopped tomatoes"
          },
          {
            "qty": "500ml",
            "item": "water"
          },
          {
            "qty": "1 tbsp",
            "item": "olive oil"
          },
          {
            "qty": "1 tsp",
            "item": "fine salt"
          },
          {
            "qty": "200g",
            "item": "couscous"
          },
          {
            "qty": "250ml",
            "item": "boiling water"
          },
          {
            "qty": "a handful",
            "item": "coriander, plus ½ lemon"
          }
        ],
        "steps": [
          "Heat the oil. Fry the onion for 6 minutes. Add garlic, cumin, cinnamon, paprika and harissa for 30 seconds.",
          "Add the squash, lentils, chickpeas, tomatoes, water and salt. It should look a little liquid. Lentils swell.",
          "Cover and simmer 20–25 minutes, stirring twice so the lentils do not catch, until the squash is tender and the lentils have broken down.",
          "Taste for salt. Add lemon and coriander. Loosen with water if it is stodgy.",
          "Couscous: 200g, ½ tsp salt, 250ml boiling water, cover 5 minutes, fluff.",
          "Serve the tagine on the couscous. The lentils and chickpeas make it a full dinner."
        ]
      }
    ]
  },
  {
    "id": "korean",
    "name": "Korean",
    "region": "Korea",
    "intro": "Spicy chicken bulgogi with a quick cucumber pickle, and a tofu stew with an egg broken in at the end. Gochujang does the heavy lifting. Rice is the base of both.",
    "recipes": [
      {
        "id": "spicy-chicken-bulgogi",
        "title": "Spicy chicken bulgogi",
        "diet": "Meat",
        "serves": 4,
        "prep": "15 min",
        "cook": "15 min",
        "blurb": "Chicken in gochujang and soy, with rice and a quick cucumber pickle.",
        "ingredients": [
          {
            "qty": "500g",
            "item": "boneless skinless chicken thighs, in strips"
          },
          {
            "qty": "2 tbsp",
            "item": "gochujang"
          },
          {
            "qty": "1 tbsp",
            "item": "soy sauce"
          },
          {
            "qty": "1 tbsp",
            "item": "sesame oil"
          },
          {
            "qty": "1 tsp",
            "item": "sugar"
          },
          {
            "qty": "3",
            "item": "garlic cloves, grated"
          },
          {
            "qty": "10g",
            "item": "ginger, grated"
          },
          {
            "qty": "½",
            "item": "apple or pear, grated"
          },
          {
            "qty": "1 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "½",
            "item": "cucumber, thinly sliced"
          },
          {
            "qty": "1 tsp",
            "item": "sugar, for the pickle"
          },
          {
            "qty": "1 tbsp",
            "item": "rice vinegar or cider vinegar"
          },
          {
            "qty": "¼ tsp",
            "item": "fine salt"
          },
          {
            "qty": "2",
            "item": "spring onions"
          },
          {
            "qty": "1 tsp",
            "item": "sesame seeds"
          },
          {
            "qty": "300g",
            "item": "jasmine rice"
          }
        ],
        "steps": [
          "Mix the gochujang, soy, sesame oil, 1 tsp sugar, garlic, ginger and grated apple. Stir in the chicken and leave it for 10 minutes.",
          "Toss the cucumber with the vinegar, the second teaspoon of sugar and the salt. Set it aside. It pickles while you cook.",
          "Boil the rice in salted water for 11 minutes and drain.",
          "Heat the vegetable oil in a wide pan. Fry the chicken in one layer, about 5–6 minutes, turning, until no pink remains and a thick piece is 75°C. The sauce should look glossy, not watery.",
          "If the pan dries, add 2 tbsp water and scrape up the browned bits.",
          "Serve over the rice with the cucumber, spring onion and sesame seeds."
        ]
      },
      {
        "id": "tofu-jjigae",
        "title": "Tofu jjigae",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "10 min",
        "cook": "20 min",
        "blurb": "A spicy soft-tofu stew with courgette, mushroom and an egg in each bowl.",
        "ingredients": [
          {
            "qty": "600g",
            "item": "soft or silken tofu, in big pieces"
          },
          {
            "qty": "1 tbsp",
            "item": "gochugaru or gochujang"
          },
          {
            "qty": "1 tbsp",
            "item": "soy sauce"
          },
          {
            "qty": "3",
            "item": "garlic cloves, sliced"
          },
          {
            "qty": "1",
            "item": "onion, sliced"
          },
          {
            "qty": "1",
            "item": "courgette, sliced"
          },
          {
            "qty": "150g",
            "item": "mushrooms, sliced"
          },
          {
            "qty": "600ml",
            "item": "vegetable stock"
          },
          {
            "qty": "1 tsp",
            "item": "sesame oil"
          },
          {
            "qty": "4",
            "item": "eggs"
          },
          {
            "qty": "2",
            "item": "spring onions"
          },
          {
            "qty": "300g",
            "item": "jasmine rice"
          }
        ],
        "steps": [
          "Boil the rice in salted water for 11 minutes and drain.",
          "Heat the sesame oil in a saucepan. Fry the onion, garlic and gochugaru or gochujang for 1 minute, until the oil turns red.",
          "Add the mushrooms and courgette and stir for 2 minutes. Pour in the stock and soy. Simmer 8 minutes.",
          "Slide in the tofu in large pieces. Do not mash it. Simmer 3 minutes so it heats through.",
          "Make four gaps and crack an egg into each. Cover for 2–3 minutes, until the whites are set. The yolks can stay soft if you eat them now, or cook on until set if you are keeping any.",
          "Scatter the spring onion. Serve in bowls with the rice. A spoon of kimchi is traditional. Many jars contain fish sauce, so leave it out if this needs to stay vegetarian."
        ]
      }
    ]
  },
  {
    "id": "turkish",
    "name": "Turkish",
    "region": "Turkey",
    "intro": "Yoghurt-marinated chicken with bulgur, and kuru fasulye — white beans in a pepper and tomato sauce — with rice. Paprika and olive oil matter more here than a long list of spices.",
    "recipes": [
      {
        "id": "chicken-shish",
        "title": "Chicken shish with bulgur",
        "diet": "Meat",
        "serves": 4,
        "prep": "20 min",
        "cook": "20 min",
        "blurb": "Paprika chicken baked hot, with bulgur and a tomato salad.",
        "ingredients": [
          {
            "qty": "600g",
            "item": "boneless skinless chicken thighs, in chunks"
          },
          {
            "qty": "3 tbsp",
            "item": "natural yoghurt"
          },
          {
            "qty": "1 tbsp",
            "item": "tomato purée"
          },
          {
            "qty": "1 tbsp",
            "item": "olive oil"
          },
          {
            "qty": "2",
            "item": "garlic cloves"
          },
          {
            "qty": "1 tsp",
            "item": "paprika"
          },
          {
            "qty": "1 tsp",
            "item": "ground cumin"
          },
          {
            "qty": "1 tsp",
            "item": "dried oregano"
          },
          {
            "qty": "¾ tsp",
            "item": "fine salt"
          },
          {
            "qty": "200g",
            "item": "bulgur wheat"
          },
          {
            "qty": "400ml",
            "item": "boiling water"
          },
          {
            "qty": "2",
            "item": "tomatoes, chopped"
          },
          {
            "qty": "¼",
            "item": "red onion"
          },
          {
            "qty": "a handful",
            "item": "parsley"
          },
          {
            "qty": "½",
            "item": "lemon"
          }
        ],
        "steps": [
          "Heat the oven to 210°C fan (230°C conventional / gas 8). Mix the yoghurt, tomato purée, oil, garlic, paprika, cumin, oregano and salt. Fold in the chicken.",
          "Spread it on a tray in one layer. Roast 18–20 minutes, until the edges colour and the thickest piece is 75°C with no pink. A frying pan works if you do not have a hot oven: 6–7 minutes, turning.",
          "Put the bulgur in a bowl with ½ tsp salt and 1 tbsp of the parsley if you want. Pour over the boiling water, cover for 12–15 minutes, then fluff.",
          "Toss the tomato, onion and remaining parsley with a pinch of salt and a squeeze of lemon.",
          "Taste the bulgur for salt. Serve the chicken on it with the salad.",
          "Sumac on the salad is the finishing note if you already have it. Lemon stands in."
        ]
      },
      {
        "id": "kuru-fasulye",
        "title": "Kuru fasulye",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "10 min",
        "cook": "30 min",
        "blurb": "White beans in olive oil, pepper and tomato, with rice. A home pot, no meat.",
        "ingredients": [
          {
            "qty": "2 × 400g",
            "item": "tins cannellini or haricot beans, drained"
          },
          {
            "qty": "1",
            "item": "onion, chopped"
          },
          {
            "qty": "1",
            "item": "red pepper, chopped"
          },
          {
            "qty": "3",
            "item": "garlic cloves"
          },
          {
            "qty": "1 tbsp",
            "item": "tomato purée"
          },
          {
            "qty": "400g",
            "item": "tin chopped tomatoes"
          },
          {
            "qty": "1 tsp",
            "item": "paprika"
          },
          {
            "qty": "1 tsp",
            "item": "ground cumin"
          },
          {
            "qty": "3 tbsp",
            "item": "olive oil"
          },
          {
            "qty": "1 tsp",
            "item": "fine salt"
          },
          {
            "qty": "1 tsp",
            "item": "sugar"
          },
          {
            "qty": "300g",
            "item": "long-grain rice"
          },
          {
            "qty": "a handful",
            "item": "parsley"
          }
        ],
        "steps": [
          "Heat the oil. Fry the onion and pepper for 8 minutes, until soft. Add the garlic, paprika and cumin for 30 seconds.",
          "Add the tomato purée and fry it for 1 minute, until the oil looks red.",
          "Add the tomatoes, beans, salt, sugar and 150ml water. Simmer 20 minutes, until the sauce thickens around the beans. Stir once or twice.",
          "Taste. It should be savoury, slightly sweet, and not watery. Add parsley.",
          "Boil the rice in salted water for 11–12 minutes and drain.",
          "Serve the beans on the rice. Meat versions of this dish exist. This one is the olive-oil pot, and the beans are the protein."
        ]
      }
    ]
  },
  {
    "id": "lebanese",
    "name": "Lebanese",
    "region": "The Levant",
    "intro": "Chicken shawarma-style wraps with garlic yoghurt, and mujadara — lentils and rice under a pile of caramelised onions. The onions are not a garnish. They are half the dish.",
    "recipes": [
      {
        "id": "chicken-shawarma",
        "title": "Chicken shawarma wraps",
        "diet": "Meat",
        "serves": 4,
        "prep": "15 min",
        "cook": "25 min",
        "blurb": "Spiced roast chicken in pitta with garlic yoghurt, tomato and parsley.",
        "ingredients": [
          {
            "qty": "600g",
            "item": "boneless skinless chicken thighs"
          },
          {
            "qty": "1 tbsp",
            "item": "olive oil"
          },
          {
            "qty": "1 tsp",
            "item": "ground cumin"
          },
          {
            "qty": "1 tsp",
            "item": "ground coriander"
          },
          {
            "qty": "1 tsp",
            "item": "paprika"
          },
          {
            "qty": "½ tsp",
            "item": "cinnamon"
          },
          {
            "qty": "½ tsp",
            "item": "turmeric"
          },
          {
            "qty": "3",
            "item": "garlic cloves, split"
          },
          {
            "qty": "1",
            "item": "lemon"
          },
          {
            "qty": "¾ tsp",
            "item": "fine salt"
          },
          {
            "qty": "150g",
            "item": "natural yoghurt"
          },
          {
            "qty": "4",
            "item": "pitta breads"
          },
          {
            "qty": "2",
            "item": "tomatoes, sliced"
          },
          {
            "qty": "¼",
            "item": "cucumber, sliced"
          },
          {
            "qty": "a handful",
            "item": "parsley"
          }
        ],
        "steps": [
          "Heat the oven to 200°C fan (220°C conventional / gas 7). Mix the oil, cumin, coriander, paprika, cinnamon, turmeric, 2 crushed garlic cloves, the juice of half the lemon and the salt. Rub it over the chicken.",
          "Roast 22–25 minutes, until the edges are browned and the thickest piece is 75°C with no pink. Rest 5 minutes, then slice.",
          "Stir the remaining garlic into the yoghurt with a pinch of salt and a little lemon. That is the garlic sauce.",
          "Toss the tomato, cucumber and parsley with a pinch of salt.",
          "Warm the pittas in a dry pan.",
          "Fill them with chicken, salad and yoghurt. An hour of marinating is better if you have it. Fifteen minutes still works."
        ]
      },
      {
        "id": "mujadara",
        "title": "Mujadara",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "10 min",
        "cook": "40 min",
        "blurb": "Green lentils and rice with a heap of caramelised onions, yoghurt and salad.",
        "ingredients": [
          {
            "qty": "300g",
            "item": "green or brown lentils, rinsed"
          },
          {
            "qty": "200g",
            "item": "basmati rice, rinsed"
          },
          {
            "qty": "3",
            "item": "onions, thinly sliced"
          },
          {
            "qty": "3 tbsp",
            "item": "olive oil"
          },
          {
            "qty": "1 tsp",
            "item": "ground cumin"
          },
          {
            "qty": "½ tsp",
            "item": "cinnamon"
          },
          {
            "qty": "1½ tsp",
            "item": "fine salt"
          },
          {
            "qty": "700ml",
            "item": "water"
          },
          {
            "qty": "200g",
            "item": "natural yoghurt"
          },
          {
            "qty": "2",
            "item": "tomatoes, chopped"
          },
          {
            "qty": "¼",
            "item": "cucumber"
          },
          {
            "qty": "a handful",
            "item": "parsley"
          },
          {
            "qty": "½",
            "item": "lemon"
          }
        ],
        "steps": [
          "Boil the lentils in plenty of water for 12 minutes, until they are almost tender but not collapsing. Drain.",
          "Meanwhile heat the oil and fry the onions on a medium heat for about 20 minutes, stirring often, until they are deep brown. Scoop half of them out for the top.",
          "Add the cumin and cinnamon to the onions left in the pan. Stir for 20 seconds. Add the rice, drained lentils, salt and 700ml water.",
          "Boil, then cover and cook on low for 15 minutes. Take it off the heat and leave the lid on for 5 minutes. Do not stir midway.",
          "Fluff, taste for salt, and cover with the reserved onions.",
          "Serve with yoghurt and the tomato, cucumber, parsley and lemon. The lentils are the protein. The yoghurt is the cool part of the plate."
        ]
      }
    ]
  },
  {
    "id": "spanish",
    "name": "Spanish",
    "region": "Spain",
    "intro": "A one-pan chicken and chorizo rice in the weeknight paella style, and a tortilla de patatas with a tomato salad. Paprika and olive oil are the common ground. This rice is not a Valencia paella, and it does not pretend to be.",
    "recipes": [
      {
        "id": "chicken-chorizo-rice",
        "title": "Chicken and chorizo rice",
        "diet": "Meat",
        "serves": 4,
        "prep": "15 min",
        "cook": "35 min",
        "blurb": "A weeknight paella-style pan: chicken, chorizo, paprika and rice.",
        "ingredients": [
          {
            "qty": "500g",
            "item": "boneless skinless chicken thighs, in chunks"
          },
          {
            "qty": "80g",
            "item": "chorizo, sliced"
          },
          {
            "qty": "1",
            "item": "onion, chopped"
          },
          {
            "qty": "1",
            "item": "red pepper, chopped"
          },
          {
            "qty": "2",
            "item": "garlic cloves"
          },
          {
            "qty": "1 tsp",
            "item": "smoked paprika"
          },
          {
            "qty": "1 tbsp",
            "item": "tomato purée"
          },
          {
            "qty": "300g",
            "item": "paella rice or arborio"
          },
          {
            "qty": "750ml",
            "item": "chicken stock, from a cube"
          },
          {
            "qty": "100g",
            "item": "frozen peas"
          },
          {
            "qty": "1 tbsp",
            "item": "olive oil"
          },
          {
            "qty": "½ tsp",
            "item": "fine salt, to taste"
          },
          {
            "qty": "a handful",
            "item": "parsley, plus 1 lemon"
          }
        ],
        "steps": [
          "Heat the oil in a wide pan. Brown the chicken for 4 minutes. Lift it out. Fry the chorizo for 1 minute so the fat runs.",
          "Add the onion and pepper and cook 6 minutes. Add the garlic, paprika and tomato purée for 1 minute.",
          "Stir in the rice until every grain is coated. Do not rinse paella or arborio rice.",
          "Pour in the stock and return the chicken. Taste the liquid: it should be savoury. Add a pinch of salt only if the cube has not already done it.",
          "Simmer on medium, uncovered, without stirring, for 18–20 minutes, until the rice is tender and the liquid has been absorbed. Add the peas for the last 3 minutes. The thickest piece of chicken should be 75°C.",
          "Rest off the heat for 3 minutes. Add parsley and lemon. If you want a crust, leave it on a slightly higher heat for the last 2 minutes and listen for a faint crackle. Stop before it smells bitter."
        ]
      },
      {
        "id": "tortilla-de-patatas",
        "title": "Tortilla de patatas",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "15 min",
        "cook": "35 min",
        "blurb": "A thick potato and onion omelette, with tomato salad and bread.",
        "ingredients": [
          {
            "qty": "500g",
            "item": "potatoes, sliced ½cm thick"
          },
          {
            "qty": "1",
            "item": "large onion, sliced"
          },
          {
            "qty": "6",
            "item": "eggs"
          },
          {
            "qty": "5 tbsp",
            "item": "olive oil"
          },
          {
            "qty": "¾ tsp",
            "item": "fine salt"
          },
          {
            "qty": "3",
            "item": "tomatoes, sliced"
          },
          {
            "qty": "1 tsp",
            "item": "olive oil, for the salad"
          },
          {
            "qty": "4",
            "item": "slices of bread"
          }
        ],
        "steps": [
          "Heat 4 tbsp oil in a non-stick pan. Add the potatoes, onion and ½ tsp salt. Cover and cook on a low heat for 15 minutes, turning a few times, until the potato is tender. A classic tortilla uses more oil. The lid does some of that work.",
          "Beat the eggs with the remaining salt. Stir in the potato and onion and leave 2 minutes.",
          "Wipe the pan, add the last tablespoon of oil, and pour the egg mixture back in. Cook on low for 6–8 minutes, until the sides are set and the top is still a little soft.",
          "Slide it onto a plate, put the pan over the plate, and flip. Cook the second side for 3–4 minutes. The middle should be just set, not dry and cakey.",
          "Rest 5 minutes. Slice into wedges.",
          "Dress the tomatoes with a pinch of salt and 1 tsp oil. Serve a wedge with tomato and bread."
        ]
      }
    ]
  },
  {
    "id": "vietnamese",
    "name": "Vietnamese",
    "region": "Vietnam",
    "intro": "A weeknight chicken pho, which is a shortcut and says so, and a tofu bun bowl with herbs, peanuts and a fish-free nuoc cham. Herbs, lime and chilli are eaten in the bowl, not just looked at.",
    "recipes": [
      {
        "id": "weeknight-chicken-pho",
        "title": "Weeknight chicken pho",
        "diet": "Meat",
        "serves": 4,
        "prep": "15 min",
        "cook": "30 min",
        "blurb": "A short chicken noodle soup: charred onion, ginger, star anise and rice noodles.",
        "ingredients": [
          {
            "qty": "500g",
            "item": "boneless skinless chicken thighs"
          },
          {
            "qty": "1",
            "item": "onion, halved"
          },
          {
            "qty": "30g",
            "item": "ginger, sliced"
          },
          {
            "qty": "1.5 litres",
            "item": "water"
          },
          {
            "qty": "2",
            "item": "stock cubes"
          },
          {
            "qty": "2",
            "item": "star anise"
          },
          {
            "qty": "1",
            "item": "cinnamon stick, or ½ tsp ground cinnamon"
          },
          {
            "qty": "2",
            "item": "cloves, optional"
          },
          {
            "qty": "1½ tbsp",
            "item": "fish sauce"
          },
          {
            "qty": "1 tsp",
            "item": "sugar"
          },
          {
            "qty": "200g",
            "item": "flat rice noodles"
          },
          {
            "qty": "4",
            "item": "spring onions"
          },
          {
            "qty": "a handful",
            "item": "coriander"
          },
          {
            "qty": "1",
            "item": "lime"
          },
          {
            "qty": "1",
            "item": "red chilli"
          },
          {
            "qty": "100g",
            "item": "bean sprouts, optional"
          }
        ],
        "steps": [
          "Char the onion and ginger, cut side down, in a dry pan until black in patches, about 4 minutes.",
          "Add them to a saucepan with the water, stock cubes, star anise, cinnamon and cloves. Simmer 15 minutes. This is a weeknight broth, not a six-hour pho. The char is doing the extra work.",
          "Slide in the chicken and simmer 12 minutes, until 75°C and no pink remains. Lift it out, rest 5 minutes, and slice.",
          "Strain the broth. Stir in the fish sauce and sugar. Taste. It should be savoury and a little sweet. Add water if the cubes have made it too salty.",
          "Cook the noodles in boiling water for the time on the packet, usually 3–5 minutes for fresh-soaked dried noodles. Drain.",
          "Put noodles and chicken in bowls, ladle over the hot broth, and add spring onion, coriander, lime, chilli and bean sprouts at the table."
        ]
      },
      {
        "id": "tofu-bun-bowl",
        "title": "Tofu bun noodle bowl",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "20 min",
        "cook": "15 min",
        "blurb": "Rice vermicelli with crisp tofu, quick pickles, herbs and a soy-lime sauce.",
        "ingredients": [
          {
            "qty": "200g",
            "item": "rice vermicelli"
          },
          {
            "qty": "400g",
            "item": "firm tofu, pressed and cubed"
          },
          {
            "qty": "2 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "1",
            "item": "carrot, in matchsticks"
          },
          {
            "qty": "3 tbsp",
            "item": "rice vinegar or cider vinegar"
          },
          {
            "qty": "2 tsp",
            "item": "sugar"
          },
          {
            "qty": "½ tsp",
            "item": "fine salt"
          },
          {
            "qty": "½",
            "item": "cucumber, in sticks"
          },
          {
            "qty": "1",
            "item": "little gem or a handful of lettuce"
          },
          {
            "qty": "a handful",
            "item": "coriander and mint"
          },
          {
            "qty": "30g",
            "item": "roasted unsalted peanuts"
          },
          {
            "qty": "1",
            "item": "lime"
          },
          {
            "qty": "2 tbsp",
            "item": "soy sauce"
          },
          {
            "qty": "1",
            "item": "garlic clove, grated"
          },
          {
            "qty": "1",
            "item": "red chilli, sliced"
          }
        ],
        "steps": [
          "Toss the carrot with the vinegar, sugar and salt. Leave it while you cook. That is the pickle.",
          "Mix the soy, juice of the lime, garlic, chilli and 3 tbsp water. This sauce has no fish sauce, on purpose.",
          "Pat the tofu dry. Heat the oil and fry it until the sides are gold, about 5 minutes. A wet cube will not colour.",
          "Cook the vermicelli as the packet says, usually a 3-minute boil or a soak in just-boiled water. Drain and rinse briefly under cold water so they do not glue together. Shake them dry.",
          "Pile noodles, lettuce, cucumber, pickled carrot and tofu into bowls.",
          "Spoon over the sauce and finish with herbs and peanuts. Toss it at the table."
        ]
      }
    ]
  },
  {
    "id": "ethiopian",
    "name": "Ethiopian",
    "region": "East Africa",
    "intro": "Doro wat, chicken and egg in berbere and a lot of onion, and misir wat, red lentils in the same spice, with cabbage. Berbere is the jar to buy. One jar seasons both pots. Injera is hard to find; rice is the practical plate, and the swap is named.",
    "recipes": [
      {
        "id": "doro-wat",
        "title": "Doro wat",
        "diet": "Meat",
        "serves": 4,
        "prep": "20 min",
        "cook": "50 min",
        "blurb": "Chicken and boiled eggs in a berbere and onion sauce, with rice.",
        "ingredients": [
          {
            "qty": "700g",
            "item": "boneless skinless chicken thighs"
          },
          {
            "qty": "3",
            "item": "onions, finely chopped"
          },
          {
            "qty": "3",
            "item": "garlic cloves, grated"
          },
          {
            "qty": "20g",
            "item": "ginger, grated"
          },
          {
            "qty": "2 tbsp",
            "item": "berbere"
          },
          {
            "qty": "1 tbsp",
            "item": "tomato purée"
          },
          {
            "qty": "2 tbsp",
            "item": "oil or butter"
          },
          {
            "qty": "1 tsp",
            "item": "fine salt"
          },
          {
            "qty": "200ml",
            "item": "water"
          },
          {
            "qty": "4",
            "item": "eggs"
          },
          {
            "qty": "300g",
            "item": "long-grain rice"
          }
        ],
        "steps": [
          "Put the eggs in cold water, bring them to the boil, and simmer 8 minutes. Cool them in cold water, peel, and prick the whites in a couple of places so the sauce can stain them.",
          "Cook the onions in a dry heavy pan on a medium heat for 10 minutes, stirring, until they soften and turn gold. Add the oil or butter and cook 5 minutes more.",
          "Add the garlic, ginger, berbere and tomato purée. Stir for 1 minute. The paste should smell toasted, not burnt. Add a splash of water if it sticks.",
          "Add the chicken, salt and 200ml water. Cover and simmer 25 minutes, until the thickest piece is 75°C and no pink remains.",
          "Nestle in the eggs for the last 5 minutes to warm them and colour the outsides. Taste the sauce for salt. It should be deep and hot, not bitter.",
          "Boil the rice for 11–12 minutes, drain, and serve the stew on it. Niter kibbeh, spiced butter, is the traditional fat. Oil or plain butter is the honest weeknight version. Injera replaces the rice when you can find it."
        ]
      },
      {
        "id": "misir-wat",
        "title": "Misir wat",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "10 min",
        "cook": "35 min",
        "blurb": "Red lentils in berbere, with cabbage and potato, and rice.",
        "ingredients": [
          {
            "qty": "250g",
            "item": "red lentils, rinsed"
          },
          {
            "qty": "2",
            "item": "onions, finely chopped"
          },
          {
            "qty": "3",
            "item": "garlic cloves"
          },
          {
            "qty": "15g",
            "item": "ginger"
          },
          {
            "qty": "1½ tbsp",
            "item": "berbere"
          },
          {
            "qty": "1 tbsp",
            "item": "tomato purée"
          },
          {
            "qty": "2 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "1 tsp",
            "item": "fine salt"
          },
          {
            "qty": "700ml",
            "item": "water"
          },
          {
            "qty": "½",
            "item": "small cabbage, shredded"
          },
          {
            "qty": "2",
            "item": "potatoes, in chunks"
          },
          {
            "qty": "1",
            "item": "carrot, sliced"
          },
          {
            "qty": "½ tsp",
            "item": "cumin"
          },
          {
            "qty": "300g",
            "item": "long-grain rice"
          }
        ],
        "steps": [
          "Cook the onions in a dry pan for 8 minutes, stirring. Add the oil and cook 3 minutes more. Add garlic, ginger, berbere and tomato purée for 1 minute.",
          "Add the lentils, salt and 700ml water. Simmer 20 minutes, stirring so they do not catch, until the lentils have collapsed into a thick stew. Loosen with water if you need to.",
          "In another pan, fry the cumin in 1 tsp oil for 20 seconds. Add the potato, carrot, cabbage and a pinch of salt with 4 tbsp water. Cover and cook 12 minutes, until the potato is tender. This is the cabbage on the side.",
          "Taste the lentils. They should be hot, salty and soft, not gritty.",
          "Boil the rice for 11–12 minutes and drain.",
          "Serve lentils, cabbage and rice together. Oil keeps this vegan. Butter is the richer traditional fat if you prefer it, and then the pot contains milk."
        ]
      }
    ]
  },
  {
    "id": "polish",
    "name": "Polish",
    "region": "Poland",
    "intro": "Pork schnitzel with mashed potato and a cucumber salad, and pierogi ruskie — potato and cheese dumplings — with onion butter. One is a Tuesday. The pierogi are a Sunday project, and the method is written so a first batch still works.",
    "recipes": [
      {
        "id": "pork-schnitzel",
        "title": "Pork schnitzel plate",
        "diet": "Meat",
        "serves": 4,
        "prep": "20 min",
        "cook": "25 min",
        "blurb": "Crisp pork, mashed potato, and cucumber in soured cream.",
        "ingredients": [
          {
            "qty": "4",
            "item": "pork loin steaks, about 500–600g"
          },
          {
            "qty": "3 tbsp",
            "item": "plain flour"
          },
          {
            "qty": "1",
            "item": "egg"
          },
          {
            "qty": "60g",
            "item": "breadcrumbs"
          },
          {
            "qty": "3 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "800g",
            "item": "potatoes, peeled and chunked"
          },
          {
            "qty": "30g",
            "item": "butter"
          },
          {
            "qty": "50ml",
            "item": "milk"
          },
          {
            "qty": "½",
            "item": "cucumber, thinly sliced"
          },
          {
            "qty": "100ml",
            "item": "soured cream"
          },
          {
            "qty": "a handful",
            "item": "dill or parsley"
          },
          {
            "qty": "1 tsp",
            "item": "fine salt, split"
          },
          {
            "qty": "1 tsp",
            "item": "vinegar or lemon juice"
          }
        ],
        "steps": [
          "Cover the pork with baking paper and beat it to about 1cm. Pat it dry. Dust in flour, dip in the egg beaten with a pinch of salt, then press on the breadcrumbs.",
          "Boil the potatoes in salted water for 15 minutes, until a knife slides in. Drain, steam dry for a minute, and mash with the butter, milk and ½ tsp salt.",
          "Toss the cucumber with a pinch of salt, the vinegar and the dill. Stir through the soured cream just before you eat, or it goes watery.",
          "Heat the oil in a wide pan until a breadcrumb sizzles at once. Fry the schnitzels in two batches, about 3–4 minutes a side, until deep gold and no pink remains in the centre.",
          "Drain on a plate. Do not stack them or the crust steams soft. Stay with the hot oil.",
          "Serve a schnitzel with mash and cucumber. Pepper at the table."
        ]
      },
      {
        "id": "pierogi-ruskie",
        "title": "Pierogi ruskie",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "40 min",
        "cook": "25 min",
        "blurb": "Potato and cheese dumplings, boiled, then finished in onion butter.",
        "ingredients": [
          {
            "qty": "300g",
            "item": "plain flour, plus extra to dust"
          },
          {
            "qty": "1",
            "item": "egg"
          },
          {
            "qty": "120ml",
            "item": "warm water"
          },
          {
            "qty": "1 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "500g",
            "item": "potatoes, peeled and chunked"
          },
          {
            "qty": "150g",
            "item": "cottage cheese, drained"
          },
          {
            "qty": "2",
            "item": "onions, finely chopped"
          },
          {
            "qty": "40g",
            "item": "butter"
          },
          {
            "qty": "1 tsp",
            "item": "fine salt"
          },
          {
            "qty": "100ml",
            "item": "soured cream, to serve"
          }
        ],
        "steps": [
          "Fry the onions in the butter on a medium heat until deep gold, about 12 minutes. Scoop half of them out for the end.",
          "Boil the potatoes in salted water until tender, about 15 minutes. Drain, mash, and stir in the cottage cheese, the onions left in the pan, and ½ tsp salt. Cool until you can handle it. Cottage cheese stands in for twaróg.",
          "Mix the flour, ½ tsp salt, egg, oil and warm water into a dough. Knead 3 minutes until smooth. Rest it, covered, for 10 minutes.",
          "Roll to about 3mm. Cut rounds with a glass, about 8cm. A teaspoon of filling in each — do not overfill. Brush the edge with water, fold, and pinch out the air.",
          "Boil in salted water, in batches. About 2 minutes after they float, the join should look cooked rather than raw. Lift them out.",
          "Toss with the remaining onion butter and serve with soured cream. You should get about 20–24 dumplings. Five or six each is a meal."
        ]
      }
    ]
  },
  {
    "id": "brazilian",
    "name": "Brazilian",
    "region": "Brazil",
    "intro": "Chicken estrogonofe, the creamy tomato pot that shows up in Brazilian homes far more often than a feast-day feijoada, and a sweet potato moqueca with black beans and rice. Coconut, lime and coriander mark the moqueca. The stroganoff is its own thing.",
    "recipes": [
      {
        "id": "chicken-estrogonofe",
        "title": "Chicken estrogonofe",
        "diet": "Meat",
        "serves": 4,
        "prep": "15 min",
        "cook": "25 min",
        "blurb": "Brazilian chicken stroganoff with tomato, mustard and cream, on rice.",
        "ingredients": [
          {
            "qty": "600g",
            "item": "boneless skinless chicken thighs, in strips"
          },
          {
            "qty": "1",
            "item": "onion, sliced"
          },
          {
            "qty": "2",
            "item": "garlic cloves"
          },
          {
            "qty": "150g",
            "item": "mushrooms, sliced"
          },
          {
            "qty": "1 tbsp",
            "item": "tomato purée"
          },
          {
            "qty": "1 tbsp",
            "item": "ketchup"
          },
          {
            "qty": "1 tsp",
            "item": "Dijon mustard"
          },
          {
            "qty": "150ml",
            "item": "single cream"
          },
          {
            "qty": "1 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "½ tsp",
            "item": "fine salt"
          },
          {
            "qty": "a handful",
            "item": "parsley"
          },
          {
            "qty": "300g",
            "item": "long-grain rice"
          }
        ],
        "steps": [
          "Boil the rice in salted water for 11–12 minutes and drain.",
          "Heat the oil. Fry the chicken in two batches until coloured, about 4 minutes. No pink in a thick piece. Lift it out.",
          "Fry the onion for 5 minutes. Add the garlic and mushrooms for 3 minutes, until the mushrooms have given up their water and started to colour.",
          "Add the tomato purée, ketchup, mustard and salt. Stir for 30 seconds. Ketchup in this sauce is ordinary Brazilian home cooking, not a shortcut to be ashamed of.",
          "Return the chicken and any juices. Pour in the cream and cook on low for 3 minutes, until the sauce coats the meat. Do not let it boil hard.",
          "Taste for salt. Add parsley. Serve over the rice. Shoestring potatoes are the classic side if you want them another night. Rice is the practical one."
        ]
      },
      {
        "id": "sweet-potato-moqueca",
        "title": "Sweet potato moqueca",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "15 min",
        "cook": "30 min",
        "blurb": "Peppers, sweet potato and tomato in coconut milk, with black beans and rice.",
        "ingredients": [
          {
            "qty": "2",
            "item": "sweet potatoes, in chunks"
          },
          {
            "qty": "1",
            "item": "onion, sliced"
          },
          {
            "qty": "1",
            "item": "red pepper, sliced"
          },
          {
            "qty": "1",
            "item": "yellow or green pepper, sliced"
          },
          {
            "qty": "3",
            "item": "garlic cloves"
          },
          {
            "qty": "400g",
            "item": "tin chopped tomatoes"
          },
          {
            "qty": "400ml",
            "item": "tin coconut milk"
          },
          {
            "qty": "400g",
            "item": "tin black beans, drained"
          },
          {
            "qty": "1 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "1 tsp",
            "item": "paprika"
          },
          {
            "qty": "1 tsp",
            "item": "fine salt"
          },
          {
            "qty": "1",
            "item": "lime"
          },
          {
            "qty": "a handful",
            "item": "coriander"
          },
          {
            "qty": "300g",
            "item": "long-grain rice"
          }
        ],
        "steps": [
          "Heat the oil. Fry the onion and peppers for 6 minutes. Add the garlic and paprika for 30 seconds.",
          "Add the sweet potato, tomatoes, coconut milk and salt. Cover and simmer 15 minutes, until the sweet potato is tender.",
          "Stir in the black beans and cook 5 minutes to heat them through. The sauce should be creamy, not thin. Uncover if you need to reduce it.",
          "Take it off the heat. Add lime and coriander. Taste.",
          "Boil the rice for 11–12 minutes and drain.",
          "Serve the stew on the rice, beans included. Dendê, red palm oil, is the traditional fat and turns the pot orange. 1 tbsp in place of the vegetable oil if you have it. Smoked paprika does not copy it, but the paprika already in the pot keeps the colour warm."
        ]
      }
    ]
  },
  {
    "id": "malaysian",
    "name": "Malaysian",
    "region": "Malaysia",
    "intro": "Nasi lemak: coconut rice, roast spiced chicken, cucumber, egg, peanuts and a quick chilli sambal. Then a tofu mee goreng, the sweet-savoury noodle fry that is its own supper, not a nasi lemak without the chicken.",
    "recipes": [
      {
        "id": "nasi-lemak-chicken",
        "title": "Nasi lemak chicken",
        "diet": "Meat",
        "serves": 4,
        "prep": "15 min",
        "cook": "40 min",
        "blurb": "Coconut rice, curry-roast chicken, egg, cucumber, peanuts and a shrimp-free sambal.",
        "ingredients": [
          {
            "qty": "8",
            "item": "chicken drumsticks, about 1kg"
          },
          {
            "qty": "2 tsp",
            "item": "curry powder"
          },
          {
            "qty": "½ tsp",
            "item": "turmeric"
          },
          {
            "qty": "2",
            "item": "garlic cloves"
          },
          {
            "qty": "1 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "1 tsp",
            "item": "fine salt, split"
          },
          {
            "qty": "300g",
            "item": "jasmine rice, rinsed"
          },
          {
            "qty": "200ml",
            "item": "coconut milk"
          },
          {
            "qty": "250ml",
            "item": "water"
          },
          {
            "qty": "4",
            "item": "eggs"
          },
          {
            "qty": "½",
            "item": "cucumber, sliced"
          },
          {
            "qty": "40g",
            "item": "roasted unsalted peanuts"
          },
          {
            "qty": "2",
            "item": "red chillies"
          },
          {
            "qty": "1",
            "item": "small onion"
          },
          {
            "qty": "1 tsp",
            "item": "sugar"
          },
          {
            "qty": "1 tbsp",
            "item": "lime juice"
          }
        ],
        "steps": [
          "Heat the oven to 200°C fan (220°C conventional / gas 7). Mix the curry powder, turmeric, garlic, oil and ½ tsp salt. Rub it over the drumsticks. Roast 35–40 minutes, until 75°C at the bone and no pink remains.",
          "Put the rice, coconut milk, water and ½ tsp salt in a saucepan. Boil, cover, and cook on the lowest heat for 12 minutes. Take it off the heat and leave the lid on for 10 minutes.",
          "Boil the eggs for 8 minutes, cool them in cold water, peel and halve.",
          "For the sambal, finely chop the chillies and onion. Fry them in 1 tsp oil for 4 minutes. Add the sugar, lime and a pinch of salt. This sambal has no dried shrimp paste. The traditional one often does. Say so if you add belacan, because then it is not shellfish-free.",
          "Fluff the rice.",
          "Plate rice, a drumstick, egg, cucumber, peanuts and a spoon of sambal."
        ]
      },
      {
        "id": "tofu-mee-goreng",
        "title": "Tofu mee goreng",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "15 min",
        "cook": "15 min",
        "blurb": "Yellow noodles with tofu, egg, cabbage, soy and a spoon of ketchup.",
        "ingredients": [
          {
            "qty": "400g",
            "item": "fresh yellow egg noodles, or 250g dried"
          },
          {
            "qty": "400g",
            "item": "firm tofu, cubed"
          },
          {
            "qty": "2",
            "item": "eggs"
          },
          {
            "qty": "¼",
            "item": "cabbage, shredded"
          },
          {
            "qty": "2",
            "item": "garlic cloves"
          },
          {
            "qty": "4",
            "item": "spring onions"
          },
          {
            "qty": "2 tbsp",
            "item": "soy sauce"
          },
          {
            "qty": "1 tbsp",
            "item": "ketchup"
          },
          {
            "qty": "1 tsp",
            "item": "chilli flakes, or 1 chilli"
          },
          {
            "qty": "1 tsp",
            "item": "sugar"
          },
          {
            "qty": "2 tbsp",
            "item": "vegetable oil"
          },
          {
            "qty": "1",
            "item": "lime"
          }
        ],
        "steps": [
          "If the noodles are dried, boil them for 1 minute less than the packet says and drain. Fresh noodles just need loosening.",
          "Mix the soy, ketchup, sugar and 2 tbsp water.",
          "Heat 1 tbsp oil. Fry the tofu until gold, about 4 minutes. Set it aside.",
          "Add the rest of the oil, garlic and chilli for 20 seconds. Add the cabbage for 2 minutes.",
          "Push it aside, crack in the eggs and scramble until just set. Add the noodles, sauce and tofu. Toss on a high heat for 2 minutes until the noodles are coated and hot.",
          "Add the spring onions and a squeeze of lime. Taste for salt. Ketchup in mee goreng is normal. Kecap manis, if you have it, can replace the sugar and half the soy."
        ]
      }
    ]
  },
  {
    "id": "french",
    "name": "French",
    "region": "France",
    "intro": "Chicken in a Dijon and crème fraîche sauce, the sort of bistro pan that uses one hob, and a ratatouille baked with white beans and goat’s cheese so it is a main, not a side of vegetables. No wine required.",
    "recipes": [
      {
        "id": "chicken-mustard-sauce",
        "title": "Chicken in mustard sauce",
        "diet": "Meat",
        "serves": 4,
        "prep": "10 min",
        "cook": "35 min",
        "blurb": "Chicken thighs with Dijon, crème fraîche and thyme, and potatoes.",
        "ingredients": [
          {
            "qty": "8",
            "item": "bone-in chicken thighs, about 1kg"
          },
          {
            "qty": "1",
            "item": "onion, sliced"
          },
          {
            "qty": "2",
            "item": "garlic cloves"
          },
          {
            "qty": "2 tbsp",
            "item": "Dijon mustard"
          },
          {
            "qty": "200ml",
            "item": "crème fraîche, or single cream"
          },
          {
            "qty": "150ml",
            "item": "water or chicken stock"
          },
          {
            "qty": "1 tsp",
            "item": "dried thyme"
          },
          {
            "qty": "1 tbsp",
            "item": "olive oil"
          },
          {
            "qty": "¾ tsp",
            "item": "fine salt"
          },
          {
            "qty": "800g",
            "item": "potatoes, in chunks"
          },
          {
            "qty": "a handful",
            "item": "parsley"
          }
        ],
        "steps": [
          "Heat the oven to 190°C fan (210°C conventional / gas 6), or use the hob the whole way. Pat the chicken dry and salt the skin.",
          "Heat the oil in an ovenproof pan. Brown the chicken skin-side down for 5 minutes, then the other side for 2. Lift it out. Pour off all but a spoon of the fat.",
          "Fry the onion for 5 minutes. Add the garlic and thyme for 30 seconds. Stir in the mustard and water, then the crème fraîche.",
          "Return the chicken skin-side up. Bake 25 minutes, or cover and simmer on the hob for 25 minutes, until 75°C at the bone and no pink remains. If the sauce boils hard, turn it down. Mustard goes bitter.",
          "Boil the potatoes in salted water for 15 minutes, until tender. Drain.",
          "Taste the sauce for salt. Add parsley. Serve a thigh with sauce and potatoes. A splash of white wine in place of some of the water is the bistro version. Water is what this recipe uses, so you do not have to buy a bottle."
        ]
      },
      {
        "id": "ratatouille-bean-gratin",
        "title": "Ratatouille bean gratin",
        "diet": "Vegetarian",
        "serves": 4,
        "prep": "20 min",
        "cook": "40 min",
        "blurb": "Aubergine, peppers and courgette baked with white beans and goat’s cheese.",
        "ingredients": [
          {
            "qty": "1",
            "item": "aubergine, in chunks"
          },
          {
            "qty": "2",
            "item": "courgettes, in half-moons"
          },
          {
            "qty": "1",
            "item": "red pepper, chopped"
          },
          {
            "qty": "1",
            "item": "onion, chopped"
          },
          {
            "qty": "3",
            "item": "garlic cloves"
          },
          {
            "qty": "400g",
            "item": "tin chopped tomatoes"
          },
          {
            "qty": "400g",
            "item": "tin cannellini beans, drained"
          },
          {
            "qty": "2 tbsp",
            "item": "olive oil"
          },
          {
            "qty": "1 tsp",
            "item": "dried oregano or thyme"
          },
          {
            "qty": "1 tsp",
            "item": "fine salt"
          },
          {
            "qty": "100g",
            "item": "goat’s cheese, sliced"
          },
          {
            "qty": "4",
            "item": "slices of bread"
          }
        ],
        "steps": [
          "Heat the oven to 190°C fan (210°C conventional / gas 6). Toss the aubergine, courgette and pepper with 1 tbsp oil and ½ tsp salt. Roast 20 minutes, until the edges colour.",
          "Meanwhile fry the onion in the rest of the oil for 6 minutes. Add the garlic and herbs for 30 seconds, then the tomatoes and ½ tsp salt. Simmer 8 minutes.",
          "Stir the beans and the roasted vegetables into the sauce. Tip it into a baking dish.",
          "Lay the goat’s cheese on top. Bake 15 minutes, until the cheese has softened and the edges bubble.",
          "Rest 5 minutes. Taste. A classic ratatouille cooks each vegetable separately. This is a one-tray gratin, and the beans and cheese are why it is dinner.",
          "Serve with bread. The middle should be steaming hot."
        ]
      }
    ]
  }
]

export const cookbookBreakfasts: CookbookRecipe[] = [
  {
    "id": "punjabi-chole",
    "title": "Punjabi chole with yoghurt",
    "diet": "Vegetarian · milk, gluten",
    "serves": 1,
    "time": "25 min",
    "ingredients": [
      {
        "qty": "200g",
        "item": "tinned chickpeas, drained"
      },
      {
        "qty": "½",
        "item": "onion, plus a few slices of red onion"
      },
      {
        "qty": "1",
        "item": "garlic clove and 5g ginger"
      },
      {
        "qty": "100g",
        "item": "chopped tomatoes"
      },
      {
        "qty": "½ tsp",
        "item": "cumin, coriander and chilli"
      },
      {
        "qty": "1 tsp",
        "item": "oil"
      },
      {
        "qty": "60g",
        "item": "natural yoghurt"
      },
      {
        "qty": "1",
        "item": "pitta or small paratha"
      },
      {
        "qty": "a few sprigs",
        "item": "coriander"
      }
    ],
    "steps": [
      "Fry the chopped onion in the oil for 4 minutes. Add garlic, ginger and the spices for 30 seconds.",
      "Add tomatoes and chickpeas with a pinch of salt and 3 tbsp water. Simmer 12 minutes, mashing a few chickpeas so the sauce thickens.",
      "Warm the pitta. Serve the chole with cool yoghurt, red onion and coriander. This keeps in the fridge for 3 days. Reheat the chickpeas until piping hot. Do not reheat the yoghurt."
    ]
  },
  {
    "id": "masala-omelette",
    "title": "Masala omelette",
    "diet": "Vegetarian · egg, gluten",
    "serves": 1,
    "time": "10 min",
    "ingredients": [
      {
        "qty": "2",
        "item": "eggs"
      },
      {
        "qty": "¼",
        "item": "onion, chopped"
      },
      {
        "qty": "½",
        "item": "tomato, chopped"
      },
      {
        "qty": "¼ tsp",
        "item": "cumin and a pinch of chilli"
      },
      {
        "qty": "1 tsp",
        "item": "oil"
      },
      {
        "qty": "1",
        "item": "slice of bread"
      }
    ],
    "steps": [
      "Beat the eggs with a pinch of salt, the cumin and chilli. Fry the onion and tomato in the oil for 2 minutes.",
      "Pour in the eggs and cook on low until just set. Fold. Eat with the toast."
    ]
  },
  {
    "id": "yoghurt-honey-orange",
    "title": "Yoghurt, honey and orange",
    "diet": "Vegetarian · milk, nuts",
    "serves": 1,
    "time": "5 min",
    "ingredients": [
      {
        "qty": "150g",
        "item": "natural yoghurt"
      },
      {
        "qty": "1 tsp",
        "item": "honey"
      },
      {
        "qty": "15g",
        "item": "walnuts"
      },
      {
        "qty": "1",
        "item": "orange"
      }
    ],
    "steps": [
      "Spoon the yoghurt into a bowl. Add the honey.",
      "Top with walnuts and orange segments. Seeds replace walnuts if nuts are a problem."
    ]
  },
  {
    "id": "shakshuka-for-one",
    "title": "Shakshuka for one",
    "diet": "Vegetarian · egg, gluten if you add bread",
    "serves": 1,
    "time": "15 min",
    "ingredients": [
      {
        "qty": "2",
        "item": "eggs"
      },
      {
        "qty": "½",
        "item": "onion"
      },
      {
        "qty": "½",
        "item": "pepper"
      },
      {
        "qty": "150g",
        "item": "chopped tomatoes"
      },
      {
        "qty": "1",
        "item": "garlic clove"
      },
      {
        "qty": "½ tsp",
        "item": "cumin and ½ tsp paprika"
      },
      {
        "qty": "1 tsp",
        "item": "oil"
      },
      {
        "qty": "1",
        "item": "slice of bread"
      }
    ],
    "steps": [
      "Fry the onion and pepper in the oil for 4 minutes. Add garlic, spices and tomatoes. Simmer 5 minutes. Salt it.",
      "Make two gaps, crack in the eggs, cover, and cook until the whites are set. Serve with bread."
    ]
  },
  {
    "id": "miso-egg-rice",
    "title": "Miso egg rice",
    "diet": "Vegetarian · egg, soya",
    "serves": 1,
    "time": "15 min",
    "ingredients": [
      {
        "qty": "75g",
        "item": "jasmine rice"
      },
      {
        "qty": "1",
        "item": "egg"
      },
      {
        "qty": "1 tsp",
        "item": "miso"
      },
      {
        "qty": "1",
        "item": "spring onion"
      },
      {
        "qty": "1 tsp",
        "item": "soy sauce"
      },
      {
        "qty": "1 tsp",
        "item": "oil"
      }
    ],
    "steps": [
      "Boil the rice until tender and drain. Use rice you have just cooked, or a portion frozen the night you cooked it and reheated once. Not rice that has sat in the fridge for days.",
      "Fry the egg in the oil. Stir miso and soy into the hot rice and top with the egg and spring onion."
    ]
  },
  {
    "id": "black-bean-breakfast-taco",
    "title": "Black bean breakfast taco",
    "diet": "Vegetarian · egg, gluten",
    "serves": 1,
    "time": "10 min",
    "ingredients": [
      {
        "qty": "1",
        "item": "small tortilla"
      },
      {
        "qty": "80g",
        "item": "tinned black beans"
      },
      {
        "qty": "1",
        "item": "egg"
      },
      {
        "qty": "¼",
        "item": "onion"
      },
      {
        "qty": "½",
        "item": "tomato"
      },
      {
        "qty": "1 tsp",
        "item": "oil, cumin, lime"
      }
    ],
    "steps": [
      "Fry the onion in the oil for 2 minutes. Add the beans, a pinch of cumin and salt, and warm them through.",
      "Fry the egg. Warm the tortilla and fill it with beans, egg, tomato and lime."
    ]
  },
  {
    "id": "apple-cinnamon-porridge",
    "title": "Apple cinnamon porridge",
    "diet": "Vegetarian · milk, gluten",
    "serves": 1,
    "time": "10 min",
    "ingredients": [
      {
        "qty": "50g",
        "item": "oats"
      },
      {
        "qty": "200ml",
        "item": "milk"
      },
      {
        "qty": "1",
        "item": "apple, diced"
      },
      {
        "qty": "a pinch",
        "item": "cinnamon"
      },
      {
        "qty": "1 tsp",
        "item": "honey"
      }
    ],
    "steps": [
      "Simmer the oats and milk for 4 minutes, stirring, until thick.",
      "Cook the apple with cinnamon in a dry pan for 3 minutes. Spoon it on the porridge with the honey."
    ]
  },
  {
    "id": "banana-oat-pancakes",
    "title": "Banana oat pancakes",
    "diet": "Vegetarian · egg, gluten",
    "serves": 1,
    "time": "15 min",
    "ingredients": [
      {
        "qty": "1",
        "item": "ripe banana"
      },
      {
        "qty": "40g",
        "item": "oats"
      },
      {
        "qty": "1",
        "item": "egg"
      },
      {
        "qty": "2 tbsp",
        "item": "milk"
      },
      {
        "qty": "1 tsp",
        "item": "oil"
      }
    ],
    "steps": [
      "Mash the banana. Stir in the oats, egg and milk. Rest 2 minutes.",
      "Fry spoonfuls in the oil, about 2 minutes a side, until the centre is set. You get about four small pancakes."
    ]
  },
  {
    "id": "egg-cucumber-pitta",
    "title": "Egg and cucumber pitta",
    "diet": "Vegetarian · egg, milk, gluten",
    "serves": 1,
    "time": "10 min",
    "ingredients": [
      {
        "qty": "1",
        "item": "pitta"
      },
      {
        "qty": "1",
        "item": "egg"
      },
      {
        "qty": "80g",
        "item": "natural yoghurt"
      },
      {
        "qty": "¼",
        "item": "cucumber"
      },
      {
        "qty": "½",
        "item": "lemon, and a little parsley"
      }
    ],
    "steps": [
      "Boil the egg for 8 minutes, cool it, and chop it. Stir yoghurt, grated cucumber (squeezed), lemon and a pinch of salt.",
      "Warm the pitta, split it, and fill it with the yoghurt and egg."
    ]
  },
  {
    "id": "cheese-chilli-toastie",
    "title": "Cheese and chilli toastie",
    "diet": "Vegetarian · milk, gluten",
    "serves": 1,
    "time": "8 min",
    "ingredients": [
      {
        "qty": "2",
        "item": "slices of bread"
      },
      {
        "qty": "40g",
        "item": "cheddar"
      },
      {
        "qty": "1",
        "item": "tomato"
      },
      {
        "qty": "a pinch",
        "item": "chilli flakes"
      },
      {
        "qty": "a scrape",
        "item": "butter or a little oil"
      }
    ],
    "steps": [
      "Butter the outside of the bread. Fill with cheese, tomato and chilli.",
      "Fry in a dry pan, weighted with a plate, for 2–3 minutes a side until the cheese melts and the bread is golden."
    ]
  }
]

export function cookbookRecipeById(id: string): CookbookRecipe | undefined {
  for (const cuisine of cookbookCuisines) {
    const recipe = cuisine.recipes.find((item) => item.id === id)
    if (recipe) return recipe
  }
  return cookbookBreakfasts.find((item) => item.id === id)
}

export function cookbookCuisineById(id: string): CookbookCuisine | undefined {
  return cookbookCuisines.find((cuisine) => cuisine.id === id)
}
