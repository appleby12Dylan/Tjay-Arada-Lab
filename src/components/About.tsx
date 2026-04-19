import { useState } from "react";
import { GraduationCap, User, Users, Compass, ListChecks, Workflow, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const softSkills = [
  { icon: Users, name: "Team Leadership", desc: "Mentors mid-level engineers, runs code reviews, sets the bar for quality without slowing the team down." },
  { icon: Compass, name: "Architecture Design", desc: "Designs services and data flows for the long haul — idempotency, sagas, bounded contexts, observability built in from day one." },
  { icon: ListChecks, name: "Project Management", desc: "Owns features end-to-end across timezones using ADRs, written handoffs, and feature flags so delivery never blocks on a single sync call." },
  { icon: Workflow, name: "Cross-functional Collaboration", desc: "Works fluidly with product, ops, compliance and design — shipped PCI-DSS / HIPAA / SOC 2 features in regulated environments." },
  { icon: MessageSquare, name: "Stakeholder Communication", desc: "Translates technical tradeoffs for non-engineers, front-loads decisions in async updates so U.S. teams can act first thing in their morning." },
];

export function About() {
  const [tab, setTab] = useState<"about" | "education">("about");

  return (
    <section id="about" className="relative py-28">
      <div className="container mx-auto px-4">
        <SectionHeading kicker="01 — About" title="A senior engineer who ships" />

        <div className="mx-auto mt-10 max-w-5xl">
          <div className="glass inline-flex rounded-xl p-1">
            <TabButton active={tab === "about"} onClick={() => setTab("about")} icon={<User className="h-4 w-4" />}>
              About
            </TabButton>
            <TabButton active={tab === "education"} onClick={() => setTab("education")} icon={<GraduationCap className="h-4 w-4" />}>
              Education
            </TabButton>
          </div>

          {tab === "about" ? (
            <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
              <div className="glass rounded-2xl p-7">
                <h3 className="font-display text-xl font-semibold">Summary</h3>
                <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                  <p>
                    Senior full-stack engineer with close to a decade of hands-on production work
                    across <span className="text-foreground">e-commerce, fintech, digital health,
                    and B2B SaaS</span>. I write frontend and backend code in the same week, own the
                    deployment pipeline that ships both, and stay accountable when something breaks
                    in production at 2 AM.
                  </p>
                  <p>
                    I&apos;ve built payment rails for one of the Philippines&apos; leading digital
                    banks, scaled telemedicine infrastructure through a public health crisis,
                    modernized legacy enterprise systems for U.S. Fortune 500 clients, and shipped
                    workflow software used daily by accounting firms.
                  </p>
                  <p>
                    I work with U.S.-based teams across a 12-hour timezone gap and have learned to
                    make that distance a non-issue — through ADRs, async handoffs, and decisions
                    front-loaded in writing so the next shift can move without waiting on me.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {softSkills.map((s) => (
                  <div key={s.name} className="glass group rounded-xl p-4 transition-colors hover:border-primary/40">
                    <div className="flex items-start gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
                        <s.icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-semibold">{s.name}</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-[1fr_1fr]">
              <div className="glass rounded-2xl p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-accent">2011 — 2015</p>
                    <h3 className="font-display text-lg font-semibold">University of North Dakota</h3>
                  </div>
                </div>
                <p className="mt-5 text-base font-semibold">Bachelor of Science in Computer Science</p>
                <p className="mt-1 text-sm text-muted-foreground">Grand Forks, North Dakota, USA</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Foundational coursework in algorithms, distributed systems, databases, and
                  software engineering. The starting point for everything I&apos;ve since shipped
                  in production across four continents&apos; worth of users.
                </p>
              </div>

              <div className="glass rounded-2xl p-7">
                <h3 className="font-display text-lg font-semibold">Continuous learning</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Almost a decade past graduation, what keeps me sharp isn&apos;t a credential —
                  it&apos;s reading post-mortems, writing ADRs for my own decisions, and shipping
                  to real users in regulated industries where being wrong has consequences.
                </p>
                <ul className="mt-5 space-y-2 text-sm">
                  {[
                    "Distributed systems & saga patterns",
                    "Cloud architecture (AWS, GCP, Azure)",
                    "Compliance: PCI-DSS, HIPAA, SOC 2",
                    "Observability (OpenTelemetry, Sentry)",
                  ].map((x) => (
                    <li key={x} className="flex items-center gap-2 text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all",
        active
          ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {icon}
      {children}
    </button>
  );
}

export function SectionHeading({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{kicker}</p>
      <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h2>
      {sub && <p className="mt-3 text-muted-foreground">{sub}</p>}
    </div>
  );
}
