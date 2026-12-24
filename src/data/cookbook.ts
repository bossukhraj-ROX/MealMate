/* Display catalogue for the site, derived from the cookbook data. */
export type Diet = 'Meat' | 'Vegetarian'

export type RegionId =
  | 'all'
  | 'south-asia'
  | 'east-asia'
  | 'southeast-asia'
  | 'middle-east'
  | 'africa'
  | 'europe'
  | 'americas'

export const regions: { id: RegionId; label: string }[] = [
  { id: 'all', label: 'All 20' },
  { id: 'south-asia', label: 'South Asia' },
  { id: 'east-asia', label: 'East Asia' },
  { id: 'southeast-asia', label: 'Southeast Asia' },
  { id: 'middle-east', label: 'Middle East' },
  { id: 'africa', label: 'Africa' },
  { id: 'europe', label: 'Europe' },
  { id: 'americas', label: 'Americas & Caribbean' },
]

export type Dish = {
  id: string
  title: string
  diet: Diet
  blurb: string
}

export type Cuisine = {
  id: string
  name: string
  region: string
  group: Exclude<RegionId, 'all'>
  flag: string
  intro: string
  dishes: Dish[]
}

export type ShopList = {
  totalLabel: string
  pounds: number
  aisles: { name: string; items: { item: string; qty: string }[] }[]
}

