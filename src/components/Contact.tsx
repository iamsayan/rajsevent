import { useState } from "react";
import type { FC, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const Contact: FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.target as HTMLFormElement;

    const name =
      (document.getElementById("name") as HTMLInputElement)?.value || "";
    const email =
      (document.getElementById("email") as HTMLInputElement)?.value || "";
    const phone =
      (document.getElementById("phone") as HTMLInputElement)?.value || "";
    const event =
      (document.getElementById("event") as HTMLSelectElement)?.value || "";
    const message =
      (document.getElementById("message") as HTMLTextAreaElement)?.value || "";

    const text = `Hi Raj's Event Management! I would like to inquire about an event.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nEvent Type: ${event}\n\nMessage:\n${message}`;

    const encodedText = encodeURIComponent(text);
    const whatsappNumber = "919051300020";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    try {
      const newWindow = window.open(whatsappUrl, "_blank");
      if (
        !newWindow ||
        newWindow.closed ||
        typeof newWindow.closed === "undefined"
      ) {
        throw new Error("Popup blocked");
      }
    } catch {
      const mailtoUrl = `mailto:hello@rajsevents.com?subject=New Event Inquiry - ${encodeURIComponent(name)}&body=${encodedText}`;
      window.location.href = mailtoUrl;
    }

    setIsSubmitting(false);
    setIsSuccess(true);

    setTimeout(() => {
      setIsSuccess(false);
      form.reset();
    }, 5000);
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-24 lg:py-32 bg-premium-offwhite relative overflow-hidden"
    >
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-premium-gold/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-premium-royal/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-2 mb-4"
          >
            <div className="w-8 h-[2px] bg-premium-gold" />
            <span className="text-premium-gold font-bold uppercase tracking-widest text-xs">
              Reach Out To Us
            </span>
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl lg:text-6xl text-premium-royal font-black font-display leading-tight"
          >
            Let's Plan Your <br />
            <span className="text-gold italic font-light">
              Next Masterpiece
            </span>
          </motion.h3>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Contact Info Corner */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/3 space-y-8 lg:space-y-12"
          >
            <div>
              <h4 className="text-2xl md:text-3xl font-display font-bold text-premium-royal mb-6">
                Get In Touch
              </h4>
              <p className="text-premium-charcoal/60 leading-relaxed text-base md:text-lg mb-6 md:mb-8">
                Ready to turn your vision into an unforgettable reality? We’re
                here to listen, plan, and execute to perfection.
              </p>
            </div>

            <div className="space-y-6 md:space-y-8">
              <div className="flex items-start space-x-5 group">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-premium flex items-center justify-center text-premium-gold group-hover:bg-premium-gold group-hover:text-white transition-all duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-premium-royal mb-1">
                    Our Office
                  </h5>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=22.86754922216277,88.36153286000606"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-premium-charcoal/60 group-hover:text-premium-charcoal transition-colors hover:underline flex items-center"
                  >
                    Nanda Ghosh Lane, Chandannagar{" "}
                    <ArrowUpRight
                      size={14}
                      className="ml-1 text-premium-gold"
                    />
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-5 group">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-premium flex items-center justify-center text-premium-gold group-hover:bg-premium-gold group-hover:text-white transition-all duration-300">
                  <Phone size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-premium-royal mb-1">Call Us</h5>
                  <a
                    href="tel:+919051300020"
                    className="text-premium-charcoal/60 group-hover:text-premium-charcoal transition-colors hover:underline"
                  >
                    +91 90513 00020
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-5 group">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-premium flex items-center justify-center text-premium-gold group-hover:bg-premium-gold group-hover:text-white transition-all duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-premium-royal mb-1">
                    Email Us
                  </h5>
                  <a
                    href="mailto:hello@rajsevents.com"
                    className="text-premium-charcoal/60 group-hover:text-premium-charcoal transition-colors hover:underline"
                  >
                    hello@rajsevents.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-2/3"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white p-6 md:p-10 lg:p-14 rounded-[2rem] md:rounded-[3rem] shadow-premium hover:shadow-premium-hover transition-all duration-500 border border-transparent hover:border-premium-gold/20 relative"
            >
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute inset-0 bg-white/95 backdrop-blur-sm z-20 rounded-[3rem] flex flex-col items-center justify-center text-center p-10"
                  >
                    <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h4 className="text-3xl font-display font-bold text-premium-royal mb-4">
                      Message Sent!
                    </h4>
                    <p className="text-premium-charcoal/60 text-lg max-w-sm">
                      Thank you for reaching out. Our team will get back to you
                      shortly to start planning your perfect event.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-6 md:mb-8">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-premium-charcoal font-bold text-sm tracking-widest uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="John Doe"
                    className="w-full bg-premium-offwhite border-none rounded-xl md:rounded-2xl px-4 py-3 md:px-6 md:py-4 outline-none focus:ring-2 focus:ring-premium-gold/50 transition-all font-medium text-premium-royal placeholder-premium-charcoal/30"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-premium-charcoal font-bold text-sm tracking-widest uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="john@example.com"
                    className="w-full bg-premium-offwhite border-none rounded-xl md:rounded-2xl px-4 py-3 md:px-6 md:py-4 outline-none focus:ring-2 focus:ring-premium-gold/50 transition-all font-medium text-premium-royal placeholder-premium-charcoal/30"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="phone"
                    className="text-premium-charcoal font-bold text-sm tracking-widest uppercase"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    placeholder="+91 98765 43210"
                    className="w-full bg-premium-offwhite border-none rounded-xl md:rounded-2xl px-4 py-3 md:px-6 md:py-4 outline-none focus:ring-2 focus:ring-premium-gold/50 transition-all font-medium text-premium-royal placeholder-premium-charcoal/30"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="event"
                    className="text-premium-charcoal font-bold text-sm tracking-widest uppercase"
                  >
                    Event Type
                  </label>
                  <select
                    id="event"
                    defaultValue=""
                    required
                    className="w-full bg-premium-offwhite border-none rounded-xl md:rounded-2xl px-4 py-3 md:px-6 md:py-4 outline-none focus:ring-2 focus:ring-premium-gold/50 transition-all font-medium text-premium-charcoal appearance-none cursor-pointer"
                  >
                    <option value="" disabled>
                      Select an event type
                    </option>
                    <option value="wedding">Wedding & Reception</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="cultural">Cultural Festival</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2 mb-6 md:mb-10">
                <label
                  htmlFor="message"
                  className="text-premium-charcoal font-bold text-sm tracking-widest uppercase"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  placeholder="Tell us about your perfect event..."
                  className="w-full bg-premium-offwhite border-none rounded-2xl md:rounded-3xl px-4 py-3 md:px-6 md:py-5 outline-none focus:ring-2 focus:ring-premium-gold/50 transition-all font-medium text-premium-royal resize-none placeholder-premium-charcoal/30"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-premium w-full group flex items-center justify-center space-x-3 text-base md:text-lg py-4 md:py-5 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                {!isSubmitting && (
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
