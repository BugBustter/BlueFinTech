import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact BlueFinTech — Talk to Our Team" },
      {
        name: "description",
        content:
          "Questions about internships, certificates or eligibility? Email, call or message the BlueFinTech team and we'll respond within one working day.",
      },
      { property: "og:title", content: "Contact BlueFinTech" },
      { property: "og:description", content: "We reply to student queries within one working day." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(160),
  message: z.string().trim().min(10, "Tell us a bit more").max(1000),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to the BlueFinTech team"
        subtitle="Questions about eligibility, certificates or timelines? We usually reply within one working day."
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-5">
          {[
            { icon: Mail, label: "Email", value: "bluefintechpvtltd@gmail.com", href: "mailto:bluefintechpvtltd@gmail.com" },
            { icon: MapPin, label: "Office", value: "Noida sector 87 block 1" },
          ].map((c) => (
            <div key={c.label} className="flex gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                <c.icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</p>
                {c.href ? (
                  <a href={c.href} className="text-sm font-semibold hover:text-primary">
                    {c.value}
                  </a>
                ) : (
                  <p className="text-sm font-semibold">{c.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
          {sent ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto size-12 text-emerald-600" />
              <h2 className="mt-5 text-xl font-bold">Message sent</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Thanks for reaching out — our team will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5" noValidate>
              <h2 className="text-xl font-semibold">Send us a message</h2>
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-2"
                />
                {errors["name"] && <p className="mt-1.5 text-xs text-destructive">{errors["name"]}</p>}
              </div>
              <div>
                <Label htmlFor="cemail">Email</Label>
                <Input
                  id="cemail"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-2"
                />
                {errors["email"] && <p className="mt-1.5 text-xs text-destructive">{errors["email"]}</p>}
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2"
                />
                {errors["message"] && (
                  <p className="mt-1.5 text-xs text-destructive">{errors["message"]}</p>
                )}
              </div>
              <Button type="submit" className="w-full rounded-full">
                Send message
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}