export const cuisines = [
  {
    "id": "indian",
    "name": "Indian",
    "region": "South Asia",
    "group": "south-asia",
    "flag": "IN",
    "intro": "A tomato-and-cream chicken curry, and spinach with paneer. Both want the same onions, ginger, garlic and garam masala. Cook the rice in a separate pan so a thick sauce stays thick.",
    "dishes": [
      {
        "id": "chicken-tikka-masala",
        "title": "Chicken tikka masala",
        "diet": "Meat",
        "blurb": "Yoghurt-marinated chicken in a tomato and cream sauce, with rice."
      },
      {
        "id": "palak-paneer",
        "title": "Palak paneer",
        "diet": "Vegetarian",
        "blurb": "Spinach cooked down with spices, with fried paneer and rice."
      }
    ]
  },
  {
    "id": "jamaican",
    "name": "Jamaican",
    "region": "Caribbean",
    "group": "americas",
    "flag": "JM",
    "intro": "Oven jerk chicken with rice and peas, and a coconut vegetable stew in the Ital tradition. Allspice, thyme and scotch bonnet do the seasoning. A little goes a long way with the chilli.",
    "dishes": [
      {
        "id": "jerk-chicken-rice-peas",
        "title": "Jerk chicken with rice and peas",
        "diet": "Meat",
        "blurb": "Roasted chicken in a homemade jerk rub, with coconut rice and kidney beans."
      },
      {
        "id": "ital-pumpkin-stew",
        "title": "Ital pumpkin stew",
        "diet": "Vegetarian",
        "blurb": "Pumpkin, sweet potato and kidney beans in coconut, thyme and allspice."
      }
    ]
  },
  {
    "id": "mexican",
    "name": "Mexican",
    "region": "Mexico",
    "group": "americas",
    "flag": "MX",
    "intro": "Shredded chicken in a smoky tomato sauce, and black bean enchiladas baked in salsa verde. Cumin, onion and a warming method for tortillas cover both.",
    "dishes": [
      {
        "id": "chicken-tinga-tacos",
        "title": "Chicken tinga tacos",
        "diet": "Meat",
        "blurb": "Shredded chicken in chipotle-tomato sauce, piled into warm tortillas."
      },
      {
        "id": "black-bean-enchiladas",
        "title": "Black bean enchiladas",
        "diet": "Vegetarian",
        "blurb": "Black beans rolled in tortillas, baked under salsa verde and cheese."
      }
    ]
  },
  {
    "id": "italian",
    "name": "Italian",
    "region": "Italy",
    "group": "europe",
    "flag": "IT",
    "intro": "A weeknight ragù with a proper soffritto, and spinach and ricotta cannelloni baked in tomato. Neither is a jar of sauce on pasta. Salt the pasta water.",
    "dishes": [
      {
        "id": "beef-ragu",
        "title": "Weeknight beef ragù",
        "diet": "Meat",
        "blurb": "Mince simmered with soffritto, tomato and a splash of milk, with spaghetti."
      },
      {
        "id": "spinach-ricotta-cannelloni",
        "title": "Spinach and ricotta cannelloni",
        "diet": "Vegetarian",
        "blurb": "Pasta tubes filled with spinach and ricotta, baked under tomato and mozzarella."
      }
    ]
  },
  {
    "id": "chinese",
    "name": "Chinese",
    "region": "China",
    "group": "east-asia",
    "flag": "CN",
    "intro": "A quick kung pao with peanuts, and mapo tofu built on chilli bean paste rather than mince. Both are rice suppers. Have the sauce mixed before the pan gets hot.",
    "dishes": [
      {
        "id": "kung-pao-chicken",
        "title": "Kung pao chicken",
        "diet": "Meat",
        "blurb": "Stir-fried chicken with peanuts, chilli and a glossy soy-vinegar sauce."
      },
      {
        "id": "mapo-tofu",
        "title": "Mapo tofu",
        "diet": "Vegetarian",
        "blurb": "Firm tofu in a chilli-bean sauce, with rice. A meat-free home version."
      }
    ]
  },
  {
    "id": "thai",
    "name": "Thai",
    "region": "Thailand",
    "group": "southeast-asia",
    "flag": "TH",
    "intro": "A jar-paste green curry, which is how a weeknight curry actually gets made, and a tofu pad thai with tamarind, egg and peanuts. They do not share a sauce. They share lime, chilli and the habit of tasting at the end.",
    "dishes": [
      {
        "id": "thai-green-chicken-curry",
        "title": "Thai green chicken curry",
        "diet": "Meat",
        "blurb": "Chicken and vegetables in coconut milk and green curry paste, with rice."
      },
      {
        "id": "tofu-pad-thai",
        "title": "Tofu pad thai",
        "diet": "Vegetarian",
        "blurb": "Rice noodles with tofu, egg, tamarind and peanuts. No fish sauce."
      }
    ]
  },
  {
    "id": "greek",
    "name": "Greek",
    "region": "Greece",
    "group": "europe",
    "flag": "GR",
    "intro": "Chicken souvlaki with a proper tzatziki, and gigantes plaki — butter beans baked in tomato and olive oil with feta. Oregano, lemon and olive oil run through both.",
    "dishes": [
      {
        "id": "chicken-souvlaki",
        "title": "Chicken souvlaki",
        "diet": "Meat",
        "blurb": "Oregano chicken in pitta with tomato salad and cucumber yoghurt."
      },
      {
        "id": "gigantes-plaki",
        "title": "Gigantes plaki",
        "diet": "Vegetarian",
        "blurb": "Butter beans baked in tomato, olive oil and oregano, with feta and bread."
      }
    ]
  },
  {
    "id": "japanese",
    "name": "Japanese",
    "region": "Japan",
    "group": "east-asia",
    "flag": "JP",
    "intro": "Chicken katsu with a curry roux, which is the ordinary home method, and a miso-glazed aubergine bowl with simmered tofu. Buy the curry block and a tub of miso. Both keep.",
    "dishes": [
      {
        "id": "chicken-katsu-curry",
        "title": "Chicken katsu curry",
        "diet": "Meat",
        "blurb": "Crisp chicken and a Japanese curry sauce from half a roux block, with rice."
      },
      {
        "id": "miso-aubergine-bowl",
        "title": "Miso aubergine rice bowl",
        "diet": "Vegetarian",
        "blurb": "Roasted aubergine with a miso glaze, simmered tofu and rice."
      }
    ]
  },
  {
    "id": "nigerian",
    "name": "Nigerian",
    "region": "West Africa",
    "group": "africa",
    "flag": "NG",
    "intro": "Tomato jollof with roast drumsticks, and ewa riro — black-eyed beans in pepper sauce — with fried plantain. Long-grain rice, not basmati. Cook the pepper base until it tastes sweet.",
    "dishes": [
      {
        "id": "jollof-chicken",
        "title": "Jollof with chicken",
        "diet": "Meat",
        "blurb": "Tomato rice cooked in a pepper base, with roast drumsticks."
      },
      {
        "id": "ewa-riro-plantain",
        "title": "Ewa riro with plantain",
        "diet": "Vegetarian",
        "blurb": "Black-eyed beans in a pepper and tomato sauce, with fried ripe plantain."
      }
    ]
  },
  {
    "id": "moroccan",
    "name": "Moroccan",
    "region": "North Africa",
    "group": "africa",
    "flag": "MA",
    "intro": "Chicken with apricot and chickpeas, and a separate squash and red-lentil tagine with harissa. Both sit on couscous. They share cumin and cinnamon and then go different ways.",
    "dishes": [
      {
        "id": "chicken-apricot-tagine",
        "title": "Chicken and apricot tagine",
        "diet": "Meat",
        "blurb": "Chicken, chickpeas and dried apricots in a cumin and cinnamon sauce."
      },
      {
        "id": "squash-lentil-tagine",
        "title": "Squash and lentil tagine",
        "diet": "Vegetarian",
        "blurb": "Red lentils, squash and chickpeas with harissa, on couscous."
      }
    ]
  },
  {
    "id": "korean",
    "name": "Korean",
    "region": "Korea",
    "group": "east-asia",
    "flag": "KR",
    "intro": "Spicy chicken bulgogi with a quick cucumber pickle, and a tofu stew with an egg broken in at the end. Gochujang does the heavy lifting. Rice is the base of both.",
    "dishes": [
      {
        "id": "spicy-chicken-bulgogi",
        "title": "Spicy chicken bulgogi",
        "diet": "Meat",
        "blurb": "Chicken in gochujang and soy, with rice and a quick cucumber pickle."
      },
      {
        "id": "tofu-jjigae",
        "title": "Tofu jjigae",
        "diet": "Vegetarian",
        "blurb": "A spicy soft-tofu stew with courgette, mushroom and an egg in each bowl."
      }
    ]
  },
  {
    "id": "turkish",
    "name": "Turkish",
    "region": "Turkey",
    "group": "middle-east",
    "flag": "TR",
    "intro": "Yoghurt-marinated chicken with bulgur, and kuru fasulye — white beans in a pepper and tomato sauce — with rice. Paprika and olive oil matter more here than a long list of spices.",
    "dishes": [
      {
        "id": "chicken-shish",
        "title": "Chicken shish with bulgur",
        "diet": "Meat",
        "blurb": "Paprika chicken baked hot, with bulgur and a tomato salad."
      },
      {
        "id": "kuru-fasulye",
        "title": "Kuru fasulye",
        "diet": "Vegetarian",
        "blurb": "White beans in olive oil, pepper and tomato, with rice. A home pot, no meat."
      }
    ]
  },
  {
    "id": "lebanese",
    "name": "Lebanese",
    "region": "The Levant",
    "group": "middle-east",
    "flag": "LB",
    "intro": "Chicken shawarma-style wraps with garlic yoghurt, and mujadara — lentils and rice under a pile of caramelised onions. The onions are not a garnish. They are half the dish.",
    "dishes": [
      {
        "id": "chicken-shawarma",
        "title": "Chicken shawarma wraps",
        "diet": "Meat",
        "blurb": "Spiced roast chicken in pitta with garlic yoghurt, tomato and parsley."
      },
      {
        "id": "mujadara",
        "title": "Mujadara",
        "diet": "Vegetarian",
        "blurb": "Green lentils and rice with a heap of caramelised onions, yoghurt and salad."
      }
    ]
  },
  {
    "id": "spanish",
    "name": "Spanish",
    "region": "Spain",
    "group": "europe",
    "flag": "ES",
    "intro": "A one-pan chicken and chorizo rice in the weeknight paella style, and a tortilla de patatas with a tomato salad. Paprika and olive oil are the common ground. This rice is not a Valencia paella, and it does not pretend to be.",
    "dishes": [
      {
        "id": "chicken-chorizo-rice",
        "title": "Chicken and chorizo rice",
        "diet": "Meat",
        "blurb": "A weeknight paella-style pan: chicken, chorizo, paprika and rice."
      },
      {
        "id": "tortilla-de-patatas",
        "title": "Tortilla de patatas",
        "diet": "Vegetarian",
        "blurb": "A thick potato and onion omelette, with tomato salad and bread."
      }
    ]
  },
  {
    "id": "vietnamese",
    "name": "Vietnamese",
    "region": "Vietnam",
    "group": "southeast-asia",
    "flag": "VN",
    "intro": "A weeknight chicken pho, which is a shortcut and says so, and a tofu bun bowl with herbs, peanuts and a fish-free nuoc cham. Herbs, lime and chilli are eaten in the bowl, not just looked at.",
    "dishes": [
      {
        "id": "weeknight-chicken-pho",
        "title": "Weeknight chicken pho",
        "diet": "Meat",
        "blurb": "A short chicken noodle soup: charred onion, ginger, star anise and rice noodles."
      },
      {
        "id": "tofu-bun-bowl",
        "title": "Tofu bun noodle bowl",
        "diet": "Vegetarian",
        "blurb": "Rice vermicelli with crisp tofu, quick pickles, herbs and a soy-lime sauce."
      }
    ]
  },
  {
    "id": "ethiopian",
    "name": "Ethiopian",
    "region": "East Africa",
    "group": "africa",
    "flag": "ET",
    "intro": "Doro wat, chicken and egg in berbere and a lot of onion, and misir wat, red lentils in the same spice, with cabbage. Berbere is the jar to buy. One jar seasons both pots. Injera is hard to find; rice is the practical plate, and the swap is named.",
    "dishes": [
      {
        "id": "doro-wat",
        "title": "Doro wat",
        "diet": "Meat",
        "blurb": "Chicken and boiled eggs in a berbere and onion sauce, with rice."
      },
      {
        "id": "misir-wat",
        "title": "Misir wat",
        "diet": "Vegetarian",
        "blurb": "Red lentils in berbere, with cabbage and potato, and rice."
      }
    ]
  },
  {
    "id": "polish",
    "name": "Polish",
    "region": "Poland",
    "group": "europe",
    "flag": "PL",
    "intro": "Pork schnitzel with mashed potato and a cucumber salad, and pierogi ruskie — potato and cheese dumplings — with onion butter. One is a Tuesday. The pierogi are a Sunday project, and the method is written so a first batch still works.",
    "dishes": [
      {
        "id": "pork-schnitzel",
        "title": "Pork schnitzel plate",
        "diet": "Meat",
        "blurb": "Crisp pork, mashed potato, and cucumber in soured cream."
      },
      {
        "id": "pierogi-ruskie",
        "title": "Pierogi ruskie",
        "diet": "Vegetarian",
        "blurb": "Potato and cheese dumplings, boiled, then finished in onion butter."
      }
    ]
  },
  {
    "id": "brazilian",
    "name": "Brazilian",
    "region": "Brazil",
    "group": "americas",
    "flag": "BR",
    "intro": "Chicken estrogonofe, the creamy tomato pot that shows up in Brazilian homes far more often than a feast-day feijoada, and a sweet potato moqueca with black beans and rice. Coconut, lime and coriander mark the moqueca. The stroganoff is its own thing.",
    "dishes": [
      {
        "id": "chicken-estrogonofe",
        "title": "Chicken estrogonofe",
        "diet": "Meat",
        "blurb": "Brazilian chicken stroganoff with tomato, mustard and cream, on rice."
      },
      {
        "id": "sweet-potato-moqueca",
        "title": "Sweet potato moqueca",
        "diet": "Vegetarian",
        "blurb": "Peppers, sweet potato and tomato in coconut milk, with black beans and rice."
      }
    ]
  },
  {
    "id": "malaysian",
    "name": "Malaysian",
    "region": "Malaysia",
    "group": "southeast-asia",
    "flag": "MY",
    "intro": "Nasi lemak: coconut rice, roast spiced chicken, cucumber, egg, peanuts and a quick chilli sambal. Then a tofu mee goreng, the sweet-savoury noodle fry that is its own supper, not a nasi lemak without the chicken.",
    "dishes": [
      {
        "id": "nasi-lemak-chicken",
        "title": "Nasi lemak chicken",
        "diet": "Meat",
        "blurb": "Coconut rice, curry-roast chicken, egg, cucumber, peanuts and a shrimp-free sambal."
      },
      {
        "id": "tofu-mee-goreng",
        "title": "Tofu mee goreng",
        "diet": "Vegetarian",
        "blurb": "Yellow noodles with tofu, egg, cabbage, soy and a spoon of ketchup."
      }
    ]
  },
  {
    "id": "french",
    "name": "French",
    "region": "France",
    "group": "europe",
    "flag": "FR",
    "intro": "Chicken in a Dijon and crème fraîche sauce, the sort of bistro pan that uses one hob, and a ratatouille baked with white beans and goat’s cheese so it is a main, not a side of vegetables. No wine required.",
    "dishes": [
      {
        "id": "chicken-mustard-sauce",
        "title": "Chicken in mustard sauce",
        "diet": "Meat",
        "blurb": "Chicken thighs with Dijon, crème fraîche and thyme, and potatoes."
      },
      {
        "id": "ratatouille-bean-gratin",
        "title": "Ratatouille bean gratin",
        "diet": "Vegetarian",
        "blurb": "Aubergine, peppers and courgette baked with white beans and goat’s cheese."
      }
    ]
  }
] as Cuisine[]

