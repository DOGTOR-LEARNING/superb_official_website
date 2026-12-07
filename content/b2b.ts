import type { Localized } from "./types";

/**
 * 企業／補教機構導向的內容（首頁、服務頁、精湛教育平台產品頁共用）。
 * 只放已核實的事實：DOGTOR 數據見 content/projects/dogtor.ts；
 * 精湛教育平台內容取自 /platform 介紹頁（app/platform/content.ts），成效為質化描述，不寫未核實數字。
 */

type L<T> = Localized<T>;

/** 首頁信任列：每一項都必須可核實 */
export const trustStats: { value: string; label: L<string>; note: L<string> }[] = [
  {
    value: "25,000+",
    label: { "zh-TW": "學生使用 DOGTOR", en: "students on DOGTOR" },
    note: { "zh-TW": "2026 年 12 月", en: "as of Dec 2026" },
  },
  {
    value: "#1",
    label: { "zh-TW": "App Store・Google Play 教育類雙榜", en: "Education on App Store & Google Play" },
    note: { "zh-TW": "2026 年 10 月 26 日", en: "Oct 26, 2026" },
  },
  {
    value: "CSA STAR",
    label: { "zh-TW": "已完成資安評估", en: "security assessment completed" },
    note: { "zh-TW": "CAIQ・AICM Level 1", en: "CAIQ & AICM Level 1" },
  },
];

export const flagships = {
  dogtor: {
    href: "/products/dogtor",
    name: "DOGTOR 逗課",
    tag: { "zh-TW": "給學生與家長｜AI 學習 App", en: "For students & parents | AI learning app" },
    title: {
      "zh-TW": "教育類雙榜第一，超過 25,000 名學生在用的 AI 學習 App",
      en: "The #1 education app in Taiwan, used by 25,000+ students",
    },
    body: {
      "zh-TW":
        "專為台灣國高中生打造：知識點練習、弱點診斷、AI 解題與遊戲化互動，家長也能收到學習報告。由台大團隊與補習班老師共同設計。",
      en: "Built for Taiwan's secondary school students: concept practice, weakness diagnosis, AI problem-solving and game-like play, with learning reports for parents. Designed with NTU researchers and tutoring school teachers.",
    },
    points: {
      "zh-TW": ["App Store・Google Play 教育類雙榜第一", "App Store 4.7 ★・Google Play 4.8 ★", "iOS 與 Android 皆可下載"],
      en: ["#1 in Education on both stores", "4.7 ★ App Store · 4.8 ★ Google Play", "Available on iOS and Android"],
    },
    cta: { "zh-TW": "看 DOGTOR 產品故事", en: "Read the DOGTOR story" },
  },
  platform: {
    href: "/products/education-platform",
    name: "精湛教育平台",
    tag: { "zh-TW": "給補習班｜LINE 招生與教務平台", en: "For tutoring schools | LINE enrollment & admin platform" },
    title: {
      "zh-TW": "把 LINE 官方帳號，變成 24 小時的招生櫃台",
      en: "Turn your LINE Official Account into a 24-hour front desk",
    },
    body: {
      "zh-TW":
        "家長在 LINE 問班，AI 依你核准的資料秒回，需要判斷的立刻轉給人員。招生來源、試聽、點名、請假、學習報告到續班，都在同一個後台。",
      en: "Parents ask on LINE and AI answers instantly from data you approve, handing anything sensitive to your staff. Lead sources, trial lessons, attendance, leave, learning reports and renewals live in one dashboard.",
    },
    points: {
      "zh-TW": ["沿用現有 LINE 官方帳號，家長老師不用裝 App", "AI 只依你核准的資料回答，需要判斷的轉真人", "協助從政龍等補教系統、Excel 轉移資料"],
      en: ["Keeps your existing LINE account, no app installs", "AI answers only from approved data; staff handle the rest", "Data migration from existing systems and Excel"],
    },
    cta: { "zh-TW": "了解精湛教育平台", en: "Explore the platform" },
  },
};

export type ServiceKey = "custom" | "ai-adoption" | "ads";

