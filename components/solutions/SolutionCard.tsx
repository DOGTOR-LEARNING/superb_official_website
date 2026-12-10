import { ArrowUpRight, Check } from "lucide-react";
import type { EducationSolution } from "@/content/education-solutions";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { SolutionOutline } from "./SolutionOutline";

export type SolutionCardLabels = {
  cta: string;
  platformCta: string;
  included: string;
  partial: string;
  custom: string;
  modules: string;
};

export function SolutionCard({ solution, locale, categoryLabel, labels }: { solution: EducationSolution; locale: Locale; categoryLabel: string; labels: SolutionCardLabels }) {
  const content = solution.content[locale];
  const included = solution.platform === "included";
  const modules = solution.platformModules?.[locale];
  const badge = included ? labels.included : solution.platform === "partial" ? labels.partial : labels.custom;
  const cta = included ? labels.platformCta : labels.cta;
  const href = included ? "/products/education-platform#modules" : `/contact?solution=${solution.slug}`;
  return (
    <article id={solution.slug} className="group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white transition-[border-color,box-shadow] duration-200 hover:border-brand/40 hover:shadow-[var(--shadow-card)] focus-within:ring-2 focus-within:ring-brand">
      <div className="relative border-b border-line/70 bg-gradient-to-br from-page to-soft-blue/60 px-5 pt-4">
        <SolutionOutline slug={solution.slug} className="mx-auto max-w-[320px] transition-transform duration-300 motion-safe:group-hover:-translate-y-1" />
        <span
          className={
            included
              ? "absolute top-3 left-3 rounded-full bg-brand px-2.5 py-1 text-[0.75rem] font-bold text-white shadow-sm"
              : solution.platform === "partial"
                ? "absolute top-3 left-3 rounded-full border border-gold/50 bg-soft-gold px-2.5 py-1 text-[0.75rem] font-bold text-navy"
                : "absolute top-3 left-3 rounded-full border border-line bg-white/90 px-2.5 py-1 text-[0.75rem] font-semibold text-muted"
          }
        >
          {badge}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-caption font-semibold tracking-wide text-brand">{categoryLabel}</p>
        <h3 className="mt-3 text-[1.1875rem] leading-snug font-bold">{content.title}</h3>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{content.description}</p>
        <ul className="mt-5 space-y-2 text-[0.8125rem] text-navy/85">
          {content.features.map((feature) => <li key={feature} className="flex items-start gap-2"><Check aria-hidden className="mt-1 size-3.5 shrink-0 text-brand" />{feature}</li>)}
        </ul>
        {modules ? (
          <p className="mt-4 rounded-xl bg-soft-blue/70 px-3.5 py-2.5 text-[0.8125rem] leading-relaxed text-navy/85">
            <span className="font-semibold text-brand">{labels.modules}</span>
            {modules.join(locale === "en" ? ", " : "、")}
          </p>
        ) : null}
        <div aria-hidden className="h-6 shrink-0" />
        <Link href={href} className="mt-auto flex min-h-11 items-center justify-between gap-3 border-t border-line pt-5 text-[0.875rem] font-semibold text-brand before:absolute before:inset-0 before:content-['']" aria-label={`${cta}：${content.title}`}>
          <span className="pt-1">{cta}</span><ArrowUpRight aria-hidden className="size-5" />
        </Link>
      </div>
    </article>
  );
}