export const breakfasts = [
  {
    "id": "punjabi-chole",
    "title": "Punjabi chole with yoghurt",
    "time": "25 min",
    "diet": "Vegetarian · milk, gluten"
  },
  {
    "id": "masala-omelette",
    "title": "Masala omelette",
    "time": "10 min",
    "diet": "Vegetarian · egg, gluten"
  },
  {
    "id": "yoghurt-honey-orange",
    "title": "Yoghurt, honey and orange",
    "time": "5 min",
    "diet": "Vegetarian · milk, nuts"
  },
  {
    "id": "shakshuka-for-one",
    "title": "Shakshuka for one",
    "time": "15 min",
    "diet": "Vegetarian · egg, gluten if you add bread"
  },
  {
    "id": "miso-egg-rice",
    "title": "Miso egg rice",
    "time": "15 min",
    "diet": "Vegetarian · egg, soya"
  },
  {
    "id": "black-bean-breakfast-taco",
    "title": "Black bean breakfast taco",
    "time": "10 min",
    "diet": "Vegetarian · egg, gluten"
  },
  {
    "id": "apple-cinnamon-porridge",
    "title": "Apple cinnamon porridge",
    "time": "10 min",
    "diet": "Vegetarian · milk, gluten"
  },
  {
    "id": "banana-oat-pancakes",
    "title": "Banana oat pancakes",
    "time": "15 min",
    "diet": "Vegetarian · egg, gluten"
  },
  {
    "id": "egg-cucumber-pitta",
    "title": "Egg and cucumber pitta",
    "time": "10 min",
    "diet": "Vegetarian · egg, milk, gluten"
  },
  {
    "id": "cheese-chilli-toastie",
    "title": "Cheese and chilli toastie",
    "time": "8 min",
    "diet": "Vegetarian · milk, gluten"
  }
]

