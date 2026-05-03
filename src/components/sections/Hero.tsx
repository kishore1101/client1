import React, { useState } from "react";
import { motion } from "motion/react";
import { Phone, Star, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

export function Hero() {
  const [form, setForm] = useState({ name: "", phone: "", event: "", guests: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi! I'd like to get a quote. Name: ${form.name}, Phone: ${form.phone}, Event: ${form.event}, Guests: ${form.guests}`;
    window.open(`https://wa.me/919566010302?text=${encodeURIComponent(msg)}`, "_blank");
    setSubmitted(true);
  };

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden py-0">
      {/* Background */}
      <div className="absolute inset-0 z-0 bg-white">
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.06 }}
          transition={{ duration: 18, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
          className="w-full h-full hero-gradient"
        />
        <div className="absolute inset-0 bg-white/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/30 to-white/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full pt-28 pb-16 flex flex-col lg:flex-row items-center lg:items-stretch gap-10 lg:gap-16 min-h-[100svh]">

        {/* LEFT – Text block */}
        <div className="flex-1 flex flex-col justify-center text-[#111111]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-px w-10 bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.25em] font-body">
              Established Tradition Since 2011
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-headline font-bold leading-[1.1] tracking-tight mb-6"
            style={{ fontSize: "clamp(2.4rem, 7vw, 5.5rem)", textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}
          >
            Chennai's Most Trusted{" "}
            <span style={{ color: "#D4AF37" }}>Catering Service.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-[#666666] text-base md:text-xl font-light leading-relaxed mb-8 max-w-xl italic"
          >
            Sri Ayyappa Catering Service – Serving Authentic Pure Vegetarian Food for
            Weddings, Birthdays &amp; All Special Occasions in Chennai Since 2011
          </motion.p>

          {/* Star rating badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-3 mb-10"
          >
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="fill-[#D4AF37] text-[#D4AF37]" />
              ))}
            </div>
            <span className="text-[#666666] text-sm font-medium">
              4.9 / 5 — 400+ Google Reviews
            </span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 items-start"
          >
            <a href="tel:+919566010302" className="btn-gold flex items-center gap-2 text-sm">
              <Phone size={17} className="fill-current" />
              Book Your Event Now
            </a>
            <Link to="/menus" className="btn-outline-white text-sm">
              View Menu
            </Link>
          </motion.div>

          {/* Scroll cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-16 hidden md:flex items-center gap-2 text-[#999999] text-xs font-body"
          >
            <ChevronDown size={16} className="animate-bounce" />
            <span>Scroll to explore</span>
          </motion.div>
        </div>

        {/* RIGHT – Lead capture card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 80 }}
          className="w-full lg:w-[420px] flex items-center justify-center lg:py-8"
        >
          <div className="w-full bg-white rounded-xl shadow-2xl overflow-hidden">
            {/* Card header */}
            <div className="px-7 pt-7 pb-5" style={{ background: "linear-gradient(135deg, #ffffff 0%, #FAF9F6 100%)" }}>
              <h2 className="font-headline text-[#111111] text-2xl font-bold mb-1">Get Your Quote</h2>
              <p className="text-[#666666] text-sm font-light">Tell us about your event and we'll get back to you instantly.</p>
            </div>

            {/* Form */}
            {submitted ? (
              <div className="p-8 text-center">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="font-headline text-xl font-bold text-[#111111] mb-2">Thank You!</h3>
                <p className="text-[#666666] text-sm font-light">
                  Your enquiry has been sent via WhatsApp. We'll respond shortly!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 btn-gold text-sm"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-7 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-xs font-semibold text-[#666666] uppercase tracking-wide mb-1.5 block font-body">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="Full Name"
                      required
                      className="form-input"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs font-semibold text-[#666666] uppercase tracking-wide mb-1.5 block font-body">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      required
                      className="form-input"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#666666] uppercase tracking-wide mb-1.5 block font-body">
                      Event Type
                    </label>
                    <select
                      required
                      className="form-input"
                      value={form.event}
                      onChange={(e) => setForm({ ...form, event: e.target.value })}
                    >
                      <option value="">Select Event</option>
                      <option>Wedding</option>
                      <option>Birthday Party</option>
                      <option>Corporate Event</option>
                      <option>Kitty Party</option>
                      <option>Private Function</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#666666] uppercase tracking-wide mb-1.5 block font-body">
                      No. of Guests
                    </label>
                    <select
                      className="form-input"
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    >
                      <option value="">Select</option>
                      <option>50 – 100</option>
                      <option>100 – 300</option>
                      <option>300 – 500</option>
                      <option>500 – 1000</option>
                      <option>1000+</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="btn-gold w-full text-sm mt-2">
                  Send Enquiry via WhatsApp
                </button>

                <p className="text-center text-xs text-[#999999] font-light">
                  Or call us directly —{" "}
                  <a href="tel:+919566010302" className="text-[#D4AF37] font-semibold hover:underline">
                    +91 95660 10302
                  </a>
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
