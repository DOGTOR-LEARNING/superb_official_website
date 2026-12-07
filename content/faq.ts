import type { Localized } from "./types";

/**
 * 常見問題（AEO：以「問題 → 直接答案」呈現，並輸出 FAQPage 結構化資料）。
 * 答案只使用網站上已核實的事實與數據；更新數據時請同步修改。
 */
export const faq: { id: string; q: Localized<string>; a: Localized<string> }[] = [
  {
    id: "what-is-superb",
    q: {
      "zh-TW": "超棒軟體科技是什麼樣的公司？",
      en: "What kind of company is SuperB Software?",
    },
    a: {
      "zh-TW":
        "超棒軟體科技有限公司（SuperB Software Technology Co., Ltd.）是位於臺北的教育科技公司，專注教育與補教產業。兩大旗艦產品為 AI 學習 App「DOGTOR 逗課」（教育類雙榜第一、超過 25,000 名學生使用）與補習班 LINE 招生與教務平台「精湛教育平台」，已完成 CSA STAR 資安評估，並提供教育軟體客製開發、企業 AI 導入與補習班招生廣告投放。",
      en: "SuperB Software Technology Co., Ltd. (超棒軟體科技有限公司) is an education technology company based in Taipei, Taiwan. It focuses on education and tutoring. Its two flagship products are DOGTOR, an AI learning app (#1 in Education, 25,000+ students), and 精湛教育平台 (Superb Education Platform), a LINE enrollment and admin platform for tutoring schools. SuperB has completed the CSA STAR security assessment and also offers custom education software, enterprise AI adoption and tutoring school ad campaigns.",
    },
  },
  {
    id: "what-is-dogtor",
    q: { "zh-TW": "DOGTOR 逗課是什麼？", en: "What is DOGTOR?" },
    a: {
      "zh-TW":
        "DOGTOR 逗課是專為台灣國高中生打造的 AI 學習 App，結合知識點練習、弱點診斷、AI 解題、遊戲化互動與家長學習報告。2026 年 3 月上架，於 2026 年 10 月 26 日登上 App Store 與 Google Play 教育類雙榜第一名，已有超過 25,000 名學生使用。iOS 與 Android 皆可下載。",
      en: "DOGTOR is an AI learning app for junior and senior high school students in Taiwan. It combines concept-based practice, weakness diagnosis, AI problem-solving, game-like interaction and learning reports for parents. It launched in March 2026. On October 26, 2026, it reached #1 in Education on both the App Store and Google Play, and more than 25,000 students use it. It is available on iOS and Android.",
    },
  },
  {
    id: "who-built-dogtor",
    q: { "zh-TW": "DOGTOR 是由誰開發的？", en: "Who develops DOGTOR?" },
    a: {
      "zh-TW":
        "DOGTOR 由超棒軟體科技開發與營運。產品由台大學生團隊與精湛教育的補習班老師聯手開發，並由多位國立臺灣大學教授在 AI、軟體、人機互動與學習互動等方面擔任顧問。",
      en: "DOGTOR is developed and operated by SuperB Software. It was built by a team of National Taiwan University students together with teachers from Superb Education, with several NTU professors advising on AI, software, human–computer interaction and learning interaction.",
    },
  },
  {
    id: "superb-education",
    q: { "zh-TW": "SuperB 與精湛教育是什麼關係？", en: "How is SuperB related to Superb Education?" },
    a: {
      "zh-TW":
        "我們長期與補教機構精湛教育合作。精湛教育的補習班老師參與 DOGTOR 的產品設計，我們也曾為精湛教育打造 LINE 行政助手 SuperBot。",
      en: "We work closely with the tutoring school Superb Education (精湛教育). Its teachers took part in designing DOGTOR, and we built SuperBot, a LINE admin assistant, for Superb Education.",
    },
  },
  {
    id: "collaborate",
    q: { "zh-TW": "如何與 SuperB 合作？", en: "How can I work with SuperB?" },
    a: {
      "zh-TW":
        "歡迎教育機構合作、產品與技術合作，以及媒體或活動邀請。請透過「聯絡我們」頁面的合作洽詢表單，或寄信至 hello@superb-tutor.com。",
      en: "We welcome education partnerships, product and technology collaborations, and media or event invitations. Use the enquiry form on our Contact page, or email hello@superb-tutor.com.",
    },
  },
  {
    id: "dogtor-support",
    q: { "zh-TW": "DOGTOR 的帳號、訂閱或使用問題要找誰？", en: "Where do I get help with a DOGTOR account or subscription?" },
    a: {
      "zh-TW": "DOGTOR 的下載、登入、訂閱、家長服務與產品客服，請前往 DOGTOR 官網 dogtor.superb-tutor.com。",
      en: "For DOGTOR downloads, sign-in, subscriptions, parent services and product support, please visit the DOGTOR website at dogtor.superb-tutor.com.",
    },
  },
];
