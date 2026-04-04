import { useState } from "react";
import type { FC } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  X,
} from "lucide-react";

const Footer: FC = () => {
  const [activeModal, setActiveModal] = useState<"privacy" | "terms" | null>(
    null,
  );

  return (
    <footer className="bg-premium-royal-dark text-white pt-16 md:pt-24 lg:pt-32 pb-8 md:pb-12 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gold-gradient" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-premium-gold/5 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-12 md:mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#" className="flex items-center space-x-3 mb-8 group">
              <div className="w-12 h-12 bg-gold-gradient rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                <span className="text-premium-royal-dark text-xl font-bold">
                  R
                </span>
              </div>
              <span className="text-xl md:text-3xl font-display font-black tracking-tight">
                Raj's<span className="text-premium-gold ml-1">Events</span>
              </span>
            </a>
            <p className="text-white/50 leading-relaxed mb-8 md:mb-10 text-sm md:text-lg max-w-sm">
              West Bengal's premier destination for extraordinary celebrations.
              We turn ephemeral moments into eternal memories with unparalleled
              craftsmanship and cultural depth.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <motion.a
                  key={i}
                  whileHover={{ y: -5, scale: 1.1 }}
                  href="#"
                  className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-gold-gradient hover:text-premium-royal-dark transition-all duration-300"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-premium-gold font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs mb-6 md:mb-8">
              Navigation
            </h4>
            <ul className="space-y-4">
              {["Home", "Services", "Gallery", "About", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-white/60 hover:text-white transition-colors flex items-center group"
                    >
                      <span className="w-0 group-hover:w-4 h-[1px] bg-premium-gold transition-all duration-300 mr-0 group-hover:mr-2" />
                      <span className="text-sm md:text-base">{item}</span>
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-2">
            <h4 className="text-premium-gold font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs mb-6 md:mb-8">
              Our Specialties
            </h4>
            <ul className="space-y-4">
              {[
                "Weddings",
                "Corporate",
                "Catering",
                "Decor",
                "Photography",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="text-white/60 hover:text-white transition-colors flex items-center group"
                  >
                    <span className="w-0 group-hover:w-4 h-[1px] bg-premium-gold transition-all duration-300 mr-0 group-hover:mr-2" />
                    <span className="text-sm md:text-base">{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h4 className="text-premium-gold font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs mb-6 md:mb-8">
              Get In Touch
            </h4>
            <div className="space-y-8">
              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-premium-gold group-hover:text-premium-royal-dark transition-all">
                  <MapPin size={20} />
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=22.86754922216277,88.36153286000606"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm md:text-base text-white/60 group-hover:text-white transition-colors leading-relaxed"
                >
                  Nanda Ghosh Lane (Ghosh math), Fatakgora, Chandannagar, WB
                  <span className="flex items-center text-premium-gold text-[10px] md:text-xs mt-2 font-bold uppercase tracking-widest">
                    Open in Maps <ArrowUpRight size={12} className="ml-1" />
                  </span>
                </a>
              </div>

              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-premium-gold group-hover:text-premium-royal-dark transition-all">
                  <Phone size={20} />
                </div>
                <a
                  href="tel:+919051300020"
                  className="text-lg md:text-xl font-bold text-white group-hover:text-premium-gold transition-colors"
                >
                  +91 90513 00020
                </a>
              </div>

              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-premium-gold group-hover:text-premium-royal-dark transition-all">
                  <Mail size={20} />
                </div>
                <a
                  href="mailto:hello@rajsevents.com"
                  className="text-sm md:text-base text-white/60 group-hover:text-white transition-colors"
                >
                  hello@rajsevents.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start space-y-2 md:space-y-3">
            <p className="text-white/40 text-xs md:text-sm font-medium tracking-wide">
              Copyright © {new Date().getFullYear()} Raj's Event Management
            </p>
            <p className="text-white/30 text-[10px] md:text-xs uppercase tracking-widest font-black flex items-center">
              Crafted with{" "}
              <span className="text-premium-gold mx-2 text-sm drop-shadow-[0_0_8px_rgba(235,190,121,0.5)]">
                ❤
              </span>{" "}
              For Excellence
            </p>
          </div>
          <div className="flex flex-wrap gap-4 md:space-x-8 md:gap-0 text-white/30 text-xs md:text-sm justify-center md:justify-end mt-4 md:mt-0">
            <button
              onClick={() => setActiveModal("privacy")}
              className="hover:text-premium-gold transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setActiveModal("terms")}
              className="hover:text-premium-gold transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-premium-royal-dark/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[2rem] p-8 md:p-12 max-w-2xl w-full max-h-[85vh] overflow-y-auto relative shadow-2xl"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-6 right-6 w-10 h-10 bg-premium-offwhite rounded-full flex items-center justify-center text-premium-charcoal hover:text-premium-gold hover:bg-premium-gold/10 transition-colors"
              >
                <X size={20} />
              </button>

              <h3 className="text-2xl md:text-4xl font-display font-black text-premium-royal mb-6 pr-12">
                {activeModal === "privacy"
                  ? "Privacy Policy"
                  : "Terms of Service"}
              </h3>

              <div className="text-premium-charcoal/70 space-y-4 text-sm md:text-base leading-relaxed">
                {activeModal === "privacy" ? (
                  <>
                    <p className="font-semibold text-premium-gold mb-6">
                      Last updated: {new Date().toLocaleDateString()}
                    </p>
                    <p>
                      At Raj's Event Management, we take your privacy seriously.
                      This Privacy Policy outlines how we collect, use, and
                      protect your personal information.
                    </p>
                    <h4 className="text-premium-royal font-bold text-lg mt-8 mb-2">
                      Information We Collect
                    </h4>
                    <p>
                      We may collect personal information such as your name,
                      email address, phone number, and event details when you
                      contact us or use our services.
                    </p>
                    <h4 className="text-premium-royal font-bold text-lg mt-8 mb-2">
                      How We Use Your Information
                    </h4>
                    <p>
                      We use your information to provide and improve our
                      services, communicate with you about your events, and send
                      promotional materials if you have opted in.
                    </p>
                    <h4 className="text-premium-royal font-bold text-lg mt-8 mb-2">
                      Data Security
                    </h4>
                    <p>
                      We implement strict security measures to protect your
                      personal information from unauthorized access, alteration,
                      or disclosure.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-premium-gold mb-6">
                      Last updated: {new Date().toLocaleDateString()}
                    </p>
                    <p>
                      Welcome to Raj's Event Management. By accessing or using
                      our website and services, you agree to be bound by these
                      Terms of Service.
                    </p>
                    <h4 className="text-premium-royal font-bold text-lg mt-8 mb-2">
                      Service Agreement
                    </h4>
                    <p>
                      All event planning and management services are subject to
                      a formal contract detailing specific deliverables,
                      timelines, and payment structures.
                    </p>
                    <h4 className="text-premium-royal font-bold text-lg mt-8 mb-2">
                      Deposits and Cancellations
                    </h4>
                    <p>
                      A non-refundable deposit is required to secure our
                      services for your date. Cancellation policies vary
                      depending on the proximity to the event date.
                    </p>
                    <h4 className="text-premium-royal font-bold text-lg mt-8 mb-2">
                      Liability
                    </h4>
                    <p>
                      While we strive for perfection, Raj's Event Management is
                      not liable for circumstances beyond our direct control,
                      including extreme weather or third-party vendor failures.
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
