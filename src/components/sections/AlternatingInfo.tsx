import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

const panels = [
  {
    image: "/a1.webp",
    imageAlt: "Sri Ayyappa Catering – Grand Event Setup",
    imageLeft: true,
    tag: "Award-Winning Service",
    headline: "Best Catering Services in Chennai – Taste That Transforms Every Occasion",
    body: "When it comes to delivering unforgettable culinary experiences, Sri Ayyappa Catering Service stands out among the best catering services in Chennai. With a deep-rooted passion for food and hospitality, we bring together traditional flavors and modern presentation to transform every occasion into a memorable celebration. Whether it's a grand wedding, a corporate gathering, or a small family function, our team of expert chefs and service professionals ensure every dish tells a story of taste, authenticity, and excellence.",
    points: [],
  },
  {
    image: "/2025-02-17.webp",
    imageAlt: "Sri Ayyappa Catering – Expert Catering Staff",
    imageLeft: false,
    tag: "Quality, Passion & Precision",
    headline: "Expert Catering Services in Chennai – Quality, Passion, and Precision",
    body: "Choosing Sri Ayyappa Catering Service means choosing precision, passion, and professionalism. With over 15 years of experience, we've earned a reputation as expert caterers in Chennai, delivering customised menus and flawless service that reflect the host's vision and cultural preferences. Our comprehensive catering solutions cover everything from traditional South Indian feasts to multi-cuisine spreads and live food counters.",
    points: [
      "Fully customised menus for every event type",
      "Live food counters & interactive stations",
      "Traditional South Indian & North Indian cuisine",
      "Seamless service from setup to cleanup",
    ],
  },
  {
    image: "/2025-04-03.webp",
    imageAlt: "Sri Ayyappa Catering – Professional Chefs",
    imageLeft: true,
    tag: "Our Expert Team",
    headline: "Our Expert Chefs & Service Team – Serving Chennai with Heart",
    body: "Design your dream menu with our expert team at Sri Ayyappa Catering Service. Whether it's a grand wedding, a corporate gathering, or a family celebration, we craft every dish to match your preferences and event theme. From traditional South Indian meals to customised multi-cuisine spreads, our chefs ensure taste, quality, and presentation in every bite. With a commitment to excellence and attention to detail, we make your special occasions truly unforgettable.",
    points: [],
  },
];

export function AlternatingInfo() {
  return (
    <section id="our-story" className="overflow-hidden bg-surface">
      {panels.map((panel, idx) => (
        <motion.div
          key={panel.headline}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className={`flex flex-col ${panel.imageLeft ? "lg:flex-row" : "lg:flex-row-reverse"}`}
          style={{ minHeight: "520px" }}
        >
          {/* Image side */}
          <div className="w-full lg:w-1/2 img-zoom overflow-hidden" style={{ minHeight: "380px" }}>
            <img
              src={panel.image}
              alt={panel.imageAlt}
              className="w-full h-full object-cover"
              style={{ minHeight: "380px" }}
            />
          </div>

          {/* Text side (gold background) */}
          <div
            className="w-full lg:w-1/2 flex items-center"
            style={{ background: "linear-gradient(145deg, #D4AF37 0%, #a07020 100%)" }}
          >
            <div className="px-10 md:px-16 py-14 md:py-16 max-w-xl">
              {/* Tag */}
              <span
                className="text-[10px] font-bold uppercase tracking-[0.25em] mb-4 block font-body"
                style={{ color: "rgba(255,255,255,0.65)" }}
              >
                {panel.tag}
              </span>

              {/* Headline */}
              <h2 className="font-headline text-[#111111] text-2xl md:text-3xl lg:text-4xl font-bold leading-snug mb-6">
                {panel.headline}
              </h2>

              {/* Body */}
              <p className="text-[#666666] text-sm md:text-base font-light leading-relaxed mb-6">
                {panel.body}
              </p>

              {/* Bullet points */}
              {panel.points.length > 0 && (
                <ul className="space-y-3 mb-6">
                  {panel.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-white/85 text-sm font-light">
                      <CheckCircle2 size={17} className="text-white/70 mt-0.5 shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}

              {/* CTA */}
              <a
                href="tel:+919566010302"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] border-b-2 border-[#111111]/40 hover:border-white pb-0.5 transition-all duration-200"
              >
                Book Your Event →
              </a>
            </div>
          </div>
        </motion.div>
      ))}
    </section>
  );
}