export const weekPlan = [
  {
    "day": "Mon",
    "breakfast": "Punjabi chole",
    "lunch": "Cheese and chilli toastie",
    "dinner": "Chicken tikka and rice"
  },
  {
    "day": "Tue",
    "breakfast": "Masala omelette",
    "lunch": "Tikka, fridge portion",
    "dinner": "Mujadara"
  },
  {
    "day": "Wed",
    "breakfast": "Yoghurt, honey, orange",
    "lunch": "Mujadara in a pitta",
    "dinner": "Tikka from the freezer"
  },
  {
    "day": "Thu",
    "breakfast": "Apple porridge",
    "lunch": "Second frozen tikka",
    "dinner": "Chicken tinga"
  },
  {
    "day": "Fri",
    "breakfast": "Black bean taco",
    "lunch": "Tinga tacos",
    "dinner": "Mujadara from the freezer"
  },
  {
    "day": "Sat",
    "breakfast": "Banana oat pancakes",
    "lunch": "Second frozen mujadara",
    "dinner": "Tinga from the freezer"
  },
  {
    "day": "Sun",
    "breakfast": "Shakshuka for one",
    "lunch": "Last tinga portion",
    "dinner": "Tortilla and tomato salad"
  }
]

export const weekNote = "This week cooks four pots of four portions: tikka, mujadara, tinga and a tortilla. You eat one portion hot. One portion can stay in the fridge for the next day. Freeze the other two the same night. Rice follows the stricter rule: cool it within an hour, eat the fridge portion the next day, and only reheat rice once. Chicken should be piping hot, 75°C in the centre if you can check. The basket and the estimate are on the next page."

