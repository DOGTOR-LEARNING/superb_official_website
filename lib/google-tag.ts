// Google 代碼（GTM 容器 GTM-WDMG6NH3）。每個網頁只放一次，緊接在 <head> 後方。
export const GOOGLE_TAG_ID = "GTM-WDMG6NH3";

export const GOOGLE_TAG_SRC = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`;

export const GOOGLE_TAG_INLINE = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`;

/** 給不經過 React 的整頁 HTML（例如 /platform）使用；extraInline 會在載入代碼前先推進 dataLayer。 */
export function googleTagHtml(extraInline = ""): string {
  return `<script async src="${GOOGLE_TAG_SRC}"></script>
<script>
${GOOGLE_TAG_INLINE}${extraInline ? `\n${extraInline}` : ""}
</script>`;
}
