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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`flex flex-col lg:flex-row ${panel.imageLeft ? "" : "lg:flex-row-reverse"} items-center`}
        >
          {/* Image side */}
          <div className="w-full lg:w-1/2 p-4 md:p-8 lg:p-12">
            <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={panel.image}
                alt={panel.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>
          </div>

          {/* Text side (gold background) */}
          <div
            className="w-full lg:w-1/2 self-stretch flex items-center"
            style={{ background: "linear-gradient(145deg, #D4AF37 0%, #B8860B 100%)" }}
          >
            <div className="px-8 md:px-16 py-16 md:py-24 max-w-2xl">
              {/* Tag */}
              <span
                className="text-[10px] font-bold uppercase tracking-[0.25em] mb-4 block font-body"
                style={{ color: "rgba(255,255,255,0.85)" }}
              >
                {panel.tag}
              </span>

              {/* Headline */}
              <h2 className="font-headline text-[#111111] text-2xl md:text-3xl lg:text-4xl font-bold leading-snug mb-6">
                {panel.headline}
              </h2>

              {/* Body */}
              <p className="text-[#111111]/80 text-sm md:text-base font-medium leading-relaxed mb-8">
                {panel.body}
              </p>

              {/* Bullet points */}
              {panel.points.length > 0 && (
                <ul className="space-y-4 mb-8">
                  {panel.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[#111111]/90 text-sm font-medium">
                      <CheckCircle2 size={18} className="text-[#111111]/70 mt-0.5 shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}

              {/* CTA */}
              <a
                href="tel:+919566010302"
                className="inline-flex items-center gap-3 text-sm font-bold text-[#111111] bg-white/20 hover:bg-white/40 px-6 py-3 rounded-full transition-all duration-300 backdrop-blur-sm border border-white/30"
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
