import Image from "next/image";
import { ArrowUpRight, Award, BadgeCheck, Bot, Check, Mic, Sparkles, Store, Code2, KeyRound, Lock, Megaphone, ScrollText, ShieldCheck, UserCheck, Users } from "lucide-react";
import { Container, Section } from "@/components/layout/Container";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { CountUp } from "@/components/ui/CountUp";
import { cardBase } from "@/components/ui/Cards";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { faqJsonLd } from "@/lib/seo";
import { flagships, homeFaq, platformSecurity, process, recognitions, services, type ServiceKey } from "@/content/b2b";

const copy = {
  "zh-TW": {
    productsEyebrow: "TWO FLAGSHIP PRODUCTS",
    productsTitle: <>兩項旗艦產品，<span className="text-brand">一個給學生，一個給補習班</span>。</>,
    productsBody: "DOGTOR 證明了我們做得出學生每天會打開的產品；精湛教育平台把同樣的能力，帶進補習班的招生與教務現場。",
    servicesEyebrow: "WHAT WE DO FOR YOU",
    servicesTitle: <>除了產品，也能<span className="text-brand">為你量身打造</span>。</>,
    servicesBody: "從補教 AI 客服、教育軟體客製開發到招生廣告投放，我們用同一套對教育現場的理解，解決你眼前的問題。",
    forWho: "適合",
    deliver: "你會得到",
    more: "了解服務內容",
    securityEyebrow: "SECURITY & TRUST",
    securityTitle: <>學生資料交給我們，<span className="text-brand">有制度、有紀錄</span>。</>,
    securityBody: "我們已完成雲端安全聯盟（CSA）STAR 計畫的 CAIQ Level 1 與 AICM Level 1 兩項資安評估，逐項說明雲端服務與 AI 系統的安全控制措施。",
    securityNote: "Level 1 為自我評估（Self-Assessment）。",
    badgeCaiq: "CSA STAR CAIQ Level 1：雲端服務資安控制問卷",
    badgeAicm: "CSA STAR AICM Level 1：AI 系統資安控制矩陣",
    partnerTitle: "從補習班現場長出來的團隊",
    partnerBody: "我們長期與補教機構精湛教育合作，DOGTOR 由補習班老師參與設計，精湛教育平台也在補習班實際導入使用。我們熟悉的是櫃檯、班導與主任每天真正遇到的事。",
    processEyebrow: "HOW WE WORK",
    processTitle: <>四個步驟，<span className="text-brand">每一步都有明確產出</span>。</>,
    faqEyebrow: "FAQ",
    faqTitle: "機構常問的問題",
    ctaTitle: "聊聊你的補習班或機構，適合怎麼導入",
    ctaBody: "告訴我們你的分校數、招生方式和現在最花時間的事，我們會給你具體建議與報價。",
    ctaPrimary: "預約免費諮詢",
    ctaSecondary: "看服務內容",
  },
  en: {
    productsEyebrow: "TWO FLAGSHIP PRODUCTS",
    productsTitle: <>Two flagship products: <span className="text-brand">one for students, one for schools</span>.</>,
    productsBody: "DOGTOR proves we can build something students open every day. 精湛教育平台 brings the same craft to tutoring school enrollment and admin.",
    servicesEyebrow: "WHAT WE DO FOR YOU",
    servicesTitle: <>Beyond our products, we <span className="text-brand">build for you</span>.</>,
    servicesBody: "From custom education software to AI adoption and enrollment campaigns, we bring the same understanding of classrooms to your problem.",
    forWho: "For",
    deliver: "You get",
    more: "See services",
    securityEyebrow: "SECURITY & TRUST",
    securityTitle: <>Student data handled <span className="text-brand">with controls and records</span>.</>,
    securityBody: "We have completed both the Cloud Security Alliance (CSA) STAR CAIQ Level 1 and AICM Level 1 assessments, documenting the security controls of our cloud services and AI systems.",
    securityNote: "Level 1 is a self-assessment.",
    badgeCaiq: "CSA STAR CAIQ Level 1: cloud security controls questionnaire",
    badgeAicm: "CSA STAR AICM Level 1: AI controls matrix",
    partnerTitle: "A team grown inside tutoring schools",
    partnerBody: "We work closely with the tutoring school Superb Education. Its teachers helped design DOGTOR, and 精湛教育平台 is in use at tutoring schools. We know what front desks, homeroom teachers and directors deal with every day.",
    processEyebrow: "HOW WE WORK",
    processTitle: <>Four steps, <span className="text-brand">each with a clear deliverable</span>.</>,
    faqEyebrow: "FAQ",
    faqTitle: "Questions schools ask us",
    ctaTitle: "Let's talk about how this fits your school",
    ctaBody: "Tell us about your branches, how you enroll students and what takes the most time. We'll come back with concrete advice and a quote.",
    ctaPrimary: "Book a free consultation",
    ctaSecondary: "See services",
  },
} satisfies Record<Locale, Record<string, React.ReactNode>>;

