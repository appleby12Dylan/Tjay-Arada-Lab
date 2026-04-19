import { ExternalLink, MapPin } from "lucide-react";
import { useEffect, useRef } from "react";
import { SectionHeading } from "./About";

type Role = {
  company: string;
  url: string;
  title: string;
  period: string;
  location: string;
  blurb: string;
};

const roles: Role[] = [
  {
    company: "Karbon",
    url: "https://karbonhq.com",
    title: "Senior Software Engineer",
    period: "Oct 2024 – Present",
    location: "Remote · Distributed (US/AU)",
    blurb:
      "Owning the work-item engine — React optimistic updates, the Laravel state machine, the Postgres check constraints, the SQS FIFO webhook pipeline. Every meaningful feature ships behind a LaunchDarkly flag, every consequential decision lands as an ADR a teammate in Sydney can act on by morning.",
  },
  {
    company: "DXC Technology Philippines",
    url: "https://dxc.com",
    title: "Senior Software Engineer",
    period: "Jul 2022 – Aug 2024",
    location: "Manila, PH · US enterprise clients",
    blurb:
      "Strangler-fig decompositions of decade-old Java monoliths for U.S. Fortune-500 clients in insurance, finance and healthcare. Authored hardened Terraform for SOC 2 / HIPAA environments and instrumented modernized services with OpenTelemetry, collapsing 3-stream log correlation into a single end-to-end trace.",
  },
  {
    company: "White Cloak Technologies",
    url: "https://whitecloak.com",
    title: "Software Engineer",
    period: "Jan 2019 – May 2022",
    location: "Manila, PH",
    blurb:
      "Built UnionBank&apos;s payment transaction layer — idempotent from line one, full saga pattern across debit / clearing / credit, six-state status UI replacing a binary spinner. Migrated a national telemedicine platform from Pusher to a self-hosted Socket.io cluster in 72 hours during the COVID quarantine surge without dropping a single live consultation.",
  },
  {
    company: "Lazada Philippines",
    url: "https://lazada.com.ph",
    title: "Software Engineer",
    period: "Oct 2015 – Dec 2018",
    location: "Manila, PH",
    blurb:
      "Killed the inventory race condition flagged in the 11.11 post-mortem by replacing FOR UPDATE row locks with an atomic Redis Lua decrement. Hardened checkout under flash-sale load — 500ms timeout budget on fraud scoring, async Beanstalkd queues for audit and notifications, MySQL read replicas to take pressure off the primary.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="container mx-auto px-4">
        <SectionHeading
          kicker="04 — Experience"
          title="Where I&apos;ve shipped"
          sub="Almost a decade across e-commerce, fintech, digital health and B2B SaaS."
        />

        <div className="relative mx-auto mt-16 max-w-4xl">
          {/* Animated flowing line */}
          <div className="absolute left-4 top-0 h-full w-[2px] timeline-line md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12">
            {roles.map((r, i) => (
              <TimelineItem key={r.company} role={r} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ role, index }: { role: Role; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.remove("opacity-0", "translate-y-6");
            el.classList.add("opacity-100", "translate-y-0");
          }
        });
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const left = index % 2 === 0;

  return (
    <div
      ref={ref}
      className="relative grid translate-y-6 grid-cols-[40px_1fr] gap-4 opacity-0 transition-all duration-700 md:grid-cols-2 md:gap-10"
    >
      {/* Node */}
      <div className="relative flex justify-center md:absolute md:left-1/2 md:top-6 md:-translate-x-1/2">
        <div className="relative grid h-8 w-8 place-items-center">
          <span className="absolute h-8 w-8 animate-ping rounded-full bg-accent/30" />
          <span className="relative h-3.5 w-3.5 rounded-full bg-gradient-to-br from-primary to-accent shadow-[0_0_18px_2px_var(--color-accent)]" />
        </div>
      </div>

      {/* Card */}
      <div className={left ? "md:col-start-1 md:pr-8 md:text-right" : "md:col-start-2 md:pl-8"}>
        <div className="glass rounded-2xl p-6 transition-all hover:border-primary/40 hover:shadow-lg">
          <p className="font-mono text-xs text-accent">{role.period}</p>
          <h3 className="mt-1 font-display text-lg font-bold">{role.title}</h3>
          <a
            href={role.url}
            target="_blank"
            rel="noreferrer"
            className={`mt-1 inline-flex items-center gap-1 text-base font-semibold text-gradient hover:underline ${
              left ? "md:flex-row-reverse" : ""
            }`}
          >
            {role.company}
            <ExternalLink className="h-3.5 w-3.5 opacity-70" />
          </a>
          <p className={`mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground ${
            left ? "md:flex-row-reverse" : ""
          }`}>
            <MapPin className="h-3 w-3" />
            {role.location}
          </p>
          <p
            className="mt-4 text-sm leading-relaxed text-muted-foreground"
            dangerouslySetInnerHTML={{ __html: role.blurb }}
          />
        </div>
      </div>
    </div>
  );
}
