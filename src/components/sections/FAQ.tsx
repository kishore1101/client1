import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What types of events does Sri Ayyappa Catering Service cater to in Chennai?",
    a: "Sri Ayyappa Catering Service provides comprehensive catering solutions for all types of special occasions across Chennai. We specialize in wedding catering, birthday parties, corporate event catering, kitty parties, engagements, religious ceremonies, and private family gatherings. Our professional team customizes every menu and service level to align perfectly with your event theme and guest count.",
  },
  {
    q: "Are your pure vegetarian catering services available in all areas of Chennai?",
    a: "Yes, our expert catering services are available throughout all neighborhoods in Chennai. We frequently serve clients in Sowcarpet, George Town, Mint Street, Park Town, T. Nagar, Anna Nagar, Velachery, Chromepet, and OMR. We are available 24/7 and are equipped to provide seamless catering at any venue of your choice.",
  },
  {
    q: "Can you accommodate specific dietary requirements like Jain or Diabetic-friendly food?",
    a: "Absolutely. As a premier 100% pure vegetarian catering service, we take pride in our ability to customize menus for specific dietary needs. Our expert chefs are experienced in preparing Jain meals (without onion and garlic), diabetic-friendly dishes with low sugar and salt, and allergen-aware options to ensure every guest enjoys a safe and delicious meal.",
  },
  {
    q: "How far in advance should I book my wedding or event catering?",
    a: "To ensure the highest quality of planning and ingredient sourcing, we recommend booking Sri Ayyappa Catering Service at least 2–4 weeks in advance for most events. For large-scale weddings or peak season dates, booking 1–3 months ahead is ideal. However, we understand that needs can arise suddenly, so we do accept last-minute bookings based on our current availability.",
  },
  {
    q: "What is the typical guest capacity for your catering services?",
    a: "We are equipped to handle events of any scale. While our standard packages are optimized for 50 or more guests, we regularly manage grand celebrations with over 1,000+ attendees. Our service team is trained to maintain high standards of efficiency and quality regardless of the guest count.",
  },
  {
    q: "Do you provide full setup, serving equipment, and cleanup services?",
    a: "Yes, we offer a completely stress-free catering experience. Our service includes the full setup of food counters and interactive live stations, all necessary serving equipment, utensils, and a professional serving staff. We also handle the entire cleanup process after the event, leaving your venue in pristine condition.",
  },
];

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 md:py-32 scroll-mt-20 overflow-hidden"
      style={{ background: "#f8f4ee" }}
    >
      <div className="max-w-4xl mx-auto px-6 md:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="section-label">Have Questions?</span>
          <div className="section-divider" />
          <h2 className="font-headline text-3xl md:text-5xl text-[#111111] font-bold">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-[#666666] text-base md:text-lg font-light max-w-xl mx-auto leading-relaxed">
            Everything you need to know about Sri Ayyappa Catering Service — answered.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07 }}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between px-7 py-5 rounded-xl text-left font-semibold font-headline text-base md:text-[1.05rem] transition-all duration-300"
                  style={{
                    background: isOpen
                      ? "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)"
                      : "#ffffff",
                    color: isOpen ? "#ffffff" : "#111111",
                    border: isOpen
                      ? "none"
                      : "1.5px solid rgba(192,139,39,0.2)",
                    boxShadow: isOpen
                      ? "0 8px 24px rgba(0,0,0,0.18)"
                      : "0 2px 8px rgba(0,0,0,0.04)",
                  }}
                >
                  <span className="pr-6 leading-snug">{faq.q}</span>
                  <span
                    className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                    style={{
                      background: isOpen
                        ? "rgba(255,255,255,0.12)"
                        : "rgba(192,139,39,0.1)",
                      color: isOpen ? "#fff" : "#D4AF37",
                    }}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div
                        className="px-7 py-6 text-[#666666] text-sm md:text-base font-light leading-relaxed rounded-b-xl"
                        style={{
                          background: "#fff",
                          borderLeft: "1.5px solid rgba(192,139,39,0.2)",
                          borderRight: "1.5px solid rgba(192,139,39,0.2)",
                          borderBottom: "1.5px solid rgba(192,139,39,0.2)",
                          marginTop: "-4px",
                        }}
                      >
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-[#666666] text-sm font-light mb-4">
            Still have questions? We're available 24/7.
          </p>
          <a href="tel:+919566010302" className="btn-gold text-sm">
            Call Us Now — +91 95660 10302
          </a>
        </motion.div>
      </div>
    </section>
  );
}
