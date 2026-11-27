import {
  BotIcon,
  CodeIcon,
  DatabaseIcon,
  WrenchIcon,
} from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { skillGroups } from "@/data/portfolio";

const skillIcons = {
  code: CodeIcon,
  database: DatabaseIcon,
  wrench: WrenchIcon,
  bot: BotIcon,
} as const;

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools and technologies I work with"
      description="A growing toolkit across frontend development, programming fundamentals, and practical IT support."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = skillIcons[group.icon];

          return (
            <article
              key={group.title}
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-slate-200/60"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-slate-950">
                  {group.title}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {group.description}
              </p>

              <ul
                className="mt-5 flex flex-wrap gap-2"
                aria-label={`${group.title} skills`}
              >
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-800"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
