import { useState, useEffect } from "react";
import type { FC } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "../hooks/utils";

const Navbar: FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed w-full z-50 transition-all duration-500",
        isScrolled
          ? "py-4 glass border-b border-white/10 shadow-premium"
          : "py-8 bg-transparent border-b border-transparent",
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-2 group"
        >
          <div className="w-12 h-12 bg-gold-gradient rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-500">
            <span className="text-premium-royal-dark text-xl font-bold">R</span>
          </div>
          <div className="flex flex-col justify-center">
            <span
              className={cn(
                "text-xl md:text-2xl font-display font-black tracking-tight transition-colors duration-300 leading-none",
                isScrolled ? "text-premium-royal" : "text-white",
              )}
            >
              Raj's
            </span>
            <span className="text-[8px] md:text-[9px] text-premium-gold uppercase tracking-widest font-bold mt-1 max-w-max">
              Event Management
            </span>
          </div>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-10 items-center">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative font-medium text-sm uppercase tracking-widest transition-all duration-300 hover:text-premium-gold group",
                isScrolled ? "text-premium-charcoal" : "text-white/90",
              )}
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-premium-gold transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="btn-premium group flex items-center space-x-2"
          >
            <Phone className="w-4 h-4" />
            <span>Book Now</span>
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "md:hidden p-2 rounded-lg transition-colors",
            isScrolled
              ? "text-premium-royal bg-premium-royal/5"
              : "text-white bg-white/10",
          )}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-premium-offwhite/95 backdrop-blur-2xl border-b border-white/20 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col items-center space-y-6 py-12">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-premium-royal-dark text-xl font-display font-bold hover:text-premium-gold transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="btn-premium w-64 text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