export const weekShop = {
  "totalLabel": "Estimated basket",
  "pounds": 28,
  "aisles": [
    {
      "name": "Fruit and vegetables",
      "items": [
        {
          "item": "Onions",
          "qty": "1kg"
        },
        {
          "item": "Garlic",
          "qty": "1 bulb"
        },
        {
          "item": "Ginger",
          "qty": "80g"
        },
        {
          "item": "Coriander",
          "qty": "2 bunches"
        },
        {
          "item": "Lemons and limes",
          "qty": "3"
        },
        {
          "item": "Tomatoes",
          "qty": "6"
        },
        {
          "item": "Cucumber",
          "qty": "1"
        },
        {
          "item": "Potatoes",
          "qty": "750g"
        },
        {
          "item": "Chillies",
          "qty": "2"
        },
        {
          "item": "Bananas",
          "qty": "4"
        },
        {
          "item": "Apples",
          "qty": "2"
        },
        {
          "item": "Oranges",
          "qty": "2"
        },
        {
          "item": "Pepper",
          "qty": "1"
        }
      ]
    },
    {
      "name": "Meat and dairy",
      "items": [
        {
          "item": "Chicken thighs",
          "qty": "1.2kg"
        },
        {
          "item": "Natural yoghurt",
          "qty": "500g"
        },
        {
          "item": "Single cream",
          "qty": "300ml"
        },
        {
          "item": "Cheddar",
          "qty": "200g"
        },
        {
          "item": "Eggs",
          "qty": "12"
        },
        {
          "item": "Milk",
          "qty": "1 litre"
        }
      ]
    },
    {
      "name": "Cupboard",
      "items": [
        {
          "item": "Basmati rice",
          "qty": "1kg"
        },
        {
          "item": "Green lentils",
          "qty": "500g"
        },
        {
          "item": "Chopped tomatoes",
          "qty": "2 tins"
        },
        {
          "item": "Tomato purée",
          "qty": "1 tube"
        },
        {
          "item": "Black beans",
          "qty": "1 tin"
        },
        {
          "item": "Corn or wheat tortillas",
          "qty": "2 packs"
        },
        {
          "item": "Chickpeas",
          "qty": "1 tin"
        },
        {
          "item": "Pitta",
          "qty": "6"
        },
        {
          "item": "Bread",
          "qty": "1 loaf"
        }
      ]
    }
  ]
} as ShopList

