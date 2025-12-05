import HeroSlider from "@/components/HeroSlider";
import Navbar from "@/components/Navbar";
import PriceComparison from "@/components/PriceComparison";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { ArrowRight, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      
      <main>
        {/* Hero Section with Slider */}
        <section className="relative">
          <HeroSlider />
        </section>

        {/* Best Sellers & Price Comparison Section */}
        <section className="py-24 container relative">
          <div className="mb-12">
            <h2 className="text-primary text-sm uppercase tracking-widest mb-2">Nos Incontournables</h2>
            <h3 className="text-4xl font-serif text-white mb-8">Best-Sellers</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Product Cards */}
            <div className="lg:col-span-1 space-y-6">
              {[
                { name: "Enchanted Blooms", brand: "Lancôme", img: "/images/perfume-amber-luxury.png" },
                { name: "Giorgio Armani", brand: "Armani", img: "/images/perfume-gold-round.png" },
                { name: "Sauvage", brand: "Dior", img: "/images/perfume-midnight-blue.png" },
              ].map((item, idx) => (
                <div key={idx} className="group relative bg-card/30 border border-white/5 p-4 rounded-sm hover:border-primary/30 transition-all duration-500 cursor-pointer hover:-translate-y-1">
                  <div className="h-40 flex items-center justify-center mb-4 relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <img src={item.img} alt={item.name} className="h-full object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{item.brand}</p>
                    <h4 className="text-lg font-serif text-white">{item.name}</h4>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Comparison */}
            <div className="lg:col-span-2">
              <PriceComparison
                productName="Enchanted Blooms - Lancôme"
                stores={[
                  { name: "Sephora", price: 120, logo: "/images/sephora-logo.png", badge: "Livraison gratuite" },
                  { name: "Nocibé", price: 125, logo: "/images/nocibe-logo.png" },
                  { name: "Douglas", price: 118, logo: "/images/douglas-logo.png", badge: "Meilleur prix" },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Favoris Section */}
        <section className="py-24 container relative">
          <div className="mb-12">
            <h2 className="text-primary text-sm uppercase tracking-widest mb-2">Vos Coups de Cœur</h2>
            <h3 className="text-4xl font-serif text-white">Parfums Populaires</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "La Vie Est Belle", brand: "Lancôme", img: "/images/perfume-amber-luxury.png" },
              { name: "Sì Passione", brand: "Armani", img: "/images/perfume-gold-round.png" },
              { name: "J'adore", brand: "Dior", img: "/images/perfume-midnight-blue.png" },
              { name: "Black Opium", brand: "YSL", img: "/images/perfume-amber-luxury.png" },
            ].map((item, idx) => (
              <div key={idx} className="group relative bg-card/20 border border-white/5 p-4 rounded-sm hover:border-primary/30 transition-all duration-500 cursor-pointer">
                <div className="h-48 flex items-center justify-center mb-4 relative overflow-hidden">
                  <img src={item.img} alt={item.name} className="h-full object-contain drop-shadow-lg transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{item.brand}</p>
                  <h4 className="text-lg font-serif text-white">{item.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Product Detail Example Section */}
        <section className="py-24 container relative">
          <div className="mb-12">
            <h2 className="text-primary text-sm uppercase tracking-widest mb-2">Comparaison Complète</h2>
            <h3 className="text-4xl font-serif text-white">Giorgio Armani - Sì Passione</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Product Info */}
            <div className="space-y-6">
              <div className="bg-card/30 border border-white/5 p-6 rounded-lg space-y-4">
                <img src="/images/perfume-gold-round.png" alt="Giorgio Armani" className="w-full h-64 object-contain" />
                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider mb-2">Marque</p>
                  <p className="text-xl font-serif text-white">Giorgio Armani</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider mb-2">Type</p>
                  <p className="text-white">Eau de Parfum</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider mb-2">Notes Olfactives</p>
                  <p className="text-gray-300 text-sm leading-relaxed">Bergamote, Poire, Jasmin, Musc, Ambre</p>
                </div>
              </div>
            </div>

            {/* Price Comparison */}
            <div className="lg:col-span-2">
              <PriceComparison
                productName="Giorgio Armani - Sì Passione 100ml"
                stores={[
                  { name: "Sephora", price: 145, logo: "/images/sephora-logo.png", badge: "Livraison gratuite" },
                  { name: "Nocibé", price: 148, logo: "/images/nocibe-logo.png" },
                  { name: "Douglas", price: 142, logo: "/images/douglas-logo.png", badge: "Meilleur prix" },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Define Your Fragrance Section */}
        <section className="py-24 bg-gradient-to-b from-black to-background relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/hero-banner-perfume.png')] bg-cover bg-center opacity-20 fixed-bg" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
          
          <div className="container relative z-10">
            <div className="max-w-2xl">
              <h2 className="text-primary text-sm uppercase tracking-widest mb-4">Expérience Unique</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
                Define Your <span className="italic text-primary">Fragrance</span>
              </h3>
              <p className="text-gray-300 text-lg mb-10 leading-relaxed">
                Trouvez le parfum qui révèle votre personnalité. Notre algorithme exclusif analyse vos préférences pour vous proposer la fragrance idéale.
              </p>
              
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-sm max-w-md">
                <h4 className="text-xl font-serif text-white mb-6 text-center">Commencer l'expérience</h4>
                <Link href="/quiz">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg uppercase tracking-wider">
                    Remplir le formulaire
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="py-20 container text-center bg-black/50">
          <h3 className="text-2xl font-serif text-primary mb-12 uppercase tracking-widest">Nos Partenaires</h3>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
            <img src="/images/sephora-logo.png" alt="Sephora" className="h-12 md:h-16 object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 invert brightness-0 invert" />
            <img src="/images/nocibe-logo.png" alt="Nocibé" className="h-12 md:h-16 object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 brightness-0 invert" />
            <img src="/images/douglas-logo.png" alt="Douglas" className="h-8 md:h-12 object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 brightness-0 invert" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black py-12">
        <div className="container flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <Button variant="ghost" size="icon" className="mr-4">
              <div className="space-y-1.5">
                <span className="block w-6 h-0.5 bg-white"></span>
                <span className="block w-4 h-0.5 bg-white"></span>
                <span className="block w-6 h-0.5 bg-white"></span>
              </div>
            </Button>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-sm text-gray-500">© 2025 NOTÉA Parfums. Tous droits réservés.</p>
            <div className="flex justify-center md:justify-end space-x-6 mt-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">Connexion</a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">Mentions légales</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