export const services: {
  key: ServiceKey;
  href: string;
  title: L<string>;
  summary: L<string>;
  forWho: L<string>;
  deliverables: L<string[]>;
}[] = [
  {
    key: "custom",
    href: "/services#custom",
    title: { "zh-TW": "教育軟體客製開發", en: "Custom education software" },
    summary: {
      "zh-TW": "家長聯絡、AI 批改、題庫、作業 App、排課與學費系統，依你的教學與行政流程量身打造。",
      en: "Parent updates, AI grading, question banks, homework apps, scheduling and tuition systems, built around how you actually teach and operate.",
    },
    forWho: { "zh-TW": "補習班、學校、教育品牌", en: "Tutoring schools, schools, education brands" },
    deliverables: {
      "zh-TW": ["需求訪談與流程規劃", "App／網頁／LINE 介面設計與開發", "上線後維運與功能迭代"],
      en: ["Discovery and workflow mapping", "App, web and LINE design and build", "Post-launch support and iteration"],
    },
  },
  {
    key: "ai-adoption",
    href: "/services#ai-adoption",
    title: { "zh-TW": "企業 AI 導入", en: "Enterprise AI adoption" },
    summary: {
      "zh-TW": "從流程盤點開始，找出值得用 AI 的環節，建置知識庫問答、AI 客服與文件自動化，並把人員教會。",
      en: "Start from your workflows, find where AI is worth it, then build knowledge-base Q&A, AI service desks and document automation, and train your team.",
    },
    forWho: { "zh-TW": "教育機構與中小企業", en: "Education organizations and SMEs" },
    deliverables: {
      "zh-TW": ["AI 導入評估與優先順序", "知識庫、AI 客服、內部助理建置", "資料權限與資安規劃、人員教育訓練"],
      en: ["AI readiness assessment and roadmap", "Knowledge base, AI service desk and internal assistants", "Access control, security planning and staff training"],
    },
  },
  {
    key: "ads",
    href: "/services#ads",
    title: { "zh-TW": "補習班招生廣告投放", en: "Tutoring school ad campaigns" },
    summary: {
      "zh-TW": "Meta、Google 招生廣告與素材規劃，搭配來源追溯，算得出每個廣告帶來多少問班、試聽與報名。",
      en: "Meta and Google enrollment campaigns and creative, paired with source tracking so you can see the enquiries, trials and enrollments each ad brings.",
    },
    forWho: { "zh-TW": "想把招生預算花得更準的補習班", en: "Tutoring schools that want every ad dollar accounted for" },
    deliverables: {
      "zh-TW": ["招生檔期與受眾規劃", "廣告素材與著陸頁", "以報名數與取得成本檢視成效"],
      en: ["Campaign calendar and audience planning", "Ad creative and landing pages", "Reporting by enrollments and cost per enrollment"],
    },
  },
];

/** 合作流程：每一步都有明確產出 */
export const process: { title: L<string>; body: L<string>; output: L<string> }[] = [
  {
    title: { "zh-TW": "免費需求諮詢", en: "Free consultation" },
    body: { "zh-TW": "了解你的分校、招生方式、現有系統與最卡的地方。", en: "We learn your branches, enrollment flow, current systems and biggest bottleneck." },
    output: { "zh-TW": "產出：需求摘要與建議方向", en: "Output: needs summary and recommendation" },
  },
  {
    title: { "zh-TW": "方案規劃", en: "Plan" },
    body: { "zh-TW": "選擇現成產品模組或客製開發，確認範圍、時程與費用。", en: "Choose ready-made modules or custom work and agree scope, timeline and cost." },
    output: { "zh-TW": "產出：範圍、時程與報價", en: "Output: scope, timeline and quote" },
  },
  {
    title: { "zh-TW": "建置與資料轉移", en: "Build & migrate" },
    body: { "zh-TW": "我們負責開通、搬移舊資料與測試，你的人員只需要確認。", en: "We handle setup, data migration and testing. Your staff only review." },
    output: { "zh-TW": "產出：可試用的系統", en: "Output: a system ready to trial" },
  },
  {
    title: { "zh-TW": "上線陪跑", en: "Launch & support" },
    body: { "zh-TW": "教育訓練後正式上線，前期定期檢視與調整。", en: "Training, go-live, then regular reviews and adjustments in the early months." },
    output: { "zh-TW": "產出：教育訓練與成效檢視", en: "Output: training and performance reviews" },
  },
];

