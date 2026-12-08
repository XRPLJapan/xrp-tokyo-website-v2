import { X_PATHS } from "@/components/brand/seal-mark";
import { EVENT_INFO } from "@/lib/constants";
import { toKanjiYear } from "@/lib/kanji-year";

/** 同じタブで一度見たら出さない（sessionStorage のキー） */
const SEEN_KEY = "xrpt-splash-seen";

/**
 * 表示するかどうかを、描画前にこの場で決めるスクリプト。
 * - JS なし・検索エンジン・動きを減らす設定・同じタブで 2 回目 → 出さない（.splash は既定で非表示）
 * - 出すときは data-play を付ける。クリックかキー入力で data-skip（すぐ消える）
 * - 終わったら data-done で外す
 */
const SCRIPT = `(function(){
var el=document.currentScript.parentElement.querySelector(".splash");
try{
if(sessionStorage.getItem("${SEEN_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
sessionStorage.setItem("${SEEN_KEY}","1");
}catch(e){return}
el.setAttribute("data-play","");
var t=setTimeout(done,2400);
function done(){el.setAttribute("data-done","")}
function skip(){if(el.hasAttribute("data-done"))return;clearTimeout(t);el.setAttribute("data-skip","");setTimeout(done,300);removeEventListener("keydown",skip)}
el.addEventListener("click",skip);
addEventListener("keydown",skip);
})();`;

/**
 * トップを開いたときに一度だけ出るスプラッシュ（約 2.4 秒、クリック・キー入力でスキップ）。
 * 「東京」が書き下ろされ、二〇二七が続き、角印が押され、幕が上がってヒーローが現れる。
 *
 * React の外で表示を切り替えるため、中身は静的な HTML として出す（ハイドレーションの差分を出さない）。
 * 見た目は globals.css の .splash-*。装飾なので読み上げない。
 */
export function ComingSoonSplash() {
  const seal = `<svg viewBox="0 0 512 424" aria-hidden="true" focusable="false">${X_PATHS.map((d) => `<path d="${d}"/>`).join("")}</svg>`;

  const html = `<div class="splash" aria-hidden="true">
  <div class="splash-mark">
    <span class="splash-year tate">${toKanjiYear(EVENT_INFO.year)}</span>
    <span class="splash-city tate">東京</span>
    <span class="splash-seal">${seal}</span>
  </div>
  <p class="splash-caption"><span class="splash-rule"></span><span class="splash-name">XRP Tokyo ${EVENT_INFO.year}</span></p>
</div><script>${SCRIPT}</script>`;

  return (
    <div
      className="contents"
      // スクリプトが中の .splash に data-* を付けるので、この要素の中身の差分は意図どおり
      suppressHydrationWarning
      // biome-ignore lint/security/noDangerouslySetInnerHtml: 自前の静的な文字列のみ。描画前に表示可否を決めるため HTML とスクリプトで出す
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
