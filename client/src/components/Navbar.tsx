import { Menu, Search, User } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  // Handle scroll effect
  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    });
  }

  const navLinks = [
    { name: "Nouvelles collections", href: "/collections" },
    { name: "Pack-cadeau", href: "/gifts" },
    { name: "Homme", href: "/men" },
    { name: "Femme", href: "/women" },
    { name: "Unisex", href: "/unisex" },
    { name: "Déstockage", href: "/outlet" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border/20 py-2"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container flex items-center justify-between">
        {/* Mobile Menu */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-background border-r border-border/20">
              <div className="flex flex-col space-y-6 mt-10">
                <Link href="/" className="h-10 flex items-center mb-4">
                  <img src="/images/notea-logo.png" alt="NOTÉA" className="h-full object-contain" />
                </Link>
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-lg font-medium text-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <Link href="/" className="hover:opacity-90 transition-opacity h-12 flex items-center">
          <img src="/images/notea-logo.png" alt="NOTÉA" className="h-full object-contain" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:text-primary relative group ${
                location === link.href ? "text-primary" : "text-foreground/80"
              }`}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" className="text-foreground hover:text-primary hover:bg-transparent" title="Rechercher">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-foreground hover:text-primary hover:bg-transparent" title="Mon Compte">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