export const pantryShop = {
  "totalLabel": "Estimated first shop",
  "pounds": 23,
  "aisles": [
    {
      "name": "Spices",
      "items": [
        {
          "item": "Fine salt",
          "qty": "1"
        },
        {
          "item": "Black pepper",
          "qty": "1 grinder"
        },
        {
          "item": "Ground cumin",
          "qty": "1 jar"
        },
        {
          "item": "Paprika",
          "qty": "1 jar"
        },
        {
          "item": "Chilli flakes or mild chilli powder",
          "qty": "1"
        },
        {
          "item": "Garam masala",
          "qty": "1 jar"
        },
        {
          "item": "Curry powder",
          "qty": "1 jar"
        },
        {
          "item": "Turmeric",
          "qty": "1 jar"
        },
        {
          "item": "Dried thyme",
          "qty": "1 jar"
        },
        {
          "item": "Dried oregano",
          "qty": "1 jar"
        },
        {
          "item": "Cinnamon",
          "qty": "1 jar"
        },
        {
          "item": "Smoked paprika",
          "qty": "1 jar"
        }
      ]
    },
    {
      "name": "Bottles and dry goods",
      "items": [
        {
          "item": "Soy sauce",
          "qty": "150ml"
        },
        {
          "item": "Vegetable oil",
          "qty": "1 litre"
        },
        {
          "item": "Olive oil",
          "qty": "500ml"
        },
        {
          "item": "Cider vinegar",
          "qty": "1"
        },
        {
          "item": "Oats",
          "qty": "1kg"
        },
        {
          "item": "Red lentils",
          "qty": "500g"
        },
        {
          "item": "Peanut butter",
          "qty": "1 jar"
        },
        {
          "item": "Honey",
          "qty": "1 small"
        },
        {
          "item": "Stock cubes",
          "qty": "1 pack"
        },
        {
          "item": "Chopped tomatoes",
          "qty": "4 tins"
        },
        {
          "item": "Chickpeas",
          "qty": "2 tins"
        },
        {
          "item": "Dijon mustard",
          "qty": "1"
        }
      ]
    }
  ]
} as ShopList

