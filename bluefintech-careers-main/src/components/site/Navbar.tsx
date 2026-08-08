import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Hexagon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/", label: "Home" },
  { to: "/internships", label: "Internships" },
  { to: "/about", label: "About Us" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/contact", label: "Contact" },
] as const;

import logoImage from "@/assets/logo-transparent.png";
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2 group">
      <img src={logoImage} alt="BlueFinTech Logo" className="h-8 w-auto transition-transform duration-300 group-hover:scale-105" />
      <span
        className={`font-display text-lg font-bold tracking-tight transition-colors duration-300 ${light ? "text-primary-foreground" : "text-foreground group-hover:text-primary"}`}
      >
        Blue<span className={light ? "opacity-80" : "text-primary"}>Fin</span>Tech
      </span>
    </span>
  );
}

function NavLinks() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="ml-auto hidden items-center gap-2 lg:flex">
      {links.map((l, index) => {
        const isActive = l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
        return (
          <Link
            key={l.to}
            to={l.to}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {hoveredIndex === index && (
              <motion.div
                layoutId="navbar-hover"
                className="absolute inset-0 z-0 rounded-full bg-accent/80"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{l.label}</span>
          </Link>
        );
      })}
      <Button asChild size="sm" className="ml-4 rounded-full px-6 shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
        <a href="https://docs.google.com/forms/d/e/1FAIpQLSd4_SK1VOzCzuGnub98d9worKJv7LOK6TvVrUmRlOZWUNJP7w/viewform?usp=publish-editor" target="_blank" rel="noopener noreferrer">Apply Now</a>
      </Button>
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 mx-4 sm:mx-6 lg:mx-auto max-w-7xl transition-all duration-300">
      <nav className="flex h-16 items-center gap-4 rounded-2xl border border-border/50 bg-background/70 px-4 shadow-sm backdrop-blur-xl supports-[backdrop-filter]:bg-background/40 sm:px-6">
        <Link to="/" className="shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <NavLinks />

        <div className="ml-auto flex items-center gap-3 lg:hidden">
          <Button asChild size="sm" className="rounded-full px-5 shadow-sm">
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSd4_SK1VOzCzuGnub98d9worKJv7LOK6TvVrUmRlOZWUNJP7w/viewform?usp=publish-editor" target="_blank" rel="noopener noreferrer">Apply Now</a>
          </Button>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full bg-accent/50 text-foreground transition-colors hover:bg-accent"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 right-0 top-20 overflow-hidden rounded-2xl border border-border/50 bg-background/95 shadow-xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col p-4">
              {[...links, { to: "/admin", label: "Admin" } as const].map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: l.to === "/" }}
                  activeProps={{ className: "bg-primary/10 text-primary" }}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}