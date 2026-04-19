import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./About";
import { cn } from "@/lib/utils";

import imgKarbon from "@/assets/proj-karbon.jpg";
import imgInsurance from "@/assets/proj-insurance.jpg";
import imgCloud from "@/assets/proj-cloud.jpg";
import imgUnionbank from "@/assets/proj-unionbank.jpg";
import imgBanking2 from "@/assets/proj-banking2.jpg";
import imgTelemed from "@/assets/proj-telemed.jpg";
import imgBooking from "@/assets/proj-booking.jpg";
import imgEcommerce from "@/assets/proj-ecommerce.jpg";

type Category = "all" | "fintech" | "healthcare" | "saas" | "enterprise" | "ecommerce";

type Project = {
  title: string;
  owner: string;
  url: string;
  image: string;
  category: Exclude<Category, "all">;
  desc: string;
  tags: string[];
};

// Sorted: latest company first; within each company fintech then healthcare then others
const PROJECTS: Project[] = [
  // Karbon (latest)
  {
    title: "Work Item Detail View",
    owner: "Karbon",
    url: "https://karbonhq.com",
    image: imgKarbon,
    category: "saas",
    desc: "Built React optimistic-update UI cutting perceived update latency from ~800ms to instant.",
    tags: ["React", "TypeScript", "Laravel"],
  },
  {
    title: "Email-to-Workflow Pipeline",
    owner: "Karbon",
    url: "https://karbonhq.com",
    image: imgCloud,
    category: "saas",
    desc: "Rebuilt Gmail/Outlook webhook ingestion on SQS FIFO + dedup table, zero duplicate work items.",
    tags: ["AWS SQS", "Node.js", "PostgreSQL"],
  },
  // DXC
  {
    title: "Insurance Workflow Modernization",
    owner: "DXC Technology",
    url: "https://dxc.com",
    image: imgInsurance,
    category: "enterprise",
    desc: "Replaced legacy JSP screens with React in shadow mode — matched baseline error rates within 1%.",
    tags: ["React", "Java", "AWS"],
  },
  {
    title: "Strangler-Fig Cloud Migration",
    owner: "DXC Technology",
    url: "https://dxc.com",
    image: imgCloud,
    category: "enterprise",
    desc: "Decomposed Java monoliths into bounded-context services on AWS with feature-flagged traffic shifting.",
    tags: ["Terraform", "EKS", "OpenTelemetry"],
  },
  // White Cloak — fintech first then healthcare
  {
    title: "UnionBank Payment Transactions",
    owner: "White Cloak · UnionBank",
    url: "https://unionbankph.com",
    image: imgUnionbank,
    category: "fintech",
    desc: "Idempotent PESONet/InstaPay transfer layer — every retry returned the original outcome safely.",
    tags: ["Laravel", "PostgreSQL", "Redis"],
  },
  {
    title: "Saga-Based Fund Transfer",
    owner: "White Cloak · UnionBank",
    url: "https://unionbankph.com",
    image: imgBanking2,
    category: "fintech",
    desc: "Implemented full saga across debit/clearing/credit with compensating queue jobs in Laravel.",
    tags: ["Laravel Queue", "Redis", "Sagas"],
  },
  {
    title: "Telemedicine Real-Time Layer",
    owner: "White Cloak · Telemed",
    url: "https://whitecloak.com",
    image: imgTelemed,
    category: "healthcare",
    desc: "Migrated signalling from Pusher to self-hosted Socket.io in 72h without dropping a live consult.",
    tags: ["Socket.io", "WebRTC", "AWS"],
  },
  {
    title: "Coturn TURN Cluster",
    owner: "White Cloak · Telemed",
    url: "https://whitecloak.com",
    image: imgBooking,
    category: "healthcare",
    desc: "Provisioned 3-node TURN fleet behind NLB in 48h, restoring video for mobile-carrier patients.",
    tags: ["Coturn", "AWS NLB", "WebRTC"],
  },
  // Lazada
  {
    title: "Flash-Sale Inventory Engine",
    owner: "Lazada",
    url: "https://lazada.com.ph",
    image: imgEcommerce,
    category: "ecommerce",
    desc: "Replaced FOR UPDATE row locks with atomic Redis Lua decrement, killing 11.11 oversell race.",
    tags: ["Redis Lua", "MySQL", "PHP"],
  },
  {
    title: "Async Checkout Hardening",
    owner: "Lazada",
    url: "https://lazada.com.ph",
    image: imgEcommerce,
    category: "ecommerce",
    desc: "Moved audit + notifications to Beanstalkd queues; 500ms timeout budget on fraud scoring API.",
    tags: ["Beanstalkd", "PHP-FPM", "Redis"],
  },
  {
    title: "Feature Flag Platform",
    owner: "Lazada",
    url: "https://lazada.com.ph",
    image: imgCloud,
    category: "ecommerce",
    desc: "MySQL-backed flag system cached in Redis (60s TTL) — disable hot features without redeploy.",
    tags: ["MySQL", "Redis", "PHP"],
  },
];

const FILTERS: { id: Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fintech", label: "Fintech" },
  { id: "healthcare", label: "Healthcare" },
  { id: "saas", label: "SaaS" },
  { id: "enterprise", label: "Enterprise" },
  { id: "ecommerce", label: "E-commerce" },
];

export function Projects() {
  const [filter, setFilter] = useState<Category>("all");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  );
  const visible = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="projects" className="relative py-28">
      <div className="container mx-auto px-4">
        <SectionHeading
          kicker="03 — Projects"
          title="Things I&apos;ve built in production"
          sub="Real systems shipped to real users in regulated industries."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => {
                setFilter(f.id);
                setShowAll(false);
              }}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-all",
                filter === f.id
                  ? "border-transparent bg-gradient-to-r from-primary to-accent text-primary-foreground shadow"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="group glass relative overflow-hidden rounded-2xl transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-border bg-background/80 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-muted-foreground backdrop-blur">
                  {p.category}
                </span>
              </div>
              <div className="p-5">
                <p className="font-mono text-xs text-accent">{p.owner}</p>
                <h3 className="mt-1 flex items-start justify-between gap-2 font-display text-lg font-bold leading-snug">
                  <span>{p.title}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-secondary px-2 py-0.5 font-mono text-[10px] text-secondary-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        {filtered.length > 6 && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-semibold transition-all hover:border-primary/50 hover:bg-secondary"
            >
              {showAll ? "Show less" : `View more (${filtered.length - 6})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
