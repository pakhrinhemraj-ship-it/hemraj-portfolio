import { Section } from "@/components/ui/section";
import { CodeIcon, DatabaseIcon, WrenchIcon } from "@/components/ui/icons";
import { aboutParagraphs, highlights } from "@/data/portfolio";

const highlightIcons = {
  code: CodeIcon,
  database: DatabaseIcon,
  wrench: WrenchIcon,
} as const;

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title="A practical developer with a learning mindset"
      description="A quick overview of who I am, what I'm learning, and how I like to solve problems."
      tone="muted"
    >
      <div className="mx-auto max-w-3xl space-y-5 text-center text-base leading-8 text-slate-600 sm:text-lg">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {highlights.map(({ title, description, icon }) => {
          const Icon = highlightIcons[icon];

          return (
            <article
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-slate-200/60"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-slate-950">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {description}
              </p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
