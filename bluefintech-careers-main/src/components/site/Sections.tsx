import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS, STATS, STEPS, TESTIMONIALS, WHY_US } from "@/data/site";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
      )}
      <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-brand-gradient text-4xl font-bold sm:text-5xl">{s.value}</p>
            <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WhySection() {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why BlueFinTech"
          title="Built to make you employable, not just certified"
          subtitle="Everything in our programs exists for one reason: to give you something real to show a recruiter."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((w, i) => (
            <div
              key={w.title}
              className="card-lift rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-accent text-sm font-bold text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-base font-semibold">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section className="section-pad bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="How it works"
          title="From browsing to certified in four steps"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.no} className="relative rounded-2xl border border-border bg-background p-7">
              <span className="text-brand-gradient font-display text-5xl font-bold">{s.no}</span>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import certImage from "@/assets/certificate.png";
import lorImage from "@/assets/lor.png";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export function CertificateSection() {
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  return (
    <section className="section-pad bg-background relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Rewards"
              title="Proof of your hard work"
              subtitle="Graduate with more than just knowledge. Walk away with tangible proof of your experience that hiring managers actually look for."
              center={false}
            />
            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  1
                </span>
                <div>
                  <h3 className="text-lg font-semibold">Verified Completion Certificate</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    A verifiable, unique credential that proves you completed rigorous, mentor-led project work in your domain.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  2
                </span>
                <div>
                  <h3 className="text-lg font-semibold">Letter of Recommendation</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Top performers receive a personalized LOR highlighting their technical abilities, teamwork, and project outcomes.
                  </p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            {/* LOR Image - positioned behind and slightly offset */}
            <motion.div 
              className="absolute right-0 top-0 w-3/4 translate-x-4 -translate-y-4 rotate-3 opacity-90 transition-transform duration-500 hover:rotate-6 sm:translate-x-8 sm:-translate-y-8 cursor-pointer z-0 hover:z-20"
              onClick={() => setExpandedImage(lorImage)}
              layoutId="lor-image"
            >
              <img 
                src={lorImage} 
                alt="Letter of Recommendation" 
                className="rounded-xl border border-border bg-white shadow-xl pointer-events-none"
              />
            </motion.div>
            
            {/* Certificate Image - positioned in front */}
            <motion.div 
              className="relative z-10 w-4/5 -rotate-2 transition-transform duration-500 hover:rotate-0 cursor-pointer"
              onClick={() => setExpandedImage(certImage)}
              layoutId="cert-image"
            >
              <img 
                src={certImage} 
                alt="Completion Certificate" 
                className="rounded-xl border border-border bg-white shadow-2xl ring-1 ring-black/5 pointer-events-none"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {expandedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setExpandedImage(null)}
          >
            <button 
              className="absolute right-6 top-6 rounded-full bg-black/50 p-2 text-white hover:bg-black/80 transition-colors"
              onClick={() => setExpandedImage(null)}
            >
              <X className="size-6" />
            </button>
            <motion.img
              layoutId={expandedImage === lorImage ? "lor-image" : "cert-image"}
              src={expandedImage}
              alt="Expanded view"
              className="max-h-[90vh] max-w-full rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function FaqSection({ items = FAQS }: { items?: { q: string; a: string }[] }) {
  return (
    <section className="section-pad bg-card">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Questions students ask us most" />
        <Accordion type="single" collapsible className="mt-10">
          {items.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-left text-base font-medium">{f.q}</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-brand-gradient px-6 py-16 text-center sm:px-12">
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl">
              Ready to Start Your Career Journey?
            </h2>
            <p className="mt-4 text-base text-primary-foreground/80">
              Choose your skill, apply for an internship, and start building real-world experience
              today.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" variant="secondary" className="rounded-full px-8">
                <Link to="/courses">Explore Programs</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="rounded-full bg-primary-foreground/15 px-8 text-primary-foreground ring-1 ring-primary-foreground/40 hover:bg-primary-foreground/25"
              >
                <a href="https://docs.google.com/forms/d/e/1FAIpQLSd4_SK1VOzCzuGnub98d9worKJv7LOK6TvVrUmRlOZWUNJP7w/viewform?usp=publish-editor" target="_blank" rel="noopener noreferrer">Apply Now</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}