import { Phone } from "lucide-react";
import { useSiteSettings } from "../hooks/useQueries";

interface FooterProps {
  onContactClick: () => void;
}

export default function Footer({ onContactClick }: FooterProps) {
  const { data: settings } = useSiteSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-ink border-t border-white/8">
      {/* Gold top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="container mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-sm gold-gradient flex items-center justify-center flex-shrink-0">
                <span className="font-heading font-black text-ink text-xs tracking-tighter">
                  AM
                </span>
              </div>
              <span className="font-display font-bold text-lg text-white">
                A M <span className="text-gold">Associates</span>
              </span>
            </div>
            <p className="font-sans text-sm text-white/50 leading-relaxed max-w-xs">
              {settings?.tagline ??
                "Strategic consulting for sustainable growth."}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-gold/80 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "#home" },
                { label: "Services", href: "#services" },
                { label: "Team", href: "#team" },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => {
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="font-sans text-sm text-white/50 hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="font-sans text-sm text-white/50 hover:text-gold transition-colors duration-200"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-gold/80 mb-4">
              Connect
            </h4>
            {settings?.ownerWhatsApp && (
              <a
                href={`https://wa.me/${settings.ownerWhatsApp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-gold/30 bg-gold/8 text-gold font-heading font-semibold text-sm hover:bg-gold/15 hover:border-gold/50 transition-all duration-200"
              >
                <Phone size={13} />
                WhatsApp Us
              </a>
            )}
            {settings?.ownerName && (
              <p className="font-sans text-xs text-white/35 mt-3">
                Contact {settings.ownerName} directly
              </p>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-white/35">
            © {year} A M Associates. All rights reserved.
          </p>
          <p className="font-sans text-xs text-white/25">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/50 hover:text-gold/80 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