/** 精湛教育平台：模組（取自 /platform 介紹頁） */
export const platformModules: { no: string; title: L<string>; body: L<string>; base?: boolean }[] = [
  { no: "01", base: true, title: { "zh-TW": "AI 家長客服", en: "AI parent service desk" }, body: { "zh-TW": "依你核准的班級與學費資料，24 小時回答上課時間、地點、收費與試聽；需要判斷的轉真人收件匣。", en: "Answers schedules, locations, fees and trial questions 24/7 from data you approve; anything that needs judgment goes to a staff inbox." } },
  { no: "02", title: { "zh-TW": "招生來源追溯", en: "Lead source tracking" }, body: { "zh-TW": "每個廣告、傳單都有專屬連結與 QR Code，看得出各來源帶來多少報名與取得成本。", en: "Every ad and flyer gets its own link and QR code, so you can see enrollments and cost per source." } },
  { no: "03", title: { "zh-TW": "招生 CRM", en: "Enrollment CRM" }, body: { "zh-TW": "從加好友、問班、試聽到報名，每個人在哪一步、今天該跟進誰，一頁看完。", en: "From new friend to enquiry, trial and enrollment: see each family's stage and who to follow up today." } },
  { no: "04", title: { "zh-TW": "學生檔案與家長綁定", en: "Student profiles & parent linking" }, body: { "zh-TW": "爸爸、媽媽與學生本人都能在 LINE 連上同一份學生檔案。", en: "Parents and the student connect to the same profile on LINE." } },
  { no: "05", title: { "zh-TW": "作業成績與家長查詢", en: "Grades & homework lookup" }, body: { "zh-TW": "老師像試算表一樣登錄，家長在 LINE 隨時查看。", en: "Teachers enter grades like a spreadsheet; parents check anytime on LINE." } },
  { no: "06", title: { "zh-TW": "AI 月學習報告", en: "AI monthly learning reports" }, body: { "zh-TW": "AI 依出缺勤、作業、成績寫好草稿，班導確認後送出。", en: "AI drafts reports from attendance, homework and grades; homeroom teachers approve before sending." } },
  { no: "07", title: { "zh-TW": "公告與聯絡簿", en: "Announcements & communication book" }, body: { "zh-TW": "一句話產生公告，依班級、年級或分校發給對的家長。", en: "Draft an announcement in one sentence and send it to the right parents by class, grade or branch." } },
  { no: "08", title: { "zh-TW": "到班點名與通知", en: "Check-in & arrival alerts" }, body: { "zh-TW": "掃 QR 點名，家長即時收到到班通知。", en: "QR check-in with instant arrival notifications to parents." } },
  { no: "09", title: { "zh-TW": "LINE 請假", en: "Leave requests on LINE" }, body: { "zh-TW": "家長在 LINE 請假，點名自動同步。", en: "Parents request leave on LINE and attendance updates automatically." } },
  { no: "10", title: { "zh-TW": "補課安排", en: "Make-up lessons" }, body: { "zh-TW": "依你的補課制度列出可選的補課時段。", en: "Lists make-up options according to your own policy." } },
  { no: "11", title: { "zh-TW": "續班與繳費提醒", en: "Renewal & payment reminders" }, body: { "zh-TW": "自動提醒，家長一鍵回覆。", en: "Automatic reminders that parents answer in one tap." } },
  { no: "12", title: { "zh-TW": "流失預警", en: "Churn alerts" }, body: { "zh-TW": "從出缺勤與成績變化，提早發現可能不續班的學生。", en: "Spot students at risk of not renewing from attendance and grade changes." } },
  { no: "13", title: { "zh-TW": "多分校管理", en: "Multi-branch management" }, body: { "zh-TW": "總部看全部，分校各自管理。", en: "Headquarters sees everything; each branch manages its own." } },
];

