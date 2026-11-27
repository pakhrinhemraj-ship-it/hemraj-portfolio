import { Section } from "@/components/ui/section";
import { BriefcaseIcon } from "@/components/ui/icons";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Professional experience"
      description="Internship experience across frontend development and IT support, focused on building reliable interfaces and keeping systems running."
    >
      <div className="relative mx-auto max-w-4xl">
        <div
          aria-hidden="true"
          className="absolute left-5 top-2 hidden h-[calc(100%-1rem)] w-px bg-slate-200 sm:block"
        />

        <ol className="space-y-5">
          {experience.map((item, index) => (
            <li
              key={`${item.role}-${item.company}`}
              className="relative sm:pl-16"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-6 hidden h-10 w-10 items-center justify-center rounded-full border border-brand-200 bg-brand-50 text-brand-700 sm:inline-flex"
              >
                <BriefcaseIcon className="h-5 w-5" />
              </span>

              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:border-brand-200 hover:shadow-lg hover:shadow-slate-200/60 sm:p-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
                      {item.period}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-slate-950">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {item.company}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                      {item.duration}
                    </span>
                    <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      0{index + 1}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm leading-6 text-slate-600"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
