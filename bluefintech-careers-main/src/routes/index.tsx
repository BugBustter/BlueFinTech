import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Hero3DScene } from "@/components/site/Hero3DScene";
import { ProgramExplorer } from "@/components/site/ProgramExplorer";
import { InternshipCard } from "@/components/site/InternshipCard";

import { AnimatedSection } from "@/components/AnimatedSection";
import {
  CtaSection,
  FaqSection,
  HowItWorksSection,
  SectionHeading,
  StatsSection,
  WhySection,
  CertificateSection,
} from "@/components/site/Sections";
import { PROGRAMS } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BlueFinTech — Industry-Ready Internships for Students" },
      {
        name: "description",
        content:
          "Launch your career with BlueFinTech internships in coding, data, AI, design, marketing, HR and cybersecurity. Real projects, mentors and certificates.",
      },
      { property: "og:title", content: "BlueFinTech — Industry-Ready Internships" },
      {
        property: "og:description",
        content: "Learn practical skills, work on real projects and earn a verified certificate.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = PROGRAMS.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      <section className="relative overflow-hidden bg-navy-deep">
        <div className="pointer-events-none absolute -right-32 -top-32 size-[36rem] rounded-full bg-electric/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-1.5 text-xs font-medium text-primary-foreground/90">
              <Sparkles className="size-3.5" /> Learn. Build. Intern. Grow.
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] text-primary-foreground sm:text-5xl lg:text-6xl">
              Launch Your Career with Industry-Ready Internships
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
              Learn practical skills, work on real-world projects, earn certificates, and build
              experience that makes your resume stand out.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="secondary" className="rounded-full px-8">
                <Link to="/internships">
                  Explore Internships <ArrowRight className="size-4" />
                </Link>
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
          <div className="relative">
            <Hero3DScene />
          </div>
        </div>
      </section>

      <AnimatedSection delay={0.2}>
        <StatsSection />
      </AnimatedSection>
      <section id="programs" className="section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Internship programs"
            title="Pick the skill you want to build"
            subtitle="Fourteen mentor-led tracks across development, data, design, business and security — filter to find yours."
          />
          <div className="mt-12">
            <ProgramExplorer />
          </div>
        </div>
      </section>



      <AnimatedSection>
        <WhySection />
      </AnimatedSection>
      <AnimatedSection>
        <HowItWorksSection />
      </AnimatedSection>




      <AnimatedSection>
        <CertificateSection />
      </AnimatedSection>
      <AnimatedSection>
        <FaqSection />
      </AnimatedSection>
      <AnimatedSection>
        <CtaSection />
      </AnimatedSection>
    </>
  );
}
