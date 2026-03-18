import { useState, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import axios from "axios";
import { Toaster, toast } from "sonner";
import { 
  Phone, MapPin, Clock, Facebook, Star, Menu, X, 
  ChevronRight, Mail, User, MessageSquare, ExternalLink,
  Utensils, Pizza, Cake, Leaf, Users, Calendar, Wine, Salad,
  Beef, ChefHat, LogOut, Check, XCircle, Eye
} from "lucide-react";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { Label } from "./components/ui/label";
import { Separator } from "./components/ui/separator";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./components/ui/carousel";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "./components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";

import { 
  menuCategories, 
  wineCategories,
  restaurantInfo, 
  reviews, 
  galleryImages,
  aboutContent 
} from "./data/menuData";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// ==========================================
// NAVIGATION COMPONENT
// ==========================================
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#accueil", label: "Accueil" },
    { href: "#a-propos", label: "À Propos" },
    { href: "#carte", label: "Notre Carte" },
    { href: "#galerie", label: "Galerie" },
    { href: "#avis", label: "Avis" },
    { href: "#contact", label: "Contact" },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      data-testid="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "nav-solid nav-blur" : "nav-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#accueil"
            onClick={(e) => { e.preventDefault(); scrollToSection("#accueil"); }}
            className="flex items-center gap-2"
            data-testid="logo-link"
          >
            <span className={`font-heading text-2xl md:text-3xl font-bold transition-colors ${
              isScrolled ? "text-terracotta" : "text-white"
            }`}>
              La Toscane
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                data-testid={`nav-link-${link.href.replace('#', '')}`}
                className={`font-body text-sm uppercase tracking-wide transition-colors hover:text-terracotta ${
                  isScrolled ? "text-stone-warm" : "text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
            <Button
              onClick={() => scrollToSection("#contact")}
              data-testid="nav-reservation-btn"
              className="bg-terracotta hover:bg-terracotta-dark text-white rounded-full px-6"
            >
              Réserver
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                data-testid="mobile-menu-trigger"
                className={isScrolled ? "text-stone-warm" : "text-white"}
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="mobile-menu w-[300px]" aria-describedby="mobile-menu-description">
              <SheetTitle className="font-heading text-2xl font-bold text-terracotta">
                La Toscane
              </SheetTitle>
              <SheetDescription id="mobile-menu-description" className="sr-only">
                Menu de navigation du site
              </SheetDescription>
              <div className="flex flex-col gap-6 mt-4">
                <Separator />
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    data-testid={`mobile-nav-link-${link.href.replace('#', '')}`}
                    className="font-body text-lg text-stone-warm hover:text-terracotta transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <Button
                  onClick={() => scrollToSection("#contact")}
                  data-testid="mobile-reservation-btn"
                  className="bg-terracotta hover:bg-terracotta-dark text-white rounded-full mt-4"
                >
                  Réserver une table
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

// ==========================================
// HERO SECTION
// ==========================================
const HeroSection = () => {
  const scrollToSection = (id) => {
    const element = document.querySelector(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="accueil"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center justify-center"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://customer-assets.emergentagent.com/job_saveurs-tarn-1/artifacts/uo3kob0k_Capture%20d%E2%80%99e%CC%81cran%202026-03-18%20a%CC%80%2002.39.03.png')`
        }}
      />
      {/* Overlay */}
      <div className="hero-gradient absolute inset-0" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <span className="font-accent text-2xl md:text-3xl text-white/90 animate-fade-in">
          Bienvenue à
        </span>
        <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white mt-2 mb-6 animate-fade-in-up">
          La Toscane
        </h1>
        <p className="font-body text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto animate-fade-in-up delay-200">
          {restaurantInfo.tagline}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
          <Button
            onClick={() => scrollToSection("#carte")}
            data-testid="hero-voir-carte-btn"
            className="bg-terracotta hover:bg-terracotta-dark text-white rounded-full px-8 py-6 text-lg"
          >
            Voir la carte
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            onClick={() => scrollToSection("#contact")}
            data-testid="hero-reserver-btn"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg"
          >
            Réserver une table
          </Button>
        </div>
        
        {/* Short intro */}
        <div className="mt-12 animate-fade-in-up delay-400">
          <p className="text-white/80 text-sm md:text-base max-w-xl mx-auto">
            Restaurant familial de campagne • Cuisine maison • Produits frais et locaux • Pizzas artisanales
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
};

