import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  Loader2,
  MapPin,
  MessageSquare,
  Phone,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSiteSettings, useSubmitLead } from "../hooks/useQueries";

export default function ContactSection() {
  const { data: settings } = useSiteSettings();
  const submitLead = useSubmitLead();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    location: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim() || !form.location.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      await submitLead.mutateAsync({
        name: form.name,
        phone: form.phone,
        location: form.location,
        message: form.message.trim() || null,
      });

      // Build WhatsApp message
      const waNumber = settings?.ownerWhatsApp ?? "";
      const waText = encodeURIComponent(
        `New inquiry from A M Associates website!\nName: ${form.name}\nPhone: ${form.phone}\nLocation: ${form.location}\nMessage: ${form.message || "—"}`,
      );

      if (waNumber) {
        window.open(`https://wa.me/${waNumber}?text=${waText}`, "_blank");
      }

      setSubmitted(true);
      toast.success("Message sent! We'll be in touch soon.");
    } catch {
      toast.error("Failed to submit. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="site-section bg-ink relative overflow-hidden"
    >
      {/* Decorations */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gold/4 blur-3xl" />
        <div className="absolute top-1/3 left-0 w-72 h-72 rounded-full bg-gold/3 blur-3xl" />
      </div>

      <div className="relative container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gold/60" />
              <span className="font-heading text-xs font-semibold tracking-widest uppercase text-gold/90">
                Get in Touch
              </span>
              <div className="h-px w-8 bg-gold/60" />
            </div>
            <h2 className="heading-display text-3xl md:text-5xl text-white mb-6">
              Start a <span className="text-gold">Conversation</span>
            </h2>
            <p className="font-sans text-white/60 leading-relaxed mb-8 text-base md:text-lg">
              Ready to transform your business? Reach out and our team will
              respond within 24 hours. Every inquiry is handled personally by{" "}
              {settings?.ownerName ?? "our owner"}.
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: <MessageSquare size={16} className="text-gold" />,
                  label: "WhatsApp",
                  value: settings?.ownerWhatsApp
                    ? `+${settings.ownerWhatsApp}`
                    : "Contact via form",
                },
                {
                  icon: <MapPin size={16} className="text-gold" />,
                  label: "Serving clients",
                  value: "Globally — remote & on-site",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-sm bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-heading text-xs font-semibold text-white/40 uppercase tracking-wide">
                      {item.label}
                    </div>
                    <div className="font-sans text-white/80 mt-0.5 text-sm">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp direct button */}
            {settings?.ownerWhatsApp && (
              <a
                href={`https://wa.me/${settings.ownerWhatsApp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-8 px-5 py-3 rounded-sm border border-gold/40 bg-gold/8 text-gold font-heading font-semibold text-sm hover:bg-gold/15 hover:border-gold/60 transition-all duration-200"
              >
                <Phone size={14} />
                Chat on WhatsApp
              </a>
            )}
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {submitted ? (
              <div
                data-ocid="lead_form.success_state"
                className="rounded-sm border border-gold/40 bg-gold/8 p-10 text-center"
              >
                <CheckCircle2 className="h-12 w-12 text-gold mx-auto mb-4" />
                <h3 className="font-heading font-bold text-xl text-white mb-2">
                  Message Sent!
                </h3>
                <p className="font-sans text-white/60 text-sm">
                  Thank you for reaching out. We'll respond within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", phone: "", location: "", message: "" });
                  }}
                  className="mt-6 font-heading text-sm text-gold/70 hover:text-gold transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-sm border border-white/10 bg-card p-7 md:p-8 space-y-5"
              >
                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="font-heading text-xs font-semibold text-white/60 uppercase tracking-wide flex items-center gap-1.5"
                  >
                    <User size={11} />
                    Your Name <span className="text-gold">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    data-ocid="lead_form.name_input"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Ahmed Khan"
                    required
                    autoComplete="name"
                    className="bg-white/5 border-white/12 text-white placeholder:text-white/30 focus:border-gold/50 focus:ring-gold/20 rounded-sm font-sans"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="phone"
                    className="font-heading text-xs font-semibold text-white/60 uppercase tracking-wide flex items-center gap-1.5"
                  >
                    <Phone size={11} />
                    Phone Number <span className="text-gold">*</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    data-ocid="lead_form.phone_input"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g. +92 300 1234567"
                    required
                    autoComplete="tel"
                    type="tel"
                    className="bg-white/5 border-white/12 text-white placeholder:text-white/30 focus:border-gold/50 focus:ring-gold/20 rounded-sm font-sans"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="location"
                    className="font-heading text-xs font-semibold text-white/60 uppercase tracking-wide flex items-center gap-1.5"
                  >
                    <MapPin size={11} />
                    Your Location <span className="text-gold">*</span>
                  </Label>
                  <Input
                    id="location"
                    name="location"
                    data-ocid="lead_form.location_input"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="Your city / country"
                    required
                    autoComplete="address-level2"
                    className="bg-white/5 border-white/12 text-white placeholder:text-white/30 focus:border-gold/50 focus:ring-gold/20 rounded-sm font-sans"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="message"
                    className="font-heading text-xs font-semibold text-white/60 uppercase tracking-wide flex items-center gap-1.5"
                  >
                    <MessageSquare size={11} />
                    Message <span className="text-white/30">(optional)</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    data-ocid="lead_form.message_textarea"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your needs..."
                    rows={4}
                    className="bg-white/5 border-white/12 text-white placeholder:text-white/30 focus:border-gold/50 focus:ring-gold/20 rounded-sm font-sans resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  data-ocid="lead_form.submit_button"
                  disabled={submitLead.isPending}
                  className="w-full font-heading font-semibold bg-gold text-ink hover:bg-gold-bright disabled:opacity-60 rounded-sm py-5 text-base transition-all duration-200 shadow-gold"
                >
                  {submitLead.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>

                <p className="font-sans text-xs text-white/35 text-center">
                  Your message will be sent directly to our owner via WhatsApp.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
