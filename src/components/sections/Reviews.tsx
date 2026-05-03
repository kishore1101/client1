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
      style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #2a1800 100%)" }}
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

      <div className="relative max-w-5xl mx-auto px-6 text-center">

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
          <h2 className="font-headline text-3xl md:text-5xl text-[#111111] font-bold mb-5">
            What Our Customers Say
          </h2>
          <p className="text-white/55 text-base md:text-lg font-light italic">
            Rated 4.9 out of 5 stars by 400+ customers on Google.{" "}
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
        <div className="relative min-h-[220px] flex items-center justify-center mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute w-full px-2 md:px-12"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-7">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              <p className="font-headline text-xl md:text-3xl lg:text-4xl italic leading-relaxed mb-10 font-light text-white/90">
                "{current.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg shadow-xl font-body"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #D4AF37)",
                    color: "#111111"
                  }}
                >
                  {current.initials}
                </div>
                <div className="text-left">
                  <div className="font-bold font-headline text-lg text-[#111111]">
                    {current.author}
                  </div>
                  <div
                    className="text-xs font-semibold tracking-[0.2em] uppercase font-body"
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
        <div className="flex items-center justify-center gap-6 mt-8">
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
                className="h-2 rounded-full transition-all duration-300"
                style={{
                  width: idx === currentIndex ? "2rem" : "0.625rem",
                  background: idx === currentIndex ? "#D4AF37" : "rgba(255,255,255,0.25)"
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
