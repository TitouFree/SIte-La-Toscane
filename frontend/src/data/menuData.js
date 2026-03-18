/**
 * ===========================================
 * LA TOSCANE - DONNÉES DU MENU
 * ===========================================
 * 
 * INSTRUCTIONS POUR MODIFIER LE MENU:
 * - Chaque catégorie contient un tableau d'items
 * - Chaque item a: name (nom), description, price (prix en euros)
 * - Pour ajouter un plat: copier un objet existant et modifier les valeurs
 * - Pour supprimer: retirer l'objet correspondant
 * - Les prix sont en format string (ex: "12.50")
 */

export const menuCategories = [
  {
    id: "salades",
    title: "Les Salades",
    description: "Fraîcheur et saveurs de nos salades composées",
    items: [
      {
        name: "Salade Verte",
        description: "Salade, tomates, oignons, olives",
        price: "5.50"
      },
      {
        name: "La Normande",
        description: "Camembert gratiné accompagné de toasts et de salade verte",
        price: "14.50"
      },
      {
        name: "La Chèvre",
        description: "Salade verte, tomates, noix, oignons frits, toasts de chèvre chaud arrosés de miel",
        price: "14.50"
      },
      {
        name: "La Roquefort",
        description: "Salade, tomates, noix, croûtons, roquefort, oignons, pommes, olives",
        price: "14.50"
      },
      {
        name: "La Niçoise",
        description: "Salade, tomates, pomme de terre, oignons, poivrons, thon, anchois, œuf dur, olives",
        price: "15.50"
      },
      {
        name: "La Gerçoise",
        description: "Salade, tomates, croûtons, gésiers, magret séché, noix",
        price: "15.50"
      },
      {
        name: "La César",
        description: "Salade, tomates, croûtons, œuf dur, oignons, poulet pané chaud, parmesan, olives",
        price: "16.00"
      },
      {
        name: "La Guido",
        description: "Salade, tomates, poivrons, aubergines, courgettes, artichauts, tomates confites, roquette, mozzarella Di Buffala, coppa, parmesan, olives, oignons frits, basilic",
        price: "18.50"
      }
    ]
  },
  {
    id: "entrees",
    title: "Les Entrées",
    description: "Pour bien commencer votre repas",
    items: [
      {
        name: "Serrano",
        description: "Fines tranches de jambon Serrano, beurre et condiments",
        price: "14.00"
      },
      {
        name: "Poêlon d'Escargots",
        description: "La douzaine, préparés au beurre persillé",
        price: "14.00"
      }
    ]
  },
  {
    id: "pizzas-tomate",
    title: "Les Pizzas à la Tomate",
    description: "Base sauce tomate, pâte maison pétrie chaque jour",
    items: [
      {
        name: "Margarita",
        description: "Cantal, olives",
        price: "10.50"
      },
      {
        name: "Sicilienne",
        description: "Anchois, oignons, câpres, olives",
        price: "11.50"
      },
      {
        name: "Romaine",
        description: "Jambon, cantal, olives",
        price: "12.50"
      },
      {
        name: "Napolitaine",
        description: "Anchois, oignons, cantal, olives",
        price: "12.50"
      },
      {
        name: "Regina",
        description: "Jambon, champignons, cantal, olives",
        price: "13.50"
      },
      {
        name: "Catalane",
        description: "Chorizo, champignons, cantal, olives",
        price: "13.50"
      },
      {
        name: "Andalouze",
        description: "Chorizo, oignons, poivrons, cantal, olives",
        price: "13.50"
      },
      {
        name: "Vénitienne",
        description: "Anchois, chorizo, oignons, cantal, olives",
        price: "14.50"
      },
      {
        name: "Pêcheur",
        description: "Fruits de mer, cantal, persillade, ail",
        price: "14.00"
      },
      {
        name: "Niçoise",
        description: "Thon, oignons, poivrons, câpres, cantal, olives",
        price: "14.50"
      },
      {
        name: "Primavera",
        description: "Aubergines, oignons, champignons, pesto, basilic, artichauts, poivrons, cantal, olives, tomates fraîches",
        price: "14.50"
      },
      {
        name: "Orientale",
        description: "Merguez, oignons, poivrons, cantal, olives",
        price: "14.00"
      },
      {
        name: "Toscane",
        description: "Jambon, chorizo, champignons, poivrons, oignons, cantal, œuf, olives",
        price: "15.50"
      },
      {
        name: "Canebière",
        description: "Bœuf haché, herbes de Provence, oignons, cantal, œuf, olives",
        price: "15.50"
      },
      {
        name: "Keema",
        description: "Bœuf haché, ail, curry, oignons, tomates fraîches, persil, olives",
        price: "15.80"
      },
      {
        name: "Américaine",
        description: "Bœuf haché, oignons, cantal, poivrons, olives, nappage sauce barbecue",
        price: "15.80"
      },
      {
        name: "Julie",
        description: "Herbes de Provence, cantal, serrano, olives",
        price: "16.20"
      }
    ]
  },
  {
    id: "pizzas-creme",
    title: "Les Pizzas à la Crème",
    description: "Base crème fraîche, pâte maison pétrie chaque jour",
    items: [
      {
        name: "Campagnarde",
        description: "Lardons fumés, champignons, oignons, cantal, olives",
        price: "14.20"
      },
      {
        name: "Messina",
        description: "Thon, artichauts, cantal, olives",
        price: "15.40"
      },
      {
        name: "Océane",
        description: "Moules, persillade, cantal, olives",
        price: "14.20"
      },
      {
        name: "Lorraine",
        description: "Lardons fumés, champignons, pomme de terre, oignons, cantal, olives",
        price: "14.60"
      },
      {
        name: "Provençale",
        description: "Tomates fraîches, aubergines, cantal, basilic, olives",
        price: "14.80"
      },
      {
        name: "Nordika",
        description: "Tranches de tomate, saumon fumé, cantal, olives, persil",
        price: "16.80"
      },
      {
        name: "Hawaïenne",
        description: "Jambon, ananas frais, cantal, olives",
        price: "15.80"
      },
      {
        name: "Poulette",
        description: "Poulet, moutarde, poivrons, oignons, cantal, olives",
        price: "15.80"
      },
      {
        name: "Kebab",
        description: "Poulet rôti épices kebab, tomates fraîches, poivrons, oignons, cantal, olives, sauce blanche",
        price: "16.20"
      },
      {
        name: "Gascone",
        description: "Magret fumé, champignons, oignons, cantal, olives",
        price: "16.50"
      },
      {
        name: "Reblochon",
        description: "Lardons fumés, oignons, reblochon, olives",
        price: "16.50"
      }
    ]
  },
  {
    id: "pizzas-mixtes",
    title: "Les Pizzas Crème ou Tomate",
    description: "Au choix base crème ou tomate",
    items: [
      {
        name: "Seguin",
        description: "Chèvre, miel, cantal, olives",
        price: "14.80"
      },
      {
        name: "Saint Tropez",
        description: "Chèvre, basilic, cantal, olives",
        price: "14.80"
      },
      {
        name: "Fromagère",
        description: "Roquefort, chèvre, cantal, olives",
        price: "15.20"
      }
    ]
  },
  {
    id: "pates",
    title: "Les Pâtes",
    description: "Tagliatelles et lasagnes maison",
    items: [
      {
        name: "Tagliatelles Bolognaise",
        description: "Sauce à la viande mijotée",
        price: "11.00"
      },
      {
        name: "Tagliatelles Carbonara",
        description: "Crème, lardons, œuf, parmesan",
        price: "12.50"
      },
      {
        name: "Tagliatelles au Roquefort",
        description: "Sauce crémeuse au roquefort",
        price: "14.00"
      },
      {
        name: "Tagliatelles au Basilic Coppa et Parmesan",
        description: "Basilic frais, coppa, copeaux de parmesan",
        price: "15.00"
      },
      {
        name: "Tagliatelles au Saumon",
        description: "Saumon fumé, sauce à l'oseille",
        price: "15.00"
      },
      {
        name: "Lasagnes Bolognaise",
        description: "Tomates, oignons, bœuf haché, herbes de Provence, cantal",
        price: "11.00"
      },
      {
        name: "Lasagnes Carbonara",
        description: "Champignons, œuf, lardons, oignons, crème fraîche, cantal",
        price: "12.00"
      },
      {
        name: "Lasagnes au Saumon",
        description: "Tomates, crème fraîche, saumon fumé, épinards, sauce à l'oseille, cantal",
        price: "12.50"
      }
    ]
  },
  {
    id: "viandes",
    title: "Les Viandes",
    description: "Accompagnées de salade et frites",
    items: [
      {
        name: "Steak Haché Frais",
        description: "180g de bœuf haché 5% MG",
        price: "10.90"
      },
      {
        name: "Steak Haché avec Œuf à Cheval",
        description: "180g de bœuf haché 5% MG avec œuf",
        price: "11.90"
      },
      {
        name: "Andouillette Grillée",
        description: "140g environ",
        price: "12.00"
      },
      {
        name: "Andouillette Grillée Double",
        description: "280g environ",
        price: "16.00"
      },
      {
        name: "Tartare",
        description: "180g bœuf haché 5% MG préparé par les soins du chef",
        price: "14.50"
      },
      {
        name: "Entrecôte",
        description: "280g environ",
        price: "15.50"
      },
      {
        name: "Cuisse de Canard Confite",
        description: "Servie avec frites et salade verte",
        price: "15.50"
      }
    ]
  },
  {
    id: "hamburgers",
    title: "Les Hamburgers",
    description: "Servis sur planche avec panier de frites",
    items: [
      {
        name: "Le Classico",
        description: "Bœuf haché, tranches d'oignons, tomate fraîche, cheddar, cornichons aigre-doux, salade et sauce maison",
        price: "15.50"
      },
      {
        name: "Le Hamburger Aveyronnais",
        description: "Le même que le Classico avec le steak arrosé de sauce roquefort maison (servi sur ardoise)",
        price: "17.50"
      }
    ]
  },
  {
    id: "plats-four",
    title: "Les Plats au Four",
    description: "Accompagnés de salade",
    items: [
      {
        name: "Gratin d'Aubergines",
        description: "Tomates, bœuf haché, aubergines, champignons, cantal et parmesan",
        price: "12.50"
      }
    ]
  },
  {
    id: "menus",
    title: "Les Menus",
    description: "Formules complètes",
    items: [
      {
        name: "Le Bambino",
        description: "Jusqu'à 12 ans - Plat au choix (Burger avec frites, pâtes bolognaise/carbonara ou pizza) + Dessert au choix (Mousse au chocolat, sundae vanille/caramel, bâtonnet glacé) + Boisson (Sirop, soda ou jus de fruit)",
        price: "9.00"
      },
      {
        name: "Menu La Toscane",
        description: "Entrée au choix (Salade de chèvre chaud, salade roquefort ou salade gerçoise) + Plat au choix",
        price: "21.50"
      }
    ]
  },
  {
    id: "supplements",
    title: "Suppléments",
    description: "Options supplémentaires",
    items: [
      {
        name: "Supplément Mozzarella",
        description: "Pour vos pizzas",
        price: "2.00"
      },
      {
        name: "Supplément Roquette",
        description: "Pour vos pizzas",
        price: "1.80"
      },
      {
        name: "Supplément Sauce Roquefort",
        description: "Pour vos viandes",
        price: "2.00"
      }
    ]
  }
];

