import type { FC } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

const Hero: FC = () => {
  return (
    <div className="relative min-h-screen pt-32 pb-16 lg:py-0 flex items-center overflow-hidden bg-premium-royal-dark">
      {/* Background with multiple layers */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 2 }}
          className="absolute inset-0"
        >
          <img
            src="images/946d2dbe-6963-410c-90ea-1c0beed2bcc0.jpg"
            alt="Premium Wedding"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Gradients and Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-premium-royal-dark via-premium-royal-dark/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-premium-royal-dark via-transparent to-transparent z-10" />

        {/* Animated Particles/Shapes */}
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] bg-premium-gold/10 rounded-full blur-[120px] z-0"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center space-x-3 mb-8"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-premium-royal bg-premium-gold/20 flex items-center justify-center"
                >
                  <Star
                    size={12}
                    className="text-premium-gold fill-premium-gold"
                  />
                </div>
              ))}
            </div>
            <span className="text-premium-gold font-sans font-semibold uppercase tracking-[0.3em] text-xs">
              West Bengal's Most Awarded Planners
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-8xl text-white font-display font-black leading-[1.1] mb-8"
          >
            Crafting <span className="text-gold italic">Grandeur</span> <br />
            For Your{" "}
            <span className="relative inline-block">
              Royal
              <motion.svg
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 1 }}
                viewBox="0 0 100 20"
                className="absolute -bottom-2 left-0 w-full h-4 text-premium-gold"
                fill="none"
              >
                <path
                  d="M0 10 Q 50 20 100 10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
              </motion.svg>
            </span>{" "}
            Moments
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base md:text-xl lg:text-2xl text-white/70 mb-12 leading-relaxed max-w-2xl font-light"
          >
            Raj's Event Management brings elite planning, bespoke designs, and
            West Bengal's rich aesthetic heritage to your most significant
            celebrations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-8 w-full sm:w-auto"
          >
            <a
              href="#contact"
              className="btn-premium group w-full sm:w-auto text-center px-12 py-5 flex items-center justify-center space-x-3"
            >
              <span>Begin Your Journey</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </a>

            <a
              href="#gallery"
              className="group flex items-center space-x-4 text-white hover:text-premium-gold transition-colors"
            >
              <div className="size-10 md:size-14 rounded-full border border-white/20 flex items-center justify-center group-hover:border-premium-gold transition-colors bg-white/5 backdrop-blur-sm">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 bg-premium-gold rounded-full"
                />
              </div>
              <span className="font-semibold tracking-widest uppercase text-sm">
                View Portfolio
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Hero Stats Floating */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-20 hidden xl:block z-30"
      >
        <div className="glass p-8 rounded-3xl border-white/10 max-w-[280px]">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-gold-gradient rounded-full flex items-center justify-center text-premium-royal-dark font-bold text-xl shadow-lg">
              99%
            </div>
            <p className="font-display font-bold text-lg leading-tight text-premium-gold">
              Client <br />
              Satisfaction
            </p>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            Leading the industry with 50+ perfectly executed grand events.
          </p>
        </div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center space-y-2 z-20"
      >
        <div className="w-[2px] h-12 bg-gradient-to-b from-premium-gold to-transparent" />
        <span className="text-white/40 text-[10px] uppercase tracking-[0.4em] font-black">
          Scroll
        </span>
      </motion.div>
    </div>
  );
};

export default Hero;
