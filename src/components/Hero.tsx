import { ArrowRight, Download, Github, Linkedin, MapPin, Mail } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center pt-24">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="text-muted-foreground">
                Open to U.S. Remote · EST/CST overlap
              </span>
            </div>

            <div>
              <p className="font-mono text-sm text-accent">Hi, I'm</p>
              <h1 className="mt-2 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                T Jay <span className="text-gradient">Arada</span>
              </h1>
              <p className="mt-4 text-xl font-medium text-muted-foreground sm:text-2xl">
                Senior Software Engineer
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I build, ship and architect production systems end-to-end — from React UIs and
              distributed backends to the deployment pipelines that carry them. Close to a decade
              across <span className="text-foreground">fintech, digital health, e-commerce</span>{" "}
              and <span className="text-foreground">B2B SaaS</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-5 py-3 text-sm font-semibold text-primary-foreground glow-primary transition-transform hover:scale-[1.02]"
              >
                Get in touch
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
              >
                <Download className="h-4 w-4" />
                See my work
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-muted-foreground">
              <a
                href="https://github.com/amnweb"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/t-jay-arada"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a
                href="mailto:arada.tjay8@gmail.com"
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4" /> Email
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" /> Lipa City, PH
              </span>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="glass relative mx-auto aspect-square max-w-md rounded-3xl p-6 animate-float">
              <div className="absolute -top-3 -left-3 rounded-lg border border-border bg-background px-3 py-1 font-mono text-xs text-accent">
                ~/portfolio
              </div>
              <pre className="font-mono text-[13px] leading-relaxed text-muted-foreground">
{`const tjay = {
  role: "Senior Software Engineer",
  yoe: 9,
  stack: ["TypeScript", "Node", "React",
          "Laravel", "Postgres", "AWS"],
  domains: [
    "fintech",
    "digital health",
    "e-commerce",
    "B2B SaaS",
  ],
  shipped: {
    payments: "UnionBank PESONet/InstaPay",
    telemed: "Pusher → self-hosted Socket.io",
    workflow: "Karbon work-item engine",
  },
  oncall: true,
  timezone: "PHT · works EST/CST",
};

export default tjay;`}
              </pre>
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-tr from-primary/10 via-transparent to-accent/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
