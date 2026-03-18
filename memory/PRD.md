# La Toscane - Site Web Vitrine

## Énoncé du problème original
Créer un site web vitrine moderne, chaleureux et familial pour "La Toscane", un restaurant de campagne situé dans le Tarn-et-Garonne (France), tenu par trois femmes passionnées de cuisine traditionnelle et locale.

## Architecture
- **Frontend**: React + Tailwind CSS + Shadcn/UI
- **Backend**: FastAPI + MongoDB
- **Style**: Rustic-chic avec palette terracotta/ochre

## Personas utilisateurs
1. **Clients locaux**: Familles cherchant un restaurant de qualité
2. **Touristes**: Visiteurs de passage dans la région
3. **Restaurateur**: Gestion des réservations et messages

## Exigences principales (statiques)
- ✅ Site entièrement en français
- ✅ Design responsive (mobile, tablette, desktop)
- ✅ Sections: Accueil, À Propos, Menu, Galerie, Avis, Contact
- ✅ Formulaire de contact avec sauvegarde en base de données
- ✅ Intégration Google Maps
- ✅ Liens vers réseaux sociaux (Facebook)
- ✅ Boutons pour avis Google

## Ce qui a été implémenté
- [x] Navigation sticky avec menu hamburger mobile (18 mars 2025)
- [x] Section Hero pleine page avec image de fond (18 mars 2025)
- [x] Section À Propos avec histoire et valeurs (18 mars 2025)
- [x] Menu avec 6 catégories et onglets interactifs (18 mars 2025)
- [x] Galerie photos en grille masonry (18 mars 2025)
- [x] Carrousel d'avis clients avec étoiles (18 mars 2025)
- [x] Formulaire de contact fonctionnel (18 mars 2025)
- [x] Google Maps embed (18 mars 2025)
- [x] Footer avec infos complètes (18 mars 2025)
- [x] API contact (POST /api/contact) (18 mars 2025)

## Backlog priorisé

### P0 - Critique (Aucun)
Toutes les fonctionnalités critiques sont implémentées.

### P1 - Important
- [ ] Intégration widget Google Reviews (ElfSight/Tagembed)
- [ ] SEO optimisation (meta tags, sitemap)
- [ ] Formulaire de newsletter

### P2 - Nice to have
- [ ] Animations au scroll (fade-in)
- [ ] Mode sombre optionnel
- [ ] Multi-langue (FR/EN)
- [ ] Système de réservation en ligne avec calendrier
- [ ] Panneau admin pour gérer les messages

## Données éditables
Les fichiers suivants peuvent être facilement modifiés:
- `/app/frontend/src/data/menuData.js` - Menu, infos restaurant, avis, galerie
- `/app/frontend/src/App.js` - Textes et mise en page

## Informations du restaurant
- **Nom**: La Toscane
- **Adresse**: ZA de Pechnauquie Nord, 31340 Villemur-sur-Tarn
- **Téléphone**: 05 61 09 59 24
- **Horaires**:
  - Mardi à Vendredi: 12h00 – 14h00
  - Jeudi à Samedi: 19h00 – 21h30
  - Dimanche & Lundi: Fermé
- **Facebook**: https://www.facebook.com/p/La-Toscane-100063922808554/
- **Google Maps**: https://maps.app.goo.gl/z5EEpcD4PpU9MyLJ6
