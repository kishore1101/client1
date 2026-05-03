import { motion } from "motion/react";
import { Phone } from "lucide-react";

export function VideoSection() {
  return (
    <section className="relative w-full h-[60vh] md:h-[75vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      {/* Background video */}
      <div className="absolute inset-0 z-0 bg-[#ffffff]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-45"
          poster="https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2000&auto=format&fit=crop"
        >
          <source src="https://cdn.pixabay.com/video/2016/08/22/4762-178873733_large.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay with slight warm tint */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(20,10,0,0.55), rgba(10,5,0,0.7))"
          }}
        />
        {/* Gold vignette sides */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)"
          }}
        />
      </div>

      {/* Gold accent top border */}
      <div
        className="absolute top-0 left-0 w-full h-1 z-10"
        style={{ background: "linear-gradient(90deg, #D4AF37, #D4AF37, #D4AF37)" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span
            className="text-xs font-semibold uppercase tracking-[0.3em] mb-5 block font-body"
            style={{ color: "#D4AF37" }}
          >
            Premium Experience
          </span>

          <h2
            className="font-headline text-4xl md:text-6xl text-[#111111] font-bold leading-tight mb-6 drop-shadow-2xl"
            style={{ textShadow: "0 4px 24px rgba(0,0,0,0.5)" }}
          >
            Experience Our<br />
            <span style={{ color: "#D4AF37" }}>Quality &amp; Service</span>
          </h2>

          <p className="text-white/70 text-base md:text-xl font-light mb-10 max-w-xl mx-auto leading-relaxed italic">
            Over a decade of crafting memorable dining experiences for Chennai's most cherished celebrations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919566010302"
              className="btn-gold flex items-center justify-center gap-2 text-sm"
            >
              <Phone size={16} className="fill-current" />
              Call Us Now
            </a>
            <a
              href="https://wa.me/919566010302"
              target="_blank"
              rel="noreferrer"
              className="btn-outline-white text-sm"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </motion.div>
      </div>

      {/* Gold bottom border */}
      <div
        className="absolute bottom-0 left-0 w-full h-1 z-10"
        style={{ background: "linear-gradient(90deg, #D4AF37, #D4AF37, #D4AF37)" }}
      />
    </section>
  );
}
