import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote: "The catering service was absolutely outstanding! The food was delicious, fresh, and beautifully presented. Every guest appreciated the taste and quality. They managed everything smoothly and on time.",
    author: "Hari Hara Suthan",
    role: "Google Reviewer",
    initials: "HS",
    rating: 5
  },
  {
    id: 2,
    quote: "Panneer tikka was excellent. Rasam rice and heart shaped idly with meen kolambu also too good. Service is nice.",
    author: "Lic Sunil",
    role: "Google Reviewer",
    initials: "LS",
    rating: 5
  },
  {
    id: 3,
    quote: "Wonderful service — Manikandan and team work just wow. Kudos!",
    author: "Aditya Prakash",
    role: "Google Reviewer",
    initials: "AP",
    rating: 5
  },
  {
    id: 4,
    quote: "Fabulous service and tasty food. On time delivery. It was a wonderful experience for our kitty party!",
    author: "Rangila Parvin",
    role: "Google Reviewer",
    initials: "RP",
    rating: 5
  },
  {
    id: 5,
    quote: "A group of polite people with hygiene-conscious service. The food was great and really awesome!",
    author: "Yuvaraj Arasu",
    role: "Google Reviewer",
    initials: "YA",
    rating: 5
  },
  {
    id: 6,
    quote: "Best catering service — all dishes are excellent and their service is good.",
    author: "Maha Lakshmi",
    role: "Google Reviewer",
    initials: "ML",
    rating: 5
  }
];

export function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const current = testimonials[currentIndex];

  return (
    <section
      id="reviews"
      className="py-20 md:py-32 scroll-mt-20 overflow-hidden relative"
      style={{ background: "linear-gradient(135deg, #ffffff 0%, #FAF9F6 100%)" }}
    >
      {/* Decorative gold glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(192,139,39,0.12) 0%, transparent 70%)"
        }}
      />

      {/* Gold top border */}
      <div
        className="absolute top-0 left-0 w-full h-1"
        style={{ background: "linear-gradient(90deg, #D4AF37, #D4AF37, #D4AF37)" }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <span className="section-label" style={{ color: "#D4AF37" }}>Testimonials</span>
          <div
            className="mx-auto mb-5"
            style={{
              width: "60px", height: "3px",
              background: "linear-gradient(90deg, #D4AF37, #D4AF37)",
              borderRadius: "99px"
            }}
          />
          <h2 className="font-headline text-2xl sm:text-3xl md:text-5xl text-[#111111] font-bold mb-5">
            What Our Customers Say
          </h2>
          <p className="text-[#666666] text-base md:text-lg font-light italic">
            Rated 4.9 out of 5 stars by 427+ customers on Google.{" "}
            <br className="hidden md:block" />
            Here's what they love about us:
          </p>
        </motion.div>

        {/* Large quote mark */}
        <Quote
          size={52}
          className="mx-auto mb-10 opacity-30"
          style={{ color: "#D4AF37", fill: "rgba(192,139,39,0.15)" }}
        />

        {/* Testimonial content */}
        <div className="relative min-h-[400px] sm:min-h-[300px] md:min-h-[220px] flex items-center justify-center mb-6 sm:mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full px-0 sm:px-2 md:px-12 relative"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-7">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              <p className="font-headline text-lg sm:text-xl md:text-3xl lg:text-4xl italic leading-relaxed mb-6 sm:mb-10 font-light text-[#333333]">
                "{current.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                <div
                  className="w-10 h-10 sm:w-14 sm:h-14 rounded-full flex items-center justify-center font-bold text-sm sm:text-lg shadow-xl font-body shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #D4AF37)",
                    color: "#111111"
                  }}
                >
                  {current.initials}
                </div>
                <div className="text-left">
                  <div className="font-bold font-headline text-sm sm:text-lg text-[#111111] leading-tight">
                    {current.author}
                  </div>
                  <div
                    className="text-[9px] sm:text-xs font-semibold tracking-[0.15em] sm:tracking-[0.2em] uppercase font-body mt-0.5"
                    style={{ color: "#D4AF37" }}
                  >
                    {current.role}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 mt-4 sm:mt-8">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full border border-[#111111]/20 text-[#666666] hover:text-[#111111] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all active:scale-95"
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className="h-1.5 w-1.5 rounded-full transition-all duration-300 block"
                style={{
                  width: idx === currentIndex ? "1rem" : "0.375rem",
                  background: idx === currentIndex ? "#D4AF37" : "rgba(17,17,17,0.15)"
                }}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-3 rounded-full border border-[#111111]/20 text-[#666666] hover:text-[#111111] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all active:scale-95"
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
