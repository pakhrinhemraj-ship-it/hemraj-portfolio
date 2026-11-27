import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/hemraj-pakhrin.jpg";
import { ButtonLink } from "@/components/ui/button-link";
import { ArrowDownIcon, SparklesIcon } from "@/components/ui/icons";
import { siteConfig } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-ink px-5 pb-16 pt-28 text-white sm:px-8 sm:pt-32 lg:px-10 lg:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(0,114,255,0.28),transparent_45%),radial-gradient(circle_at_15%_80%,rgba(34,211,238,0.12),transparent_35%)]" />
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-brand-600/20 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl sm:h-80 sm:w-80" />
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <div
          className="animate-fade-up"
          style={{ animationDelay: "80ms" }}
        >
          <div className="relative mx-auto mb-8 h-52 w-52 sm:h-64 sm:w-64 lg:h-72 lg:w-72">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-300 via-brand-500 to-brand-700 opacity-80 blur-xl"
            />
            <div className="relative h-full w-full rounded-full bg-gradient-to-br from-cyan-300 via-brand-500 to-brand-700 p-1.5 shadow-2xl shadow-brand-950/40">
              <Image
                src={portrait}
                alt="Portrait of Hemraj Pakhrin"
                priority
                placeholder="blur"
                quality={85}
                sizes="(max-width: 640px) 208px, (max-width: 1024px) 256px, 288px"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <span className="absolute -right-2 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink/90 px-3 py-1.5 text-[11px] font-semibold text-cyan-200 shadow-lg backdrop-blur sm:bottom-6 sm:text-xs">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-emerald-400"
              />
              BICTE Student
            </span>
          </div>
        </div>

        <p
          className="animate-fade-up text-xs font-bold uppercase tracking-[0.28em] text-cyan-300"
          style={{ animationDelay: "140ms" }}
        >
          Welcome to my portfolio
        </p>

        <h1
          id="hero-heading"
          className="animate-fade-up mt-5 text-balance font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "200ms" }}
        >
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-brand-300 bg-clip-text text-transparent">
            Hemraj Pakhrin
          </span>
        </h1>

        <p
          className="animate-fade-up mt-5 text-lg font-medium text-slate-200 sm:text-xl"
          style={{ animationDelay: "260ms" }}
        >
          {siteConfig.role}
        </p>

        <p
          className="animate-fade-up mt-4 max-w-2xl text-pretty text-sm leading-7 text-slate-400 sm:text-base"
          style={{ animationDelay: "320ms" }}
        >
          I build responsive, user-friendly web experiences and enjoy solving
          problems across both software and hardware.
        </p>

        <div
          className="animate-fade-up mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
          style={{ animationDelay: "380ms" }}
        >
          <ButtonLink href="#contact" className="w-full sm:w-auto">
            Contact me
          </ButtonLink>
          <ButtonLink
            href="#projects"
            variant="secondary"
            className="w-full sm:w-auto"
          >
            View projects
            <ArrowDownIcon className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div
          className="animate-fade-up mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400 sm:text-sm"
          style={{ animationDelay: "440ms" }}
        >
          <span className="inline-flex items-center gap-2">
            <SparklesIcon className="h-4 w-4 text-cyan-300" />
            Open to learning opportunities
          </span>
          <span
            aria-hidden="true"
            className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block"
          />
          <span>HTML · CSS · JavaScript</span>
        </div>

        <Link
          href="#about"
          className="mt-10 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-medium text-slate-400 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          Scroll to explore
          <ArrowDownIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
