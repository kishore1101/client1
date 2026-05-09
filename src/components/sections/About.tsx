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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">

        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="section-label">Our Story</span>
          <div className="section-divider" />
          <h2 className="font-headline text-2xl sm:text-3xl md:text-5xl text-[#111111] font-bold">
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
                className="w-full h-full object-contain bg-white p-3 sm:p-4 md:p-8"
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
              <h3 className="font-headline text-xl sm:text-2xl md:text-3xl text-[#111111] font-bold mb-4 leading-snug">
                Over a Decade of Culinary Excellence &amp; Trusted Service
              </h3>
            </div>

            <div className="space-y-5 text-[#666666] text-sm sm:text-base md:text-[1.05rem] font-light leading-relaxed">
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
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111111] mb-2 font-headline group-hover:text-[#D4AF37] transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-[10px] md:text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] font-body opacity-80">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* GEO/AEO Content Block - Spanning full width on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-20 space-y-12 sm:space-y-16"
        >
          {/* Why Choose Us */}
          <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-sm border border-[#D4AF37]/10">
            <h3 className="font-headline text-2xl sm:text-3xl font-bold text-[#111111] mb-8 flex items-center gap-4">
              <span className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] text-base font-bold">01</span>
              Why Choose Sri Ayyappa Catering?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: "15+ Years Heritage", text: "Serving authentic South Indian flavors in Chennai since 2011 with a commitment to tradition." },
                { title: "4.9 Star Rating", text: "Trusted by 427+ customers on Google for consistent excellence and perfect service." },
                { title: "Signature Dishes", text: "Famous for Ilaneer Payasam, Heart-Shaped Idly, and our fragrant Veg Biriyani." },
                { title: "End-to-End Service", text: "Complete event management from menu planning to post-event cleanup." }
              ].map((item) => (
                <div key={item.title} className="flex flex-col gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#D4AF37] mb-1" />
                  <h4 className="font-bold text-[#111111] text-lg">{item.title}</h4>
                  <p className="text-sm text-[#666666] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-[#FAF9F6] p-8 sm:p-12 rounded-3xl border border-[#D4AF37]/10">
            <h3 className="font-headline text-2xl sm:text-3xl font-bold text-[#111111] mb-10 text-center">Our Simple 3-Step Process</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              {/* Connector lines for desktop */}
              <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-px border-t border-dashed border-[#D4AF37]/30 -z-0" />
              
              {[
                { step: "01", title: "Free Consultation", desc: "Share your event details and guest count with our team." },
                { step: "02", title: "Menu Customization", desc: "Design a bespoke pure-veg menu tailored to your taste." },
                { step: "03", title: "Flawless Execution", desc: "Relax while we serve tasty, healthy food at your venue." }
              ].map((s) => (
                <div key={s.step} className="text-center relative z-10">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md border border-[#D4AF37]/20">
                    <span className="text-[#D4AF37] font-headline font-bold text-2xl">{s.step}</span>
                  </div>
                  <h4 className="font-bold text-[#111111] text-xl mb-3">{s.title}</h4>
                  <p className="text-base text-[#666666] leading-relaxed max-w-[250px] mx-auto">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Service Areas */}
          <div className="text-center max-w-4xl mx-auto">
            <h3 className="font-headline text-2xl font-bold text-[#111111] mb-6">Catering Service Areas in Chennai</h3>
            <p className="text-[#666666] leading-relaxed mb-8 text-base">
              We provide premium catering services across all major neighborhoods in Chennai, ensuring on-time delivery and fresh food setup:
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Sowcarpet", "George Town", "Mint Street", "T. Nagar", "Anna Nagar", "Velachery", "Adyar", "Mylapore", "Kilpauk", "Chromepet", "OMR"].map((area) => (
                <span key={area} className="px-5 py-2 bg-white border border-[#D4AF37]/20 rounded-full text-xs text-[#D4AF37] font-semibold hover:bg-[#D4AF37] hover:text-white transition-colors cursor-default shadow-sm">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
