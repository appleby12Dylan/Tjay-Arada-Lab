import { useState } from "react";

const skills = [
  { name: "JavaScript", icon: "javascript/javascript-original" },
  { name: "TypeScript", icon: "typescript/typescript-original" },
  { name: "Node.js", icon: "nodejs/nodejs-original" },
  { name: "Python", icon: "python/python-original" },
  { name: "Ruby", icon: "ruby/ruby-original" },
  { name: "Ruby on Rails", icon: "rails/rails-plain" },
  { name: "PHP", icon: "php/php-original" },
  { name: "Java", icon: "java/java-original" },
  { name: "C#", icon: "csharp/csharp-original" },
  { name: "Go", icon: "go/go-original-wordmark" },
  { name: "SQL", icon: "azuresqldatabase/azuresqldatabase-original" },
  { name: "React", icon: "react/react-original" },
  { name: "Next.js", icon: "nextjs/nextjs-original" },
  { name: "NestJS", icon: "nestjs/nestjs-original" },
  { name: "Nuxt.js", icon: "nuxtjs/nuxtjs-original" },
  { name: "Django", icon: "django/django-plain" },
  { name: ".NET", icon: "dotnetcore/dotnetcore-original" },
  { name: "ASP.NET", icon: "dot-net/dot-net-original" },
  { name: "Angular", icon: "angular/angular-original" },
  { name: "Vue.js", icon: "vuejs/vuejs-original" },
  { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original" },
  { name: "React Native", icon: "react/react-original" },
  { name: "Laravel", icon: "laravel/laravel-original" },
  { name: "GraphQL", icon: "graphql/graphql-plain" },
  { name: "PostgreSQL", icon: "postgresql/postgresql-original" },
  { name: "MySQL", icon: "mysql/mysql-original" },
  { name: "MongoDB", icon: "mongodb/mongodb-original" },
  { name: "SQLite", icon: "sqlite/sqlite-original" },
  { name: "WordPress", icon: "wordpress/wordpress-plain" },
  { name: "AWS", icon: "amazonwebservices/amazonwebservices-plain-wordmark" },
  { name: "Azure", icon: "azure/azure-original" },
  { name: "GCP", icon: "googlecloud/googlecloud-original" },
  { name: "Docker", icon: "docker/docker-original" },
  { name: "Kubernetes", icon: "kubernetes/kubernetes-original" },
  { name: "Terraform", icon: "terraform/terraform-original" },
  { name: "Ionic", icon: "ionic/ionic-original" },
  { name: "Flutter", icon: "flutter/flutter-original" },
  { name: "GitHub", icon: "github/github-original" },
  { name: "Slack", icon: "slack/slack-original" },
  { name: "Jira", icon: "jira/jira-original" },
  { name: "Figma", icon: "figma/figma-original" },
  { name: "Notion", icon: "notion/notion-original" },
];

const DEVICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

export function Skills() {
  return (
    <section id="skills" className="relative py-28 z-10">
      <div className="container mx-auto px-4">
        <SectionHeading
          kicker="02, Skills"
          title="Tools I reach for"
          sub="Languages, frameworks and platforms I've shipped real production code with."
        />

        <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
          {skills.map((skill) => (
            <div key={skill.name} className="skill-card relative group">
              {/* Tooltip - appears on the left */}
              <span className="skill-tooltip">{skill.name}</span>

              <div className="w-14 h-14 rounded-xl bg-skill-icon-bg flex items-center justify-center p-2.5 border border-border shadow-sm group-hover:border-primary/50 group-hover:shadow-md group-hover:shadow-primary/10 transition-all duration-200 cursor-default">
                <img
                  src={`${DEVICON_BASE}/${skill.icon}.svg`}
                  alt={skill.name}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { SectionHeading } from "./About";