/**
 * Carte des Vins
 */
export const wineCategories = [
  {
    id: "vins-rouges",
    title: "Vins Rouges",
    items: [
      { name: "Côte du Rhône rouge", volume: "37.5cl", price: "7.50" },
      { name: "Côte du Rhône rouge", volume: "75cl", price: "13.80" },
      { name: "Chianti Giullari rouge", volume: "37.5cl", price: "8.50" },
      { name: "Chianti Giullari rouge", volume: "75cl", price: "15.50" },
      { name: "Lambrusco rouge sec", volume: "75cl", price: "15.50" },
      { name: "Pic Saint Loup rouge", volume: "50cl", price: "14.50" },
      { name: "Pic Saint Loup rouge", volume: "75cl", price: "21.50" },
      { name: "La Réserve de Jeanne Château Ventenac (Cabardes)", volume: "75cl", price: "19.00" }
    ]
  },
  {
    id: "vins-roses",
    title: "Vins Rosés",
    items: [
      { name: "Provence Cuvée Saint Tropez rosé", volume: "37.5cl", price: "11.50" },
      { name: "Provence Cuvée Saint Tropez rosé", volume: "75cl", price: "19.50" },
      { name: "Côte de Provence M Minuty rosé", volume: "75cl", price: "29.50" },
      { name: "Lambrusco rosé", volume: "75cl", price: "15.50" },
      { name: "Terre Marine gris (Var)", volume: "75cl", price: "14.80" }
    ]
  },
  {
    id: "vins-blancs",
    title: "Vins Blancs",
    items: [
      { name: "Cuvée d'Amélie (blanc moelleux)", volume: "75cl", price: "14.00" },
      { name: "Côte de Gascogne (blanc sec)", volume: "75cl", price: "16.50" }
    ]
  },
  {
    id: "pichets",
    title: "Pichets & Verres",
    items: [
      { name: "Pichet vins de pays (rouge, rosé, blanc)", volume: "25cl", price: "3.00" },
      { name: "Pichet vins de pays (rouge, rosé, blanc)", volume: "50cl", price: "6.00" },
      { name: "Pichet vins de pays (rouge, rosé, blanc)", volume: "100cl", price: "9.80" },
      { name: "Vin au verre - Côte du Rhône", volume: "16cl", price: "4.00" },
      { name: "Vin au verre - Provence rosé", volume: "16cl", price: "4.00" },
      { name: "Pichet de Sangria", volume: "75cl", price: "10.50" }
    ]
  },
  {
    id: "champagne",
    title: "Champagne",
    items: [
      { name: "Champagne brut", volume: "37.5cl", price: "24.00" },
      { name: "Champagne brut", volume: "75cl", price: "42.00" }
    ]
  }
];

