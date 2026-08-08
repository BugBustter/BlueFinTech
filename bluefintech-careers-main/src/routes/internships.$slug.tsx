import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  Award,
  Building2,
  CalendarClock,
  CheckCircle2,
  IndianRupee,
  MapPin,
  Timer,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FaqSection } from "@/components/site/Sections";
import { getProgram, FAQS } from "@/data/site";

export const Route = createFileRoute("/internships/$slug")({
  loader: ({ params }) => {
    const program = getProgram(params.slug);
    if (!program) throw notFound();
    return { name: program.name, short: program.short };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Internship not found — BlueFinTech" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.name} Internship — BlueFinTech`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.short },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.short },
      ],
    };
  },
  notFoundComponent: NotFoundProgram,
  component: InternshipDetail,
});

function NotFoundProgram() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-2xl font-bold">Internship not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        This program may have closed. Browse all open internships instead.
      </p>
      <Button asChild className="mt-6 rounded-full px-6">
        <Link to="/internships">View all internships</Link>
      </Button>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="text-xl font-semibold">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function InternshipDetail() {
  const { slug } = Route.useParams();
  const program = getProgram(slug)!;
  const Icon = program.icon;

  const facts = [
    { icon: Building2, label: "Organisation", value: program.company },
    { icon: Timer, label: "Duration", value: program.duration },
    { icon: MapPin, label: "Location", value: program.location },
    { icon: Users, label: "Openings", value: `${program.openings} seats` },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-navy-deep">
        <div className="pointer-events-none absolute -right-20 top-0 size-96 rounded-full bg-electric/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
          <Link to="/internships" className="text-sm text-primary-foreground/70 hover:text-primary-foreground">
            ← All internships
          </Link>
          <div className="mt-6 flex flex-wrap items-start gap-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary-foreground/10 text-primary-foreground">
              <Icon className="size-7" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-soft">
                {program.category}
              </p>
              <h1 className="mt-2 text-3xl font-bold text-primary-foreground sm:text-4xl">
                {program.name} Internship
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/75">
                {program.short}
              </p>
            </div>
            <Button asChild size="lg" variant="secondary" className="rounded-full px-8">
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSd4_SK1VOzCzuGnub98d9worKJv7LOK6TvVrUmRlOZWUNJP7w/viewform?usp=publish-editor" target="_blank" rel="noopener noreferrer">
                Apply Now
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-6">
          {facts.map((f) => (
            <div key={f.label}>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <f.icon className="size-3.5 text-primary" /> {f.label}
              </p>
              <p className="mt-1 text-sm font-semibold">{f.value}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-12">
          <section>
            <h2 className="text-xl font-semibold">Overview</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{program.overview}</p>
          </section>

          <List title="What you will learn" items={program.learn} />

          <section>
            <h2 className="text-xl font-semibold">Skills covered</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {program.skills.map((s) => (
                <Badge key={s} className="rounded-full bg-accent text-accent-foreground">
                  {s}
                </Badge>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Tools &amp; technologies</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {program.tools.map((t) => (
                <Badge key={t} variant="secondary" className="rounded-full font-normal">
                  {t}
                </Badge>
              ))}
            </div>
          </section>

          <List title="Eligibility" items={program.eligibility} />
          <List title="Responsibilities" items={program.responsibilities} />
          <List title="Projects you will build" items={program.projects} />

          <section>
            <h2 className="text-xl font-semibold">Certificate</h2>
            <div className="mt-4 flex gap-4 rounded-2xl border border-border bg-card p-5">
              <Award className="size-6 shrink-0 text-primary" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                On completing the capstone and weekly submissions you receive a verifiable
                BlueFinTech internship certificate with a unique ID, shareable directly to LinkedIn.
              </p>
            </div>
          </section>

          <List title="Benefits" items={program.benefits} />

          <section>
            <h2 className="text-xl font-semibold">Selection process</h2>
            <ol className="mt-4 space-y-3">
              {[
                "Submit your online application (5 minutes)",
                "Application and resume review by our team",
                "Short skill or aptitude check relevant to the track",
                "Brief mentor call for shortlisted candidates",
                "Offer letter and onboarding into the cohort",
              ].map((s, i) => (
                <li key={s} className="flex gap-4 text-sm text-muted-foreground">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <span className="pt-1">{s}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">

            <p className="mt-4 text-sm text-muted-foreground">
              {program.openings} seats · {program.mode} · {program.level}
            </p>
            <Button asChild className="mt-6 w-full rounded-full">
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSd4_SK1VOzCzuGnub98d9worKJv7LOK6TvVrUmRlOZWUNJP7w/viewform?usp=publish-editor" target="_blank" rel="noopener noreferrer">
                Apply Now
              </a>
            </Button>
            <Button asChild variant="outline" className="mt-3 w-full rounded-full">
              <Link to="/contact">Ask a question</Link>
            </Button>
          </div>
        </aside>
      </div>

      <FaqSection items={FAQS.slice(0, 5)} />
    </>
  );
}