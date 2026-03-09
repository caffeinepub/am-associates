import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save, Settings } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { SiteSettings } from "../../backend.d";
import { useSiteSettings, useUpdateSiteSettings } from "../../hooks/useQueries";

export default function AdminSettingsTab() {
  const { data: settings, isLoading } = useSiteSettings();
  const updateSettings = useUpdateSiteSettings();

  const [form, setForm] = useState<SiteSettings>({
    ownerName: "",
    ownerWhatsApp: "",
    tagline: "",
    aboutText: "",
  });

  useEffect(() => {
    if (settings) {
      setForm(settings);
    }
  }, [settings]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    if (!form.ownerWhatsApp.trim()) {
      toast.error("WhatsApp number is required.");
      return;
    }
    // Strip non-digits for WhatsApp
    const cleanNumber = form.ownerWhatsApp.replace(/\D/g, "");
    try {
      await updateSettings.mutateAsync({ ...form, ownerWhatsApp: cleanNumber });
      toast.success("Settings saved successfully.");
    } catch {
      toast.error("Failed to save settings.");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6 max-w-xl">
        <Skeleton className="h-8 w-48" />
        {["sf1", "sf2", "sf3", "sf4"].map((k) => (
          <div key={k} className="space-y-1.5">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-xl">
      <div className="flex items-center gap-2">
        <Settings size={18} className="text-muted-foreground" />
        <div>
          <h2 className="font-heading font-bold text-lg text-foreground">
            Site Settings
          </h2>
          <p className="font-sans text-sm text-muted-foreground">
            Update your business details and contact information.
          </p>
        </div>
      </div>

      <div className="rounded-sm border border-border bg-card p-6 space-y-5">
        <div className="space-y-1.5">
          <Label
            htmlFor="ownerName"
            className="font-heading text-xs font-semibold uppercase tracking-wide"
          >
            Owner Name
          </Label>
          <Input
            id="ownerName"
            name="ownerName"
            value={form.ownerName}
            onChange={handleChange}
            placeholder="e.g. Muhammad Ali"
            className="font-sans text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="ownerWhatsApp"
            className="font-heading text-xs font-semibold uppercase tracking-wide"
          >
            WhatsApp Number <span className="text-destructive">*</span>
          </Label>
          <Input
            id="ownerWhatsApp"
            name="ownerWhatsApp"
            value={form.ownerWhatsApp}
            onChange={handleChange}
            placeholder="International format, e.g. 923001234567"
            className="font-sans text-sm"
          />
          <p className="font-sans text-xs text-muted-foreground">
            Include country code, no + or spaces. Example: 923001234567 for
            Pakistan.
          </p>
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="tagline"
            className="font-heading text-xs font-semibold uppercase tracking-wide"
          >
            Hero Tagline
          </Label>
          <Input
            id="tagline"
            name="tagline"
            value={form.tagline}
            onChange={handleChange}
            placeholder="e.g. Strategic Consulting for Sustainable Growth"
            className="font-sans text-sm"
          />
          <p className="font-sans text-xs text-muted-foreground">
            The main headline shown on the hero section.
          </p>
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="aboutText"
            className="font-heading text-xs font-semibold uppercase tracking-wide"
          >
            About Text
          </Label>
          <Textarea
            id="aboutText"
            name="aboutText"
            value={form.aboutText}
            onChange={handleChange}
            placeholder="Describe your business..."
            rows={4}
            className="font-sans text-sm resize-none"
          />
          <p className="font-sans text-xs text-muted-foreground">
            The subtitle / description shown below the tagline in the hero.
          </p>
        </div>

        <div className="pt-2">
          <Button
            data-ocid="admin.settings.save_button"
            onClick={handleSave}
            disabled={updateSettings.isPending}
            className="font-heading font-semibold gap-2"
          >
            {updateSettings.isPending ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Save size={14} />
            )}
            Save Settings
          </Button>
        </div>
      </div>

      {/* WhatsApp preview */}
      {form.ownerWhatsApp && (
        <div className="rounded-sm border border-border bg-muted/40 p-4">
          <p className="font-heading text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
            WhatsApp Link Preview
          </p>
          <a
            href={`https://wa.me/${form.ownerWhatsApp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-sm text-primary hover:underline break-all"
          >
            https://wa.me/{form.ownerWhatsApp.replace(/\D/g, "")}
          </a>
        </div>
      )}
    </div>
  );
}