/**
 * Informations du restaurant
 * Modifiez ces valeurs selon vos besoins
 */
export const restaurantInfo = {
  name: "La Toscane",
  tagline: "Le goût du partage au cœur du Tarn-et-Garonne",
  description: "Restaurant familial de campagne, tenu par trois femmes passionnées de cuisine traditionnelle et locale. Nous préparons tous nos plats maison avec des produits frais, locaux et de saison.",
  
  address: {
    line1: "La Toscane",
    line2: "ZA de Pechnauquie Nord",
    city: "31340 Villemur-sur-Tarn",
    country: "France"
  },
  
  phone: "05 61 09 59 24",
  
  hours: [
    { days: "Mardi à Vendredi", lunch: "12h00 – 14h00", dinner: null },
    { days: "Jeudi à Samedi", lunch: null, dinner: "19h00 – 21h30" },
    { days: "Dimanche & Lundi", lunch: "Fermé", dinner: "Fermé" }
  ],
  
  hoursSimple: {
    midi: "Mardi à Vendredi : 12h00 – 14h00",
    soir: "Jeudi à Samedi : 19h00 – 21h30",
    ferme: "Dimanche & Lundi : Fermé"
  },
  
  social: {
    facebook: "https://www.facebook.com/p/La-Toscane-100063922808554/",
    instagram: null,
    google: "https://www.google.com/maps/place/La+Toscane/@43.8452491,1.4947633,17z/data=!4m8!3m7!1s0x12ac1f3a2eea193b:0xd1fd134382c284d!8m2!3d43.8452491!4d1.4973382!9m1!1b1!16s%2Fg%2F1hbpwnrpj",
    tripadvisor: "https://www.tripadvisor.fr/Restaurant_Review-g1945738-d7972134-Reviews-La_Toscane-Villemur_sur_Tarn_Haute_Garonne_Occitanie.html"
  },
  
  mapUrl: "https://www.google.com/maps/place/La+Toscane/@43.8452491,1.4947633,17z/data=!3m1!4b1!4m16!1m9!3m8!1s0x12ac1f3a2eea193b:0xd1fd134382c284d!2sLa+Toscane!8m2!3d43.8452491!4d1.4973382!9m1!1b1!16s%2Fg%2F1hbpwnrpj!3m5!1s0x12ac1f3a2eea193b:0xd1fd134382c284d!8m2!3d43.8452491!4d1.4973382!16s%2Fg%2F1hbpwnrpj?entry=ttu",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2880.4680611844074!2d1.4947633!3d43.8452491!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12ac1f3a2eea193b%3A0xd1fd134382c284d!2sLa%20Toscane!5e0!3m2!1sfr!2sfr!4v1710729600000!5m2!1sfr!2sfr"
};

