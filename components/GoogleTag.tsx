import { GOOGLE_TAG_INLINE, GOOGLE_TAG_SRC } from "@/lib/google-tag";

/** 放在 <head> 的第一個子元素，對應 Google 提供的代碼片段。 */
export function GoogleTag() {
  return (
    <>
      <script async src={GOOGLE_TAG_SRC} />
      <script dangerouslySetInnerHTML={{ __html: GOOGLE_TAG_INLINE }} />
    </>
  );
}
