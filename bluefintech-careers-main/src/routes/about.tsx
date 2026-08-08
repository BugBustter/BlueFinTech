import { createFileRoute } from "@tanstack/react-router";
import { Target, Compass, HeartHandshake } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaSection, StatsSection } from "@/components/site/Sections";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About BlueFinTech — Our Mission and Team" },
      {
        name: "description",
        content:
          "BlueFinTech is an edtech company running mentor-led internships that turn classroom knowledge into practical, hireable experience.",
      },
      { property: "og:title", content: "About BlueFinTech" },
      {
        property: "og:description",
        content: "Why we build internships around real projects and honest mentorship.",
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Target,
    title: "Outcomes over attendance",
    desc: "We measure success by what you can show after the program, not by hours logged.",
  },
  {
    icon: Compass,
    title: "Honest mentorship",
    desc: "Mentors are working professionals who give direct, specific feedback on your work.",
  },
  {
    icon: HeartHandshake,
    title: "Accessible by design",
    desc: "Flexible schedules, beginner-friendly tracks and no gatekeeping on who can apply.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="We turn classroom theory into work experience"
        subtitle="BlueFinTech was founded by engineers and hiring managers who kept meeting bright students with empty resumes. We built the programs we wished existed."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Our mission</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Most students graduate having never shipped anything a stranger used. Our internships
              close that gap in 4 to 12 weeks: a real brief, a real mentor, weekly reviews and a
              capstone you can defend in an interview.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              We work with hiring partners across product, analytics and security teams to keep the
              curriculum honest about what entry-level roles actually require — and we update it
              every quarter based on that feedback.
            </p>
          </div>
          <div className="grid gap-5">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary">
                  <v.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />
      <CtaSection />
    </>
  );
}