export const budgetDisclaimer = "Bands are rough UK supermarket budget guides for late 2026, mostly Aldi, Lidl, Tesco and Asda own-brand. They are not a till receipt. Yellow-sticker and world-food prices move. Check the shelf."

export const pantry = [
  {
    "name": "Fine salt",
    "note": "Every savoury pot. Cheap, and the thing most everyday cooking is missing."
  },
  {
    "name": "Black pepper",
    "note": "A grinder lasts months. Used across Europe and the Middle East."
  },
  {
    "name": "Cumin",
    "note": "Indian, Mexican, Moroccan, Turkish, Lebanese. One jar, five cuisines."
  },
  {
    "name": "Paprika and chilli",
    "note": "Sweet or smoked paprika, and a mild chilli powder. Spanish, Mexican, Turkish, Ethiopian substitutes."
  },
  {
    "name": "Garam masala",
    "note": "The Indian pot. A teaspoon at the end, not a tablespoon at the start."
  },
  {
    "name": "Curry powder and turmeric",
    "note": "Nigerian jollof, Jamaican rubs, Malaysian chicken, a pinch of colour."
  },
  {
    "name": "Dried thyme and oregano",
    "note": "Jollof, jerk, Italian, Greek, Spanish. Rubbed in your fingers so they smell before they hit the pan."
  },
  {
    "name": "Cinnamon",
    "note": "Moroccan tagines, Lebanese lentils, a pinch in Ethiopian spice if you are mixing your own."
  },
  {
    "name": "Soy sauce",
    "note": "Chinese, Korean, Malaysian, a vegetarian Thai sauce. Most contain wheat. Tamari if you need gluten-free."
  },
  {
    "name": "Oil, two kinds",
    "note": "A neutral oil for frying and heat. Olive oil for Greek, Spanish, Lebanese and French. Do not deep-fry in olive oil."
  },
  {
    "name": "Rice, oats, lentils",
    "note": "A 1kg bag of rice, a bag of oats, red lentils and green lentils. The breakfasts and half the dinners live here."
  },
  {
    "name": "Tinned tomatoes and beans",
    "note": "Chopped tomatoes, chickpeas, black beans, kidney beans. The cheapest protein in the book after eggs."
  },
  {
    "name": "Onions, garlic, ginger",
    "note": "Buy weekly, not in a jar, except garlic purée in an emergency. Ginger freezes and can be grated from frozen."
  },
  {
    "name": "Vinegar and lemon",
    "note": "A cheap acid fixes a flat sauce. Lemon is fresher. Cider vinegar lives in the cupboard between shops."
  },
  {
    "name": "Stock cubes",
    "note": "Useful, and often full of salt, wheat, celery and soya. Read the packet. Half a cube is usually enough."
  }
]