export const platformOutcomes: { title: L<string>; body: L<string> }[] = [
  { title: { "zh-TW": "問班等候時間縮短", en: "Shorter enquiry wait times" }, body: { "zh-TW": "家長下班後在 LINE 問課程，也能即時收到回覆。", en: "Parents asking after hours still get an instant answer." } },
  { title: { "zh-TW": "更多新生報名", en: "More enrollments" }, body: { "zh-TW": "從問班、試聽到報名，適時跟進不漏接。", en: "Timely follow-up from enquiry to trial to enrollment." } },
  { title: { "zh-TW": "降低招生成本", en: "Lower cost per enrollment" }, body: { "zh-TW": "看清哪個管道帶來報名，把預算放在有效的地方。", en: "See which channels bring enrollments and spend where it works." } },
  { title: { "zh-TW": "更少行政工時", en: "Less admin time" }, body: { "zh-TW": "點名、請假、補課集中處理，減少重複登記。", en: "Attendance, leave and make-ups in one place, without double entry." } },
  { title: { "zh-TW": "更高的續班率", en: "Higher renewal rates" }, body: { "zh-TW": "提早發現流失風險，主動關心學生。", en: "Catch churn risk early and reach out first." } },
  { title: { "zh-TW": "更多時間關懷學生", en: "More time for students" }, body: { "zh-TW": "省下的行政時間，留給個別指導與學習追蹤。", en: "Time saved on admin goes back to teaching and follow-up." } },
];

export const platformSecurity: { title: L<string>; body: L<string> }[] = [
  { title: { "zh-TW": "全程加密", en: "Encrypted end to end" }, body: { "zh-TW": "傳輸與儲存的資料都加密。", en: "Data is encrypted in transit and at rest." } },
  { title: { "zh-TW": "分校、角色分權", en: "Branch & role permissions" }, body: { "zh-TW": "每個人只看到該看的資料。", en: "Everyone sees only what they should." } },
  { title: { "zh-TW": "查看都有紀錄", en: "Full access logs" }, body: { "zh-TW": "誰看過、匯出過，隨時可查。", en: "Every view and export is logged." } },
  { title: { "zh-TW": "AI 只拿必要資料", en: "Minimal data to AI" }, body: { "zh-TW": "姓名、電話先換成代號再交給 AI。", en: "Names and phone numbers are replaced with tokens before AI sees them." } },
  { title: { "zh-TW": "人員確認才送出", en: "Human approval" }, body: { "zh-TW": "跟進、回饋、報告都由人員把關。", en: "Follow-ups, feedback and reports are approved by staff." } },
  { title: { "zh-TW": "資料屬於補習班", en: "Your data stays yours" }, body: { "zh-TW": "可隨時匯出；合約結束時完整匯出並依約定刪除，並提供個資維護計畫文件範本。", en: "Export anytime; full export and agreed deletion when the contract ends, plus a personal data protection plan template." } },
];

export const platformShots: { src: string; width: number; height: number; alt: L<string> }[] = [
  { src: "/platform-shots/inbox.webp", width: 2160, height: 1350, alt: { "zh-TW": "精湛教育平台真人接手收件匣：AI 查無依據就轉真人，人員接手對話並指派負責人", en: "Staff inbox: AI hands off unanswered questions and staff take over and assign owners" } },
  { src: "/platform-shots/crm-today.webp", width: 2160, height: 1290, alt: { "zh-TW": "精湛教育平台招生名單：今天要跟進誰、哪些已經逾時", en: "Enrollment CRM: who to follow up today and who is overdue" } },
  { src: "/platform-shots/sources.webp", width: 2160, height: 1170, alt: { "zh-TW": "精湛教育平台招生來源：各活動的問班、試聽、報名與每筆報名成本", en: "Lead sources: enquiries, trials, enrollments and cost per enrollment by campaign" } },
  { src: "/platform-shots/student.webp", width: 2160, height: 1350, alt: { "zh-TW": "精湛教育平台學生檔案：學號、老師備註、多個班級與家長 LINE 綁定", en: "Student profile: ID, teacher notes, classes and parent LINE links" } },
  { src: "/platform-shots/dashboard.webp", width: 2160, height: 1350, alt: { "zh-TW": "精湛教育平台營運報表：招生漏斗與各分校比較", en: "Operations dashboard: enrollment funnel and branch comparison" } },
];

