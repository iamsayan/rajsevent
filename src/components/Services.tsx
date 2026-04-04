import type { FC } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Briefcase,
  Music,
  Utensils,
  Camera,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    title: "Royal Weddings",
    description:
      "Orchestrating grand celebrations that honor tradition while embracing luxury and contemporary elegance.",
    icon: <Heart className="w-8 h-8" />,
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    title: "Corporate Galas",
    description:
      "Elevating your brand with sophisticated planning and flawless execution for high-stakes corporate events.",
    icon: <Briefcase className="w-8 h-8" />,
    color: "from-blue-500/20 to-indigo-500/20",
  },
  {
    title: "Cultural Festivals",
    description:
      "Bringing West Bengal's rich heritage to life with vibrant designs and authentic cultural experiences.",
    icon: <Music className="w-8 h-8" />,
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    title: "Elite Catering",
    description:
      "A culinary journey featuring authentic Bengali flavors and global cuisines presented with artistic flair.",
    icon: <Utensils className="w-8 h-8" />,
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    title: "Moments & Media",
    description:
      "Capturing every ephemeral moment with state-of-the-art photography and cinematic storytelling.",
    icon: <Camera className="w-8 h-8" />,
    color: "from-purple-500/20 to-fuchsia-500/20",
  },
  {
    title: "Bespoke Decor",
    description:
      "Transforming venues into dreamscapes with custom installations and artisanal craftsmanship.",
    icon: <Sparkles className="w-8 h-8" />,
    color: "from-amber-500/20 to-yellow-500/20",
  },
];

const Services: FC = () => {
  return (
    <section
      id="services"
      className="py-16 md:py-24 lg:py-32 bg-premium-offwhite relative overflow-hidden"
    >
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-premium-gold/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-premium-royal/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 gap-6 md:gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center space-x-2 mb-4"
            >
              <div className="w-8 h-[2px] bg-premium-gold" />
              <span className="text-premium-gold font-bold uppercase tracking-widest text-xs">
                Exquisite Services
              </span>
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-5xl lg:text-6xl text-premium-royal font-black font-display leading-tight"
            >
              Tailored Excellence For <br />
              <span className="text-gold italic font-light">
                Every Celebration
              </span>
            </motion.h3>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm md:text-lg text-premium-charcoal/60 max-w-sm md:text-right"
          >
            From intimate gatherings to massive grand galas, we provide
            end-to-end solutions that exceed expectations.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.a
              href="#contact"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative p-8 md:p-10 bg-white rounded-[2.5rem] shadow-premium hover:shadow-premium-hover transition-all duration-500 border border-transparent hover:border-premium-gold/30 block overflow-hidden"
            >
              {/* Giant Background Number Watermark */}
              <div className="absolute -top-6 -right-4 font-display font-black text-9xl text-premium-charcoal/[0.03] group-hover:text-premium-gold/[0.05] transition-colors duration-500 pointer-events-none select-none">
                0{index + 1}
              </div>

              {/* Card Accent */}
              <div
                className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} rounded-bl-[5rem] opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out`}
              />

              <div className="relative z-10 h-full flex flex-col">
                <div className="w-16 h-16 bg-premium-offwhite rounded-2xl flex items-center justify-center text-premium-gold mb-8 group-hover:bg-premium-gold group-hover:text-white group-hover:scale-110 transition-all duration-500 shadow-inner-light group-hover:shadow-premium-gold/20">
                  {service.icon}
                </div>
                <h4 className="text-xl md:text-2xl font-display font-bold text-premium-royal mb-4 group-hover:text-premium-gold transition-colors duration-300">
                  {service.title}
                </h4>
                <p className="text-premium-charcoal/60 leading-relaxed group-hover:text-premium-charcoal/80 transition-colors duration-300 flex-grow">
                  {service.description}
                </p>

                <div className="mt-8 pt-6 border-t border-premium-charcoal/5 flex items-center justify-between opacity-80 md:opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-0 md:translate-y-4 group-hover:translate-y-0">
                  <span className="text-premium-gold font-bold text-xs tracking-widest uppercase">
                    Explore Details
                  </span>
                  <div className="w-10 h-10 rounded-full bg-premium-offwhite group-hover:bg-premium-gold text-premium-gold group-hover:text-white flex items-center justify-center transition-colors shadow-sm">
                    <ChevronRight size={18} />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
