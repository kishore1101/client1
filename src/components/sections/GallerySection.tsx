import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ZoomIn, ChevronLeft, ChevronRight, Images } from "lucide-react";

const galleryImages = [
  {
    src: "/GALERY/WhatsApp%20Image%202026-04-21%20at%208.55.15%20PM.jpeg",
    alt: "Traditional Feast Setup",
    caption: "Traditional Feast Setup",
    date: "April 2026",
  },
  {
    src: "/GALERY/WhatsApp%20Image%202026-04-21%20at%209.05.09%20PM%20(1).jpeg",
    alt: "Grand Buffet Presentation",
    caption: "Grand Buffet Presentation",
    date: "April 2026",
  },
  {
    src: "/GALERY/WhatsApp%20Image%202026-04-21%20at%209.05.09%20PM.jpeg",
    alt: "Signature Dishes Showcase",
    caption: "Signature Dishes Showcase",
    date: "April 2026",
  },
  {
    src: "/GALERY/WhatsApp%20Image%202026-04-21%20at%209.05.10%20PM.jpeg",
    alt: "Elite Catering Service",
    caption: "Elite Catering Service",
    date: "April 2026",
  },
  {
    src: "/GALERY/WhatsApp%20Image%202026-04-21%20at%209.06.47%20PM%20(1).jpeg",
    alt: "Wedding Banquet Detail",
    caption: "Wedding Banquet Detail",
    date: "April 2026",
  },
  {
    src: "/GALERY/WhatsApp%20Image%202026-04-21%20at%209.06.47%20PM.jpeg",
    alt: "Heritage Recipe Presentation",
    caption: "Heritage Recipe Presentation",
    date: "April 2026",
  },
  {
    src: "/GALERY/WhatsApp%20Image%202026-04-21%20at%209.06.48%20PM%20(1).jpeg",
    alt: "Festive Event Decor",
    caption: "Festive Event Decor",
    date: "April 2026",
  },
  {
    src: "/GALERY/WhatsApp%20Image%202026-04-21%20at%209.06.48%20PM%20(2).jpeg",
    alt: "Appetizer Selection",
    caption: "Appetizer Selection",
    date: "April 2026",
  },
  {
    src: "/GALERY/WhatsApp%20Image%202026-04-21%20at%209.06.48%20PM.jpeg",
    alt: "Grand Reception Gala",
    caption: "Grand Reception Gala",
    date: "April 2026",
  },
  {
    src: "/GALERY/WhatsApp%20Image%202026-04-21%20at%209.06.49%20PM%20(1).jpeg",
    alt: "Signature Sweet Selection",
    caption: "Signature Sweet Selection",
    date: "April 2026",
  },
  {
    src: "/GALERY/WhatsApp%20Image%202026-04-21%20at%209.06.49%20PM%20(2).jpeg",
    alt: "Traditional Main Course",
    caption: "Traditional Main Course",
    date: "April 2026",
  },
  {
    src: "/GALERY/WhatsApp%20Image%202026-04-21%20at%209.06.49%20PM%20(3).jpeg",
    alt: "Event Hospitality",
    caption: "Event Hospitality",
    date: "April 2026",
  },
  {
    src: "/GALERY/WhatsApp%20Image%202026-04-21%20at%209.06.49%20PM.jpeg",
    alt: "Culinary Excellence",
    caption: "Culinary Excellence",
    date: "April 2026",
  },
  {
    src: "/GALERY/WhatsApp%20Image%202026-04-21%20at%209.06.50%20PM.jpeg",
    alt: "Heritage Buffet Spread",
    caption: "Heritage Buffet Spread",
    date: "April 2026",
  },
  {
    src: "/a1.webp",
    alt: "Sri Ayyappa Catering – Grand Setup",
    caption: "Grand Event Setup",
    date: "Signature Event",
  },
  {
    src: "/2025-04-03.webp",
    alt: "Catering Event – April 2025",
    caption: "April 2025 Celebration",
    date: "April 2025",
  },
  {
    src: "/2025-02-17.webp",
    alt: "Wedding Catering – February 2025",
    caption: "Wedding Reception Spread",
    date: "February 2025",
  },
  {
    src: "/2025-02-17%20(1).webp",
    alt: "Event Feast – February 2025",
    caption: "Traditional Feast Setup",
    date: "February 2025",
  },
  {
    src: "/2025-01-28.webp",
    alt: "Catering Event – January 2025",
    caption: "Heritage Banquet",
    date: "January 2025",
  },
  {
    src: "/2024-12-20.webp",
    alt: "Grand Event – December 2024",
    caption: "December Grand Celebration",
    date: "December 2024",
  },
  {
    src: "/2024-12-20%20(1).webp",
    alt: "Festive Catering – December 2024",
    caption: "Festive Tamil Thali",
    date: "December 2024",
  },
  {
    src: "/2024-08-26.webp",
    alt: "Summer Event – August 2024",
    caption: "Summer Gathering",
    date: "August 2024",
  },
  {
    src: "/2024-02-29.webp",
    alt: "Wedding Feast – February 2024",
    caption: "Wedding Feast",
    date: "February 2024",
  },
  {
    src: "/2022-03-10.webp",
    alt: "Heritage Catering – March 2022",
    caption: "Heritage Roots – First Event",
    date: "March 2022",
  },
];