/**
 * Avis clients (exemples)
 * Ajoutez ou modifiez les avis ici
 */
export const reviews = [
  {
    id: 1,
    name: "Marie-Claire D.",
    rating: 5,
    text: "Un véritable coup de cœur ! L'accueil est chaleureux, les plats sont délicieux et généreux. Le cassoulet est une merveille. On se sent comme en famille.",
    date: "Novembre 2024"
  },
  {
    id: 2,
    name: "Jean-Pierre L.",
    rating: 5,
    text: "Les meilleures pizzas de la région ! La pâte est parfaite, les ingrédients frais. L'ambiance est conviviale et le service impeccable. Je recommande vivement.",
    date: "Octobre 2024"
  },
  {
    id: 3,
    name: "Sophie M.",
    rating: 5,
    text: "Une adresse à ne pas manquer ! Cuisine authentique du terroir avec des produits de qualité. Les trois patronnes sont adorables. Prix très raisonnables.",
    date: "Septembre 2024"
  },
  {
    id: 4,
    name: "François B.",
    rating: 4,
    text: "Excellent rapport qualité-prix. Le magret de canard était parfaitement cuit. Seul petit bémol : il faut réserver à l'avance car c'est souvent complet !",
    date: "Août 2024"
  },
  {
    id: 5,
    name: "Isabelle R.",
    rating: 5,
    text: "Une pépite ! Cadre rustique et chaleureux, cuisine généreuse et savoureuse. Les desserts maison sont un régal. On y retourne dès que possible.",
    date: "Juillet 2024"
  }
];