// ==========================================
// ABOUT SECTION
// ==========================================
const AboutSection = () => {
  return (
    <section
      id="a-propos"
      data-testid="about-section"
      className="section-alt py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-accent text-2xl text-terracotta">
            {aboutContent.subtitle}
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-stone-warm mt-2 mb-4">
            {aboutContent.title}
          </h2>
          <div className="decorative-line decorative-line-center" />
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6 animate-slide-in-left">
            {aboutContent.paragraphs.map((paragraph, index) => (
              <p key={index} className="font-body text-base md:text-lg text-stone-muted leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Image */}
          <div className="relative animate-slide-in-right">
            <div className="img-hover-zoom rounded-2xl overflow-hidden shadow-warm-lg">
              <img
                src="https://images.unsplash.com/photo-1770993189385-e3faaddeae2b?w=800&q=80"
                alt="Intérieur chaleureux du restaurant La Toscane"
                className="w-full h-[400px] object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-terracotta/10 rounded-2xl -z-10" />
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {aboutContent.values.map((value, index) => (
            <Card key={index} className="bg-warmWhite border-none shadow-warm rounded-2xl">
              <CardContent className="p-8 text-center">
                <h3 className="font-heading text-xl font-semibold text-terracotta mb-3">
                  {value.title}
                </h3>
                <p className="font-body text-stone-muted">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// MENU SECTION
// ==========================================
const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);

  const getCategoryIcon = (id) => {
    switch(id) {
      case "salades": return <Salad className="h-5 w-5" />;
      case "entrees": return <ChefHat className="h-5 w-5" />;
      case "pizzas-tomate": 
      case "pizzas-creme":
      case "pizzas-mixtes": return <Pizza className="h-5 w-5" />;
      case "pates":
      case "plats-four": return <Utensils className="h-5 w-5" />;
      case "viandes":
      case "hamburgers": return <Beef className="h-5 w-5" />;
      case "menus": return <ChefHat className="h-5 w-5" />;
      case "supplements": return <Leaf className="h-5 w-5" />;
      default: return <Utensils className="h-5 w-5" />;
    }
  };

  return (
    <section
      id="carte"
      data-testid="menu-section"
      className="section-light py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="font-accent text-2xl text-terracotta">
            Saveurs du terroir
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-stone-warm mt-2 mb-4">
            Notre Carte
          </h2>
          <div className="decorative-line decorative-line-center mb-6" />
          <p className="font-body text-stone-muted max-w-2xl mx-auto">
            Découvrez nos plats préparés avec amour, à partir de produits frais et locaux
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {menuCategories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              data-testid={`menu-tab-${category.id}`}
              variant={activeCategory === category.id ? "default" : "outline"}
              size="sm"
              className={`rounded-full px-4 transition-all ${
                activeCategory === category.id 
                  ? "bg-terracotta hover:bg-terracotta-dark text-white" 
                  : "border-terracotta text-terracotta hover:bg-terracotta/10"
              }`}
            >
              {getCategoryIcon(category.id)}
              <span className="ml-2 hidden sm:inline">{category.title}</span>
              <span className="ml-2 sm:hidden">{category.title.split(' ')[0]}</span>
            </Button>
          ))}
        </div>

        {/* Menu Items */}
        {menuCategories.map((category) => (
          <div
            key={category.id}
            className={`${activeCategory === category.id ? "block" : "hidden"}`}
            data-testid={`menu-category-${category.id}`}
          >
            <p className="text-center font-body text-stone-muted mb-8 italic">
              {category.description}
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {category.items.map((item, index) => (
                <Card 
                  key={index} 
                  className="menu-card rounded-2xl border-none"
                  data-testid={`menu-item-${category.id}-${index}`}
                >
                  <CardContent className="p-5">
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <h4 className="font-heading text-lg font-semibold text-stone-warm">
                          {item.name}
                        </h4>
                        <p className="font-body text-sm text-stone-muted mt-1">
                          {item.description}
                        </p>
                      </div>
                      <span className="price-tag text-lg whitespace-nowrap">
                        {item.price}€
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}

        {/* Wine Section Link */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-stone-bg rounded-2xl p-8 shadow-warm">
            <Wine className="h-12 w-12 text-terracotta mx-auto mb-4" />
            <h3 className="font-heading text-xl font-semibold text-stone-warm mb-2">
              Carte des Vins
            </h3>
            <p className="font-body text-stone-muted mb-4">
              Vins rouges, rosés, blancs et champagne
            </p>
            <p className="font-body text-sm text-terracotta">
              Demandez notre carte des vins en salle
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// GALLERY SECTION
// ==========================================
const GallerySection = () => {
  return (
    <section
      id="galerie"
      data-testid="gallery-section"
      className="section-alt py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="font-accent text-2xl text-terracotta">
            En images
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-stone-warm mt-2 mb-4">
            Notre Galerie
          </h2>
          <div className="decorative-line decorative-line-center" />
        </div>

        {/* Masonry Gallery */}
        <div className="gallery-masonry">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className="gallery-item img-hover-zoom rounded-2xl overflow-hidden shadow-warm relative group"
              data-testid={`gallery-image-${index}`}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-auto object-cover"
              />
              <div className="gallery-overlay absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-body text-sm">
                  {image.caption}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// REVIEWS SECTION
// ==========================================
const ReviewsSection = () => {
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${i < rating ? "star-filled fill-current" : "star-empty"}`}
      />
    ));
  };

  return (
    <section
      id="avis"
      data-testid="reviews-section"
      className="section-light py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="font-accent text-2xl text-terracotta">
            Ils nous ont fait confiance
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-stone-warm mt-2 mb-4">
            Avis Clients
          </h2>
          <div className="decorative-line decorative-line-center" />
        </div>

        {/* Reviews Carousel */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {reviews.map((review) => (
              <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/2 pl-4">
                <Card className="review-card h-full" data-testid={`review-card-${review.id}`}>
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {renderStars(review.rating)}
                    </div>
                    <p className="font-body text-stone-muted mb-4 italic">
                      "{review.text}"
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-semibold text-stone-warm">
                        {review.name}
                      </span>
                      <span className="text-sm text-stone-muted">
                        {review.date}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12" />
          <CarouselNext className="hidden md:flex -right-12" />
        </Carousel>

        {/* Google Reviews Widget Container */}
        <div 
          id="google-reviews-widget" 
          data-testid="google-reviews-widget"
          className="mt-12 p-8 bg-stone-bg rounded-2xl text-center"
        >
          {/* 
            =====================================================
            ESPACE RÉSERVÉ POUR WIDGET GOOGLE REVIEWS
            =====================================================
            Vous pouvez coller ici un script de widget tiers
            (ex: ElfSight, Tagembed, SociableKIT) pour afficher
            automatiquement vos derniers avis Google.
            
            Exemple d'intégration ElfSight:
            <script src="https://static.elfsight.com/platform/platform.js" data-use-service-core defer></script>
            <div class="elfsight-app-xxxxx"></div>
            =====================================================
          */}
          <p className="font-body text-stone-muted text-sm">
            Widget Google Reviews - Intégration disponible
          </p>
        </div>

        {/* Review Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Button
            asChild
            data-testid="voir-avis-google-btn"
            className="bg-terracotta hover:bg-terracotta-dark text-white rounded-full px-6"
          >
            <a 
              href={restaurantInfo.social.google} 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Voir tous les avis sur Google
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button
            asChild
            data-testid="laisser-avis-google-btn"
            variant="outline"
            className="border-terracotta text-terracotta hover:bg-terracotta/10 rounded-full px-6"
          >
            <a 
              href={restaurantInfo.social.google} 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Laisser un avis sur Google
              <Star className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button
            asChild
            data-testid="voir-avis-tripadvisor-btn"
            variant="outline"
            className="border-[#00AA6C] text-[#00AA6C] hover:bg-[#00AA6C]/10 rounded-full px-6"
          >
            <a 
              href={restaurantInfo.social.tripadvisor} 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Voir les avis sur Tripadvisor
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// CONTACT & RESERVATION SECTION
// ==========================================
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "2",
    date: "",
    time: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await axios.post(`${API}/reservations`, {
        ...formData,
        guests: parseInt(formData.guests)
      });
      toast.success("Réservation envoyée avec succès ! Nous vous contacterons rapidement pour confirmer.");
      setFormData({ name: "", email: "", phone: "", guests: "2", date: "", time: "", message: "" });
    } catch (error) {
      toast.error("Une erreur est survenue. Veuillez réessayer ou nous appeler directement.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Generate time options
  const timeOptions = [
    { value: "12:00", label: "12h00" },
    { value: "12:15", label: "12h15" },
    { value: "12:30", label: "12h30" },
    { value: "12:45", label: "12h45" },
    { value: "13:00", label: "13h00" },
    { value: "13:15", label: "13h15" },
    { value: "13:30", label: "13h30" },
    { value: "19:00", label: "19h00" },
    { value: "19:15", label: "19h15" },
    { value: "19:30", label: "19h30" },
    { value: "19:45", label: "19h45" },
    { value: "20:00", label: "20h00" },
    { value: "20:15", label: "20h15" },
    { value: "20:30", label: "20h30" },
    { value: "21:00", label: "21h00" },
  ];

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="section-alt py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="font-accent text-2xl text-terracotta">
            Venez nous voir
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-stone-warm mt-2 mb-4">
            Réservations & Contact
          </h2>
          <div className="decorative-line decorative-line-center" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info & Map */}
          <div className="space-y-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-terracotta/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-terracotta" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-stone-warm mb-1">Adresse</h4>
                  <p className="font-body text-stone-muted">
                    {restaurantInfo.address.line1}<br />
                    {restaurantInfo.address.line2}<br />
                    {restaurantInfo.address.city}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-terracotta/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-terracotta" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-stone-warm mb-1">Téléphone</h4>
                  <a 
                    href={`tel:${restaurantInfo.phone.replace(/\s/g, '')}`}
                    className="font-body text-terracotta hover:underline text-lg font-semibold"
                    data-testid="phone-link"
                  >
                    {restaurantInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-terracotta/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-terracotta" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-stone-warm mb-1">Horaires</h4>
                  <p className="font-body text-stone-muted">
                    {restaurantInfo.hoursSimple.midi}<br />
                    {restaurantInfo.hoursSimple.soir}<br />
                    {restaurantInfo.hoursSimple.ferme}
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="map-container h-[300px]">
              <iframe
                src={restaurantInfo.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Carte Google Maps - La Toscane"
                data-testid="google-map-iframe"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                asChild
                className="flex-1 bg-terracotta hover:bg-terracotta-dark text-white rounded-full"
                data-testid="open-maps-btn"
              >
                <a href={restaurantInfo.mapUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin className="mr-2 h-4 w-4" />
                  Itinéraire Google Maps
                </a>
              </Button>
              <Button
                asChild
                className="flex-1 bg-[#33CCFF] hover:bg-[#00B2E8] text-white rounded-full"
                data-testid="open-waze-btn"
              >
                <a href="https://waze.com/ul?ll=43.8452491,1.4973382&navigate=yes" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Itinéraire Waze
                </a>
              </Button>
            </div>
          </div>

          {/* Reservation Form */}
          <Card className="bg-warmWhite border-none shadow-warm-lg rounded-2xl">
            <CardContent className="p-8">
              <h3 className="font-heading text-2xl font-semibold text-stone-warm mb-6">
                Réservez votre table
              </h3>
              <form onSubmit={handleSubmit} className="contact-form space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-stone-warm flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Nom *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Votre nom"
                      required
                      data-testid="reservation-name-input"
                      className="rounded-xl border-2 focus:border-terracotta"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-stone-warm flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Téléphone *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="06 12 34 56 78"
                      required
                      data-testid="reservation-phone-input"
                      className="rounded-xl border-2 focus:border-terracotta"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-stone-warm flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="votre@email.com"
                    required
                    data-testid="reservation-email-input"
                    className="rounded-xl border-2 focus:border-terracotta"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="guests" className="text-stone-warm flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Personnes *
                    </Label>
                    <Select value={formData.guests} onValueChange={(v) => handleSelectChange('guests', v)}>
                      <SelectTrigger data-testid="reservation-guests-select" className="rounded-xl border-2">
                        <SelectValue placeholder="2" />
                      </SelectTrigger>
                      <SelectContent>
                        {[1,2,3,4,5,6,7,8,9,10,11,12].map(n => (
                          <SelectItem key={n} value={n.toString()}>{n} {n === 1 ? 'personne' : 'personnes'}</SelectItem>
                        ))}
                        <SelectItem value="13">Plus de 12 (nous contacter)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-stone-warm flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Date *
                    </Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      data-testid="reservation-date-input"
                      className="rounded-xl border-2 focus:border-terracotta"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="time" className="text-stone-warm flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Heure *
                    </Label>
                    <Select value={formData.time} onValueChange={(v) => handleSelectChange('time', v)}>
                      <SelectTrigger data-testid="reservation-time-select" className="rounded-xl border-2">
                        <SelectValue placeholder="Heure" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeOptions.map(opt => (
                          <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-stone-warm flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Message (optionnel)
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Allergies, occasion spéciale, demandes particulières..."
                    rows={3}
                    data-testid="reservation-message-input"
                    className="rounded-xl border-2 focus:border-terracotta resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  data-testid="reservation-submit-btn"
                  className="w-full bg-terracotta hover:bg-terracotta-dark text-white rounded-full py-6 text-lg"
                >
                  {isSubmitting ? "Envoi en cours..." : "Envoyer la demande de réservation"}
                </Button>

                <p className="text-sm text-stone-muted text-center">
                  Nous vous contacterons pour confirmer votre réservation
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SOCIAL SECTION
// ==========================================
const SocialSection = () => {
  return (
    <section
      data-testid="social-section"
      className="section-light py-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="font-accent text-2xl text-terracotta">
          Restez connectés
        </span>
        <h2 className="font-heading text-2xl md:text-3xl font-semibold text-stone-warm mt-2 mb-4">
          Suivez-nous sur les réseaux sociaux
        </h2>
        <p className="font-body text-stone-muted mb-8">
          Retrouvez nos actualités, photos de nos plats et offres spéciales sur Facebook
        </p>
        <Button
          asChild
          data-testid="facebook-btn"
          className="bg-[#1877F2] hover:bg-[#166FE5] text-white rounded-full px-8 py-6 text-lg"
        >
          <a 
            href={restaurantInfo.social.facebook} 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <Facebook className="mr-2 h-5 w-5" />
            Suivez-nous sur Facebook
          </a>
        </Button>
      </div>
    </section>
  );
};

// ==========================================
// FOOTER
// ==========================================
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      data-testid="footer"
      className="bg-stone-warm text-white py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Logo & Description */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">La Toscane</h3>
            <p className="font-body text-white/70 mb-6">
              Restaurant familial proposant une cuisine maison à base de produits frais, locaux et de saison. Pizzas artisanales et spécialités du terroir.
            </p>
            <a
              href={restaurantInfo.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-facebook-link"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors"
            >
              <Facebook className="h-5 w-5" />
              Facebook
            </a>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Adresse</h4>
            <address className="font-body text-white/70 not-italic">
              {restaurantInfo.address.line1}<br />
              {restaurantInfo.address.line2}<br />
              {restaurantInfo.address.city}<br />
              {restaurantInfo.address.country}
            </address>
            <a
              href={`tel:${restaurantInfo.phone.replace(/\s/g, '')}`}
              className="block mt-4 text-ochre-light hover:text-ochre transition-colors"
              data-testid="footer-phone-link"
            >
              {restaurantInfo.phone}
            </a>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Horaires d'ouverture</h4>
            <div className="font-body text-white/70 space-y-2">
              <p>{restaurantInfo.hoursSimple.midi}</p>
              <p>{restaurantInfo.hoursSimple.soir}</p>
              <p>{restaurantInfo.hoursSimple.ferme}</p>
            </div>
          </div>
        </div>

        <Separator className="bg-white/20 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>
            © {currentYear} La Toscane. Tous droits réservés.
          </p>
          <p className="flex items-center gap-2">
            <Leaf className="h-4 w-4" />
            Produits frais, locaux et de saison
          </p>
        </div>
      </div>
    </footer>
  );
};

// ==========================================
// ADMIN PAGE
// ==========================================
const AdminPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    try {
      const response = await axios.post(`${API}/admin/login`, { password });
      if (response.data.success) {
        setIsAuthenticated(true);
        localStorage.setItem('adminToken', response.data.token);
        fetchReservations();
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError("Erreur de connexion");
    } finally {
      setLoading(false);
    }
  };

  const fetchReservations = async () => {
    try {
      const response = await axios.get(`${API}/reservations`);
      setReservations(response.data);
    } catch (err) {
      console.error("Error fetching reservations:", err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`${API}/reservations/${id}/status?status=${status}`);
      fetchReservations();
      toast.success(`Réservation ${status === 'confirmed' ? 'confirmée' : 'annulée'}`);
    } catch (err) {
      toast.error("Erreur lors de la mise à jour");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminToken');
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'confirmed':
        return <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">Confirmée</span>;
      case 'cancelled':
        return <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs">Annulée</span>;
      default:
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">En attente</span>;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#FFFBEB] flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-warm-lg rounded-2xl">
          <CardHeader className="text-center">
            <CardTitle className="font-heading text-2xl text-terracotta">
              Administration La Toscane
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-password">Mot de passe</Label>
                <Input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Entrez le mot de passe"
                  data-testid="admin-password-input"
                  className="rounded-xl border-2"
                />
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <Button
                type="submit"
                disabled={loading}
                data-testid="admin-login-btn"
                className="w-full bg-terracotta hover:bg-terracotta-dark text-white rounded-full"
              >
                {loading ? "Connexion..." : "Se connecter"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => navigate('/')}
                className="w-full text-stone-muted"
              >
                Retour au site
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFBEB]">
      <Toaster position="top-center" />
      
      {/* Admin Header */}
      <header className="bg-terracotta text-white py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="font-heading text-xl font-bold">Administration - La Toscane</h1>
          <div className="flex gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="text-white hover:bg-white/10"
            >
              <Eye className="h-4 w-4 mr-2" />
              Voir le site
            </Button>
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="text-white hover:bg-white/10"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Déconnexion
            </Button>
          </div>
        </div>
      </header>

      {/* Admin Content */}
      <main className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-heading text-2xl text-stone-warm">
            Réservations ({reservations.length})
          </h2>
          <Button onClick={fetchReservations} variant="outline" className="border-terracotta text-terracotta">
            Actualiser
          </Button>
        </div>

        {reservations.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-stone-muted">Aucune réservation pour le moment</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {reservations.map((res) => (
              <Card key={res.id} className="shadow-warm rounded-xl" data-testid={`reservation-${res.id}`}>
                <CardContent className="p-6">
                  <div className="flex flex-wrap justify-between items-start gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <h3 className="font-heading text-lg font-semibold text-stone-warm">
                          {res.name}
                        </h3>
                        {getStatusBadge(res.status)}
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-stone-muted">Date:</span>
                          <p className="font-semibold">{res.date}</p>
                        </div>
                        <div>
                          <span className="text-stone-muted">Heure:</span>
                          <p className="font-semibold">{res.time}</p>
                        </div>
                        <div>
                          <span className="text-stone-muted">Personnes:</span>
                          <p className="font-semibold">{res.guests}</p>
                        </div>
                        <div>
                          <span className="text-stone-muted">Téléphone:</span>
                          <p className="font-semibold">
                            <a href={`tel:${res.phone}`} className="text-terracotta hover:underline">
                              {res.phone}
                            </a>
                          </p>
                        </div>
                      </div>
                      <p className="text-sm">
                        <span className="text-stone-muted">Email:</span>{" "}
                        <a href={`mailto:${res.email}`} className="text-terracotta hover:underline">
                          {res.email}
                        </a>
                      </p>
                      {res.message && (
                        <p className="text-sm bg-stone-bg p-3 rounded-lg mt-2">
                          <span className="text-stone-muted">Message:</span> {res.message}
                        </p>
                      )}
                      <p className="text-xs text-stone-muted">
                        Reçue le: {new Date(res.created_at).toLocaleString('fr-FR')}
                      </p>
                    </div>
                    
                    <div className="flex gap-2">
                      {res.status !== 'confirmed' && (
                        <Button
                          onClick={() => updateStatus(res.id, 'confirmed')}
                          size="sm"
                          className="bg-green-600 hover:bg-green-700 text-white rounded-full"
                          data-testid={`confirm-${res.id}`}
                        >
                          <Check className="h-4 w-4 mr-1" />
                          Confirmer
                        </Button>
                      )}
                      {res.status !== 'cancelled' && (
                        <Button
                          onClick={() => updateStatus(res.id, 'cancelled')}
                          size="sm"
                          variant="outline"
                          className="border-red-500 text-red-500 hover:bg-red-50 rounded-full"
                          data-testid={`cancel-${res.id}`}
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Annuler
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

// ==========================================
// HOME PAGE
// ==========================================
const HomePage = () => {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <ReviewsSection />
        <ContactSection />
        <SocialSection />
      </main>
      <Footer />
    </>
  );
};

// ==========================================
// MAIN APP
// ==========================================
function App() {
  return (
    <div className="App">
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#FFFBEB",
            color: "#44403C",
            border: "1px solid #C2410C",
          },
        }}
      />
      <BrowserRouter basename="/SIte-La-Toscane">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="admin" element={<AdminPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}


export default App;
