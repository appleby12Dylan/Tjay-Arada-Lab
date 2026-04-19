import { useState } from "react";

type Skill = { name: string; logo: string };

// Using simpleicons.org CDN — colored brand logos that work on both themes.
// Square-shaped logos only (no rectangular wordmarks).
const SI = (slug: string, color: string) => `https://cdn.simpleicons.org/${slug}/${color}`;

const SKILLS: Skill[] = [
  { name: "JavaScript", logo: SI("javascript", "F7DF1E") },
  { name: "TypeScript", logo: SI("typescript", "3178C6") },
  { name: "Node.js", logo: SI("nodedotjs", "5FA04E") },
  { name: "Python", logo: SI("python", "3776AB") },
  { name: "Ruby", logo: SI("ruby", "CC342D") },
  { name: "Ruby on Rails", logo: SI("rubyonrails", "D30001") },
  { name: "PHP", logo: SI("php", "777BB4") },
  { name: "Java", logo: SI("openjdk", "ED8B00") },
  { name: "C#", logo: SI("csharp", "512BD4") },
  { name: "Go", logo: SI("go", "00ADD8") },
  { name: "SQL", logo: SI("mysql", "4479A1") },
  { name: "React", logo: SI("react", "61DAFB") },
  { name: "Next.js", logo: SI("nextdotjs", "000000") },
  { name: "NestJS", logo: SI("nestjs", "E0234E") },
  { name: "Nuxt.js", logo: SI("nuxt", "00DC82") },
  { name: "Django", logo: SI("django", "092E20") },
  { name: ".NET", logo: SI("dotnet", "512BD4") },
  { name: "ASP.NET", logo: SI("dotnet", "5C2D91") },
  { name: "Angular", logo: SI("angular", "DD0031") },
  { name: "Vue.js", logo: SI("vuedotjs", "4FC08D") },
  { name: "Tailwind CSS", logo: SI("tailwindcss", "06B6D4") },
  { name: "React Native", logo: SI("react", "61DAFB") },
  { name: "Laravel", logo: SI("laravel", "FF2D20") },
  { name: "GraphQL", logo: SI("graphql", "E10098") },
  { name: "PostgreSQL", logo: SI("postgresql", "4169E1") },
  { name: "MySQL", logo: SI("mysql", "4479A1") },
  { name: "MongoDB", logo: SI("mongodb", "47A248") },
  { name: "SQLite", logo: SI("sqlite", "003B57") },
  { name: "WordPress", logo: SI("wordpress", "21759B") },
  { name: "AWS", logo: SI("amazonwebservices", "FF9900") },
  { name: "Azure", logo: SI("microsoftazure", "0078D4") },
  { name: "GCP", logo: SI("googlecloud", "4285F4") },
  { name: "Docker", logo: SI("docker", "2496ED") },
  { name: "Kubernetes", logo: SI("kubernetes", "326CE5") },
  { name: "Terraform", logo: SI("terraform", "7B42BC") },
  { name: "Ionic", logo: SI("ionic", "3880FF") },
  { name: "Flutter", logo: SI("flutter", "02569B") },
  { name: "GitHub", logo: SI("github", "181717") },
  { name: "Slack", logo: SI("slack", "4A154B") },
  { name: "Jira", logo: SI("jira", "0052CC") },
  { name: "Notion", logo: SI("notion", "000000") },
  { name: "Figma", logo: SI("figma", "F24E1E") },
];

export function Skills() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-28">
      <div className="container mx-auto px-4">
        <SectionHeading
          kicker="02 — Skills"
          title="Tools I reach for"
          sub="Languages, frameworks and platforms I&apos;ve shipped real production code with."
        />

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-8">
          {SKILLS.map((s) => (
            <div
              key={s.name}
              className="relative"
              onMouseEnter={() => setHovered(s.name)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="glass group relative flex aspect-square items-center justify-center rounded-xl p-3 transition-all hover:scale-[1.06] hover:border-primary/50 hover:shadow-lg">
                <img
                  src={s.logo}
                  alt={s.name}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
              {hovered === s.name && (
                <div className="pointer-events-none absolute right-full top-1/2 z-20 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg border border-border bg-popover px-3 py-1.5 text-xs font-medium text-popover-foreground shadow-lg">
                  {s.name}
                  <span className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-popover" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { SectionHeading } from "./About";
