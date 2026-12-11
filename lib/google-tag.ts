// GA4 的 Google 代碼（串流「超棒官網」，評估 ID G-XGRGK154K2）。每個網頁只放一次，緊接在 <head> 後方。
// 網頁瀏覽由 GA4 自動記錄；Next.js 站內換頁由 GA4「加強型評估」的瀏覽記錄事件追蹤。
export const GOOGLE_TAG_ID = "G-XGRGK154K2";

export const GOOGLE_TAG_SRC = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`;

export const GOOGLE_TAG_INLINE = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE_TAG_ID}');`;

/** 給不經過 React 的整頁 HTML（例如 /platform）使用；extraInline 接在 config 之後執行。 */
export function googleTagHtml(extraInline = ""): string {
  return `<script async src="${GOOGLE_TAG_SRC}"></script>
<script>
${GOOGLE_TAG_INLINE}${extraInline ? `\n${extraInline}` : ""}
</script>`;
}
