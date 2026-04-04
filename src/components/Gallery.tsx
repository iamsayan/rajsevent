import { useState } from "react";
import type { FC } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Maximize2, X } from "lucide-react";
import { cn } from "../hooks/utils";

const categories = ["All", "Wedding", "Corporate", "Reception", "Cultural"];

const initialImages = [
  {
    url: "images/03abd4d4-2539-4978-b9b2-a5e12f5116b3.jpg",
    category: "Wedding",
    title: "Royal Heritage Wedding",
  },
  {
    url: "images/10105915-77ea-44df-bb2c-514b8bf15430.jpg",
    category: "Reception",
    title: "Elegant Reception Gala",
  },
  {
    url: "images/111a47cd-1722-4303-af09-2a8951ccc6bf.jpg",
    category: "Corporate",
    title: "Product Launch Event",
  },
  {
    url: "images/33dc54d2-513d-4e48-a6b4-bcae8096f7c3.jpg",
    category: "Cultural",
    title: "Traditional Festival Decor",
  },
  {
    url: "images/39fbfcf2-4b2a-4499-90c8-cfb093244333.jpg",
    category: "Wedding",
    title: "Vibrant Mehendi Night",
  },
  {
    url: "images/3e335739-2dcc-42eb-aeba-d4b60c10a776.jpg",
    category: "Reception",
    title: "Luxury Social Dining",
  },
];

const moreImages = [
  {
    url: "images/68598374-2cae-46fa-8342-661e84ae0f6a.jpg",
    category: "Wedding",
    title: "Grand Palace Entry",
  },
  {
    url: "images/7e786fb6-0521-4f81-9383-4dad87593008.jpg",
    category: "Corporate",
    title: "Networking Night",
  },
  {
    url: "images/9ac3a007-8e96-4855-bc43-784ba1741251.jpg",
    category: "Cultural",
    title: "Temple Festivity",
  },
];

const Gallery: FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const allImages = [...initialImages, ...moreImages];
  const displayedImages = (showAll ? allImages : initialImages).filter(
    (img) => activeCategory === "All" || img.category === activeCategory,
  );

  return (
    <section
      id="gallery"
      className="py-16 md:py-24 lg:py-32 bg-white relative overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 md:mb-16 gap-6 md:gap-8">
          <div className="text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center md:justify-start space-x-2 mb-4"
            >
              <div className="w-8 h-[2px] bg-premium-gold" />
              <span className="text-premium-gold font-bold uppercase tracking-widest text-xs">
                Our Portfolio
              </span>
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-5xl lg:text-6xl text-premium-royal font-black font-display leading-tight"
            >
              Visual{" "}
              <span className="text-gold italic font-light">Storytelling</span>
            </motion.h3>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "md:px-8 px-4 md:py-3 py-2 rounded-full font-semibold transition-all duration-300 border-2 text-sm md:text-base",
                  activeCategory === cat
                    ? "bg-premium-gold border-premium-gold text-white shadow-premium"
                    : "border-premium-offwhite text-premium-charcoal/60 hover:border-premium-gold/30 hover:text-premium-gold",
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {displayedImages.map((image) => (
            <div
              key={image.url}
              className="group relative h-[350px] md:h-[450px] w-full overflow-hidden rounded-[2rem] cursor-pointer shadow-premium hover:shadow-premium-hover transition-all duration-500"
              onClick={() => setSelectedImage(image.url)}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-premium-royal-dark/90 via-premium-royal-dark/20 to-transparent opacity-100 lg:opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-10">
                <div className="flex items-center space-x-2 mb-4 translate-y-0 lg:translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="w-8 h-[1px] bg-premium-gold" />
                  <span className="text-premium-gold text-xs uppercase tracking-widest font-bold">
                    {image.category}
                  </span>
                </div>
                <h4 className="text-white text-xl md:text-3xl font-display font-black translate-y-0 lg:translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {image.title}
                </h4>
                <div className="absolute top-8 right-8 w-12 h-12 rounded-full glass flex items-center justify-center opacity-100 lg:opacity-0 group-hover:opacity-100 transition-all duration-500 rotate-0 lg:rotate-45 group-hover:rotate-0">
                  <Maximize2 size={24} className="text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {!showAll && activeCategory === "All" && (
          <div className="mt-12 md:mt-20 text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAll(true)}
              className="btn-premium group flex items-center space-x-3 mx-auto"
            >
              <span>Explore Full Portfolio</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-premium-royal-dark/95 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-10 right-10 text-white hover:text-premium-gold transition-colors">
              <X size={40} />
            </button>
            <motion.img
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              src={selectedImage}
              className="max-w-full max-h-[85vh] rounded-3xl shadow-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