/**
 * Images de la galerie
 * Remplacez les URLs par vos propres images
 */
export const galleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1760539748046-242c4ffd8e97?w=800&q=80",
    alt: "Terrasse du restaurant avec vue sur la campagne",
    caption: "Notre terrasse ensoleillée"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=800&q=80",
    alt: "Pizza artisanale sortie du four",
    caption: "Nos pizzas artisanales"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1771554753130-9e63a3f63e4d?w=800&q=80",
    alt: "Intérieur rustique du restaurant",
    caption: "Notre salle chaleureuse"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1768734837464-c5045c6a98c4?w=800&q=80",
    alt: "Légumes frais du marché",
    caption: "Produits frais et locaux"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1761095596849-608b6a337c36?w=800&q=80",
    alt: "Table dressée élégamment",
    caption: "Un cadre soigné"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1615192606904-9cee34bf93c4?w=800&q=80",
    alt: "Pizza margherita fraîche",
    caption: "Pizza au feu de bois"
  }
];

/**
 * Textes de la section À Propos
 */
export const aboutContent = {
  title: "Notre Histoire",
  subtitle: "Trois femmes, une passion",
  paragraphs: [
    "Bienvenue à La Toscane, un restaurant de campagne niché au cœur du Tarn-et-Garonne. Notre établissement est tenu avec passion par trois femmes qui partagent le même amour pour la cuisine authentique et les produits du terroir.",
    "Depuis notre ouverture, nous nous engageons à vous proposer une cuisine faite maison, préparée chaque jour avec des ingrédients frais, locaux et de saison. Nos producteurs sont nos voisins, et cette proximité garantit la qualité et la fraîcheur de nos plats.",
    "Notre carte célèbre les saveurs du Sud-Ouest tout en rendant hommage à l'Italie avec nos pizzas artisanales, pétries et cuites sur place. C'est cette alliance de traditions qui fait l'âme de La Toscane."
  ],
  values: [
    {
      title: "Authenticité",
      description: "Des recettes traditionnelles transmises de génération en génération"
    },
    {
      title: "Fraîcheur",
      description: "Des produits locaux et de saison, sélectionnés avec soin"
    },
    {
      title: "Convivialité",
      description: "Un accueil chaleureux dans une ambiance familiale"
    }
  ]
};
