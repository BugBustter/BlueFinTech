import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES, PROGRAMS, type Program } from "@/data/site";
import { ProgramCard } from "./ProgramCard";
import { InternshipCard } from "./InternshipCard";

type Props = { variant?: "course" | "internship"; initialCategory?: string };

export function ProgramExplorer({ variant = "course", initialCategory = "All" }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [level, setLevel] = useState("All");
  const [mode, setMode] = useState("All");
  const [duration, setDuration] = useState("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROGRAMS.filter((p: Program) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.short.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.skills.some((s) => s.toLowerCase().includes(q));
      const matchesCategory = category === "All" || p.category === category;
      const matchesLevel = level === "All" || p.level === level;
      const matchesMode = mode === "All" || p.mode === mode;
      const matchesDuration =
        duration === "All" ||
        (duration === "short" && p.weeks <= 6) ||
        (duration === "medium" && p.weeks > 6 && p.weeks <= 10) ||
        (duration === "long" && p.weeks > 10);
      return matchesQuery && matchesCategory && matchesLevel && matchesMode && matchesDuration;
    });
  }, [query, category, level, mode, duration]);

  return (
    <div>
      <div className="rounded-2xl border border-border bg-card p-4 shadow-soft sm:p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search internships, courses, or skills…"
            aria-label="Search internships, courses, or skills"
            className="h-12 rounded-full pl-11"
          />
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Select value={level} onValueChange={setLevel}>
            <SelectTrigger className="rounded-full" aria-label="Experience level">
              <SelectValue placeholder="Experience level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">Any experience level</SelectItem>
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediate">Intermediate</SelectItem>
              <SelectItem value="Advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>

          <Select value={duration} onValueChange={setDuration}>
            <SelectTrigger className="rounded-full" aria-label="Duration">
              <SelectValue placeholder="Duration" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">Any duration</SelectItem>
              <SelectItem value="short">Up to 6 weeks</SelectItem>
              <SelectItem value="medium">7 – 10 weeks</SelectItem>
              <SelectItem value="long">More than 10 weeks</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {["All", ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              category === c
                ? "border-transparent bg-brand-gradient text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="mt-5 text-sm text-muted-foreground">
        Showing <span className="font-semibold text-foreground">{results.length}</span> program
        {results.length === 1 ? "" : "s"}
      </p>

      {results.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border p-12 text-center">
          <p className="font-medium">No programs match those filters.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try clearing the search or picking a different category.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) =>
            variant === "internship" ? (
              <InternshipCard key={p.slug} program={p} />
            ) : (
              <ProgramCard key={p.slug} program={p} />
            ),
          )}
        </div>
      )}
    </div>
  );
}