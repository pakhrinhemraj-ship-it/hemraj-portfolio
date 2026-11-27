import { Section } from "@/components/ui/section";
import { FacebookIcon, MailIcon, PhoneIcon } from "@/components/ui/icons";
import { contactMethods, siteConfig } from "@/data/portfolio";

const contactIcons = {
  facebook: FacebookIcon,
  mail: MailIcon,
  phone: PhoneIcon,
} as const;

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's connect"
      description="Have a project in mind, a role to discuss, or just want to say hello? I'd be happy to hear from you."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {contactMethods.map((method) => {
          const Icon = contactIcons[method.icon];

          return (
            <a
              key={method.label}
              href={method.href}
              target={method.external ? "_blank" : undefined}
              rel={method.external ? "noopener noreferrer" : undefined}
              className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-slate-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 sm:p-6"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                  {method.label}
                </span>
                <span className="mt-1 block break-words text-sm font-semibold text-slate-950 sm:text-base">
                  {method.value}
                </span>
                {method.external ? (
                  <span className="mt-1 block text-xs text-slate-500">
                    Opens in a new tab
                  </span>
                ) : null}
              </span>
            </a>
          );
        })}
      </div>

      <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-brand-100 bg-brand-50/70 p-6 text-center sm:p-8">
        <p className="font-display text-lg font-semibold text-slate-950">
          Prefer email?
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          The fastest way to reach me is by email. I&apos;ll get back to you as
          soon as I can.
        </p>
        <a
          href={`mailto:${siteConfig.email}`}
          className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-700/20 transition hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
        >
          Send an email
        </a>
      </div>
    </Section>
  );
}
