import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "1. What types of events does Sri Ayyappa Catering Service cater to?",
    a: "Sri Ayyappa Catering Service offers catering for a wide range of events including weddings, birthday parties, corporate functions, kitty parties, engagements, religious ceremonies, and private family gatherings. No matter the size or style of your event, our team customises the menu and service to meet your exact needs.",
  },
  {
    q: "2. Are your catering services available throughout Chennai?",
    a: "Yes! We serve clients across all neighbourhoods in Chennai including Sowcarpet, George Town, Mint Street, Park Town, T. Nagar, Anna Nagar, Velachery, Chromepet, and beyond. We are available 24/7 and happy to travel to your venue.",
  },
  {
    q: "3. Can you accommodate special dietary needs or preferences?",
    a: "Absolutely. We offer 100% pure vegetarian menus. Our chefs can customise the menu to suit specific dietary requirements, cultural preferences, or regional tastes including Jain, diabetic-friendly, and allergen-aware options.",
  },
  {
    q: "4. How far in advance should I book your catering services?",
    a: "We recommend booking at least 2–4 weeks before your event to ensure availability and sufficient time for menu planning. For large weddings or peak season events, booking 1–3 months in advance is ideal. However, we also accept last-minute bookings subject to availability.",
  },
  {
    q: "5. What is the minimum guest count for your catering service?",
    a: "We cater to events of all sizes. While our packages are designed for a minimum of 50 guests, we are happy to discuss arrangements for smaller gatherings. Our capacity extends to 1,000+ guests with seamless service and management.",
  },
  {
    q: "6. Do you provide catering equipment and setup?",
    a: "Yes. We handle complete setup including food counters, serving stations, utensils, and cleanup after the event. Our professional team arrives well in advance to ensure everything is arranged perfectly before your guests arrive.",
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
