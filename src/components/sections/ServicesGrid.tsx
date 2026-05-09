import { motion } from "motion/react";
import { UtensilsCrossed, Cake, Briefcase, Users, ChefHat } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: UtensilsCrossed,
    title: "Wedding Catering Chennai",
    desc: "Make your wedding day truly unforgettable with our grand wedding catering. We serve elaborate menus with rich South Indian and North Indian dishes, ensuring every guest leaves fully satisfied.",
    number: "01",
  },
  {
    icon: Cake,
    title: "Birthday Party Catering Chennai",
    desc: "Celebrate every birthday with flavours that everyone will remember. From heart-shaped idly to veg biriyani and ilaneer payasam, we craft menus tailored to your taste.",
    number: "02",
  },
  {
    icon: Briefcase,
    title: "Corporate Catering Chennai",
    desc: "Impress your colleagues and clients with hygienic, professionally served food. Our corporate catering is punctual, well-managed, and consistently high quality.",
    number: "03",
  },
  {
    icon: Users,
    title: "Kitty Party & Private Event Catering",
    desc: "Hosting a kitty party, get-together, or family function? Delicious food, polite staff, and on-time service — always.",
    number: "04",
  },
  {
    icon: ChefHat,
    title: "Bulk Food Catering for All Occasions",
    desc: "Equipped to handle 1000+ guests with ease. Our experienced team ensures smooth operations from start to finish.",
    number: "05",
  },
];

export function ServicesGrid() {
  return (
    <section id="services" className="py-20 md:py-32 bg-surface scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="section-label">Our Offerings</span>
          <div className="section-divider" />
          <h2 className="font-headline text-2xl sm:text-3xl md:text-5xl text-[#111111] font-bold">
            Best Pure Veg Catering Services in Chennai
          </h2>
          <p className="mt-4 text-[#666666] text-base md:text-lg font-light max-w-3xl mx-auto leading-relaxed">
            Sri Ayyappa Catering Service specializes in premium, 100% pure vegetarian catering for weddings, corporate events, and family celebrations across Chennai. From traditional South Indian feasts to modern multi-cuisine spreads, we deliver quality, taste, and flawless hospitality.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.55 }}
                className="card-lift group relative bg-surface-container-low rounded-xl overflow-hidden border"
                style={{ borderColor: "rgba(192,139,39,0.15)" }}
              >
                {/* Card top accent */}
                <div
                  className="h-1 w-full"
                  style={{ background: "linear-gradient(90deg, #D4AF37, #D4AF37)" }}
                />

                <div className="p-5 sm:p-8 relative">
                  {/* Ghost number */}
                  <span
                    className="absolute top-4 right-5 font-headline font-black text-6xl pointer-events-none select-none"
                    style={{ color: "rgba(192,139,39,0.08)", lineHeight: 1 }}
                  >
                    {service.number}
                  </span>

                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                    style={{ background: "rgba(192,139,39,0.1)" }}
                  >
                    <Icon size={26} style={{ color: "#D4AF37" }} />
                  </div>

                  <h3 className="font-headline text-xl text-[#111111] font-bold mb-3 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-[#666666] text-sm font-light leading-relaxed">
                    {service.desc}
                  </p>

                  {/* Hover underline */}
                  <div
                    className="mt-6 h-0.5 w-0 rounded-full transition-all duration-500 group-hover:w-full"
                    style={{ background: "linear-gradient(90deg, #D4AF37, #D4AF37)" }}
                  />
                </div>
              </motion.div>
            );
          })}

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: services.length * 0.1 }}
            className="card-lift rounded-xl overflow-hidden flex flex-col items-center justify-center text-center p-10 text-[#111111]"
            style={{ background: "linear-gradient(135deg, #ffffff 0%, #FAF9F6 100%)" }}
          >
            <div
              className="w-16 h-16 rounded-full border-2 border-[#D4AF37]/40 flex items-center justify-center mx-auto mb-6"
            >
              <UtensilsCrossed size={28} style={{ color: "#D4AF37" }} />
            </div>
            <h3 className="font-headline text-2xl font-bold mb-3 text-[#111111]">
              Need a Custom Menu?
            </h3>
            <p className="text-[#666666] text-sm font-light leading-relaxed mb-8">
              We craft tailored menus for every event type, size, and budget. Let's talk!
            </p>
            <Link to="/contact" className="btn-gold text-sm">
              Get a Free Quote
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
