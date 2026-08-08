import { useMemo, useState, useSyncExternalStore } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Download, Search, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHero } from "@/components/site/PageHero";
import { applicationsStore, STATUSES, STATUS_TONE, type Status } from "@/lib/applications";
import { PROGRAMS } from "@/data/site";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — BlueFinTech" },
      {
        name: "description",
        content:
          "Internal BlueFinTech admin console for reviewing applications, updating statuses and managing internship programs.",
      },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin Dashboard — BlueFinTech" },
      { property: "og:description", content: "Manage applications and programs." },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const apps = useSyncExternalStore(
    applicationsStore.subscribe,
    applicationsStore.getAll,
    applicationsStore.getAll,
  );
  const [query, setQuery] = useState("");
  const [program, setProgram] = useState("All");
  const [status, setStatus] = useState("All");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return apps.filter(
      (a) =>
        (!q ||
          a.fullName.toLowerCase().includes(q) ||
          a.email.toLowerCase().includes(q) ||
          a.id.toLowerCase().includes(q) ||
          a.college.toLowerCase().includes(q)) &&
        (program === "All" || a.programSlug === program) &&
        (status === "All" || a.status === status),
    );
  }, [apps, query, program, status]);

  const stats = [
    { label: "Total applications", value: apps.length },
    { label: "Shortlisted", value: apps.filter((a) => a.status === "Shortlisted").length },
    { label: "Selected", value: apps.filter((a) => a.status === "Selected").length },
    { label: "Programs live", value: PROGRAMS.length },
  ];

  return (
    <>
      <PageHero
        eyebrow="Admin"
        title="Applications console"
        subtitle="Review, filter and progress every application. Changes save instantly."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <p className="text-3xl font-bold text-primary">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-3 lg:grid-cols-[1fr_16rem_16rem]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, email, college or ID…"
              aria-label="Search applications"
              className="h-11 rounded-full pl-11"
            />
          </div>
          <Select value={program} onValueChange={setProgram}>
            <SelectTrigger className="rounded-full" aria-label="Filter by internship">
              <SelectValue placeholder="All internships" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All internships</SelectItem>
              {PROGRAMS.map((p) => (
                <SelectItem key={p.slug} value={p.slug}>
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="rounded-full" aria-label="Filter by status">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All statuses</SelectItem>
              {STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="mt-6 space-y-4">
          {rows.length === 0 && (
            <p className="rounded-2xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
              No applications match these filters.
            </p>
          )}
          {rows.map((a) => (
            <article key={a.id} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold">{a.fullName}</h2>
                  <p className="truncate text-xs text-muted-foreground">
                    {a.id} · {a.email} · {a.phone}
                  </p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {a.college} · {a.degree} · {a.gradYear}
                  </p>
                </div>
                <Badge className={`shrink-0 rounded-full ${STATUS_TONE[a.status]}`}>{a.status}</Badge>
              </div>

              <p className="mt-4 text-sm">
                <span className="font-medium">{a.programName}</span>{" "}
                <span className="text-muted-foreground">· {a.level} · applied {a.appliedAt}</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.intro}</p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <Select value={a.status} onValueChange={(v) => applicationsStore.setStatus(a.id, v as Status)}>
                  <SelectTrigger className="w-48 rounded-full" aria-label={`Change status for ${a.fullName}`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUSES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button size="sm" variant="outline" className="rounded-full">
                  <Download className="size-4" /> {a.resumeName || "No resume"}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="rounded-full text-destructive"
                  onClick={() => applicationsStore.remove(a.id)}
                >
                  <Trash2 className="size-4" /> Delete
                </Button>
              </div>
            </article>
          ))}
        </div>

        <h2 className="mt-14 text-xl font-semibold">Programs</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[40rem] text-sm">
            <thead className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Program</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Duration</th>
                <th className="px-5 py-3">Openings</th>
                <th className="px-5 py-3">Applications</th>
              </tr>
            </thead>
            <tbody>
              {PROGRAMS.map((p) => (
                <tr key={p.slug} className="border-b border-border last:border-0">
                  <td className="px-5 py-3 font-medium">{p.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">{p.category}</td>
                  <td className="px-5 py-3 text-muted-foreground">{p.duration}</td>
                  <td className="px-5 py-3 text-muted-foreground">{p.openings}</td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {apps.filter((a) => a.programSlug === p.slug).length}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}