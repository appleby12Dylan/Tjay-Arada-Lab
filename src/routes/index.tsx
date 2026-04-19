import { createFileRoute } from "@tanstack/react-router";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MatrixRain } from "@/components/MatrixRain";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Contact, Footer } from "@/components/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "T Jay Arada — Senior Software Engineer" },
      {
        name: "description",
        content:
          "Senior full-stack engineer with 9+ years across fintech, digital health, e-commerce and B2B SaaS. Open to U.S. remote roles (EST/CST overlap).",
      },
      { property: "og:title", content: "T Jay Arada — Senior Software Engineer" },
      {
        property: "og:description",
        content:
          "9+ years shipping production systems across fintech, digital health, e-commerce and B2B SaaS.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ThemeProvider>
      <MatrixRain />
      <div className="relative min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