const swipeConfidenceThreshold = 1000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleNext = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (selectedIndex !== null) {
        setSelectedIndex((selectedIndex + 1) % galleryImages.length);
      }
    },
    [selectedIndex]
  );

  const handlePrev = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (selectedIndex !== null) {
        setSelectedIndex(
          (selectedIndex - 1 + galleryImages.length) % galleryImages.length
        );
      }
    },
    [selectedIndex]
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") setSelectedIndex(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, handleNext, handlePrev]);

  // Lock body scroll on lightbox
  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedIndex]);

  return (
    <section
      className="min-h-screen py-8 md:py-16"
      style={{ background: "#f8f4ee" }}
    >
      {/* Page Hero Header */}
      <div className="relative overflow-hidden mb-12 md:mb-16">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, #D4AF37 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6 md:px-8 pt-6 md:pt-10 pb-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-5"
            style={{ background: "rgba(192,139,39,0.1)", border: "1px solid rgba(192,139,39,0.25)", color: "#D4AF37" }}
          >
            <Images size={14} />
            Visual Diary
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-headline text-2xl sm:text-3xl sm:text-4xl md:text-6xl font-bold mb-4"
            style={{ color: "#111111" }}
          >
            Food & Event Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg max-w-xl mx-auto font-light"
            style={{ color: "#555" }}
          >
            A glimpse into our decades of delivering authentic South Indian
            culinary excellence across weddings, functions &amp; celebrations.
          </motion.p>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center justify-center gap-8 mt-8 flex-wrap"
          >
            {[
              { value: "10+", label: "Events Captured" },
              { value: "2022", label: "Est. Year" },
              { value: "100%", label: "Pure Veg" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-2xl md:text-3xl font-bold font-headline"
                  style={{ color: "#D4AF37" }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-xs uppercase tracking-widest mt-1"
                  style={{ color: "#555" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-8">
        <div
          className="grid gap-4 md:gap-5"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(min(260px, 100%), 1fr))",
          }}
        >
          {galleryImages.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.07, duration: 0.5 }}
              onClick={() => setSelectedIndex(idx)}
              className="group relative cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-2xl"
              style={{
                aspectRatio: "4 / 3",
                background: "#e8dfc8",
                transition: "box-shadow 0.3s ease, transform 0.3s ease",
              }}
              whileHover={{ y: -4 }}
            >
              {/* Image */}
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover"
                style={{ transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)" }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLImageElement).style.transform =
                    "scale(1.08)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLImageElement).style.transform = "scale(1)")
                }
              />

              {/* Hover Overlay */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(26,26,26,0.2) 0%, rgba(26,26,26,0.88) 100%)",
                  transition: "opacity 0.35s ease",
                }}
              >
                <ZoomIn className="text-[#111111] w-9 h-9 mb-3 drop-shadow-lg" />
                <p className="text-[#111111] font-semibold text-sm text-center px-4 font-headline drop-shadow-lg">
                  {img.caption}
                </p>
                <span
                  className="text-xs mt-1 px-3 py-0.5 rounded-full font-medium"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    color: "rgba(255,255,255,0.85)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  {img.date}
                </span>
              </div>

              {/* Index badge */}
              <div
                className="absolute top-3 left-3 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100"
                style={{
                  background: "rgba(192,139,39,0.9)",
                  color: "#111111",
                  backdropFilter: "blur(4px)",
                  transition: "opacity 0.3s ease",
                }}
              >
                {idx + 1}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-14 mb-4"
        >
          <p
            className="text-base font-light mb-4"
            style={{ color: "#555" }}
          >
            Each photo tells a story of tradition, love, and culinary artistry.
          </p>
          <a
            href="https://wa.me/919566010302"
            target="_blank"
            rel="noreferrer"
            className="btn-gold"
          >
            Book Your Event
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIndex(null)}
              className="absolute inset-0"
              style={{ background: "rgba(10,0,0,0.97)" }}
            />

            {/* Prev Button — Desktop */}
            <button
              onClick={handlePrev}
              className="hidden md:flex absolute left-6 z-20 rounded-full p-4 text-[#111111] items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                backdropFilter: "blur(8px)",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(139,26,26,0.6)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255,255,255,0.08)")
              }
            >
              <ChevronLeft size={30} />
            </button>

            {/* Lightbox Image Container */}
            <div className="relative w-full max-w-5xl max-h-[90vh] flex flex-col items-center justify-center z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedIndex}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  className="relative w-full flex items-center justify-center"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.8}
                  onDragEnd={(_e, { offset, velocity }) => {
                    const swipe = swipePower(offset.x, velocity.x);
                    if (swipe < -swipeConfidenceThreshold || offset.x < -50) {
                      handleNext();
                    } else if (
                      swipe > swipeConfidenceThreshold ||
                      offset.x > 50
                    ) {
                      handlePrev();
                    }
                  }}
                >
                  <img
                    src={galleryImages[selectedIndex].src}
                    alt={galleryImages[selectedIndex].alt}
                    className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl cursor-grab active:cursor-grabbing select-none"
                    draggable={false}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Caption */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 text-center"
              >
                <p className="text-[#111111] font-semibold text-base font-headline">
                  {galleryImages[selectedIndex].caption}
                </p>
                <p className="text-white/50 text-sm mt-1">
                  {galleryImages[selectedIndex].date} &nbsp;·&nbsp; Photo{" "}
                  {selectedIndex + 1} of {galleryImages.length}
                </p>
              </motion.div>

              {/* Mobile Dot Indicators */}
              <div className="flex justify-center gap-2 mt-5 md:hidden">
                {galleryImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedIndex(idx)}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: idx === selectedIndex ? 24 : 6,
                      height: 6,
                      background:
                        idx === selectedIndex
                          ? "#D4AF37"
                          : "rgba(255,255,255,0.3)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Next Button — Desktop */}
            <button
              onClick={handleNext}
              className="hidden md:flex absolute right-6 z-20 rounded-full p-4 text-[#111111] items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                backdropFilter: "blur(8px)",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(139,26,26,0.6)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255,255,255,0.08)")
              }
            >
              <ChevronRight size={30} />
            </button>

            {/* Close Button */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-4 right-4 z-30 rounded-full p-3 text-[#111111]"
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)",
                backdropFilter: "blur(8px)",
              }}
            >
              <X size={22} />
            </button>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
