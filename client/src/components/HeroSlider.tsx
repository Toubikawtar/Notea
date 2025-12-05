import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";

const slides = [
  {
    id: 1,
    image: "/images/perfume-amber-luxury.png",
    title: "Enchanted Blooms",
    subtitle: "L'essence de la passion",
    description: "Une fragrance envoûtante aux notes d'ambre et de fleurs rares.",
    color: "from-orange-900/80 to-black/90",
  },
  {
    id: 2,
    image: "/images/perfume-gold-round.png",
    title: "Giorgio Armani",
    subtitle: "Élégance intemporelle",
    description: "Un mélange sophistiqué pour ceux qui osent briller.",
    color: "from-yellow-900/80 to-black/90",
  },
  {
    id: 3,
    image: "/images/perfume-midnight-blue.png",
    title: "Sauvage Dior",
    subtitle: "La force de la nuit",
    description: "Une fraîcheur radicale, brute et noble à la fois.",
    color: "from-blue-900/80 to-black/90",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [currentSlide]);

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Image with Blur */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 z-10" />
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover opacity-50 blur-sm scale-110"
          />
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-20 container h-full flex flex-col justify-center items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
          
          {/* Text Content */}
          <div className="lg:col-span-5 text-center lg:text-left space-y-6 order-2 lg:order-1">
            <div className="overflow-hidden">
              <h2 className={`text-primary text-lg uppercase tracking-[0.3em] font-medium mb-2 transition-transform duration-700 delay-100 ${isAnimating ? 'translate-y-full' : 'translate-y-0'}`}>
                {slides[currentSlide].subtitle}
              </h2>
            </div>
            
            <div className="overflow-hidden">
              <h1 className={`text-5xl md:text-7xl font-serif text-white mb-4 transition-transform duration-700 delay-200 ${isAnimating ? 'translate-y-full' : 'translate-y-0'}`}>
                {slides[currentSlide].title}
              </h1>
            </div>
            
            <div className="overflow-hidden">
              <p className={`text-gray-300 text-lg max-w-md mx-auto lg:mx-0 mb-8 transition-transform duration-700 delay-300 ${isAnimating ? 'translate-y-full' : 'translate-y-0'}`}>
                {slides[currentSlide].description}
              </p>
            </div>
            
            <div className={`transition-opacity duration-700 delay-500 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg rounded-none border border-primary/50 hover:shadow-[0_0_20px_rgba(197,160,89,0.3)] transition-all duration-300">
                Découvrir
              </Button>
            </div>
          </div>

          {/* Product Image Showcase */}
          <div className="lg:col-span-7 flex justify-center items-center relative order-1 lg:order-2 h-[50vh] lg:h-auto">
            {/* Central Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/20 rounded-full blur-[100px] animate-pulse" />
            
            {/* Main Image */}
            <div className="relative z-10 w-[280px] md:w-[350px] lg:w-[400px] aspect-[3/4] transition-all duration-700 ease-out transform">
               <img
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                className={`w-full h-full object-contain drop-shadow-2xl transition-all duration-700 ${
                  isAnimating ? 'opacity-0 scale-90 rotate-3' : 'opacity-100 scale-100 rotate-0'
                }`}
              />
            </div>

            {/* Floating Particles Effect (CSS only) */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/40 rounded-full animate-ping" />
              <div className="absolute bottom-1/3 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-10 left-0 right-0 z-30 container flex justify-between items-center">
        <div className="flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (!isAnimating) {
                  setIsAnimating(true);
                  setCurrentSlide(index);
                }
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-primary w-8" : "bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <div className="flex space-x-4">
          <Button
            variant="outline"
            size="icon"
            onClick={prevSlide}
            className="rounded-full border-white/20 text-white hover:bg-white/10 hover:text-primary hover:border-primary transition-all duration-300"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={nextSlide}
            className="rounded-full border-white/20 text-white hover:bg-white/10 hover:text-primary hover:border-primary transition-all duration-300"
          >
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
