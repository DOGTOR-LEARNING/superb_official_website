import { educationSolutions } from "@/content/education-solutions";
import { homeFaq, platformModules, recognitions, services, trustStats } from "@/content/b2b";
import { dogtor } from "@/content/projects/dogtor";
import { projects } from "@/content/projects";
import { sortedInsights } from "@/content/insights";
import { faq } from "@/content/faq";
import { team } from "@/content/team";
import { localizedPath, organizationDescription } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

/**
 * llms.txt（https://llmstxt.org）：給生成式 AI 與答案引擎的網站摘要（GEO）。
 * 全部由網站內容資料產生，避免與頁面內容不一致。
 */
const url = (path: string, locale: "zh-TW" | "en" = "zh-TW") => absoluteUrl(localizedPath(locale, path));

function facts() {
  const r = siteConfig.registration.value;
  return [
    `- 公司名稱 Company: ${siteConfig.companyName.zh}（${siteConfig.companyName.enLegal}）`,
    `- 簡稱 Short name: SuperB / 超棒軟體 / ${siteConfig.companyName.en}`,
    `- 統一編號 Tax ID: ${r.taxId}`,
    `- 地址 Address: ${r.address.zh}（${r.address.en}）`,
    `- 聯絡信箱 Email: ${siteConfig.contactEmail.value}`,
    `- 旗艦產品 Flagship products: DOGTOR 逗課（AI 學習 App）— ${dogtor.url.value}；精湛教育平台（補習班 LINE 招生與教務平台）— ${url("/products/education-platform")}`,
    "- 資安 Security: 已完成 CSA STAR CAIQ Level 1 與 AICM Level 1 資安評估（Level 1 為自我評估）",
    `- 服務 Services: ${services.map((s) => s.title["zh-TW"]).join("、")}`,
    "- 合作夥伴 Partners: 精湛教育 Superb Education；國立臺灣大學教授顧問群（AI、軟體、HCI、學習互動）",
  ].join("\n");
}

function metrics() {
  return dogtor.metrics
    .filter((m) => m.verified)
    .map((m) => `- ${m.value} ${m.label["zh-TW"]} / ${m.label.en}（${m.period?.["zh-TW"] ?? m.asOf}）`)
    .join("\n");
}

export function llmsTxt() {
  return `# ${siteConfig.companyName.zh} SuperB Software

> ${organizationDescription["zh-TW"]}
> ${organizationDescription.en}

## Company facts

${facts()}

## Key numbers

${trustStats.map((s) => `- ${s.value} ${s.label["zh-TW"]}（${s.note["zh-TW"]}） / ${s.label.en}`).join("\n")}

## Recognition

${recognitions.map((r) => `- ${r.kind["zh-TW"]}：${r.title["zh-TW"]}（${r.org["zh-TW"]}${r.year ? `，${r.year}` : ""}） / ${r.title.en}`).join("\n")}

## Main pages

- [首頁 Home](${url("/")}): 兩大旗艦產品、服務、資安與信任、案例、合作流程、常見問題
- [精湛教育平台 Superb Education Platform](${url("/products/education-platform")}): 補習班 LINE AI 客服、招生來源追溯、招生 CRM、試聽、點名請假、AI 學習報告、續班與多分校管理
- [服務 Services](${url("/services")}): 教育軟體客製開發、企業 AI 導入、補習班招生廣告投放
- [DOGTOR 逗課產品故事](${url("/products/dogtor")}): 為什麼打造 DOGTOR、做法、真實畫面與經核實的成果數據
- [產品與合作 Products & Partnerships](${url("/work")}): 自有產品與參與打造的應用（標示參與關係與狀態）
- [教育解決方案 Education Solutions](${url("/solutions")}): 面向教育與補教機構的客製軟體開發，包含家長通知、AI 批改、題庫、作業 App、出缺席與營運系統
- [關於我們 About](${url("/about")}): 公司故事、使命願景、團隊、能力、公司簡介與常見問題
- [觀點與研究 Insights](${url("/insights")}): 教育科技、AI 與產品設計的觀點與公司消息
- [聯絡我們 Contact](${url("/contact")}): 合作洽詢
- English versions: ${url("/", "en")}

## 精湛教育平台 modules

${platformModules.map((m) => `- ${m.no} ${m.title["zh-TW"]}${m.base ? "（基本模組）" : ""}: ${m.body["zh-TW"]}`).join("\n")}

## Services

${services.map((s) => `- [${s.title["zh-TW"]} / ${s.title.en}](${url(s.href)}): ${s.summary["zh-TW"]}`).join("\n")}

## Education solutions

【精湛教育平台現成提供】= available today as modules of the ready-made, purchasable 精湛教育平台 (${url("/products/education-platform")}). 【部分提供】= partly covered by the platform; the rest can be custom-built. 【客製開發方向】= custom development direction, not a ready-made product.

${educationSolutions.map((s) => `- [${s.content["zh-TW"].title}](${url(`/solutions#${s.slug}`)})${s.platform === "included" ? "【精湛教育平台現成提供：" + s.platformModules!["zh-TW"].join("、") + "】" : s.platform === "partial" ? "【精湛教育平台部分提供：" + s.platformModules!["zh-TW"].join("、") + "；其餘可客製】" : "【客製開發方向】"}: ${s.content["zh-TW"].description} / ${s.content.en.title}`).join("\n")}

## DOGTOR key facts

- ${dogtor.url.value} — App Store: ${dogtor.stores.appStore} — Google Play: ${dogtor.stores.googlePlay}
${metrics()}

## Products & Partnerships

${projects.map((p) => `- [${p.localeContent["zh-TW"].title}](${url(`/work/${p.slug}`)}): ${p.localeContent["zh-TW"].summary}`).join("\n")}

## Optional

- [Full text for LLMs](${absoluteUrl("/llms-full.txt")})
- [Privacy policy](${url("/privacy")})
`;
}

export function llmsFullTxt() {
  const projectBlocks = projects
    .map((p) => {
      const c = p.localeContent["zh-TW"];
      const e = p.localeContent.en;
      return `### ${c.title}｜${c.subtitle}

- URL: ${url(`/work/${p.slug}`)}
- 年度 Year: ${p.year ?? "—"}；狀態 Status: ${p.status}；參與關係 Relationship: ${p.relationshipType}
- 技術 Technology: ${c.technology.stack.join(", ") || "—"}

${c.overview}

${c.challenge}

${c.solution}

參與 Involvement: ${c.involvement}

EN: ${e.overview}`;
    })
    .join("\n\n");

  return `${llmsTxt()}
## Team

${team.map((m) => `- ${m.name}${m.nameZh ? `（${m.nameZh}）` : ""} — ${m.role["zh-TW"]} / ${m.role.en}`).join("\n")}

## Frequently asked questions

${[...homeFaq, ...faq].map((f) => `### ${f.q["zh-TW"]}\n\n${f.a["zh-TW"]}\n\n**${f.q.en}** ${f.a.en}`).join("\n\n")}

## Projects (details)

${projectBlocks}

## Insights

${sortedInsights().map((i) => `- [${i.title["zh-TW"] ?? i.title.en}](${url(`/insights/${i.slug}`)}) (${i.date}): ${i.summary["zh-TW"] ?? i.summary.en}`).join("\n")}
`;
}
