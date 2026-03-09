import { Skeleton } from "@/components/ui/skeleton";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useAllServices } from "../hooks/useQueries";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

const SERVICE_ICONS = ["⚙️", "📊", "🤝", "💡", "🌐", "🎯"];

export default function ServicesSection() {
  const { data: services, isLoading } = useAllServices();

  const sortedServices = [...(services ?? [])].sort(
    (a, b) => Number(a.order) - Number(b.order),
  );

  return (
    <section
      id="services"
      className="site-section bg-ink relative overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, oklch(0.72 0.16 68) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      <div className="relative container mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-gold/60" />
            <span className="font-heading text-xs font-semibold tracking-widest uppercase text-gold/90">
              What We Do
            </span>
            <div className="h-px w-8 bg-gold/60" />
          </div>
          <h2 className="heading-display text-3xl md:text-5xl text-white mb-4">
            Our <span className="text-gold">Services</span>
          </h2>
          <p className="font-sans text-white/55 max-w-xl mx-auto text-base md:text-lg">
            Comprehensive consulting solutions designed to drive measurable
            results for your organization.
          </p>
        </motion.div>

        {/* Services grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((k) => (
              <div
                key={k}
                className="rounded-sm border border-white/8 bg-card p-6"
              >
                <Skeleton className="h-10 w-10 rounded-sm bg-white/10 mb-4" />
                <Skeleton className="h-6 w-3/4 bg-white/10 mb-3" />
                <Skeleton className="h-4 w-full bg-white/8 mb-2" />
                <Skeleton className="h-4 w-5/6 bg-white/8" />
              </div>
            ))}
          </div>
        ) : sortedServices.length === 0 ? (
          <div data-ocid="services.empty_state" className="text-center py-16">
            <p className="text-white/40 font-sans">
              Services will appear here once configured.
            </p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {sortedServices.map((service, idx) => (
              <motion.div
                key={String(service.id)}
                variants={cardVariants}
                className="group relative rounded-sm border border-white/8 bg-card hover:border-gold/30 transition-all duration-300 p-6 overflow-hidden cursor-default"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-gold/5 to-transparent pointer-events-none" />

                {/* Number accent */}
                <div className="absolute top-4 right-4 font-display text-5xl font-bold text-white/4 select-none">
                  {String(idx + 1).padStart(2, "0")}
                </div>

                <div className="relative z-10">
                  <div className="text-2xl mb-4">
                    {SERVICE_ICONS[idx % SERVICE_ICONS.length]}
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white mb-3 group-hover:text-gold transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="font-sans text-sm text-white/55 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-4 flex items-center gap-1 text-gold/0 group-hover:text-gold/70 transition-all duration-200 text-xs font-heading font-semibold">
                    <span>Learn more</span>
                    <ArrowUpRight size={12} />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
