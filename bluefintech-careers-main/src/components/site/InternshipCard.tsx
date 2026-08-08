import { Link } from "@tanstack/react-router";
import { Building2, CalendarClock, IndianRupee, MapPin, Timer, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Program } from "@/data/site";

export function InternshipCard({ program }: { program: Program }) {
  const Icon = program.icon;
  return (
    <article className="card-lift flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-primary-foreground">
            <Icon className="size-5" />
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold">{program.name} Intern</h3>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <Building2 className="size-3.5" /> {program.company}
            </p>
          </div>
        </div>
        <Badge className="shrink-0 rounded-full bg-accent text-accent-foreground">
          {program.mode}
        </Badge>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Timer className="size-4 shrink-0 text-primary" /> {program.duration}
        </div>

        <div className="flex items-center gap-2">
          <MapPin className="size-4 shrink-0 text-primary" /> {program.location}
        </div>
        <div className="flex items-center gap-2">
          <Users className="size-4 shrink-0 text-primary" /> {program.openings} openings
        </div>

      </dl>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {program.skills.map((s) => (
          <Badge key={s} variant="secondary" className="rounded-full font-normal">
            {s}
          </Badge>
        ))}
      </div>

      <div className="mt-6 flex gap-2">
        <Button asChild size="sm" className="flex-1 rounded-full">
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSd4_SK1VOzCzuGnub98d9worKJv7LOK6TvVrUmRlOZWUNJP7w/viewform?usp=publish-editor" target="_blank" rel="noopener noreferrer">
            Apply Now
          </a>
        </Button>
      </div>
    </article>
  );
}