/** 月桂葉環：圍住「#1」 */
function Laurel({ className }: { className?: string }) {
  const leaves = Array.from({ length: 8 }, (_, i) => {
    const t = (250 - i * 17) * (Math.PI / 180);
    const x = 100 + 78 * Math.cos(t);
    const y = 92 - 78 * Math.sin(t);
    const rot = (-(250 - i * 17) + 90 + 35) % 360;
    return { x, y, rot, s: 1 - i * 0.045 };
  });
  const branch = (
    <g>
      <path d="M100 172 C 52 160, 22 120, 30 52" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      {leaves.map((l, i) => (
        <ellipse key={i} cx={l.x} cy={l.y} rx={15 * l.s} ry={6.5 * l.s} transform={`rotate(${l.rot} ${l.x} ${l.y})`} fill="currentColor" />
      ))}
    </g>
  );
  return (
    <svg viewBox="0 0 200 184" aria-hidden className={className}>
      {branch}
      <g transform="translate(200 0) scale(-1 1)">{branch}</g>
    </svg>
  );
}

const highlightCopy = {
  "zh-TW": {
    label: "可核實的成績",
    rankTitle: "教育類雙榜第一",
    rankStores: ["App Store", "Google Play"],
    rankNo: "教育類 第 1 名",
    rankDate: "2026 年 10 月 26 日・DOGTOR 逗課",
    usersSuffix: "名學生",
    usersBody: "正在用 DOGTOR 逗課學習",
    rating: "App Store 4.7・Google Play 4.8",
    secTitle: "已完成 CSA STAR 資安評估",
    secBody: "雲端安全聯盟（CSA）CAIQ Level 1 與 AICM Level 1",
  },
  en: {
    label: "Verified results",
    rankTitle: "#1 on both Education charts",
    rankStores: ["App Store", "Google Play"],
    rankNo: "#1 Education",
    rankDate: "Oct 26, 2026 · DOGTOR",
    usersSuffix: " students",
    usersBody: "are learning with DOGTOR",
    rating: "App Store 4.7 · Google Play 4.8",
    secTitle: "CSA STAR assessment completed",
    secBody: "Cloud Security Alliance CAIQ Level 1 and AICM Level 1",
  },
};

