import type { FC } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Home: FC = () => {
  return (
    <main className="min-h-screen bg-premium-offwhite">
      <Navbar />
      <Hero />
      <Services />
      <Gallery />

      {/* About Section */}
      <section
        id="about"
        className="section-padding bg-premium-royal relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-1/2 h-full bg-premium-gold/5 -skew-x-12 transform translate-x-1/2" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-[2px] bg-premium-gold" />
                <span className="text-premium-gold font-bold uppercase tracking-widest text-xs">
                  Our Heritage
                </span>
              </div>
              <h3 className="text-2xl md:text-5xl lg:text-6xl mb-8 leading-tight text-white font-display font-black">
                Crafting Memories That <br />
                <span className="text-gold italic font-light">
                  Last A Lifetime
                </span>
              </h3>
              <p className="text-white/70 text-sm md:text-lg mb-12 leading-relaxed max-w-xl">
                At Raj's Event Management, we bring over a decade of deep-rooted
                experience in West Bengal's event industry. We masterfully blend
                local traditions with global standards of luxury to ensure every
                detail reflects your vision.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-10 mb-12">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-premium-gold text-xl md:text-3xl font-bold font-display">
                    2+
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">Years</p>
                    <p className="text-white/40 uppercase tracking-widest text-[10px]">
                      Of Experience
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-premium-gold text-xl md:text-3xl font-bold font-display">
                    50
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">Events</p>
                    <p className="text-white/40 uppercase tracking-widest text-[10px]">
                      Grand Successes
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl z-10 lg:aspect-[6/7] w-full">
                <img
                  src="images/9b654c79-a596-4cc3-9cc9-b06f4046d282.jpg"
                  alt="Our Team"
                  className="w-full h-full object-cover transition-all duration-700"
                />
              </div>
              {/* Floating Decorative Elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-10 -right-10 w-40 h-40 bg-gold-gradient rounded-full mix-blend-overlay opacity-30 blur-2xl"
              />
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-premium-royal-light rounded-full opacity-20 blur-3xl" />

              {/* Floating Review Card */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-8 left-0 right-0 mx-auto md:top-1/2 md:bottom-auto md:-left-10 md:right-auto md:mx-0 glass p-4 md:p-6 rounded-2xl border-white/20 z-20 w-[85%] sm:w-[70%] md:w-auto md:max-w-[200px]"
              >
                <div className="flex space-x-1 mb-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      size={12}
                      className="text-premium-gold fill-premium-gold"
                    />
                  ))}
                </div>
                <p className="text-white text-xs italic leading-relaxed">
                  "Simply the best in West Bengal. Their attention to every
                  cultural nuance is unmatched."
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-premium-offwhite relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-[2px] bg-premium-gold" />
              <span className="text-premium-gold font-bold uppercase tracking-widest text-xs">
                Testimonials
              </span>
            </div>
            <h3 className="text-2xl md:text-5xl lg:text-6xl text-premium-royal font-black font-display mb-20 leading-tight">
              Words From Our <br />
              <span className="text-gold italic font-light">
                Cherished Clients
              </span>
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
            {[
              {
                id: 1,
                image: "images/ab2326eb-f646-435a-8435-191e4610eb79.jpg",
                name: "Neel Bhattacharyya",
                location: "Chandannagar, India",
                text: "The most professional team I've ever worked with. They turned my daughter's wedding into a royal fairy tale. Absolutely stunning attention to detail.",
              },
              {
                id: 2,
                image: "images/ae27f32e-30bf-4d1c-8937-188ff1829e70.jpg",
                name: "Arijit Majhi",
                location: "Chandannagar, India",
                text: "Exceptional service from start to finish. Our corporate gala was executed flawlessly, leaving a lasting impression on our international clients.",
              },
              {
                id: 3,
                image: "images/39e59a10-c996-4546-b590-242d28809b31.jpg",
                name: "A. Chatterjee",
                location: "Durgapur, India",
                text: "Raj's Event Management truly understands West Bengal's heritage. The decor and catering for our cultural festival were simply breathtaking.",
              },
            ].map((client, index) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-premium hover:shadow-premium-hover transition-all duration-500 relative group"
              >
                <div className="absolute -top-6 left-12 w-12 h-12 bg-gold-gradient rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                  <Quote className="text-premium-royal-dark w-6 h-6" />
                </div>
                <div className="flex space-x-1 mb-8">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={16}
                      className="text-premium-gold fill-premium-gold"
                    />
                  ))}
                </div>
                <p className="mb-10 text-premium-charcoal/70 text-sm md:text-lg italic leading-relaxed text-left">
                  "{client.text}"
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-premium-offwhite rounded-full overflow-hidden border-2 border-premium-gold/20 p-1">
                    <img
                      src={client.image}
                      alt={client.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <p className="font-display font-bold text-premium-royal text-sm md:text-lg">
                      {client.name}
                    </p>
                    <p className="text-[10px] text-premium-gold uppercase tracking-[0.25em] font-black">
                      {client.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  );
};

export default Home;
