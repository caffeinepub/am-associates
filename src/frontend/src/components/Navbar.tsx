import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface NavbarProps {
  onContactClick: () => void;
}

const navLinks = [
  { label: "Home", href: "#home", ocid: "nav.home_link" },
  { label: "About", href: "#about", ocid: "nav.about_link" },
  { label: "Services", href: "#services", ocid: "nav.services_link" },
  { label: "Team", href: "#team", ocid: "nav.team_link" },
];

export default function Navbar({ onContactClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/95 backdrop-blur-md border-b border-white/5 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4 md:px-8">
        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-3 group"
          aria-label="A M Associates home"
        >
          <div className="w-8 h-8 rounded-sm gold-gradient flex items-center justify-center flex-shrink-0">
            <span className="font-heading font-black text-ink text-xs tracking-tighter">
              AM
            </span>
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white hidden sm:block">
            A M <span className="text-gold">Associates</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.ocid}
              data-ocid={link.ocid}
              onClick={() => handleNavClick(link.href)}
              className="px-4 py-2 font-heading text-sm font-medium text-white/70 hover:text-gold transition-colors duration-200 rounded-sm hover:bg-white/5"
            >
              {link.label}
            </button>
          ))}
          <Button
            data-ocid="nav.contact_link"
            onClick={onContactClick}
            size="sm"
            className="ml-4 font-heading font-semibold bg-gold text-ink hover:bg-gold-bright transition-colors duration-200 rounded-sm"
          >
            Contact Us
          </Button>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden p-2 text-white/80 hover:text-gold transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile nav drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-ink-light border-b border-white/10"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.ocid}
                  data-ocid={link.ocid}
                  onClick={() => handleNavClick(link.href)}
                  className="px-4 py-3 font-heading text-sm font-medium text-white/80 hover:text-gold hover:bg-white/5 transition-colors duration-200 rounded-sm text-left"
                >
                  {link.label}
                </button>
              ))}
              <Button
                data-ocid="nav.contact_link"
                onClick={() => {
                  setMobileOpen(false);
                  onContactClick();
                }}
                className="mt-2 font-heading font-semibold bg-gold text-ink hover:bg-gold-bright rounded-sm"
              >
                Contact Us
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
