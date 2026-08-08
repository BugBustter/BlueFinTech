import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Youtube } from "lucide-react";
import { Logo } from "./Navbar";
import { PROGRAMS } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
            BlueFinTech runs mentor-led internship and training programs that give students real
            project experience, verified certificates and a resume worth reading.
          </p>
          <div className="mt-5 flex gap-2">
            {[
              { Icon: Linkedin, href: "https://www.linkedin.com/in/blue-fintech-582740428" },
              { Icon: Twitter, href: "#" },
              { Icon: Instagram, href: "#" },
              { Icon: Youtube, href: "#" },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target={href !== "#" ? "_blank" : undefined}
                rel={href !== "#" ? "noopener noreferrer" : undefined}
                aria-label="BlueFinTech social profile"
                className="grid size-9 place-items-center rounded-lg bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/90">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/70">
            {[
              { to: "/internships", label: "Internships" },
              { to: "/about", label: "About Us" },
              { to: "/how-it-works", label: "How It Works" },
              { to: "https://docs.google.com/forms/d/e/1FAIpQLSd4_SK1VOzCzuGnub98d9worKJv7LOK6TvVrUmRlOZWUNJP7w/viewform?usp=publish-editor", label: "Apply Now" },
            ].map((l) => (
              <li key={l.to}>
                {l.to.startsWith("http") ? (
                  <a href={l.to} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary-foreground">
                    {l.label}
                  </a>
                ) : (
                  <Link to={l.to} className="transition-colors hover:text-primary-foreground">
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/90">
            Internship Programs
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/70">
            {PROGRAMS.slice(0, 7).map((p) => (
              <li key={p.slug}>
                <Link
                  to="/internships/$slug"
                  params={{ slug: p.slug }}
                  className="transition-colors hover:text-primary-foreground"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/90">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/70">
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 size-4 shrink-0" />
              <a href="mailto:bluefintechpvtltd@gmail.com" className="hover:text-primary-foreground">
                bluefintechpvtltd@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              <span>Noida sector 87 block 1</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} BlueFinTech. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-primary-foreground">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-primary-foreground">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}