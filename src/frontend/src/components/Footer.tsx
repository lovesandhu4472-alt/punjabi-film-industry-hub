import { Film, Heart, Mail } from "lucide-react";
import { ALL_DEPARTMENTS, DEPT_LABELS } from "../lib/departments";

export default function Footer() {
  const year = new Date().getFullYear();

  const featuredDepts = ALL_DEPARTMENTS.slice(0, 6);

  return (
    <footer
      className="border-t border-border/60 mt-0"
      style={{ background: "oklch(0.93 0.025 285)" }}
    >
      {/* Top gold line */}
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(to right, transparent, oklch(0.65 0.19 78 / 0.5) 30%, oklch(0.65 0.19 78 / 0.5) 70%, transparent)",
        }}
      />

      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-lg"
                style={{
                  background: "oklch(0.72 0.19 78 / 0.12)",
                  border: "1px solid oklch(0.72 0.19 78 / 0.35)",
                }}
              >
                <Film className="h-5 w-5 text-primary" />
              </div>
              <span className="font-display text-xl font-bold gold-text">
                Punjabi Film Hub
              </span>
            </div>
            <p
              className="text-sm leading-relaxed max-w-xs mb-5"
              style={{ color: "oklch(0.32 0.1 280)" }}
            >
              The premier platform connecting Punjabi film industry
              professionals. Directors, actors, producers, and more — all in one
              place.
            </p>
            <div
              className="flex items-center gap-2 text-sm"
              style={{ color: "oklch(0.32 0.1 280)" }}
            >
              <Mail className="h-4 w-4 text-primary shrink-0" />
              <span>Punjab, India · Connecting Since 2024</span>
            </div>
          </div>

          {/* Departments */}
          <div>
            <h4
              className="font-display font-semibold mb-4 text-sm tracking-widest uppercase"
              style={{ color: "oklch(0.22 0.12 280)" }}
            >
              Departments
            </h4>
            <ul className="space-y-2">
              {featuredDepts.map((dept) => (
                <li key={dept}>
                  <a
                    href={`/department/${dept}`}
                    className="text-sm hover:text-primary transition-colors"
                    style={{ color: "oklch(0.35 0.1 280)" }}
                  >
                    {DEPT_LABELS[dept]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Join */}
          <div>
            <h4
              className="font-display font-semibold mb-4 text-sm tracking-widest uppercase"
              style={{ color: "oklch(0.22 0.12 280)" }}
            >
              Join Now
            </h4>
            <p
              className="text-sm mb-4 leading-relaxed"
              style={{ color: "oklch(0.35 0.1 280)" }}
            >
              Are you a Punjabi film industry professional? Create your
              portfolio and get discovered by directors and producers.
            </p>
            <a
              href="/profile/edit"
              className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors font-semibold"
            >
              Create your profile →
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="border-t border-border/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ color: "oklch(0.38 0.09 280)" }}
        >
          <p>© {year} Punjabi Film Industry Hub. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="h-3 w-3 text-accent fill-accent" /> for
            Punjab's Film Industry
          </p>
        </div>
      </div>
    </footer>
  );
}
