import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu, Search, X } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();
  const isHome = location === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const cartCount = useCartStore((state) => state.getCartCount());
  const setIsCartOpen = useCartStore((state) => state.setIsOpen);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navClasses = `fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
    isHome && !scrolled && !mobileMenuOpen
      ? "bg-transparent text-white py-6"
      : "bg-background/95 backdrop-blur-md text-foreground border-b border-border/40 py-4 shadow-sm"
  }`;

  const navLinks = [
    { name: "New Arrivals", href: "/products" },
    { name: "Women", href: "/products?category=women" },
    { name: "Men", href: "/products?category=men" },
    { name: "Accessories", href: "/products?category=accessories" },
  ];

  return (
    <>
      <header className={navClasses}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <div className="flex-1 flex md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -ml-2 focus:outline-none"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Desktop Links */}
          <nav className="hidden md:flex flex-1 gap-8 text-sm font-medium tracking-wide">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="link-underline pb-1">
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <div className="flex-shrink-0 flex justify-center items-center">
            <Link href="/" className="font-serif text-3xl font-bold tracking-widest uppercase">
              LUMIÈRE
            </Link>
          </div>

          {/* Actions */}
          <div className="flex-1 flex justify-end items-center gap-2 sm:gap-4">
            <Button variant="ghost" size="icon" className="rounded-full hidden sm:flex hover:bg-transparent">
              <Search size={20} className={isHome && !scrolled ? "text-white" : "text-foreground"} />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full relative hover:bg-transparent"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag size={20} className={isHome && !scrolled ? "text-white" : "text-foreground"} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {cartCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-background pt-24 px-6 flex flex-col"
          >
            <nav className="flex flex-col gap-6 text-2xl font-serif mt-10">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="border-b border-transparent hover:border-foreground pb-1 transition-colors">
                    {link.name}
                  </span>
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
