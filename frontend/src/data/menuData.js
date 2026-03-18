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
    id: "terroir",
    title: "Plats du Terroir",
    description: "Nos spécialités régionales préparées avec des produits locaux",
    items: [
      {
        name: "Cassoulet Maison",
        description: "Haricots blancs, confit de canard, saucisse de Toulouse, lard",
        price: "18.50"
      },
      {
        name: "Magret de Canard",
        description: "Magret grillé, sauce aux cèpes, pommes sarladaises",
        price: "22.00"
      },
      {
        name: "Confit de Canard",
        description: "Cuisse confite traditionnelle, pommes de terre persillées",
        price: "19.50"
      },
      {
        name: "Entrecôte du Quercy",
        description: "Viande locale, sauce au Roquefort, frites maison",
        price: "24.00"
      },
      {
        name: "Salade Périgourdine",
        description: "Gésiers confits, magret fumé, noix, foie gras",
        price: "16.50"
      },
      {
        name: "Aiguillettes de Canard",
        description: "Sauce au miel et vinaigre balsamique, légumes de saison",
        price: "17.00"
      }
    ]
  },
  {
    id: "pizzas",
    title: "Pizzas Artisanales",
    description: "Pâte maison pétrie chaque jour, cuisson au feu de bois",
    items: [
      {
        name: "La Margherita",
        description: "Sauce tomate, mozzarella, basilic frais",
        price: "11.00"
      },
      {
        name: "La Regina",
        description: "Sauce tomate, mozzarella, jambon, champignons, olives",
        price: "13.50"
      },
      {
        name: "La Toscane",
        description: "Crème fraîche, mozzarella, magret fumé, noix, roquette",
        price: "15.50"
      },
      {
        name: "La Quattro Formaggi",
        description: "Mozzarella, gorgonzola, chèvre, parmesan",
        price: "14.00"
      },
      {
        name: "La Calzone",
        description: "Chausson garni: sauce tomate, mozzarella, jambon, œuf",
        price: "14.50"
      },
      {
        name: "La Végétarienne",
        description: "Sauce tomate, légumes grillés de saison, mozzarella",
        price: "13.00"
      },
      {
        name: "La Paysanne",
        description: "Crème, pommes de terre, lardons, oignons, Reblochon",
        price: "14.50"
      },
      {
        name: "La Diavola",
        description: "Sauce tomate, mozzarella, chorizo, piments, origan",
        price: "14.00"
      }
    ]
  },
  {
    id: "pastas",
    title: "Pâtes Fraîches",
    description: "Recettes italiennes authentiques",
    items: [
      {
        name: "Tagliatelles Carbonara",
        description: "Crème, lardons, œuf, parmesan",
        price: "13.50"
      },
      {
        name: "Penne all'Arrabiata",
        description: "Sauce tomate épicée, ail, basilic",
        price: "12.00"
      },
      {
        name: "Lasagnes Maison",
        description: "Bœuf mijoté, béchamel, parmesan gratiné",
        price: "14.50"
      },
      {
        name: "Spaghetti Bolognaise",
        description: "Sauce à la viande mijotée, parmesan",
        price: "13.00"
      }
    ]
  },
  {
    id: "salades",
    title: "Salades Gourmandes",
    description: "Fraîcheur et saveurs",
    items: [
      {
        name: "Salade César",
        description: "Poulet grillé, parmesan, croûtons, sauce César maison",
        price: "14.00"
      },
      {
        name: "Salade Chèvre Chaud",
        description: "Toasts de chèvre, miel, noix, lardons",
        price: "13.50"
      },
      {
        name: "Salade Italienne",
        description: "Mozzarella di Bufala, tomates, jambon de Parme, roquette",
        price: "14.50"
      }
    ]
  },
  {
    id: "desserts",
    title: "Desserts Maison",
    description: "Douceurs préparées par nos soins",
    items: [
      {
        name: "Croustade aux Pommes",
        description: "Pâtisserie traditionnelle du Sud-Ouest, glace vanille",
        price: "7.50"
      },
      {
        name: "Tiramisu",
        description: "Recette italienne traditionnelle, café et mascarpone",
        price: "7.00"
      },
      {
        name: "Fondant au Chocolat",
        description: "Cœur coulant, crème anglaise",
        price: "8.00"
      },
      {
        name: "Crème Brûlée",
        description: "Vanille de Madagascar, caramel craquant",
        price: "6.50"
      },
      {
        name: "Panna Cotta",
        description: "Coulis de fruits rouges de saison",
        price: "6.50"
      },
      {
        name: "Assiette de Fromages",
        description: "Sélection de fromages régionaux, confiture de figues",
        price: "9.00"
      }
    ]
  },
  {
    id: "saison",
    title: "Suggestions de Saison",
    description: "Nos créations selon l'arrivage et les produits du moment",
    items: [
      {
        name: "Velouté du Jour",
        description: "Selon l'inspiration du chef et les légumes de saison",
        price: "6.50"
      },
      {
        name: "Poisson du Marché",
        description: "Préparation du jour, légumes de saison",
        price: "Sur demande"
      },
      {
        name: "Suggestion du Chef",
        description: "Plat créatif selon l'humeur et l'arrivage",
        price: "Sur demande"
      }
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
    google: "https://maps.app.goo.gl/z5EEpcD4PpU9MyLJ6"
  },
  
  mapUrl: "https://maps.app.goo.gl/z5EEpcD4PpU9MyLJ6",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2880.5!2d1.5!3d43.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12ae91a2f6a7b8c9%3A0x0!2zTGEgVG9zY2FuZQ!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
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
