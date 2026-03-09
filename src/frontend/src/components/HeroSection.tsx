import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { useSiteSettings } from "../hooks/useQueries";

interface HeroSectionProps {
  onContactClick: () => void;
}

export default function HeroSection({ onContactClick }: HeroSectionProps) {
  const { data: settings, isLoading } = useSiteSettings();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-bg.dim_1920x1080.jpg"
          alt=""
          className="w-full h-full object-cover opacity-30"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/70 to-ink" />
        {/* Gold accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      </div>

      {/* Decorative geometric elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-gold/3 blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-80 h-80 rounded-full bg-gold/4 blur-3xl" />
        {/* Corner accents */}
        <div className="absolute top-24 left-8 md:left-16 w-px h-24 bg-gradient-to-b from-transparent to-gold/40" />
        <div className="absolute top-24 left-8 md:left-16 w-24 h-px bg-gradient-to-r from-transparent to-gold/40" />
        <div className="absolute top-24 right-8 md:right-16 w-px h-24 bg-gradient-to-b from-transparent to-gold/40" />
        <div className="absolute top-24 right-8 md:right-16 w-24 h-px bg-gradient-to-l from-transparent to-gold/40" />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-8 text-center max-w-5xl">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <div className="h-px w-8 bg-gold/60" />
          <span className="font-heading text-xs font-semibold tracking-widest uppercase text-gold/90">
            Real Estate Excellence
          </span>
          <div className="h-px w-8 bg-gold/60" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="heading-display text-4xl md:text-6xl lg:text-7xl text-white mb-6"
        >
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-16 w-3/4 mx-auto bg-white/10" />
              <Skeleton className="h-16 w-1/2 mx-auto bg-white/10" />
            </div>
          ) : (
            <>
              {(() => {
                const tagline =
                  settings?.tagline &&
                  settings.tagline !== "Helping Businesses Grow"
                    ? settings.tagline
                    : "Helping You Find Your Home";
                const words = tagline.split(" ");
                const half = Math.ceil(words.length / 2);
                return (
                  <>
                    {words.slice(0, half).join(" ")}
                    <br />
                    <span className="text-gold">
                      {words.slice(half).join(" ")}
                    </span>
                  </>
                );
              })()}
            </>
          )}
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="font-sans text-lg md:text-xl text-white/65 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {isLoading ? (
            <Skeleton className="h-6 w-3/4 mx-auto bg-white/10" />
          ) : (
            settings?.aboutText
          )}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            data-ocid="hero.primary_button"
            onClick={onContactClick}
            size="lg"
            className="group font-heading font-semibold bg-gold text-ink hover:bg-gold-bright transition-all duration-300 rounded-sm px-8 py-6 text-base shadow-gold"
          >
            Find Your Home
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Button>
          <button
            type="button"
            onClick={() => {
              document
                .getElementById("services")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="font-heading text-sm font-medium text-white/60 hover:text-gold transition-colors duration-200 flex items-center gap-2"
          >
            View Our Services
          </button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-16 grid grid-cols-3 gap-4 max-w-sm mx-auto md:max-w-md"
        >
          {[
            { value: "25+", label: "Years Experience" },
            { value: "500+", label: "Properties Sold" },
            { value: "98%", label: "Client Satisfaction" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-bold text-2xl md:text-3xl text-gold">
                {stat.value}
              </div>
              <div className="font-heading text-xs text-white/50 mt-1 tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <ChevronDown className="text-gold/50 h-6 w-6" />
        </motion.div>
      </motion.div>
    </section>
  );
}
