import { motion } from "motion/react";
import { BadgeCheck, Award, Clock, Users } from "lucide-react";

const stats = [
  { value: "1,000+", label: "Guest Capacity" },
  { value: "427+", label: "5-Star Reviews" },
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
                className="w-full h-full object-contain bg-white p-4 md:p-8"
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

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 md:gap-6 pt-6">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-5 rounded-2xl bg-white shadow-xl border border-[#D4AF37]/10 group hover:border-[#D4AF37]/40 transition-all duration-300"
                >
                  <div className="text-3xl md:text-4xl font-bold text-[#111111] mb-2 font-headline group-hover:text-[#D4AF37] transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-[10px] md:text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] font-body opacity-80">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* GEO/AEO Content Block */}
            <div className="mt-12 space-y-10">
              {/* Why Choose Us */}
              <div>
                <h3 className="font-headline text-2xl font-bold text-[#111111] mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] text-sm">01</span>
                  Why Choose Sri Ayyappa Catering?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {[
                    { title: "15+ Years Heritage", text: "Serving authentic South Indian flavors in Chennai since 2011 with a commitment to tradition." },
                    { title: "4.9 Star Rating", text: "Trusted by 427+ customers on Google for consistent excellence and perfect service." },
                    { title: "Signature Dishes", text: "Famous for Ilaneer Payasam, Heart-Shaped Idly, and our fragrant Veg Biriyani." },
                    { title: "End-to-End Service", text: "Complete event management from menu planning to post-event cleanup." }
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-2 shrink-0" />
                      <p className="text-sm text-[#666666] leading-relaxed">
                        <strong className="text-[#111111] block mb-0.5">{item.title}</strong>
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* How It Works - AEO Optimized */}
              <div className="bg-[#FAF9F6] p-8 rounded-2xl border border-[#D4AF37]/10">
                <h3 className="font-headline text-xl font-bold text-[#111111] mb-6 text-center">Simple 3-Step Booking Process</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { step: "01", title: "Free Consultation", desc: "Share your event details and guest count with our team." },
                    { step: "02", title: "Menu Customization", desc: "Design a bespoke pure-veg menu tailored to your taste." },
                    { step: "03", title: "Flawless Execution", desc: "Relax while we serve tasty, healthy food at your venue." }
                  ].map((s) => (
                    <div key={s.step} className="text-center">
                      <div className="text-[#D4AF37] font-headline font-bold text-3xl mb-2 opacity-30">{s.step}</div>
                      <h4 className="font-bold text-[#111111] text-sm mb-2">{s.title}</h4>
                      <p className="text-xs text-[#666666] leading-relaxed">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service Areas - GEO Optimized */}
              <div>
                <h3 className="font-headline text-lg font-bold text-[#111111] mb-4">Catering Service Areas in Chennai</h3>
                <p className="text-xs text-[#666666] leading-relaxed mb-4">
                  We provide premium catering services across all major neighborhoods in Chennai, ensuring on-time delivery and fresh food setup:
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Sowcarpet", "George Town", "Mint Street", "T. Nagar", "Anna Nagar", "Velachery", "Adyar", "Mylapore", "Kilpauk", "Chromepet", "OMR"].map((area) => (
                    <span key={area} className="px-3 py-1 bg-white border border-[#D4AF37]/20 rounded-full text-[10px] text-[#D4AF37] font-medium">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
