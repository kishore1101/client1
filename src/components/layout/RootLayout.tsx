import { Link, Outlet, useLocation } from "react-router-dom";
import { cn } from "../../lib/utils";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Instagram, Facebook, Phone, MessageCircle, Menu, X, ChevronUp, MapPin, Clock, Mail } from "lucide-react";

export function RootLayout() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Menus", path: "/menus" },
    { name: "Gallery", path: "/gallery" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-on-surface bg-surface w-full overflow-x-hidden">
      {/* ── Sticky Header ── */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-white shadow-md border-b border-outline-variant/30"
            : "bg-white/95 border-b border-outline-variant/20"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 relative z-[60] min-w-0 pr-4">
            <img
              src="/brand.png"
              alt="Sri Ayyappa Catering Logo"
              className="h-12 w-12 md:h-14 md:w-14 object-contain rounded-full shadow-sm shrink-0 border-2 border-[#D4AF37]/20 p-0.5"
            />
            <div className="flex flex-col min-w-0">
              <span
                className="font-headline font-bold leading-tight block truncate"
                style={{ color: "#111111", fontSize: "clamp(0.85rem, 3vw, 1.25rem)" }}
              >
                Sri Ayyappa Catering
              </span>
              <span className="text-[10px] tracking-[0.15em] uppercase text-[#D4AF37] font-medium hidden sm:block">
                Heritage Catering Service
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex flex-1 justify-center">
            <nav className="flex gap-6 lg:gap-10 items-center font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "text-sm font-medium tracking-wide transition-all duration-200 relative group",
                    location.pathname === link.path
                      ? "text-[#D4AF37] font-semibold"
                      : "text-[#333333] hover:text-[#D4AF37]"
                  )}
                >
                  {link.name}
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 h-0.5 bg-[#D4AF37] rounded-full transition-all duration-300",
                      location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
                    )}
                  />
                </Link>
              ))}
            </nav>
          </div>

          {/* Enquire Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+919566010302"
              className="flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#D4AF37] transition-colors"
            >
              <Phone size={16} className="text-[#D4AF37]" />
              <span>+91 95660 10302</span>
            </a>
            <Link
              to="/contact"
              className="btn-gold text-sm"
              style={{ paddingTop: "0.6rem", paddingBottom: "0.6rem", paddingLeft: "1.4rem", paddingRight: "1.4rem" }}
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 relative z-[60] text-[#111111]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} color="#D4AF37" /> : <Menu size={28} />}
          </button>
        </div>

        {/* Gold accent bar */}
        <div className="h-0.5 w-full" style={{ background: "linear-gradient(90deg, #D4AF37, #D4AF37, #D4AF37)" }} />
      </header>

      {/* ── Mobile Slide-in Menu ── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-50 bg-white flex flex-col pt-24 px-6 pb-6 md:hidden"
          >
            <nav className="flex flex-col gap-6 text-xl">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "py-3 border-b border-outline-variant/20 transition-colors font-medium font-headline",
                    location.pathname === link.path
                      ? "text-[#D4AF37] font-bold"
                      : "text-[#111111] hover:text-[#D4AF37]"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="mt-4 btn-gold text-center py-4 text-base font-semibold"
              >
                Enquire Now
              </Link>
              <div className="flex gap-4 justify-center mt-4">
                <a href="tel:+919566010302" className="flex items-center gap-2 text-sm text-[#666666]">
                  <Phone size={16} className="text-[#D4AF37]" />
                  +91 95660 10302
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Floating Action Buttons ── */}
      <div className="fixed bottom-6 right-4 md:right-8 z-[45] flex flex-col gap-3 items-end">
        {/* Scroll to top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="w-10 h-10 bg-[#ffffff] text-[#111111] rounded-full shadow-xl flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
              aria-label="Back to top"
            >
              <ChevronUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* WhatsApp */}
        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="https://wa.me/919566010302"
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 md:w-14 md:h-14 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center relative group"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-6 h-6 md:w-7 md:h-7 fill-current" />
          <span className="absolute right-full mr-4 bg-white text-[#111111] text-xs font-bold px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden md:block border border-outline-variant/20">
            WhatsApp Us
          </span>
        </motion.a>

        {/* Call */}
        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="tel:+919566010302"
          className="w-12 h-12 md:w-14 md:h-14 text-[#111111] rounded-full shadow-2xl flex items-center justify-center relative group"
          style={{ background: "linear-gradient(135deg, #D4AF37, #E6C200)" }}
          aria-label="Call us"
        >
          <Phone className="w-6 h-6 md:w-7 md:h-7" />
          <span className="absolute right-full mr-4 bg-white text-[#111111] text-xs font-bold px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden md:block border border-outline-variant/20">
            Call Us
          </span>
        </motion.a>
      </div>

      {/* ── Main Content ── */}
      <main className="flex-1 w-full max-w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ── Footer ── */}
      <footer className="bg-[#ffffff] text-[#111111] pt-16 pb-8 text-sm w-full">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          {/* Top grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#111111]/10">
            {/* Col 1 – Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <img
                  src="/brand.png"
                  alt="Sri Ayyappa Catering"
                  className="h-14 w-14 object-contain rounded-full bg-white/10 p-1"
                />
                <div>
                  <div className="font-headline font-bold text-lg text-[#111111] leading-tight">
                    Sri Ayyappa<br />Catering Service
                  </div>
                </div>
              </div>
              <p className="text-[#666666] text-[13px] leading-relaxed mb-5 font-light italic">
                Bringing authentic South Indian flavors to your celebrations since 2011.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/ayyappacaterers/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full border border-[#111111]/20 flex items-center justify-center text-[#666666] hover:text-[#111111] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://www.facebook.com/manikandangv777/about"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full border border-[#111111]/20 flex items-center justify-center text-[#666666] hover:text-[#111111] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all"
                >
                  <Facebook size={16} />
                </a>
              </div>
            </div>

            {/* Col 2 – Contact */}
            <div>
              <h4 className="font-semibold text-[#111111] mb-5 uppercase text-xs tracking-[0.2em] font-body">
                Reach Us
              </h4>
              <ul className="space-y-4 text-[#666666] text-[13px] font-light">
                <li className="flex items-start gap-3">
                  <MapPin size={14} className="text-[#D4AF37] mt-0.5 shrink-0" />
                  <span>Sowcarpet, Chennai – 600001</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={14} className="text-[#D4AF37] mt-0.5 shrink-0" />
                  <span>Open 24 Hours, 7 Days a Week</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={14} className="text-[#D4AF37] mt-0.5 shrink-0" />
                  <div>
                    <a href="tel:+919566010302" className="hover:text-[#D4AF37] transition-colors block font-semibold text-[#111111]">
                      +91 95660 10302
                    </a>
                    <a href="tel:+919655710302" className="hover:text-[#D4AF37] transition-colors block mt-1">
                      +91 96557 10302
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Col 3 – Services */}
            <div>
              <h4 className="font-semibold text-[#111111] mb-5 uppercase text-xs tracking-[0.2em] font-body">
                Our Services
              </h4>
              <ul className="space-y-3 text-[#666666] text-[13px] font-light">
                {["Wedding Catering", "Birthday Party Catering", "Corporate Events", "Bulk Food Catering", "Kitty Party Catering"].map((s) => (
                  <li key={s}>
                    <Link to="/services" className="hover:text-[#D4AF37] transition-colors flex items-center gap-2 group">
                      <span className="w-1 h-1 rounded-full bg-[#D4AF37] opacity-60 group-hover:opacity-100 transition-opacity" />
                      {s}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4 – Quick Links */}
            <div>
              <h4 className="font-semibold text-[#111111] mb-5 uppercase text-xs tracking-[0.2em] font-body">
                Quick Links
              </h4>
              <ul className="space-y-3 text-[#666666] text-[13px] font-light">
                {[
                  { label: "Digital Menu Catalog", to: "/menus" },
                  { label: "Past Event Gallery", to: "/gallery" },
                  { label: "Contact Our Team", to: "/contact" },
                  { label: "Our Services", to: "/services" },
                ].map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="hover:text-[#D4AF37] transition-colors flex items-center gap-2 group">
                      <span className="w-1 h-1 rounded-full bg-[#D4AF37] opacity-60 group-hover:opacity-100 transition-opacity" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* SEO text block */}
          <div className="mt-10 pb-8 border-b border-[#111111]/10">
            <h4 className="font-headline text-[#D4AF37] text-base mb-4 font-semibold">
              Best Catering Service in Chennai – Sri Ayyappa Catering Service
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[#666666] text-[11px] leading-relaxed font-light">
              <p>
                Looking for the best catering service in Chennai? Sri Ayyappa Catering Service, located in Sowcarpet near Mint Street, has been Chennai's go-to catering company for weddings, birthdays, corporate events, and all special occasions since 2011. With over 400 five-star reviews on Google and a 4.9-star rating, we are one of the highest-rated caterers in Chennai.
              </p>
              <p>
                We specialise in 100% pure vegetarian South Indian and North Indian cuisine, offering a wide range of dishes from signature items like heart-shaped idly, ilaneer payasam, paneer tikka, and veg biriyani. Whether you are planning a wedding for 1,000 guests or a cosy birthday party at home, Sri Ayyappa Catering Service delivers the same quality, warmth, and attention to detail. Available 24/7.
              </p>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#999999] font-light">
            <div>© {new Date().getFullYear()} Sri Ayyappa Catering Service. All rights reserved.</div>
            <div className="flex gap-6">
              <span className="hover:text-[#666666] cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-[#666666] cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
