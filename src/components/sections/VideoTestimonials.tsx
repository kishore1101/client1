import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Play, Volume2, VolumeX } from "lucide-react";

const testimonials = [
  { id: 1, src: "/GALERY/video1.mp4", name: "Satisfied Customer 1" },
  { id: 2, src: "/GALERY/video2.mp4", name: "Satisfied Customer 2" },
  { id: 3, src: "/GALERY/video3.mp4", name: "Satisfied Customer 3" },
  { id: 4, src: "/GALERY/video4.mp4", name: "Satisfied Customer 4" },
  { id: 5, src: "/GALERY/video5.mp4", name: "Satisfied Customer 5" },
];

export function VideoTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const nextVideo = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevVideo = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch((err) => console.log("Autoplay prevented:", err));
    }
  }, [currentIndex]);

  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-[#D4AF37]/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-[#49000a]/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label"
          >
            Testimonials
          </motion.span>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="section-divider mx-auto"
          />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-headline text-3xl sm:text-4xl md:text-5xl text-[#111111] font-bold mb-6"
          >
            Client Testimonials
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#666666] text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-light"
          >
            Hear what our happy customers say about Ayyappa Catering Service.
          </motion.p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-4 md:gap-12 relative">
            {/* Previous Video (Desktop) */}
            <div className="hidden lg:block w-48 aspect-[9/16] relative rounded-2xl overflow-hidden opacity-40 scale-90 blur-[1px] transition-all duration-500 border border-[#D4AF37]/10">
              <video
                src={testimonials[(currentIndex - 1 + testimonials.length) % testimonials.length].src}
                className="w-full h-full object-cover"
                muted
                playsInline
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* Main Video Wrapper */}
            <div className="relative w-full max-w-sm aspect-[9/16] rounded-[2rem] overflow-hidden shadow-2xl bg-black border-4 border-[#D4AF37]/20 z-10 transition-all duration-500">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="w-full h-full relative"
                >
                  <video
                    ref={videoRef}
                    src={testimonials[currentIndex].src}
                    className="w-full h-full object-cover"
                    onEnded={nextVideo}
                    playsInline
                    muted={isMuted}
                    autoPlay
                  />

                  {/* Gradient Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  {/* Video Controls Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-between p-6 pointer-events-none">
                    <div className="flex justify-between items-start">
                      <div className="p-2 rounded-lg bg-black/40 backdrop-blur-md border border-white/10">
                        <Quote size={24} className="text-[#D4AF37] opacity-80" fill="currentColor" />
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsMuted(!isMuted);
                        }}
                        className="pointer-events-auto p-3 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-black/60 transition-all border border-white/10"
                      >
                        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                      </button>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="text-white">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-6 h-[1px] bg-[#D4AF37]" />
                          <span className="text-[#D4AF37] font-bold tracking-widest text-[10px] uppercase">Verified Review</span>
                        </div>
                        <h3 className="text-xl font-headline font-bold">Customer Experience</h3>
                        <p className="text-white/90 text-sm font-light italic">"Exceptional taste and professional service."</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Next Video (Desktop) */}
            <div className="hidden lg:block w-48 aspect-[9/16] relative rounded-2xl overflow-hidden opacity-40 scale-90 blur-[1px] transition-all duration-500 border border-[#D4AF37]/10">
              <video
                src={testimonials[(currentIndex + 1) % testimonials.length].src}
                className="w-full h-full object-cover"
                muted
                playsInline
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* Desktop Navigation Arrows (Floating) */}
            <div className="hidden lg:flex absolute left-4 xl:left-12 items-center h-full pointer-events-none">
              <button
                onClick={prevVideo}
                className="pointer-events-auto p-5 rounded-full bg-white shadow-2xl text-[#111111] hover:bg-[#D4AF37] hover:text-white transition-all duration-300 group/btn border border-[#D4AF37]/20"
              >
                <ChevronLeft size={28} className="group-hover/btn:-translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="hidden lg:flex absolute right-4 xl:right-12 items-center h-full pointer-events-none">
              <button
                onClick={nextVideo}
                className="pointer-events-auto p-5 rounded-full bg-white shadow-2xl text-[#111111] hover:bg-[#D4AF37] hover:text-white transition-all duration-300 group/btn border border-[#D4AF37]/20"
              >
                <ChevronRight size={28} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="flex sm:hidden justify-center gap-6 mt-8">
            <button
              onClick={prevVideo}
              className="p-4 rounded-full bg-surface-container text-primary border border-primary/10 shadow-sm"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextVideo}
              className="p-4 rounded-full bg-primary text-on-primary shadow-lg"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Indicator Dots */}
          <div className="flex justify-center gap-3 mt-10 md:mt-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all duration-500 rounded-full ${index === currentIndex
                    ? "bg-[#D4AF37] w-12 h-2.5"
                    : "bg-[#D4AF37]/20 w-2.5 h-2.5 hover:bg-[#D4AF37]/40"
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Brand Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-surface-container-high border border-primary/5 shadow-inner">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-surface-container-low" />
              ))}
            </div>
            <p className="text-sm font-medium text-on-surface-variant">
              Joined by <span className="text-[#D4AF37] font-bold">500+</span> happy families across Chennai
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}