import { motion } from "motion/react";
import { BadgeCheck, Award, Clock, Users } from "lucide-react";

const stats = [
  { value: "1,000+", label: "Guest Capacity" },
  { value: "400+", label: "5-Star Reviews" },
  { value: "15+", label: "Years Experience" },
  { value: "24/7", label: "Availability" },
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-surface-container-low scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="section-label">Our Story</span>
          <div className="section-divider" />
          <h2 className="font-headline text-3xl md:text-5xl text-[#111111] font-bold">
            About Sri Ayyappa Catering Service
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Ghost number */}
            <span className="ghost-number" style={{ top: "-2rem", left: "-1rem" }}>01</span>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl img-zoom aspect-[4/5]">
              <img
                src="/brand.png"
                alt="Sri Ayyappa Catering Service – Premium Catering Chennai"
                className="w-full h-full object-contain bg-white p-12 md:p-16"
              />
              {/* Gold border accent */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{ border: "3px solid rgba(192,139,39,0.2)" }}
              />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring", stiffness: 120 }}
              className="absolute -bottom-6 -right-2 md:-right-8 w-44 h-44 bg-white rounded-2xl p-5 hidden md:flex flex-col items-center justify-center shadow-2xl z-20 text-center"
              style={{ border: "2px solid rgba(192,139,39,0.2)" }}
            >
              <Award size={28} className="text-[#D4AF37] mb-2" />
              <div className="font-headline text-xl font-bold text-[#111111]">Open 24/7</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold font-body mt-1 leading-relaxed">
                Traditional<br />Catering Excellence
              </div>
            </motion.div>

            {/* Decorative blur */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full blur-[100px]"
              style={{ background: "rgba(192,139,39,0.06)" }}
            />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div>
              <div className="gold-line" />
              <h3 className="font-headline text-2xl md:text-3xl text-[#111111] font-bold mb-4 leading-snug">
                Over a Decade of Culinary Excellence &amp; Trusted Service
              </h3>
            </div>

            <div className="space-y-5 text-[#666666] text-base md:text-[1.05rem] font-light leading-relaxed">
              <p>
                Sri Ayyappa Catering Service is one of Chennai's most loved and trusted catering companies,
                proudly based in Sowcarpet, near Mint Street. Established in 2011, we have over a decade of
                experience delivering exceptional food and seamless service for events of all sizes — from
                intimate birthday parties to grand wedding celebrations.
              </p>
              <p>
                With a catering capacity of 1,000+ guests and a team of dedicated, polite, and hygiene-conscious
                professionals, we ensure every event we serve is memorable. Our customers love us for our
                on-time delivery, wide menu variety, and consistently outstanding food quality.
              </p>
              <blockquote
                className="border-l-4 pl-6 italic text-[#111111] font-medium"
                style={{ borderColor: "#D4AF37" }}
              >
                We are open 24 hours, 7 days a week — because your special moments don't follow
                a schedule, and neither do we.
              </blockquote>
            </div>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-3">
              {["400+ 5-Star Reviews", "Hygienic Staff", "On-Time Delivery", "Customised Menus"].map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-2 text-xs font-semibold font-body px-4 py-2 rounded-full"
                  style={{ background: "rgba(192,139,39,0.1)", color: "#7c5c1a" }}
                >
                  <BadgeCheck size={14} className="text-[#D4AF37]" />
                  {tag}
                </span>
              ))}
            </div>

            {/* Stats row */}
            <div
              className="pt-6 grid grid-cols-2 gap-6 border-t"
              style={{ borderColor: "rgba(192,139,39,0.2)" }}
            >
              {stats.map((s) => (
                <div key={s.label} className="space-y-1">
                  <h4 className="font-headline text-3xl md:text-4xl font-bold" style={{ color: "#D4AF37" }}>
                    {s.value}
                  </h4>
                  <p className="text-[#666666] text-xs uppercase tracking-widest font-medium font-body">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
