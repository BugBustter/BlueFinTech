import { Link } from "@tanstack/react-router";
import { Award, Clock, Signal, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Program } from "@/data/site";

export function ProgramCard({ program }: { program: Program }) {
  const Icon = program.icon;
  return (
    <article className="card-lift flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft">
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent text-primary">
          <Icon className="size-6" />
        </span>
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-foreground">{program.name}</h3>
          <p className="text-xs font-medium text-primary">{program.category}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{program.short}</p>

      <dl className="mt-5 grid grid-cols-2 gap-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Clock className="size-4 shrink-0 text-primary" />
          <span>{program.duration}</span>
        </div>
        <div className="flex items-center gap-2">
          <Signal className="size-4 shrink-0 text-primary" />
          <span>{program.level}</span>
        </div>
        <div className="flex items-center gap-2">
          <Wifi className="size-4 shrink-0 text-primary" />
          <span>{program.mode}</span>
        </div>
        <div className="flex items-center gap-2">
          <Award className="size-4 shrink-0 text-primary" />
          <span>{program.certificate ? "Certificate" : "No certificate"}</span>
        </div>
      </dl>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {program.skills.slice(0, 3).map((s) => (
          <Badge key={s} variant="secondary" className="rounded-full font-normal">
            {s}
          </Badge>
        ))}
      </div>

      <div className="mt-6 flex gap-2 pt-1">
        <Button asChild size="sm" className="flex-1 rounded-full">
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSd4_SK1VOzCzuGnub98d9worKJv7LOK6TvVrUmRlOZWUNJP7w/viewform?usp=publish-editor" target="_blank" rel="noopener noreferrer">
            Apply Now
          </a>
        </Button>
      </div>
    </article>
  );
}