# La Toscane - Site Web Vitrine

## Énoncé du problème original
Créer un site web vitrine moderne, chaleureux et familial pour "La Toscane", un restaurant de campagne situé dans le Tarn-et-Garonne (France), tenu par trois femmes passionnées de cuisine traditionnelle et locale.

## Architecture
- **Frontend**: React + Tailwind CSS + Shadcn/UI
- **Backend**: FastAPI + MongoDB + Resend (emails)
- **Style**: Rustic-chic avec palette terracotta/ochre

## Personas utilisateurs
1. **Clients locaux**: Familles cherchant un restaurant de qualité
2. **Touristes**: Visiteurs de passage dans la région
3. **Restaurateur (Admin)**: Gestion des réservations via /admin

## Exigences principales (statiques)
- ✅ Site entièrement en français
- ✅ Design responsive (mobile, tablette, desktop)
- ✅ Sections: Accueil, À Propos, Menu, Galerie, Avis, Contact
- ✅ Formulaire de réservation avec envoi d'email
- ✅ Page admin protégée par mot de passe
- ✅ Intégration Google Maps + Tripadvisor

## Ce qui a été implémenté

### Phase 1 (18 mars 2025)
- [x] Navigation sticky avec menu hamburger mobile
- [x] Section Hero pleine page avec image de fond
- [x] Section À Propos avec histoire et valeurs
- [x] Menu avec onglets interactifs
- [x] Galerie photos en grille masonry
- [x] Carrousel d'avis clients avec étoiles
- [x] Formulaire de contact basique
- [x] Google Maps embed
- [x] Footer avec infos complètes

### Phase 2 (18 mars 2025)
- [x] **Système de réservation complet**:
  - Formulaire avec champs: Nom, Email, Téléphone, Personnes, Date, Heure, Message
  - Stockage en base de données MongoDB
  - Notification email via Resend à grassi.nadia31@orange.fr
- [x] **Page Admin** (/admin):
  - Connexion par mot de passe (LaToscaneAdmin2024)
  - Liste des réservations avec statut
  - Actions: Confirmer / Annuler réservations
- [x] **Menu mis à jour** avec contenu réel:
  - Les Salades (8 items)
  - Les Entrées (2 items)
  - Les Pizzas à la Tomate (17 items)
  - Les Pizzas à la Crème (11 items)
  - Les Pizzas Crème ou Tomate (3 items)
  - Les Pâtes (8 items)
  - Les Viandes (7 items)
  - Les Hamburgers (2 items)
  - Les Plats au Four (1 item)
  - Les Menus (2 items)
  - Suppléments (3 items)
- [x] **Section Avis mise à jour**:
  - Bouton "Voir tous les avis sur Google"
  - Bouton "Laisser un avis sur Google"
  - Bouton "Voir les avis sur Tripadvisor"
  - Container pour widget Google Reviews (#google-reviews-widget)

## Backlog priorisé

### P0 - Critique (Aucun)
Toutes les fonctionnalités critiques sont implémentées.

### P1 - Important
- [ ] Configurer clé API Resend valide pour envoi d'emails réels
- [ ] Intégrer widget Google Reviews (ElfSight/Tagembed)
- [ ] SEO optimisation (meta tags, sitemap)

### P2 - Nice to have
- [ ] Confirmation email au client après réservation
- [ ] Export des réservations en CSV
- [ ] Statistiques de réservations dans l'admin
- [ ] Mode sombre optionnel

## Configuration

### Variables d'environnement Backend (.env)
```
MONGO_URL="mongodb://localhost:27017"
DB_NAME="test_database"
CORS_ORIGINS="*"
RESEND_API_KEY=re_your_api_key_here  # À configurer
SENDER_EMAIL=onboarding@resend.dev
NOTIFICATION_EMAIL=grassi.nadia31@orange.fr
ADMIN_PASSWORD=LaToscaneAdmin2024
```

### Fichiers éditables
- `/app/frontend/src/data/menuData.js` - Menu, infos restaurant, avis, galerie
- `/app/backend/.env` - Configuration email et admin

## Informations du restaurant
- **Nom**: La Toscane
- **Adresse**: ZA de Pechnauquie Nord, 31340 Villemur-sur-Tarn
- **Téléphone**: 05 61 09 59 24
- **Horaires**:
  - Mardi à Vendredi: 12h00 – 14h00
  - Jeudi à Samedi: 19h00 – 21h30
  - Dimanche & Lundi: Fermé

## Liens externes
- **Facebook**: https://www.facebook.com/p/La-Toscane-100063922808554/
- **Google Maps**: https://www.google.com/maps/place/La+Toscane/@43.8452491,1.4947633...
- **Tripadvisor**: https://www.tripadvisor.fr/Restaurant_Review-g1945738-d7972134-Reviews-La_Toscane...
