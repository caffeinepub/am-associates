import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Crown } from "lucide-react";
import { motion } from "motion/react";
import { useAllTeamMembers } from "../hooks/useQueries";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function TeamSection() {
  const { data: members, isLoading } = useAllTeamMembers();

  const sortedMembers = [...(members ?? [])].sort(
    (a, b) => Number(a.order) - Number(b.order),
  );

  return (
    <section
      id="team"
      className="site-section relative overflow-hidden"
      style={{ backgroundColor: "oklch(0.14 0.018 280)" }}
    >
      {/* Dividers */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-gold/3 blur-3xl pointer-events-none" />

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
              Our People
            </span>
            <div className="h-px w-8 bg-gold/60" />
          </div>
          <h2 className="heading-display text-3xl md:text-5xl text-white mb-4">
            Meet the <span className="text-gold">Team</span>
          </h2>
          <p className="font-sans text-white/55 max-w-xl mx-auto text-base md:text-lg">
            Dedicated professionals committed to delivering exceptional results
            for every client.
          </p>
        </motion.div>

        {/* Team grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {["tm1", "tm2", "tm3"].map((k) => (
              <div
                key={k}
                className="rounded-sm border border-white/8 bg-card p-8 text-center"
              >
                <Skeleton className="w-20 h-20 rounded-full mx-auto mb-4 bg-white/10" />
                <Skeleton className="h-5 w-2/3 mx-auto bg-white/10 mb-2" />
                <Skeleton className="h-4 w-1/2 mx-auto bg-white/8 mb-3" />
                <Skeleton className="h-4 w-full bg-white/8 mb-2" />
                <Skeleton className="h-4 w-5/6 mx-auto bg-white/8" />
              </div>
            ))}
          </div>
        ) : sortedMembers.length === 0 ? (
          <div data-ocid="team.empty_state" className="text-center py-16">
            <p className="text-white/40 font-sans">
              Team members will appear here once configured.
            </p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className={`grid gap-8 max-w-5xl mx-auto ${
              sortedMembers.length === 1
                ? "grid-cols-1 max-w-sm"
                : sortedMembers.length === 2
                  ? "grid-cols-1 md:grid-cols-2 max-w-2xl"
                  : "grid-cols-1 md:grid-cols-3"
            }`}
          >
            {sortedMembers.map((member) => {
              const isOwner = Number(member.order) === 1;
              return (
                <motion.div
                  key={String(member.id)}
                  variants={cardVariants}
                  className={`group relative rounded-sm p-8 text-center overflow-hidden transition-all duration-300 ${
                    isOwner
                      ? "border border-gold/40 bg-gradient-to-b from-gold/8 to-card shadow-gold"
                      : "border border-white/8 bg-card hover:border-white/15"
                  }`}
                >
                  {isOwner && (
                    <div className="absolute top-3 right-3">
                      <div className="flex items-center gap-1 bg-gold/15 border border-gold/30 rounded-sm px-2 py-1">
                        <Crown size={10} className="text-gold" />
                        <span className="font-heading text-xs font-bold text-gold tracking-wide">
                          Owner
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Avatar */}
                  <div
                    className={`w-20 h-20 rounded-full mx-auto mb-5 flex items-center justify-center font-display font-bold text-2xl ${
                      isOwner
                        ? "bg-gradient-to-br from-gold-dim to-gold text-ink"
                        : "bg-white/10 text-white/80"
                    }`}
                  >
                    {getInitials(member.name)}
                  </div>

                  <h3
                    className={`font-heading font-bold text-lg mb-1 ${
                      isOwner ? "text-gold" : "text-white"
                    }`}
                  >
                    {member.name}
                  </h3>

                  <Badge
                    variant="outline"
                    className={`text-xs font-heading mb-4 ${
                      isOwner
                        ? "border-gold/40 text-gold/80 bg-gold/10"
                        : "border-white/20 text-white/60 bg-white/5"
                    }`}
                  >
                    {member.role}
                  </Badge>

                  <p className="font-sans text-sm text-white/55 leading-relaxed mt-3">
                    {member.bio}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
