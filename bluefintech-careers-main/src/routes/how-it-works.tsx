import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CtaSection, FaqSection, HowItWorksSection, WhySection } from "@/components/site/Sections";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — BlueFinTech Internships" },
      {
        name: "description",
        content:
          "Four steps from browsing programs to earning a certificate: choose a program, apply, start learning, complete and get certified.",
      },
      { property: "og:title", content: "How BlueFinTech Internships Work" },
      {
        property: "og:description",
        content: "Choose, apply, learn, get certified — the full process explained.",
      },
    ],
  }),
  component: HowItWorksPage,
});

const weekly = [
  { title: "Live mentor session", desc: "A weekly session covering the module and answering blockers." },
  { title: "Guided assignment", desc: "A graded task that builds one piece of your capstone." },
  { title: "Code / design review", desc: "Written feedback on your submission within 48 hours." },
  { title: "Peer stand-up", desc: "Short cohort check-in to share progress and unblock each other." },
];

function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="A simple path from applying to certified"
        subtitle="No entrance exam, no long waiting list. Apply this week and start with the next cohort."
      />
      <HowItWorksSection />

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold">What a typical week looks like</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {weekly.map((w) => (
              <div key={w.title} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <h3 className="font-semibold">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhySection />
      <FaqSection />
      <CtaSection />
    </>
  );
}