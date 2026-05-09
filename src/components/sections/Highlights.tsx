import { motion } from "motion/react";

const highlights = [
  {
    title: "Veg Biriyani",
    desc: "Fragrant, flavourful, and a crowd favourite at every single event.",
    img: "/assets/images/highlight-biriyani.jpg"
  },
  {
    title: "Ilaneer Payasam",
    desc: "Our most talked-about coconut dessert, loved by all across Chennai.",
    img: "/assets/images/highlight-payasam.jpg"
  },
  {
    title: "Heart-Shaped Idly",
    desc: "A creative classic with delicious Sambar and Chutney that wins hearts everywhere.",
    img: "/assets/images/highlight-idly.jpg"
  }
];

export function Highlights() {
  return (
    <section id="highlights" className="py-20 md:py-32 bg-surface scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="section-label">Signature Tastes</span>
          <div className="section-divider" />
          <h2 className="font-headline text-2xl sm:text-3xl md:text-5xl text-[#111111] font-bold">
            Our Most Loved Dishes
          </h2>
          <p className="mt-4 text-[#666666] text-base md:text-lg font-light max-w-xl mx-auto leading-relaxed">
            Signature specialties that have made Sri Ayyappa Catering unforgettable for thousands of guests.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="group text-center"
            >
              {/* Circle image with gold ring */}
              <div className="relative mx-auto mb-6 sm:mb-8 w-[160px] h-[160px] sm:w-[220px] sm:h-[220px]">
                {/* Outer decorative ring */}
                <div
                  className="absolute inset-0 rounded-full transition-all duration-500 group-hover:scale-105"
                  style={{
                    border: "3px solid rgba(192,139,39,0.25)",
                    transform: "scale(1.06)"
                  }}
                />
                {/* Inner rotating ring */}
                <div
                  className="absolute inset-0 rounded-full transition-all duration-700"
                  style={{
                    border: "1px dashed rgba(192,139,39,0.3)",
                    transform: "scale(1.12) rotate(0deg)"
                  }}
                />
                {/* Image */}
                <div className="w-full h-full rounded-full overflow-hidden img-zoom shadow-xl border-8 border-[#f8f4ee]">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Text */}
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 text-xs font-bold font-body"
                style={{ background: "rgba(192,139,39,0.12)", color: "#D4AF37" }}
              >
                {String(index + 1).padStart(2, "0")}
              </div>
              <h4 className="font-headline text-xl sm:text-2xl text-[#111111] mb-2 font-bold">
                {item.title}
              </h4>
              <p className="text-[#666666] italic font-light leading-relaxed px-4 text-[0.95rem]">
                {item.desc}
              </p>

              {/* Gold underline */}
              <div
                className="mt-5 mx-auto h-0.5 w-0 rounded-full transition-all duration-500 group-hover:w-16"
                style={{ background: "#D4AF37" }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