/** 首頁常見問題（同時輸出 FAQPage 結構化資料）：以機構決策者會問的問題為主 */
export const homeFaq: { id: string; q: L<string>; a: L<string> }[] = [
  {
    id: "who-we-help",
    q: { "zh-TW": "SuperB 主要服務哪些客戶？", en: "Who does SuperB work with?" },
    a: {
      "zh-TW": "我們專注教育與補教產業：補習班、學校與教育品牌，也協助中小企業導入 AI。自有產品包含 AI 學習 App「DOGTOR 逗課」與補習班 LINE 招生與教務平台「精湛教育平台」，另提供教育軟體客製開發、企業 AI 導入與補習班招生廣告投放。",
      en: "We focus on education: tutoring schools, schools and education brands, and we also help SMEs adopt AI. Our own products are the DOGTOR AI learning app and the 精湛教育平台 (Superb Education Platform) for tutoring school enrollment and admin on LINE. We also offer custom education software, enterprise AI adoption and tutoring school ad campaigns.",
    },
  },
  {
    id: "platform-what",
    q: { "zh-TW": "補習班可以用 LINE 官方帳號做 AI 客服嗎？", en: "Can a tutoring school run AI customer service on its LINE Official Account?" },
    a: {
      "zh-TW": "可以。精湛教育平台直接接上補習班現有的 LINE 官方帳號，家長不用重新加好友。AI 只依補習班核准的班級、學費與試聽資料回答，查不到依據或涉及退費、孩子個別狀況的問題，一律轉給人員處理。",
      en: "Yes. 精湛教育平台 connects to your existing LINE Official Account, so parents don't need to re-add you. AI answers only from the classes, fees and trial slots you approve; anything without a source, or involving refunds or a child's situation, goes to your staff.",
    },
  },
  {
    id: "security",
    q: { "zh-TW": "SuperB 有資安認證嗎？學生個資安全嗎？", en: "Has SuperB been security-assessed? Is student data safe?" },
    a: {
      "zh-TW": "我們已完成雲端安全聯盟（CSA）STAR 計畫的 CAIQ Level 1 與 AICM Level 1 資安評估（Level 1 為自我評估）。資料全程加密，依分校與角色控管權限，查看與匯出都有紀錄，交給 AI 前會先把姓名、電話換成代號。",
      en: "We have completed the Cloud Security Alliance (CSA) STAR CAIQ Level 1 and AICM Level 1 assessments (Level 1 is a self-assessment). Data is encrypted, access is controlled by branch and role, views and exports are logged, and names and phone numbers are tokenized before reaching AI.",
    },
  },
  {
    id: "migration",
    q: { "zh-TW": "我們已經在用其他補教系統，換過來會很麻煩嗎？", en: "We already use another school management system. Is switching hard?" },
    a: {
      "zh-TW": "不會。學生、家長、班級與成績資料，我們協助從政龍等現有補教系統、Excel 或照片完整轉移，不用重新建檔，轉換期間也可以新舊並行。",
      en: "No. We migrate students, parents, classes and grades from existing systems, Excel or photos, so nothing is re-entered, and both systems can run in parallel during the switch.",
    },
  },
  {
    id: "recognition",
    q: { "zh-TW": "SuperB 是什麼樣的團隊？有哪些肯定？", en: "Who is the SuperB team, and what recognition has it received?" },
    a: {
      "zh-TW": "SuperB 是來自國立臺灣大學的教育科技新創團隊。我們獲選臺北市政府青年局 Young Spark 學生新創、參展 Meet Taipei 創新創業嘉年華，並獲得臺灣大學創新創業競賽創新優選獎，也曾受邀上創業小聚 Podcast《創業新聲帶》專訪。",
      en: "SuperB is an EdTech startup team from National Taiwan University. We were selected for Taipei's Young Spark student startup program, exhibited at the Meet Taipei Startup Festival, won the NTU Innovation & Entrepreneurship Competition Innovation Excellence Award, and were featured on the Meet Startup podcast.",
    },
  },
  {
    id: "dogtor-proof",
    q: { "zh-TW": "DOGTOR 逗課有多少學生使用？", en: "How many students use DOGTOR?" },
    a: {
      "zh-TW": "DOGTOR 逗課已有超過 25,000 名學生使用，並於 2026 年 10 月 26 日登上 App Store 與 Google Play 教育類雙榜第一名。",
      en: "More than 25,000 students use DOGTOR, and it reached #1 in Education on both the App Store and Google Play on October 26, 2026.",
    },
  },
  {
    id: "ads",
    q: { "zh-TW": "補習班招生廣告投放怎麼看成效？", en: "How do you measure tutoring school ad results?" },
    a: {
      "zh-TW": "我們以報名數與每筆報名的取得成本看成效，而不只是點擊。每個廣告都有專屬連結與 QR Code，搭配精湛教育平台的招生來源追溯，可以看到各廣告帶來的問班、試聽與報名。",
      en: "We measure enrollments and cost per enrollment, not just clicks. Each ad gets its own link and QR code, and with the platform's source tracking you can see the enquiries, trials and enrollments each ad brings.",
    },
  },
  {
    id: "start",
    q: { "zh-TW": "如何開始合作？需要先付費嗎？", en: "How do we get started? Is there an upfront fee?" },
    a: {
      "zh-TW": "第一次需求諮詢免費。透過「聯絡我們」頁面預約，或寄信至 hello@superb-tutor.com，我們會先了解你的分校、招生方式與現有系統，再提出建議方案與報價。",
      en: "The first consultation is free. Book through the Contact page or email hello@superb-tutor.com. We'll learn about your branches, enrollment flow and current systems, then propose a plan and quote.",
    },
  },
];

