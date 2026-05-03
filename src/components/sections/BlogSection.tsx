import { motion } from "motion/react";
import { ArrowRight, BookOpen } from "lucide-react";

const blogs = [
  {
    title: "How to Choose the Best Catering Service for Your Wedding in Chennai",
    excerpt:
      "Planning a wedding in Chennai? Here's everything you need to know about picking a caterer — from menu selection to crowd management and hygiene standards.",
    image: "/2025-02-17.webp",
    tag: "Wedding Tips",
    gold: false,
  },
  {
    title: "Why Sri Ayyappa Catering Service Is a Favourite Among Chennai Families for All Celebrations",
    excerpt:
      "With over 400 five-star reviews and 15+ years of experience, discover why thousands of Chennai families return to us for every special occasion.",
    image: null,
    tag: "Our Story",
    gold: true,
  },
  {
    title: "Top 5 South Indian Dishes Every Catering Menu Must Have for a Wedding",
    excerpt:
      "From ilaneer payasam to heart-shaped idly and veg biriyani — explore the signature dishes that make every event unforgettable and every guest delighted.",
    image: "/2024-12-20.webp",
    tag: "Food Guide",
    gold: false,
  },
];

export function BlogSection() {
  return (
    <section
      id="blog"
      className="py-20 md:py-32 scroll-mt-20 overflow-hidden"
      style={{ background: "#f8f4ee" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 md:mb-18"
        >
          <span className="section-label">Knowledge &amp; Insights</span>
          <div className="section-divider" />
          <h2 className="font-headline text-3xl md:text-5xl text-[#111111] font-bold">
            Our Research Articles &amp;{" "}
            <br className="hidden sm:block" />
            Informative Blogs
          </h2>
          <p className="mt-4 text-[#666666] text-base md:text-lg font-light max-w-xl mx-auto leading-relaxed">
            Tips, guides, and stories from Chennai's most trusted catering team.
          </p>
        </motion.div>

        {/* 3-column blog grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.map((blog, idx) => (
            <motion.div
              key={blog.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.55 }}
              className={`card-lift group rounded-2xl overflow-hidden flex flex-col ${
                blog.gold ? "text-[#111111]" : "bg-white border border-[rgba(192,139,39,0.15)]"
              }`}
              style={
                blog.gold
                  ? { background: "linear-gradient(145deg, #D4AF37 0%, #a07020 100%)" }
                  : {}
              }
            >
              {/* Image (non-gold cards) */}
              {!blog.gold && blog.image && (
                <div className="img-zoom h-48 overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Gold card top icon */}
              {blog.gold && (
                <div className="px-8 pt-10 pb-4">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                    style={{ background: "rgba(255,255,255,0.15)" }}
                  >
                    <BookOpen size={26} className="text-[#111111]" />
                  </div>
                </div>
              )}

              {/* Content */}
              <div className={`flex flex-col flex-1 p-7 ${blog.gold ? "pt-0" : ""}`}>
                {/* Tag */}
                <span
                  className="text-[10px] font-bold uppercase tracking-[0.2em] mb-3 font-body"
                  style={{ color: blog.gold ? "rgba(255,255,255,0.7)" : "#D4AF37" }}
                >
                  {blog.tag}
                </span>

                <h3
                  className="font-headline text-lg font-bold leading-snug mb-4 flex-1"
                  style={{ color: blog.gold ? "#fff" : "#111111" }}
                >
                  {blog.title}
                </h3>

                {!blog.gold && (
                  <p className="text-[#666666] text-sm font-light leading-relaxed mb-6">
                    {blog.excerpt}
                  </p>
                )}

                {blog.gold && (
                  <p className="text-white/75 text-sm font-light leading-relaxed mb-8">
                    {blog.excerpt}
                  </p>
                )}

                {/* Read more link */}
                <div
                  className="flex items-center gap-2 text-sm font-semibold font-body group-hover:gap-3 transition-all duration-300"
                  style={{ color: blog.gold ? "#fff" : "#D4AF37" }}
                >
                  <span>Learn more</span>
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
