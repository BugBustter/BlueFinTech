import { useSyncExternalStore } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, BookOpen, Download, GraduationCap, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PageHero } from "@/components/site/PageHero";
import { applicationsStore, STATUSES, STATUS_TONE } from "@/lib/applications";
import { getProgram } from "@/data/site";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Student Dashboard — BlueFinTech" },
      {
        name: "description",
        content:
          "Track your BlueFinTech applications, check status, follow internship progress and download your certificate.",
      },
      { property: "og:title", content: "Student Dashboard — BlueFinTech" },
      { property: "og:description", content: "Your applications, progress and certificates." },
    ],
  }),
  component: DashboardPage,
});

function useApplications() {
  return useSyncExternalStore(
    applicationsStore.subscribe,
    applicationsStore.getAll,
    applicationsStore.getAll,
  );
}

function DashboardPage() {
  const apps = useApplications();

  return (
    <>
      <PageHero
        eyebrow="Student dashboard"
        title="Your applications and progress"
        subtitle="Everything you've applied to, where it stands, and what to do next."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: BookOpen, label: "Applications", value: apps.length },
            {
              icon: GraduationCap,
              label: "In progress",
              value: apps.filter((a) => a.status !== "Completed").length,
            },
            {
              icon: Award,
              label: "Certificates",
              value: apps.filter((a) => a.status === "Completed").length,
            },
            {
              icon: User,
              label: "Selected",
              value: apps.filter((a) => a.status === "Selected").length,
            },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <s.icon className="size-5 text-primary" />
              <p className="mt-4 text-3xl font-bold">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 text-xl font-semibold">Applied internships</h2>

        {apps.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-border p-12 text-center">
            <p className="font-medium">You haven't applied yet.</p>
            <Button asChild className="mt-5 rounded-full px-6">
              <Link to="/internships">Browse internships</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            {apps.map((a) => {
              const program = getProgram(a.programSlug);
              const stepIndex = STATUSES.indexOf(a.status);
              return (
                <article
                  key={a.id}
                  className="rounded-2xl border border-border bg-card p-6 shadow-soft"
                >
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-semibold">{a.programName}</h3>
                      <p className="text-xs text-muted-foreground">
                        {a.id} · applied {a.appliedAt} · {a.level}
                      </p>
                    </div>
                    <Badge className={`shrink-0 rounded-full ${STATUS_TONE[a.status]}`}>
                      {a.status}
                    </Badge>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {STATUSES.map((s, i) => (
                      <span
                        key={s}
                        className={`rounded-full px-3 py-1 text-xs ${
                          i <= stepIndex
                            ? "bg-primary/10 font-medium text-primary"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Internship progress</span>
                      <span>{a.progress}%</span>
                    </div>
                    <Progress value={a.progress} className="mt-2 h-2" />
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {program && (
                      <Button asChild size="sm" variant="outline" className="rounded-full">
                        <Link to="/internships/$slug" params={{ slug: program.slug }}>
                          Course materials
                        </Link>
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-full"
                      disabled={a.status !== "Completed"}
                    >
                      <Download className="size-4" />
                      {a.status === "Completed" ? "Download certificate" : "Certificate locked"}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-12 rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h2 className="text-xl font-semibold">Profile</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Your details are taken from your most recent application. Submitting a new application
            updates them.
          </p>
          {apps[0] && (
            <dl className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                ["Name", apps[0].fullName],
                ["Email", apps[0].email],
                ["Phone", apps[0].phone],
                ["College", apps[0].college],
                ["Degree", apps[0].degree],
                ["Graduation", apps[0].gradYear],
              ].map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">{k}</dt>
                  <dd className="truncate text-sm font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <Button asChild variant="outline" className="mt-6 w-full">
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSd4_SK1VOzCzuGnub98d9worKJv7LOK6TvVrUmRlOZWUNJP7w/viewform?usp=publish-editor" target="_blank" rel="noopener noreferrer">Update via new application</a>
          </Button>
        </div>
      </section>
    </>
  );
}