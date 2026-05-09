import {
  Star,
  History,
  Users,
  Clock,
  ShieldCheck,
  UtensilsCrossed,
  Infinity as InfinityIcon,
  Settings2
} from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Star,
    title: "400+ 5-Star Reviews",
    desc: "Rated 4.9/5 by real customers across Chennai for excellence."
  },
  {
    icon: History,
    title: "15+ Years Experience",
    desc: "Trusted by thousands of families since our start in 2011."
  },
  {
    icon: Users,
    title: "1,000+ Guest Capacity",
    desc: "Equipped and experienced in handling events of any scale."
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    desc: "Punctuality is our firm promise at every single event."
  },
  {
    icon: ShieldCheck,
    title: "Hygienic Staff",
    desc: "Polite, disciplined, and strictly hygiene-conscious team."
  },
  {
    icon: UtensilsCrossed,
    title: "100% Pure Veg",
    desc: "Strictly pure vegetarian menus crafted with fresh, quality ingredients."
  },
  {
    icon: InfinityIcon,
    title: "24/7 Availability",
    desc: "Available any time for bookings and round-the-clock events."
  },
  {
    icon: Settings2,
    title: "Customised Menus",
    desc: "We tailor every single menu to your event and preferences."
  }
];

export function Features() {
  return (
    <section
      id="why-choose-us"
      className="py-20 md:py-32 scroll-mt-20 overflow-hidden"
      style={{ background: "#f8f4ee" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="section-label">Our Promise</span>
          <div className="section-divider" />
          <h2 className="font-headline text-2xl sm:text-3xl md:text-5xl text-[#111111] font-bold">
            Why Chennai Chooses{" "}
            <br className="hidden sm:block" />
            Sri Ayyappa Catering Service
          </h2>
          <p className="mt-4 text-[#666666] text-base md:text-lg font-light max-w-xl mx-auto leading-relaxed">
            Eight pillars of excellence that have made us Chennai's most trusted caterer.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07, duration: 0.5 }}
                className="card-lift group text-center bg-white rounded-xl p-7 border"
                style={{ borderColor: "rgba(192,139,39,0.12)" }}
              >
                {/* Icon circle */}
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 transition-all duration-300 group-hover:shadow-lg"
                  style={{
                    background: "rgba(192,139,39,0.08)",
                    border: "2px solid rgba(192,139,39,0.15)"
                  }}
                >
                  <Icon
                    size={26}
                    style={{ color: "#D4AF37" }}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <h5 className="font-headline text-[1.05rem] text-[#111111] mb-2.5 font-bold leading-snug">
                  {feature.title}
                </h5>
                <p className="text-[#666666] text-sm font-light leading-relaxed">
                  {feature.desc}
                </p>

                {/* Bottom gold line on hover */}
                <div
                  className="mt-5 mx-auto h-0.5 w-0 rounded-full transition-all duration-500 group-hover:w-12"
                  style={{ background: "#D4AF37" }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 sm:mt-16 rounded-2xl p-6 sm:p-8 md:p-12 text-center text-[#111111] relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #ffffff 0%, #FAF9F6 100%)" }}
        >
          <span
            className="absolute top-0 left-0 w-full h-1"
            style={{ background: "linear-gradient(90deg, #D4AF37, #D4AF37, #D4AF37)" }}
          />
          <p className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.2em] font-body mb-3">
            Trusted Since 2011
          </p>
          <h3 className="font-headline text-xl sm:text-2xl md:text-4xl font-bold mb-3">
            Rated 4.9 ★ on Google
          </h3>
          <p className="text-[#666666] font-light max-w-xl mx-auto text-base leading-relaxed">
            Over 400 five-star reviews from happy families across Chennai. We're not just caterers —
            we're your celebration partners.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
