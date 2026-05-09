import React, { useState } from "react";
import { MapPin, Clock, Phone, MessageCircle, Send } from "lucide-react";
import { motion } from "motion/react";

export function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello! I'd like to get in touch.\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nMessage: ${form.message}`;
    window.open(`https://wa.me/919566010302?text=${encodeURIComponent(msg)}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const contactItems = [
    {
      icon: MapPin,
      label: "Our Location",
      content: "No. 2/8, Mint Street, 2nd Lane, Sowcarpet, Chennai – 600079",
    },
    {
      icon: Clock,
      label: "Working Hours",
      content: "Open 24 Hours, 7 Days a Week",
      highlight: true,
    },
    {
      icon: Phone,
      label: "Call Us",
      content: "+91 95660 10302\n+91 96557 10302",
      isPhone: true,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      content: "Chat with us instantly on WhatsApp",
      isWhatsApp: true,
    },
  ];

  return (
    <section
      id="contact"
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
          <span className="section-label">Reach Out</span>
          <div className="section-divider" />
          <h2 className="font-headline text-2xl sm:text-3xl md:text-5xl text-[#111111] font-bold mb-4">
            Contact Sri Ayyappa Catering Service
          </h2>
          <p className="text-[#666666] text-base md:text-lg font-light max-w-xl mx-auto leading-relaxed">
            Chennai's go-to catering company for weddings, birthdays, and corporate events.
            We deliver authentic flavors with 24/7 service availability.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* LEFT – Contact info + map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="bg-white rounded-xl p-5 border flex items-start gap-4 card-lift"
                    style={{ borderColor: "rgba(192,139,39,0.15)" }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: "rgba(192,139,39,0.1)" }}
                    >
                      <Icon size={20} style={{ color: "#D4AF37" }} />
                    </div>
                    <div>
                      <h6 className="font-bold text-[#111111] font-headline text-base mb-1">
                        {item.label}
                      </h6>
                      {item.isPhone ? (
                        <div className="space-y-0.5">
                          {item.content.split("\n").map((line, i) => (
                            <a
                              key={i}
                              href={`tel:${line.replace(/\s/g, "")}`}
                              className="block text-sm font-light hover:text-[#D4AF37] transition-colors"
                              style={{ color: i === 0 ? "#111111" : "#555" }}
                            >
                              {line}
                            </a>
                          ))}
                        </div>
                      ) : item.isWhatsApp ? (
                        <a
                          href="https://wa.me/919566010302"
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm font-light hover:text-[#D4AF37] transition-colors text-[#666666]"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p
                          className="text-sm font-light leading-relaxed"
                          style={{ color: item.highlight ? "#D4AF37" : "#555", fontWeight: item.highlight ? 600 : 300 }}
                        >
                          {item.content}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Capacity banner */}
            <div
              className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 py-4 px-5 rounded-xl border"
              style={{ background: "rgba(192,139,39,0.06)", borderColor: "rgba(192,139,39,0.2)" }}
            >
              <span className="font-headline font-bold text-[#111111]">Catering Capacity:</span>
              <span className="text-[#666666] font-light text-sm">Up to 1,000+ guests with seamless service</span>
            </div>

            {/* Google Map */}
            <div className="rounded-2xl overflow-hidden shadow-xl border" style={{ borderColor: "rgba(192,139,39,0.15)" }}>
              <iframe
                title="Sri Ayyappa Catering Service Location"
                src="https://maps.google.com/maps?q=Sri+Ayyappa+Catering+Service,+Sowcarpet,+Chennai,+Tamil+Nadu&output=embed&z=15"
                width="100%"
                height="280"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href="https://www.google.com/search?kgmid=/g/11gzmvs0zh&q=Sri+Ayyappa+Catering+Service"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold hover:underline transition-all"
              style={{ color: "#D4AF37" }}
            >
              <MapPin size={15} />
              Open in Google Maps
            </a>
          </motion.div>

          {/* RIGHT – Enquiry form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="bg-white rounded-2xl overflow-hidden shadow-xl border"
              style={{ borderColor: "rgba(192,139,39,0.15)" }}
            >
              {/* Card header */}
              <div
                className="px-5 sm:px-8 py-5 sm:py-6"
                style={{ background: "linear-gradient(135deg, #ffffff 0%, #FAF9F6 100%)" }}
              >
                <div
                  className="h-0.5 mb-5"
                  style={{ background: "linear-gradient(90deg, #D4AF37, #D4AF37)" }}
                />
                <h3 className="font-headline text-[#111111] text-xl sm:text-2xl font-bold mb-1">Send Us a Message</h3>
                <p className="text-white/55 text-sm font-light">
                  Fill in the form and we'll respond via WhatsApp instantly.
                </p>
              </div>

              {/* Form body */}
              {submitted ? (
                <div className="p-10 text-center">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="font-headline text-xl font-bold text-[#111111] mb-2">Message Sent!</h3>
                  <p className="text-[#666666] text-sm font-light">
                    Your message has been sent via WhatsApp. We'll be in touch soon!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-5 sm:p-8 space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-[#666666] uppercase tracking-wide mb-1.5 block font-body">
                        Your Name *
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
                    <div>
                      <label className="text-xs font-semibold text-[#666666] uppercase tracking-wide mb-1.5 block font-body">
                        Phone Number *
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
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[#666666] uppercase tracking-wide mb-1.5 block font-body">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="form-input"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[#666666] uppercase tracking-wide mb-1.5 block font-body">
                      Your Message *
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your event — type, date, number of guests…"
                      required
                      className="form-input resize-none"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn-gold w-full flex items-center justify-center gap-2">
                    <Send size={16} />
                    Send via WhatsApp
                  </button>

                  <p className="text-center text-xs text-[#999999] font-light">
                    Or call us at{" "}
                    <a href="tel:+919566010302" className="text-[#D4AF37] font-semibold hover:underline">
                      +91 95660 10302
                    </a>{" "}
                    — available 24/7
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
