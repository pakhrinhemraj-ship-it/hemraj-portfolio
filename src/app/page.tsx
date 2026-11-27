// biome-ignore-all lint/security/noDangerouslySetInnerHtml: JSON-LD structured data is generated from static site config.
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { siteConfig } from "@/data/portfolio";
import { absoluteUrl, canonicalUrl } from "@/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${canonicalUrl}#person`,
      name: siteConfig.name,
      url: canonicalUrl,
      image: absoluteUrl("/og-image.png"),
      jobTitle: siteConfig.role,
      description: siteConfig.description,
      email: siteConfig.email,
      telephone: "+977-9864030383",
      sameAs: [siteConfig.facebookUrl, siteConfig.githubUrl],
      knowsAbout: [
        "HTML",
        "CSS",
        "JavaScript",
        "DBMS",
        "SDLC",
        "C",
        "C++",
        "Java",
        "Computer Hardware Repair",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${canonicalUrl}#website`,
      url: canonicalUrl,
      name: `${siteConfig.name} Portfolio`,
      description: siteConfig.description,
      inLanguage: "en",
      publisher: { "@id": `${canonicalUrl}#person` },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 focus:outline-none"
      >
        <Hero />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