export function TrustBar({ locale }: { locale: Locale }) {
  const c = highlightCopy[locale];
  return (
    <section aria-label={c.label} className="relative z-10 -mt-6 pb-4 md:-mt-10 lg:-mt-6">
      <Container>
        <RevealGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-5">
          {/* 雙榜第一 */}
          <RevealItem className="relative overflow-hidden rounded-[var(--radius-card)] bg-[#06344b] p-7 text-white shadow-[var(--shadow-card)] md:col-span-2 lg:col-span-1">
            <Image src="/projects/dogtor/sky.webp" alt="" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover opacity-35" />
            <div className="relative flex items-center gap-4 sm:gap-6">
              <div className="relative size-[104px] shrink-0 sm:size-[132px]">
                <Laurel className="absolute inset-0 size-full text-gold" />
                <p className="absolute inset-0 flex items-center justify-center pb-2 text-[2.5rem] font-black leading-none tracking-tight text-white sm:text-[3.25rem]">#1</p>
              </div>
              <div className="min-w-0">
                <p className="text-[1.375rem] font-bold leading-snug">{c.rankTitle}</p>
                <ul className="mt-3 space-y-2">
                  {c.rankStores.map((store) => (
                    <li key={store} className="flex items-center justify-between gap-3 rounded-full bg-white/12 py-1.5 pr-1.5 pl-4 text-[0.875rem] font-medium backdrop-blur-sm">
                      <span className="whitespace-nowrap">{store}</span>
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-gold px-2.5 py-0.5 text-[0.8125rem] font-bold text-navy">{c.rankNo}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[0.8125rem] text-white/70">{c.rankDate}</p>
              </div>
            </div>
          </RevealItem>

          {/* 25,000+ 學生 */}
          <RevealItem className="relative overflow-hidden rounded-[var(--radius-card)] border border-dogtor/50 bg-dogtor-soft p-7 shadow-[var(--shadow-card)]">
            <Image src="/projects/dogtor/corgi.webp" alt="" width={800} height={800} className="pointer-events-none absolute -right-5 -bottom-7 w-[130px] select-none md:w-[140px]" />
            <div className="relative max-w-[64%]">
              <p className="text-[2.75rem] font-black leading-none tracking-tight text-navy tabular-nums md:text-[3.25rem]">
                <CountUp to={25000} suffix="+" />
              </p>
              <p className="mt-2 text-[1.0625rem] font-bold text-navy">
                {c.usersSuffix.trim()}
                <span className="font-medium text-navy/75">{locale === "en" ? " " : ""}{c.usersBody}</span>
              </p>
              <p className="mt-4 text-[0.875rem] font-medium text-dogtor-ink">
                <span aria-hidden className="mr-1.5 tracking-[0.1em] text-[#f5a300]">★★★★★</span>
                <span>{c.rating}</span>
              </p>
            </div>
          </RevealItem>

          {/* CSA STAR 兩枚徽章 */}
          <RevealItem className="flex flex-col justify-between rounded-[var(--radius-card)] border border-line bg-surface p-7 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-3">
              <Image src="/platform-badges/csa-star-caiq-level-one.png" alt="CSA STAR CAIQ Level 1" width={96} height={96} className="size-[88px] md:size-[96px]" />
              <Image src="/platform-badges/csa-star-aicm-level-one.png" alt="CSA STAR AICM Level 1" width={96} height={96} className="size-[88px] md:size-[96px]" />
            </div>
            <div className="mt-5">
              <p className="flex items-center gap-2 text-[1.0625rem] font-bold text-navy">
                <ShieldCheck aria-hidden className="size-5 text-success" />
                {c.secTitle}
              </p>
              <p className="text-caption mt-1 text-muted">{c.secBody}</p>
            </div>
          </RevealItem>
        </RevealGroup>
      </Container>
    </section>
  );
}

/** DOGTOR 卡片圖：海景背景上的 App 畫面、家長學習報告與吉祥物 */
function DogtorCollage({ locale }: { locale: Locale }) {
  return (
    <div className="relative isolate h-full overflow-hidden bg-[#06344b]">
      <Image src="/projects/dogtor/sky.webp" alt="" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#032b40]/70 via-transparent to-transparent" />
      <div className="absolute top-[7%] left-[8%] w-[28%] -rotate-[6deg] drop-shadow-2xl">
        <Image src="/projects/dogtor/app-login.webp" alt={locale === "en" ? "DOGTOR app sign-in screen" : "DOGTOR 逗課 App 登入畫面"} width={555} height={978} sizes="160px" className="h-auto w-full" />
      </div>
      <div className="absolute top-[14%] left-[39%] w-[31%] rotate-[3deg] overflow-hidden rounded-[14px] shadow-2xl">
        <Image src="/projects/dogtor/report-1.webp" alt={locale === "en" ? "Daily learning report sent to parents on LINE" : "傳到家長 LINE 的 DOGTOR 今日學習報告"} width={900} height={1165} sizes="180px" className="h-auto w-full" />
      </div>
      <div className="absolute top-[24%] right-[6%] w-[25%] -rotate-[5deg] overflow-hidden rounded-[14px] shadow-2xl">
        <Image src="/projects/dogtor/report-2.webp" alt={locale === "en" ? "DOGTOR report: today’s results by subject" : "DOGTOR 學習報告：今日各科表現與正確率"} width={900} height={1169} sizes="150px" className="h-auto w-full" />
      </div>
    </div>
  );
}

export function Flagships({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const items = [
    { ...flagships.dogtor, key: "dogtor", visual: <DogtorCollage locale={locale} /> },
    {
      ...flagships.platform,
      key: "platform",
      visual: (
        <div className="relative h-full bg-soft-blue px-6 pt-6 md:px-8 md:pt-8">
          <div className="relative h-full overflow-hidden rounded-t-[14px] border border-b-0 border-line bg-white shadow-[var(--shadow-card)]">
            <Image src="/platform-shots/crm-today.webp" alt="" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover object-top-left" />
          </div>
        </div>
      ),
    },
  ];
  return (
    <Section id="products" labelledBy="products-title">
      <SectionHeading id="products-title" eyebrow={c.productsEyebrow} title={c.productsTitle} supporting={c.productsBody} />
      <RevealGroup className="mt-12 grid gap-6 lg:grid-cols-2">
        {items.map((p) => (
          <RevealItem key={p.key} as="article" className={`${cardBase} flex flex-col overflow-hidden`}>
            <div className="aspect-[16/10] overflow-hidden">{p.visual}</div>
            <div className="flex flex-1 flex-col p-7 md:p-8">
              <p className="text-eyebrow text-muted">{p.tag[locale]}</p>
              <h3 className="text-h3 mt-3">
                <span className="text-brand">{p.name}</span>
                <span className="mt-1 block">{p.title[locale]}</span>
              </h3>
              <p className="mt-3 text-muted">{p.body[locale]}</p>
              <ul className="mt-5 space-y-2">
                {p.points[locale].map((pt) => (
                  <li key={pt} className="flex gap-2.5 text-navy">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-7">
                <PrimaryButton href={p.href}>{p.cta[locale]}</PrimaryButton>
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

const recognitionCopy = {
  "zh-TW": {
    eyebrow: "RECOGNITION",
    title: <>一間<span className="text-brand">被看見、也被肯定</span>的新創團隊</>,
    body: "我們是來自臺灣大學的團隊，產品獲政府新創計畫選入、在校內創業競賽得獎，也受邀上創業節目分享。合作對象不只是外包廠商，而是會長期把產品做好的夥伴。",
    photoAward: "DOGTOR 團隊於 Meet Taipei 創新創業嘉年華 Young Spark 學生新創頒獎台上",
    photoBooth: "SuperB 團隊在 Meet Taipei Young Spark 學生新創展區的 DOGTOR 攤位合影",
    capAward: "Young Spark 學生新創・頒獎",
    capBooth: "Meet Taipei・DOGTOR 攤位",
    listen: "收聽專訪",
    photoPodcast: "創業小聚 Podcast《創業新聲帶》DOGTOR 專訪節目封面",
    podcastShow: "創業小聚 Podcast《創業新聲帶》S03EP05",
    podcastTitle: "給學生的 GPT！他們把陪讀放進手機裡",
  },
  en: {
    eyebrow: "RECOGNITION",
    title: <>A startup team that is <span className="text-brand">seen and recognized</span></>,
    body: "We are a team from National Taiwan University. Our product was selected for a city startup program, won a university entrepreneurship award and was featured on a startup podcast. You get a partner committed to the product for the long run, not just a vendor.",
    photoAward: "The DOGTOR team on stage at the Meet Taipei Young Spark student startup ceremony",
    photoBooth: "The SuperB team at the DOGTOR booth in the Meet Taipei Young Spark Student Startup Hub",
    capAward: "Young Spark ceremony",
    capBooth: "Meet Taipei · DOGTOR booth",
    listen: "Listen",
    photoPodcast: "Cover of the Meet Startup podcast episode featuring DOGTOR",
    podcastShow: "Meet Startup podcast · S03EP05",
    podcastTitle: "A GPT for students: putting a study buddy in their phones",
  },
};

const recognitionIcons: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  "young-spark": Sparkles,
  "ntu-award": Award,
  "meet-taipei": Store,
  podcast: Mic,
};

export function Recognition({ locale }: { locale: Locale }) {
  const c = recognitionCopy[locale];
  return (
    <Section tone="soft-gold" labelledBy="recognition-title">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <SectionHeading id="recognition-title" eyebrow={c.eyebrow} title={c.title} supporting={c.body} />
          <ul className="mt-9 grid gap-3 sm:grid-cols-2">
            {recognitions.map((r) => {
              const Icon = recognitionIcons[r.key] ?? Award;
              const inner = (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-[12px] bg-gold/20 text-[#a86a00]">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span className="rounded-full bg-navy px-2.5 py-0.5 text-[0.75rem] font-semibold text-white">
                      {r.kind[locale]}
                      {r.year ? ` · ${r.year}` : ""}
                    </span>
                  </div>
                  <h3 className="mt-4 font-bold leading-snug text-navy">{r.title[locale]}</h3>
                  <p className="text-caption mt-1 text-muted">{r.org[locale]}</p>
                  {r.href ? (
                    <span className="text-caption mt-3 inline-flex items-center gap-1 font-semibold text-brand">
                      {c.listen}
                      <ArrowUpRight aria-hidden className="size-3.5" />
                    </span>
                  ) : null}
                </>
              );
              return (
                <li key={r.key}>
                  {r.href ? (
                    <Link href={r.href} className={`${cardBase} block h-full p-5 transition-colors hover:border-brand/40`}>
                      {inner}
                    </Link>
                  ) : (
                    <div className={`${cardBase} h-full p-5`}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="grid grid-cols-[1.35fr_1fr] items-center gap-4">
          <div className="grid gap-4">
            <figure className="overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-card)]">
              <div className="relative aspect-[3/2]">
                <Image src="/recognition/young-spark-award.webp" alt={c.photoAward} fill sizes="(min-width: 1024px) 340px, 58vw" className="object-cover" />
              </div>
              <figcaption className="text-caption px-4 py-3 font-medium text-navy">{c.capAward}</figcaption>
            </figure>
            <Link href="/insights/podcast-chuangye-xinshengdai" className="group flex items-center gap-4 rounded-[var(--radius-card)] bg-[#8e1b4f] p-3 pr-4 text-white shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5">
              <Image src="/insights/podcast-chuangye-xinshengdai.webp" alt={c.photoPodcast} width={500} height={500} sizes="96px" className="size-20 shrink-0 rounded-[12px] object-cover sm:size-24" />
              <div className="min-w-0">
                <p className="text-[0.75rem] font-semibold tracking-wide text-white/75">{c.podcastShow}</p>
                <p className="mt-1 font-bold leading-snug">{c.podcastTitle}</p>
                <p className="text-caption mt-1.5 inline-flex items-center gap-1 font-semibold text-white/90 group-hover:underline">
                  <Mic aria-hidden className="size-3.5" />
                  {c.listen}
                </p>
              </div>
            </Link>
          </div>
          <figure className="overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-card)]">
            <div className="relative aspect-[3/4]">
              <Image src="/recognition/meet-taipei-booth.webp" alt={c.photoBooth} fill sizes="(min-width: 1024px) 250px, 42vw" className="object-cover" />
            </div>
            <figcaption className="text-caption px-4 py-3 font-medium text-navy">{c.capBooth}</figcaption>
          </figure>
        </div>
      </div>
    </Section>
  );
}

const serviceIcons: Record<ServiceKey, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  custom: Code2,
  "ai-adoption": Bot,
  ads: Megaphone,
};

export function ServicesOverview({ locale, heading = true }: { locale: Locale; heading?: boolean }) {
  const c = copy[locale];
  return (
    <Section tone="surface" labelledBy={heading ? "services-title" : undefined}>
      {heading ? (
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading id="services-title" eyebrow={c.servicesEyebrow} title={c.servicesTitle} supporting={c.servicesBody} />
          <SecondaryButton href="/services" className="shrink-0">{c.more}</SecondaryButton>
        </div>
      ) : null}
      <RevealGroup className="mt-12 grid gap-5 md:grid-cols-3">
        {services.map((s) => {
          const Icon = serviceIcons[s.key];
          return (
            <RevealItem key={s.key} as="article" className={`${cardBase} flex flex-col p-7 md:p-8`}>
              <div className="mb-5 inline-flex size-12 items-center justify-center rounded-[14px] bg-soft-blue text-brand">
                <Icon aria-hidden className="size-6" />
              </div>
              <h3 className="text-[1.1875rem] font-semibold leading-snug">
                <Link href={s.href} className="hover:text-brand hover:underline">{s.title[locale]}</Link>
              </h3>
              <p className="mt-2.5 text-muted">{s.summary[locale]}</p>
              <p className="text-caption mt-5 font-semibold text-navy">{c.forWho}：<span className="font-normal text-muted">{s.forWho[locale]}</span></p>
              <p className="text-caption mt-4 font-semibold text-navy">{c.deliver}</p>
              <ul className="mt-2 space-y-1.5">
                {s.deliverables[locale].map((d) => (
                  <li key={d} className="flex gap-2 text-[0.9375rem] text-navy/85">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}

const securityIcons = [Lock, Users, ScrollText, KeyRound, UserCheck, ShieldCheck];

export function SecurityTrust({ locale, showPartner = true }: { locale: Locale; showPartner?: boolean }) {
  const c = copy[locale];
  return (
    <Section tone="navy" labelledBy="security-title">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p className="text-eyebrow text-gold">{c.securityEyebrow}</p>
          <h2 id="security-title" className="text-h2 mt-4 text-white">{c.securityTitle}</h2>
          <p className="text-body-lg mt-5 text-white/85">{c.securityBody}</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            {[
              { src: "/platform-badges/csa-star-caiq-level-one.png", alt: c.badgeCaiq },
              { src: "/platform-badges/csa-star-aicm-level-one.png", alt: c.badgeAicm },
            ].map((b) => (
              <div key={b.src} className="rounded-2xl bg-white p-2.5">
                <Image src={b.src} alt={b.alt as string} width={104} height={104} className="size-[104px]" />
              </div>
            ))}
          </div>
          <p className="text-caption mt-4 text-white/60">{c.securityNote}</p>
          {showPartner ? (
            <div className="mt-10 rounded-[var(--radius-card)] border border-white/15 bg-white/5 p-6">
              <p className="flex items-center gap-2 font-semibold text-white">
                <BadgeCheck aria-hidden className="size-5 text-gold" />
                {c.partnerTitle}
              </p>
              <p className="mt-2 text-white/80">{c.partnerBody}</p>
            </div>
          ) : null}
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {platformSecurity.map((s, i) => {
            const Icon = securityIcons[i % securityIcons.length];
            return (
              <li key={s.title.en} className="rounded-[var(--radius-card)] border border-white/12 bg-white/[0.06] p-6">
                <Icon aria-hidden className="size-6 text-gold" />
                <h3 className="mt-4 font-semibold text-white">{s.title[locale]}</h3>
                <p className="mt-1.5 text-white/75">{s.body[locale]}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

export function ProcessSteps({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <Section tone="soft-blue" labelledBy="process-title">
      <SectionHeading id="process-title" eyebrow={c.processEyebrow} title={c.processTitle} align="center" />
      <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {process.map((p, i) => (
          <li key={p.title.en} className={`${cardBase} flex flex-col p-7`}>
            <span className="text-[0.9375rem] font-semibold tabular-nums text-brand">0{i + 1}</span>
            <h3 className="mt-3 text-[1.125rem] font-semibold">{p.title[locale]}</h3>
            <p className="mt-2 flex-1 text-muted">{p.body[locale]}</p>
            <p className="text-caption mt-5 rounded-[10px] bg-soft-gold px-3 py-2 font-medium text-navy">{p.output[locale]}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function HomeFaq({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const items = homeFaq.map((f) => ({ id: f.id, q: f.q[locale], a: f.a[locale] }));
  return (
    <Section labelledBy="home-faq-title">
      <JsonLd data={faqJsonLd(items)} />
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <SectionHeading id="home-faq-title" eyebrow={c.faqEyebrow} title={c.faqTitle} />
        <FaqList items={items} />
      </div>
    </Section>
  );
}

export function EnterpriseCta({ locale, headingId = "enterprise-cta-title" }: { locale: Locale; headingId?: string }) {
  const c = copy[locale];
  return (
    <section aria-labelledby={headingId} className="section-y bg-page pt-0">
      <Container>
        <div className="relative overflow-hidden rounded-[var(--radius-feature)] bg-brand px-8 py-14 text-center text-white sm:px-14 md:py-20">
          <h2 id={headingId} className="text-h2 relative text-white">{c.ctaTitle}</h2>
          <p className="text-body-lg relative mx-auto mt-5 max-w-2xl text-white/90">{c.ctaBody}</p>
          <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-button)] bg-white px-6 font-semibold text-navy hover:bg-soft-gold">
              {c.ctaPrimary}
            </Link>
            <Link href="/services" className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-button)] border border-white/40 px-6 font-semibold text-white hover:bg-white/10">
              {c.ctaSecondary}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