/** 獲選、獎項與報導（來源：2026 DOGTOR 簡報與團隊提供；台大創創競賽獎項由團隊口頭提供） */
export const recognitions: { key: string; kind: L<string>; title: L<string>; org: L<string>; year?: string; href?: string }[] = [
  {
    key: "young-spark",
    kind: { "zh-TW": "獲選", en: "Selected" },
    title: { "zh-TW": "臺北市青年局 Young Spark 學生新創", en: "Taipei Young Spark student startup program" },
    org: { "zh-TW": "臺北市政府青年局", en: "Department of Youth Development, Taipei City Government" },
    year: "2026",
  },
  {
    key: "ntu-award",
    kind: { "zh-TW": "得獎", en: "Award" },
    title: { "zh-TW": "臺灣大學創新創業競賽・創新優選獎", en: "NTU Innovation & Entrepreneurship Competition, Innovation Excellence Award" },
    org: { "zh-TW": "國立臺灣大學", en: "National Taiwan University" },
  },
  {
    key: "meet-taipei",
    kind: { "zh-TW": "參展", en: "Exhibitor" },
    title: { "zh-TW": "Meet Taipei 創新創業嘉年華", en: "Meet Taipei Startup Festival" },
    org: { "zh-TW": "Young Spark 學生新創展區", en: "Young Spark Student Startup Hub" },
    year: "2026",
  },
  {
    key: "podcast",
    kind: { "zh-TW": "專訪", en: "Interview" },
    title: { "zh-TW": "創業小聚 Podcast《創業新聲帶》", en: "Meet Startup podcast interview" },
    org: { "zh-TW": "打造給學生的 GPT：把陪讀放進手機裡", en: "Building a GPT for students" },
    year: "2026",
    href: "/insights/podcast-chuangye-xinshengdai",
  },
];
