// Catálogo Oficial Aura - Base de datos sincronizada
const PERFUMES_DATA = [
  {
    "page": 2,
    "item": 1,
    "id": "caramelo",
    "name": "Caramelo",
    "inspiration": "Velvet Gold · Orientica",
    "gender": "dama",
    "category": "Dulces - Gourmand",
    "family": "gourmand",
    "notes": [
      "atalcado",
      "almizclado",
      "caramelo",
      "avainillado",
      "violeta",
      "dulce",
      "animálico",
      "rosas",
      "especiado suave",
      "florales"
    ],
    "tagline": "Dulzura aterciopelada y magnética con destellos dorados",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Dulces - Gourmand",
    "is_unisex": false
  },
  {
    "page": 2,
    "item": 2,
    "id": "coco_paradise",
    "name": "Coco Paradise",
    "inspiration": "Thank U Next · Ariana Grande",
    "gender": "dama",
    "category": "Dulces - Gourmand",
    "family": "gourmand",
    "notes": [
      "dulce",
      "coco",
      "afrutados",
      "avainillado",
      "almendrado",
      "rosas"
    ],
    "tagline": "Un paraíso tropical dulce con crema de coco y almendras",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Dulces - Gourmand",
    "is_unisex": false
  },
  {
    "page": 2,
    "item": 3,
    "id": "cotton_candy",
    "name": "Cotton Candy",
    "inspiration": "Cloud · Ariana Grande",
    "gender": "dama",
    "category": "Dulces - Gourmand",
    "family": "gourmand",
    "notes": [
      "dulce",
      "lactónico",
      "avainillado",
      "coco",
      "almizclado"
    ],
    "tagline": "La icónica nube dulce de malvavisco, coco y calidez cremosa",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Dulces - Gourmand",
    "is_unisex": false
  },
  {
    "page": 3,
    "item": 1,
    "id": "ice_cream",
    "name": "Ice Cream",
    "inspiration": "Yum Yum · Armaf",
    "gender": "dama",
    "category": "Dulces - Gourmand",
    "family": "gourmand",
    "notes": [
      "atalcado",
      "afrutados",
      "avainillado",
      "almizclado",
      "acerezado",
      "dulce",
      "amaderado",
      "floral blanco",
      "rosas",
      "ámbar"
    ],
    "tagline": "Delicioso helado avainillado con cerezas jugosas",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Dulces - Gourmand",
    "is_unisex": false
  },
  {
    "page": 3,
    "item": 2,
    "id": "cherry_noir",
    "name": "Cherry Noir",
    "inspiration": "Mayar Cherry Intense · Lattafa",
    "gender": "dama",
    "category": "Dulces - Gourmand",
    "family": "gourmand",
    "notes": [
      "cacao",
      "dulce",
      "afrutados",
      "cálido especiado",
      "avainillado",
      "ámbar",
      "pachulí",
      "atalcado"
    ],
    "tagline": "Cerezas negras licorosas envueltas en cacao tentador",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Dulces - Gourmand",
    "is_unisex": false
  },
  {
    "page": 3,
    "item": 3,
    "id": "eiffel",
    "name": "Eiffel",
    "inspiration": "Dazzle · Paris Hilton",
    "gender": "dama",
    "category": "Dulces - Gourmand",
    "family": "gourmand",
    "notes": [
      "dulce",
      "afrutados",
      "acerezado",
      "avainillado",
      "atalcado",
      "nueces",
      "champán",
      "pachulí",
      "almendrado",
      "florales"
    ],
    "tagline": "Burbujeante como el champán con un aura glamurosa",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Dulces - Gourmand",
    "is_unisex": false
  },
  {
    "page": 4,
    "item": 1,
    "id": "midnight_sensual",
    "name": "Midnight Sensual",
    "inspiration": "Good Girl · Carolina Herrera",
    "gender": "dama",
    "category": "Dulces - Gourmand",
    "family": "gourmand",
    "notes": [
      "dulce",
      "floral blanco",
      "cálido especiado",
      "avainillado",
      "ámbar",
      "cacao",
      "amaderado",
      "nardos",
      "almendrado",
      "atalcado"
    ],
    "tagline": "Poderosa seducción nocturna con haba tonka, nardos y cacao",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Dulces - Gourmand",
    "is_unisex": false
  },
  {
    "page": 4,
    "item": 2,
    "id": "one_love",
    "name": "One Love",
    "inspiration": "Yara · Lattafa",
    "gender": "dama",
    "category": "Dulces - Gourmand",
    "family": "gourmand",
    "notes": [
      "dulce",
      "avainillado",
      "atalcado",
      "tropical",
      "afrutados",
      "almizclado",
      "florales",
      "cítrico"
    ],
    "tagline": "El fenómeno oriental más tierno: crema dulce, frutas y orquídeas",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Dulces - Gourmand",
    "is_unisex": false
  },
  {
    "page": 4,
    "item": 3,
    "id": "seduccion",
    "name": "Seducción",
    "inspiration": "Scandal · Jean Paul Gaultier",
    "gender": "dama",
    "category": "Dulces - Gourmand",
    "family": "gourmand",
    "notes": [
      "miel",
      "dulce",
      "floral blanco",
      "cítrico",
      "caramelo",
      "animálico",
      "cera de abeja",
      "pachulí",
      "florales",
      "amaderado"
    ],
    "tagline": "Miel dorada, pachulí audaz y gardenias sumamente provocativas",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Dulces - Gourmand",
    "is_unisex": false
  },
  {
    "page": 5,
    "item": 1,
    "is_2item": true,
    "id": "viva_la_vida",
    "name": "Viva La Vida",
    "inspiration": "La Vida Es Bella · Lancôme",
    "gender": "dama",
    "category": "Dulces - Gourmand",
    "family": "gourmand",
    "notes": [
      "dulce",
      "avainillado",
      "afrutados",
      "pachulí",
      "amaderado",
      "floral blanco",
      "atalcado",
      "iris",
      "terrosos",
      "cálido especiado"
    ],
    "tagline": "El himno a la felicidad: iris elegante, praliné y grosellas negras",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Dulces - Gourmand",
    "is_unisex": false
  },
  {
    "page": 5,
    "item": 2,
    "is_2item": true,
    "id": "atenea",
    "name": "Atenea",
    "inspiration": "Olympéa · Paco Rabanne",
    "gender": "dama",
    "category": "Dulces - Gourmand",
    "family": "gourmand",
    "notes": [
      "avainillado",
      "salado",
      "floral blanco",
      "amaderado",
      "ámbar",
      "atalcado",
      "cítrico",
      "cálido especiado",
      "marino",
      "balsámico"
    ],
    "tagline": "Vainilla salada única que evoca una diosa divina e inolvidable",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Dulces - Gourmand",
    "is_unisex": false
  },
  {
    "page": 6,
    "item": 1,
    "id": "jazmin",
    "name": "Jazmín",
    "inspiration": "J'adore · Dior",
    "gender": "dama",
    "category": "Florales",
    "family": "floral",
    "notes": [
      "floral blanco",
      "florales",
      "afrutados",
      "dulce",
      "fresco",
      "acuático",
      "cítrico",
      "atalcado",
      "ozónico"
    ],
    "tagline": "Ramillete floral dorado de alta costura, radiante y femenino",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Florales",
    "is_unisex": false
  },
  {
    "page": 6,
    "item": 2,
    "id": "flor_de_lotto",
    "name": "Flor de Lotto",
    "inspiration": "L'Eau d'Issey · Issey Miyake",
    "gender": "dama",
    "category": "Florales",
    "family": "floral",
    "notes": [
      "florales",
      "fresco",
      "floral blanco",
      "ozónico",
      "acuático",
      "rosas"
    ],
    "tagline": "Pureza cristalina de flor de loto y frescura acuática zen",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Florales",
    "is_unisex": false
  },
  {
    "page": 6,
    "item": 3,
    "id": "fortuna",
    "name": "Fortuna",
    "inspiration": "Chance · Chanel",
    "gender": "dama",
    "category": "Florales",
    "family": "floral",
    "notes": [
      "rosas",
      "cítrico",
      "afrutado",
      "almizclado",
      "floral",
      "dulce",
      "floral blanco",
      "atalcado",
      "fresco",
      "fresco especiado"
    ],
    "tagline": "Energía vibrante y optimista con destellos de jazmín y pimienta rosa",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Florales",
    "is_unisex": false
  },
  {
    "page": 7,
    "item": 1,
    "id": "rose",
    "name": "Rose",
    "inspiration": "Delina · Parfums de Marly",
    "gender": "dama",
    "category": "Florales",
    "family": "floral",
    "notes": [
      "rosas",
      "florales",
      "afrutados",
      "fresco",
      "almizclado",
      "verde",
      "aromático",
      "atalcado",
      "tropical",
      "amaderado"
    ],
    "tagline": "La rosa turca más codiciada de la perfumería nicho, con lichi y ruibarbo",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Florales",
    "is_unisex": false
  },
  {
    "page": 7,
    "item": 2,
    "id": "diamante",
    "name": "Diamante",
    "inspiration": "Bright Crystal · Versace",
    "gender": "dama",
    "category": "Florales",
    "family": "floral",
    "notes": [
      "florales",
      "cítrico",
      "fresco",
      "amaderado",
      "fresco especiado",
      "rosas",
      "acuático"
    ],
    "tagline": "Joya translúcida y brillante con granada jugosa y peonías",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Florales",
    "is_unisex": false
  },
  {
    "page": 7,
    "item": 3,
    "id": "pink_sky",
    "name": "Pink Sky",
    "inspiration": "Good Girl Blush · Carolina Herrera",
    "gender": "dama",
    "category": "Florales",
    "family": "floral",
    "notes": [
      "vainilla",
      "cítrico",
      "floral",
      "rosas",
      "dulce",
      "fresco",
      "floral amarillo",
      "fresco especiado",
      "aromático",
      "atalcado"
    ],
    "tagline": "Explosión floral romántica y empolvada con sensual doble vainilla",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Florales",
    "is_unisex": false
  },
  {
    "page": 8,
    "item": 1,
    "id": "peach",
    "name": "Peach",
    "inspiration": "Burberry Woman · Burberry",
    "gender": "dama",
    "category": "Frutales",
    "family": "frutal",
    "notes": [
      "afrutados",
      "atalcado",
      "amaderado",
      "avainillado",
      "dulce",
      "almizclado"
    ],
    "tagline": "Melocotón cálido y nostálgico con sándalo y cedro acogedor",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Frutales",
    "is_unisex": false
  },
  {
    "page": 8,
    "item": 2,
    "id": "vanilla_sweet",
    "name": "Vanilla Sweet",
    "inspiration": "9 PM Femme · Afnan",
    "gender": "dama",
    "category": "Frutales",
    "family": "frutal",
    "notes": [
      "amaderado",
      "rosas",
      "florales",
      "afrutados",
      "aromático",
      "atalcado",
      "violeta",
      "dulce",
      "fresco",
      "ámbar"
    ],
    "tagline": "Dulzura frutal irresistible con un fondo cremoso y sensual",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Frutales",
    "is_unisex": false
  },
  {
    "page": 8,
    "item": 3,
    "id": "frambuesa_boom",
    "name": "Frambuesa Boom",
    "inspiration": "La Bomba · Carolina Herrera",
    "gender": "dama",
    "category": "Frutales",
    "family": "frutal",
    "notes": [
      "florales",
      "tropical",
      "afrutados",
      "avainillado",
      "fresco",
      "rosas"
    ],
    "tagline": "Un estallido jugoso de bayas rojas, frambuesa silvestre y actitud",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Frutales",
    "is_unisex": false
  },
  {
    "page": 9,
    "item": 1,
    "id": "afrodita",
    "name": "Afrodita",
    "inspiration": "Eros Pour Femme · Versace",
    "gender": "dama",
    "category": "Frutales",
    "family": "frutal",
    "notes": [
      "cítrico",
      "floral blanco",
      "amaderado",
      "almizclado",
      "florales",
      "fresco",
      "fresco especiado",
      "atalcado",
      "aromático",
      "ámbar"
    ],
    "tagline": "Pasión mitológica desbordante con limón siciliano y flor de granado",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Frutales",
    "is_unisex": false
  },
  {
    "page": 9,
    "item": 2,
    "id": "mangoo",
    "name": "Mangoo",
    "inspiration": "Fame · Paco Rabanne",
    "gender": "dama",
    "category": "Frutales",
    "family": "frutal",
    "notes": [
      "tropical",
      "avainillado",
      "afrutados",
      "dulce",
      "amaderado",
      "atalcado",
      "floral blanco",
      "terpénico",
      "ámbar",
      "fresco especiado"
    ],
    "tagline": "Mango suculento tropical con incienso cremoso ultra vanguardista",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Frutales",
    "is_unisex": false
  },
  {
    "page": 9,
    "item": 3,
    "id": "butterfly",
    "name": "Butterfly",
    "inspiration": "Bombshell · Victoria's Secret",
    "gender": "dama",
    "category": "Frutales",
    "family": "frutal",
    "notes": [
      "afrutados",
      "dulce",
      "fresco",
      "cítrico",
      "florales",
      "tropical",
      "floral blanco"
    ],
    "tagline": "Maracuyá púrpura, peonía paradisíaca y energía coqueta y chispeante",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Frutales",
    "is_unisex": false
  },
  {
    "page": 10,
    "item": 1,
    "id": "fuego_rosa",
    "name": "Fuego Rosa",
    "inspiration": "Can Can · Paris Hilton",
    "gender": "dama",
    "category": "Frutales",
    "family": "frutal",
    "notes": [
      "afrutados",
      "dulce",
      "ámbar",
      "atalcado",
      "cítrico",
      "amaderado",
      "animálico",
      "especiado suave",
      "almizclado"
    ],
    "tagline": "Divertida y dulce mezcla de clementina, grosella y flor de azahar",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Frutales",
    "is_unisex": false
  },
  {
    "page": 10,
    "item": 2,
    "id": "elite",
    "name": "Elite",
    "inspiration": "212 VIP · Carolina Herrera",
    "gender": "dama",
    "category": "Frutales",
    "family": "frutal",
    "notes": [
      "avainillado",
      "ron",
      "dulce",
      "tropical",
      "afrutados",
      "floral blanco",
      "atalcado",
      "almizclado",
      "amaderado",
      "fresco"
    ],
    "tagline": "¿Estás en la lista? Ron dulce, maracuyá exótica y exclusividad VIP",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Frutales",
    "is_unisex": false
  },
  {
    "page": 10,
    "item": 3,
    "id": "passion_fruit",
    "name": "Passion Fruit",
    "inspiration": "Love · Sofia Vergara",
    "gender": "dama",
    "category": "Frutales",
    "family": "frutal",
    "notes": [
      "dulce",
      "florales",
      "avainillado",
      "café",
      "afrutados",
      "atalcado",
      "cítrico",
      "cálido especiado",
      "lactónico",
      "tropical"
    ],
    "tagline": "Pasión latina irresistible con acordes de café, manzana y vainilla",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Frutales",
    "is_unisex": false
  },
  {
    "page": 11,
    "item": 1,
    "id": "blue_riviera",
    "name": "Blue Riviera",
    "inspiration": "Light Blue · Dolce & Gabbana",
    "gender": "dama",
    "category": "Cítricos - Frescos",
    "family": "citrico",
    "notes": [
      "cítrico",
      "amaderado",
      "fresco",
      "afrutados",
      "aromático",
      "almizclado",
      "atalcado",
      "verde"
    ],
    "tagline": "La brisa fresca del verano mediterráneo en Capri: limón y manzana verde",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Cítricos - Frescos",
    "is_unisex": false
  },
  {
    "page": 11,
    "item": 2,
    "id": "tropical_mood",
    "name": "Tropical Mood",
    "inspiration": "CK IN2U · Calvin Klein",
    "gender": "dama",
    "category": "Cítricos - Frescos",
    "family": "citrico",
    "notes": [
      "cítrico",
      "aromático",
      "fresco especiado",
      "avainillado",
      "verde",
      "atalcado",
      "amaderado",
      "ámbar"
    ],
    "tagline": "Toronja rosa efervescente con orquídea azucarada y espíritu libre",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Cítricos - Frescos",
    "is_unisex": false
  },
  {
    "page": 11,
    "item": 3,
    "id": "flower",
    "name": "Flower",
    "inspiration": "Tommy Girl · Tommy Hilfiger",
    "gender": "dama",
    "category": "Cítricos - Frescos",
    "family": "citrico",
    "notes": [
      "cítrico",
      "florales",
      "floral blanco",
      "afrutados",
      "aromático",
      "rosas",
      "verde",
      "amaderado",
      "atalcado",
      "fresco especiado"
    ],
    "tagline": "Frescura juvenil americana con manzano en flor, menta y mandarinas",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Cítricos - Frescos",
    "is_unisex": false
  },
  {
    "page": 12,
    "item": 1,
    "id": "lirio",
    "name": "Lirio",
    "inspiration": "360° · Perry Ellis",
    "gender": "dama",
    "category": "Cítricos - Frescos",
    "family": "citrico",
    "notes": [
      "floral blanco",
      "florales",
      "fresco",
      "acuático",
      "aromático",
      "afrutados",
      "especiado suave",
      "almizclado",
      "amaderado",
      "ozónico"
    ],
    "tagline": "Clásico limpio y revitalizante con melón, lirio de los valles y osmanto",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Cítricos - Frescos",
    "is_unisex": false
  },
  {
    "page": 12,
    "item": 2,
    "id": "pradera",
    "name": "Pradera",
    "inspiration": "Chance Eau Fraîche · Chanel",
    "gender": "dama",
    "category": "Cítricos - Frescos",
    "family": "citrico",
    "notes": [
      "cítrico",
      "fresco especiado",
      "fresco",
      "floral",
      "almizclado",
      "afrutado",
      "aldehídico",
      "aromático",
      "atalcado",
      "amaderado"
    ],
    "tagline": "Elegancia vigorizante con chispeante cidra, jacinto y madera de teca",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Cítricos - Frescos",
    "is_unisex": false
  },
  {
    "page": 12,
    "item": 3,
    "id": "queen",
    "name": "Queen",
    "inspiration": "Coco Mademoiselle · Chanel",
    "gender": "dama",
    "category": "Cítricos - Frescos",
    "family": "citrico",
    "notes": [
      "cítrico",
      "floral blanco",
      "amaderado",
      "almizclado",
      "florales",
      "fresco",
      "fresco especiado",
      "atalcado",
      "aromático",
      "ámbar"
    ],
    "tagline": "El paradigma del lujo parisino: naranja vibrante, rosa y pachulí noble",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Cítricos - Frescos",
    "is_unisex": false
  },
  {
    "page": 13,
    "item": 1,
    "id": "azahar",
    "name": "Azahar",
    "inspiration": "Animale EDP · Animale",
    "gender": "dama",
    "category": "Atalcados",
    "family": "atalcado",
    "notes": [
      "amaderado",
      "florales",
      "terrosos",
      "almizclado",
      "aromático",
      "musgoso",
      "dulce",
      "animálico",
      "verde",
      "rosas"
    ],
    "tagline": "Carácter chypre vintage sensual con musgo de roble y flores exóticas",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Atalcados",
    "is_unisex": false
  },
  {
    "page": 13,
    "item": 2,
    "id": "oro_blanco",
    "name": "Oro Blanco",
    "inspiration": "Musamam White Intense · Lattafa",
    "gender": "dama",
    "category": "Atalcados",
    "family": "atalcado",
    "notes": [
      "ámbar",
      "cálido especiado",
      "amaderado",
      "fresco especiado",
      "aromático",
      "avainillado",
      "afrutado",
      "pachulí",
      "almizclado",
      "balsámico",
      "atalcado"
    ],
    "tagline": "Lujo árabe moderno: sándalo sedoso, bergamota y especias finas",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Atalcados",
    "is_unisex": false
  },
  {
    "page": 13,
    "item": 3,
    "id": "violet",
    "name": "Violet",
    "inspiration": "Halloween · Jesús del Pozo",
    "gender": "dama",
    "category": "Atalcados",
    "family": "atalcado",
    "notes": [
      "violeta",
      "atalcado",
      "marino",
      "florales",
      "verde",
      "aromático",
      "fresco",
      "floral blanco",
      "amaderado",
      "ámbar"
    ],
    "tagline": "Misterioso hechizo empolvado de violetas flotando sobre brisa marina",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Atalcados",
    "is_unisex": false
  },
  {
    "page": 14,
    "item": 1,
    "id": "pleasure",
    "name": "Pleasure",
    "inspiration": "Signature · Montblanc",
    "gender": "dama",
    "category": "Atalcados",
    "family": "atalcado",
    "notes": [
      "aromático",
      "cítrico",
      "fresco especiado",
      "amaderado",
      "almizclado",
      "herbal",
      "ámbar",
      "fresco",
      "afrutado",
      "atalcado",
      "terroso"
    ],
    "tagline": "Cremoso como un suspiro: clementina jugosa sobre leche de vainilla y almizcle",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Atalcados",
    "is_unisex": false
  },
  {
    "page": 14,
    "item": 2,
    "id": "unica",
    "name": "Única",
    "inspiration": "The One · Dolce & Gabbana",
    "gender": "dama",
    "category": "Atalcados",
    "family": "atalcado",
    "notes": [
      "cálido especiado",
      "ámbar",
      "amaderado",
      "aromático",
      "dulce",
      "fresco especiado",
      "almizclado",
      "fresco",
      "balsámico",
      "atalcado"
    ],
    "tagline": "Cálida y cautivadora como el sol poniente, con melocotón y ámbar envolvente",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Atalcados",
    "is_unisex": false
  },
  {
    "page": 14,
    "item": 3,
    "id": "corazon",
    "name": "Corazón",
    "inspiration": "Lolita Lempicka · Lolita Lempicka",
    "gender": "dama",
    "category": "Atalcados",
    "family": "atalcado",
    "notes": [
      "dulce",
      "avainillado",
      "almizclado",
      "ámbar",
      "afrutado",
      "atalcado",
      "fresco especiado",
      "aromático",
      "amaderado",
      "floral"
    ],
    "tagline": "Cuento de hadas mágico con regaliz dulce, anís estrellado y violetas",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Atalcados",
    "is_unisex": false
  },
  {
    "page": 15,
    "item": 1,
    "id": "24k",
    "name": "24 K",
    "inspiration": "1 Million · Paco Rabanne",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "amaderado",
    "notes": [
      "cálido especiado",
      "canela",
      "cítrico",
      "ámbar",
      "amaderado",
      "cuero",
      "rosas",
      "animálico",
      "verde",
      "pachulí"
    ],
    "tagline": "Lingote de magnetismo puro: canela especiada, cuero rubio y ámbar",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Amaderados",
    "is_unisex": false
  },
  {
    "page": 15,
    "item": 2,
    "id": "arabian",
    "name": "Arabian",
    "inspiration": "Asad Bourbon · Lattafa",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "amaderado",
    "notes": [
      "avainillado",
      "cacao",
      "dulce",
      "lavanda",
      "fresco especiado",
      "aromático",
      "ámbar",
      "cálido especiado",
      "atalcado",
      "especiado suave"
    ],
    "tagline": "Opulencia oriental con bourbon especiado, café, cacao y maderas nobles",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Amaderados",
    "is_unisex": false
  },
  {
    "page": 15,
    "item": 3,
    "id": "bandit",
    "name": "Bandit",
    "inspiration": "Invictus · Paco Rabanne",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "fresco",
    "notes": [
      "cítrico",
      "marino",
      "aromático",
      "fresco especiado",
      "amaderado",
      "salado",
      "ámbar",
      "floral blanco",
      "acuático",
      "animálico"
    ],
    "tagline": "El aroma de la victoria: toronja energizante sobre un fondo marino y laurel",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Frescos",
    "is_unisex": false
  },
  {
    "page": 16,
    "item": 1,
    "id": "medusa",
    "name": "Medusa",
    "inspiration": "Eros · Versace",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "fresco",
    "notes": [
      "avainillado",
      "aromático",
      "verde",
      "fresco especiado",
      "ámbar",
      "afrutados",
      "cítrico",
      "dulce",
      "amaderado",
      "fresco"
    ],
    "tagline": "Furia y pasión desatada con menta vibrante, manzana verde y haba tonka",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Frescos",
    "is_unisex": false
  },
  {
    "page": 16,
    "item": 2,
    "id": "nocturnal",
    "name": "Nocturnal",
    "inspiration": "9 PM Men · Afnan",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "gourmand",
    "notes": [
      "avainillado",
      "ámbar",
      "cálido especiado",
      "canela",
      "afrutados",
      "dulce",
      "lavanda",
      "atalcado",
      "aromático",
      "fresco"
    ],
    "tagline": "El rey de la noche y las conquistas: manzana dulce, canela y vainilla cremosa",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Gourmand Dulces",
    "is_unisex": false
  },
  {
    "page": 16,
    "item": 3,
    "id": "terra",
    "name": "Terra",
    "inspiration": "Phantom · Paco Rabanne",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "amaderado",
    "notes": [
      "cítrico",
      "avainillado",
      "lavanda",
      "terrosos",
      "aromático",
      "amaderado",
      "ahumado",
      "afrutados",
      "fresco",
      "fresco especiado"
    ],
    "tagline": "Futurista y electrizante choque entre lavanda cremosa y limón chispeante",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Gourmand Dulces",
    "is_unisex": false
  },
  {
    "page": 17,
    "item": 1,
    "id": "aquiles",
    "name": "Aquiles",
    "inspiration": "D'Orsay",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "amaderado",
    "notes": [
      "amaderado",
      "aromático",
      "cítrico",
      "terrosos",
      "herbal"
    ],
    "tagline": "Distinción aristocrática y sobriedad amaderada impecable",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Amaderados",
    "is_unisex": false
  },
  {
    "page": 17,
    "item": 2,
    "id": "buen_mozo",
    "name": "Buen Mozo",
    "inspiration": "Club de Nuit Intense · Armaf",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "amaderado",
    "notes": [
      "cítrico",
      "afrutados",
      "cuero",
      "ahumado",
      "amaderado",
      "aromático",
      "dulce",
      "fresco",
      "almizclado"
    ],
    "tagline": "El legendario 'caza-cumplidos': limón ahumado, abedul negro y presencia imponente",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Amaderados",
    "is_unisex": false
  },
  {
    "page": 17,
    "item": 3,
    "id": "feroz",
    "name": "Feroz",
    "inspiration": "Sauvage · Dior",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "fresco",
    "notes": [
      "fresco especiado",
      "ámbar",
      "cítrico",
      "aromático",
      "almizclado",
      "amaderado",
      "lavanda",
      "herbal",
      "cálido especiado"
    ],
    "tagline": "Instinto salvaje y sofisticado: bergamota de Calabria y sobredosis de ambroxan",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Frescos",
    "is_unisex": false
  },
  {
    "page": 18,
    "item": 1,
    "id": "blue_ice",
    "name": "Blue Ice",
    "inspiration": "Lacoste Blue · Lacoste",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "fresco",
    "notes": [
      "aromático",
      "cítrico",
      "fresco especiado",
      "amaderado",
      "verde",
      "floral blanco",
      "pachulí",
      "herbal",
      "terrosos"
    ],
    "tagline": "Frescura deportiva limpia y relajada con menta acuática y helecho",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Frescos",
    "is_unisex": false
  },
  {
    "page": 18,
    "item": 2,
    "id": "buenos_aires",
    "name": "Buenos Aires",
    "inspiration": "Acqua Di Giò · Giorgio Armani",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "fresco",
    "notes": [
      "cítrico",
      "aromático",
      "marino",
      "fresco especiado",
      "florales",
      "amaderado",
      "fresco"
    ],
    "tagline": "La máxima expresión de libertad marina: agua salada y cítricos soleados",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Frescos",
    "is_unisex": false
  },
  {
    "page": 18,
    "item": 3,
    "id": "carbono",
    "name": "Carbono",
    "inspiration": "Bleu de Chanel · Chanel",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "amaderado",
    "notes": [
      "cítrico",
      "amaderado",
      "cálido especiado",
      "aromático",
      "ámbar",
      "fresco especiado",
      "ahumado",
      "balsámico",
      "verde",
      "almizclado"
    ],
    "tagline": "Elegancia masculina atemporal: pomelo incisivo, incienso misterioso y cedro",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Amaderados",
    "is_unisex": false
  },
  {
    "page": 19,
    "item": 1,
    "id": "fresh_air",
    "name": "Fresh Air",
    "inspiration": "Light Blue Pour Homme · Dolce & Gabbana",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "citrico",
    "notes": [
      "cítrico",
      "fresco especiado",
      "aromático",
      "amaderado"
    ],
    "tagline": "Espíritu mediterráneo revitalizante con bergamota, pimienta de Sichuan y enebro",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Cítricos",
    "is_unisex": false
  },
  {
    "page": 19,
    "item": 2,
    "id": "paris",
    "name": "Paris",
    "inspiration": "Y · Yves Saint Laurent",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "fresco",
    "notes": [
      "aromático",
      "fresco",
      "cítrico",
      "fresco especiado",
      "verde",
      "ámbar",
      "aldehídico",
      "afrutados",
      "amaderado",
      "cálido especiado"
    ],
    "tagline": "Para el hombre que se atreve a soñar: salvia fresca, manzana y madera profunda",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Frescos",
    "is_unisex": false
  },
  {
    "page": 19,
    "item": 3,
    "id": "tahiti",
    "name": "Tahiti",
    "inspiration": "L'Eau d'Issey Pour Homme · Issey Miyake",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "citrico",
    "notes": [
      "cítrico",
      "aromático",
      "fresco especiado",
      "amaderado",
      "florales",
      "verde"
    ],
    "tagline": "La serenidad del agua viva con yuzu japonés picante y maderas especiadas",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Cítricos",
    "is_unisex": false
  },
  {
    "page": 20,
    "item": 1,
    "id": "universo",
    "name": "Universo",
    "inspiration": "In Motion · Hugo Boss",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "citrico",
    "notes": [
      "cítrico",
      "fresco especiado",
      "cálido especiado",
      "amaderado",
      "dulce",
      "aromático",
      "canela",
      "almizclado",
      "especiado suave",
      "atalcado"
    ],
    "tagline": "Dinamismo y adrenalina cítrica con naranja especiada y cardamomo",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Cítricos",
    "is_unisex": false
  },
  {
    "page": 20,
    "item": 2,
    "id": "ares",
    "name": "Ares",
    "inspiration": "Man in Black · Bvlgari",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "amaderado",
    "notes": [
      "cálido especiado",
      "amaderado",
      "cuero",
      "ron",
      "ámbar",
      "tabaco",
      "dulce",
      "avainillado",
      "animálico",
      "iris"
    ],
    "tagline": "Carisma imponente y oscuro: ron ambarino, tabaco ahumado y cuero exquisito",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Amaderados",
    "is_unisex": false
  },
  {
    "page": 20,
    "item": 3,
    "id": "fuego",
    "name": "Fuego",
    "inspiration": "Eros Flame · Versace",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "citrico",
    "notes": [
      "cítrico",
      "avainillado",
      "fresco especiado",
      "aromático",
      "amaderado",
      "cálido especiado",
      "dulce",
      "atalcado"
    ],
    "tagline": "Pasión ardiente de contrastes: mandarina helada con pimienta negra y romero",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Cítricos",
    "is_unisex": false
  },
  {
    "page": 21,
    "item": 1,
    "id": "ilimitado",
    "name": "Ilimitado",
    "inspiration": "Boss Bottled Unlimited · Hugo Boss",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "fresco",
    "notes": [
      "verde",
      "afrutados",
      "dulce",
      "aromático",
      "cítrico",
      "fresco especiado",
      "almizclado",
      "tropical",
      "ozónico",
      "amaderado"
    ],
    "tagline": "Impulso de frescura verde energizante con piña helada y menta vigorosa",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Frescos",
    "is_unisex": false
  },
  {
    "page": 21,
    "item": 2,
    "id": "iron_man",
    "name": "Iron Man",
    "inspiration": "Boss Bottled · Hugo Boss",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "amaderado",
    "notes": [
      "amaderado",
      "afrutados",
      "avainillado",
      "cálido especiado",
      "canela",
      "aromático",
      "atalcado",
      "cítrico",
      "fresco"
    ],
    "tagline": "El clásico moderno del éxito: manzana crujiente, canela tibia y sándalo",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Amaderados",
    "is_unisex": false
  },
  {
    "page": 21,
    "item": 3,
    "id": "spartan",
    "name": "Spartan",
    "inspiration": "Valentino Uomo Born in Roma · Valentino",
    "gender": "caballero",
    "category": "Perfumes - Caballero",
    "family": "amaderado",
    "notes": [
      "mineral",
      "amaderado",
      "ozónico",
      "aromático",
      "acuático",
      "salado",
      "cálido especiado",
      "herbal"
    ],
    "tagline": "Alta costura urbana italiana: sal mineral, jengibre y vetiver ahumado",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Amaderados",
    "is_unisex": false
  },
  {
    "page": 0,
    "item": 60,
    "id": "yakuza",
    "name": "Yakuza",
    "inspiration": "Unstoppable Hong Kong · Elivi Parfums",
    "gender": "caballero",
    "category": "Amaderados",
    "family": "amaderados",
    "notes": [
      "cuero",
      "amaderado",
      "cítrico",
      "ámbar",
      "especiado suave"
    ],
    "tagline": "Contraste magnético entre salida cítrica vibrante, cuero elegante y maderas profundas",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Amaderados",
    "is_unisex": false
  },
  {
    "page": 0,
    "item": 61,
    "id": "tropico",
    "name": "Trópico",
    "inspiration": "Pacific Chill · Louis Vuitton",
    "gender": "unisex",
    "category": "Frescura Limpia",
    "family": "frescura-limpia",
    "notes": [
      "cítrico",
      "aromático",
      "verde",
      "afrutados",
      "fresco"
    ],
    "tagline": "Brisa cítrica y verde con cidra, menta fresca, albaricoque e higo jugoso",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "unisex"
    ],
    "subcategory": "Frescura Limpia",
    "is_unisex": true
  },
  {
    "page": 0,
    "item": 62,
    "id": "miami",
    "name": "Miami",
    "inspiration": "The Most Wanted · Azzaro",
    "gender": "caballero",
    "category": "Gourmand Dulces",
    "family": "gourmand",
    "notes": [
      "dulce",
      "cálido especiado",
      "caramelo",
      "amaderado",
      "ámbar"
    ],
    "tagline": "Adicción nocturna con cardamomo vibrante, toffee cremoso y maderas ambaradas",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Gourmand Dulces",
    "is_unisex": false
  },
  {
    "page": 0,
    "item": 63,
    "id": "top_diesel",
    "name": "Top Diesel",
    "inspiration": "Ombré Leather · Tom Ford",
    "gender": "caballero",
    "category": "Amaderados",
    "family": "amaderados",
    "notes": [
      "cuero",
      "amaderado",
      "cálido especiado",
      "floral blanco",
      "ámbar"
    ],
    "tagline": "Cuero negro impecable con destellos de cardamomo, jazmín sambac y ámbar seco",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Amaderados",
    "is_unisex": false
  },
  {
    "page": 0,
    "item": 64,
    "id": "arabica",
    "name": "Arábica",
    "inspiration": "Arabians Tonka · Montale",
    "gender": "unisex",
    "category": "Orientales Suaves",
    "family": "orientales",
    "notes": [
      "ámbar",
      "dulce",
      "oud",
      "avainillado",
      "cálido especiado"
    ],
    "tagline": "Opulencia oriental de azafrán, rosa búlgara, oud elegante y haba tonka dulce",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "unisex"
    ],
    "subcategory": "Orientales Suaves",
    "is_unisex": true
  },
  {
    "page": 0,
    "item": 65,
    "id": "citric_flame",
    "name": "Citric Flame",
    "inspiration": "Odyssey Mandarin Sky · Armaf",
    "gender": "caballero",
    "category": "Cítricos",
    "family": "citricos",
    "notes": [
      "cítrico",
      "dulce",
      "caramelo",
      "cálido especiado",
      "amaderado"
    ],
    "tagline": "Chispa radiante de mandarina fresca fusionada con caramelo cálido y haba tonka",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "caballero"
    ],
    "subcategory": "Cítricos",
    "is_unisex": false
  },
  {
    "page": 0,
    "item": 66,
    "id": "jupiter",
    "name": "Júpiter",
    "inspiration": "Art of Universe · Lattafa Pride",
    "gender": "unisex",
    "category": "Perfumería Nicho",
    "family": "nicho",
    "notes": [
      "cítrico",
      "fresco",
      "afrutados",
      "especiado suave",
      "amaderado"
    ],
    "tagline": "Estela nicho luminosa con mandarina, jengibre, pera jugosa y cedro ambarado",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_caballero_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "unisex"
    ],
    "subcategory": "Perfumería Nicho",
    "is_unisex": true
  },
  {
    "page": 0,
    "item": 67,
    "id": "roma",
    "name": "Roma",
    "inspiration": "Donna Born in Roma · Valentino",
    "gender": "dama",
    "category": "Dulces - Gourmand",
    "family": "gourmand",
    "notes": [
      "avainillado",
      "amaderado",
      "afrutados",
      "floral blanco",
      "dulce"
    ],
    "tagline": "Alta costura moderna con vainilla Bourbon, grosella negra y jazmín luminoso",
    "popular": true,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Dulces - Gourmand",
    "is_unisex": false
  },
  {
    "page": 0,
    "item": 68,
    "id": "red_soul",
    "name": "Red Soul",
    "inspiration": "Swiss Army Classic Red · Victorinox",
    "gender": "dama",
    "category": "Frutales",
    "family": "frutales",
    "notes": [
      "afrutados",
      "aromático",
      "fresco",
      "amaderado",
      "especiado suave"
    ],
    "tagline": "Energía vibrante de manzana roja crujiente con menta fresca, lavanda y fondo amaderado",
    "popular": false,
    "image": "assets/brand/envases/envase_50ml_dama_hd.webp",
    "prices": {
      "10ml": 10000,
      "30ml": 22000,
      "50ml": 35000,
      "100ml": 50000
    },
    "genders": [
      "dama"
    ],
    "subcategory": "Frutales",
    "is_unisex": false
  }
];