export const substitutions = [
  {
    "item": "Gochujang",
    "use": "1 tbsp miso + 1 tsp chilli flakes + 1 tsp sugar",
    "note": "Flatter, less fermented. Fine for one dinner."
  },
  {
    "item": "Doubanjiang",
    "use": "1 tbsp miso + 1 tsp chilli flakes",
    "note": "Mapo will be milder. The real paste is worth it if you will cook it twice."
  },
  {
    "item": "Berbere",
    "use": "Paprika, chilli, cumin, ginger, a pinch of cinnamon",
    "note": "The mix is on the doro wat page. It is not berbere."
  },
  {
    "item": "Fish sauce",
    "use": "Soy sauce + lime",
    "note": "Only in the dishes that already offer it. Green curry paste may still contain shrimp."
  },
  {
    "item": "Tamarind",
    "use": "Lime juice + a tsp of vinegar",
    "note": "Pad thai gets brighter and less deep."
  },
  {
    "item": "Mirin",
    "use": "1 tsp sugar + 1 tsp water",
    "note": "The miso glaze still works."
  },
  {
    "item": "Japanese curry block",
    "use": "Curry powder, flour, soy, honey",
    "note": "Method on the katsu page. Keep half a real block if you buy one."
  },
  {
    "item": "Paneer",
    "use": "Not a straight swap",
    "note": "Fried firm tofu is a different dish. Halloumi costs more. Do not call tofu palak paneer."
  },
  {
    "item": "Twaróg",
    "use": "Drained cottage cheese",
    "note": "Pierogi ruskie. A Polish shop is better if you have one."
  },
  {
    "item": "Injera",
    "use": "Rice",
    "note": "The wats are the meal. Injera is the bread you add when you can find it."
  },
  {
    "item": "Dendê oil",
    "use": "Neutral oil, keep the paprika",
    "note": "Moqueca loses its traditional fat. Do not pretend smoked paprika is palm oil."
  },
  {
    "item": "Scotch bonnet",
    "use": "Any fresh chilli, less of it",
    "note": "You lose the fruitiness. Start small."
  },
  {
    "item": "Plantain",
    "use": "Roasted sweet potato",
    "note": "A substitute side, not plantain. A banana is not a plantain."
  },
  {
    "item": "Saffron",
    "use": "Leave it out",
    "note": "This book does not ask you to buy it. Paprika and chorizo carry the Spanish rice."
  },
  {
    "item": "Preserved lemon",
    "use": "Lemon zest and a pinch of salt",
    "note": "Brighter, less funky. Do not buy a jar for one tagine."
  },
  {
    "item": "Kecap manis",
    "use": "Soy sauce + a pinch of sugar",
    "note": "Mee goreng. The ketchup in that recipe is already doing some of this work."
  },
  {
    "item": "Couscous or bulgur",
    "use": "Rice",
    "note": "Needed if you avoid gluten. Then follow the rice cooling rule."
  },
  {
    "item": "Single cream",
    "use": "Crème fraîche, or yoghurt off the heat",
    "note": "Yoghurt splits if you boil it. Stir it in at the end."
  }
]

export const reuseStories = [
  {
    "title": "Same stew, different shape",
    "body": "Tinga is tacos on Thursday, a wrap with cabbage on Saturday, and a freezer portion next week. Tikka is a bowl of rice one night and a pitta the next, if the pitta is fresh and the curry was chilled fast. Change the starch, not the safety rule."
  },
  {
    "title": "Mujadara becomes lunch",
    "body": "Cold lentil rice in a pitta with yoghurt and cucumber is a different meal from the hot plate. Only if it was cooled within two hours and you reheat the lentils until piping hot, or eat them cold the next day from the fridge — not after a night on the counter."
  },
  {
    "title": "One onion bag",
    "body": "Tikka, mujadara, tinga and a tortilla can share a kilo of onions. Garlic and cumin survive the same week. Coriander does not. Buy it the day you need the green, or freeze the stems chopped, in a little water, in an ice-cube tray."
  },
  {
    "title": "Bread, herbs, ginger",
    "body": "Stale bread is breadcrumbs for katsu or a side for gigantes, toasted. Ginger stays in the freezer. A bunch of parsley lives in a glass of water in the fridge. Cheese rinds are not stock. Bin them."
  }
]

export const freezerRule = "Cool food within 2 hours, rice within 1 hour. Fridge anything you will eat tomorrow. Freeze the rest the same night, labelled with the name and the date. Fridge life for these stews is 3 days. Cooked rice is 1 day. Reheat only once, until piping hot, 75°C in the centre of chicken if you can check. Never reheat rice twice."

export const shopTips = [
  {
    "title": "Own-brand first",
    "body": "Chicken thighs, rice, oats, tins, yoghurt, cheese and eggs are fine as the supermarket’s own. Spend the difference on one good jar — berbere, gochujang, miso — not on a branded tin of tomatoes."
  },
  {
    "title": "The world food aisle",
    "body": "Paneer, coconut milk, rice noodles, curry paste, gochujang and plantain are often cheaper there than in the “speciality” bay. Compare the price per 100g, not the size of the packet."
  },
  {
    "title": "Whole packs, one plan",
    "body": "A 1.2kg tray of thighs is two recipes if you cook both this week. A single chicken breast in a plastic sleeve is the expensive way to be hungry."
  },
  {
    "title": "Frozen is not a failure",
    "body": "Spinach, peas and berries are often cheaper frozen, already prepared, and less likely to become slime in the salad drawer."
  },
  {
    "title": "One list, one trip",
    "body": "The lists in this book are grouped by aisle. Phone in hand, top to bottom. A second trip for a missing onion is where the money goes."
  }
]
