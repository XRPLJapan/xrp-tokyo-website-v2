import { getTranslations } from "next-intl/server";

/** 同じタブで一度見たら出さない（sessionStorage のキー） */
const SEEN_KEY = "xrpt-splash-seen";

/** 動画の再生が始まるのを待つ上限。超えたら動画を出さずに本編へ進む */
const START_TIMEOUT_MS = 2000;
/** 途中で止まったときも含めた、再生開始から幕を上げるまでの上限（動画は 6.7 秒） */
const PLAY_TIMEOUT_MS = 9000;

/**
 * 表示するかどうかを、描画前にこの場で決めるスクリプト。
 * - JS なし・検索エンジン・動きを減らす設定・データ節約・遅い回線・同じタブで 2 回目 → 出さない（.splash は既定で非表示。動画も読み込まない）
 * - 出すときは data-play を付け、画面の向きに合う動画だけを読み込む
 * - 最後まで再生したら data-lift（幕が上がる）、クリックかキー入力・再生できないときは data-skip（すぐ消える）
 * - 裏のタブで開かれたときは、表に出るまで再生を待つ
 * - 終わったら data-done で外す
 */
const SCRIPT = `(function(){
var el=document.currentScript.parentElement.querySelector(".splash");
try{
var c=navigator.connection;
if(sessionStorage.getItem("${SEEN_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches||(c&&(c.saveData||/2g|3g/.test(c.effectiveType))))return;
sessionStorage.setItem("${SEEN_KEY}","1");
}catch(e){return}
var v=el.querySelector("video"),ended=false,t;
function end(how,ms){
if(ended)return;ended=true;clearTimeout(t);removeEventListener("keydown",key);
el.setAttribute(how,"");
setTimeout(function(){el.setAttribute("data-done","");v.pause();v.removeAttribute("src");v.load()},ms);
}
function skip(){end("data-skip",300)}
function key(e){if(!/^(Meta|Control|Alt|Shift|CapsLock)$/.test(e.key))skip()}
el.setAttribute("data-play","");
el.addEventListener("click",skip);
addEventListener("keydown",key);
v.addEventListener("playing",function(){
if(ended)return;clearTimeout(t);
t=setTimeout(function(){end("data-lift",650)},${PLAY_TIMEOUT_MS});
},{once:true});
v.addEventListener("ended",function(){end("data-lift",650)});
v.addEventListener("error",skip);
v.muted=true;
function start(){
if(ended||document.hidden)return;
document.removeEventListener("visibilitychange",start);
t=setTimeout(skip,${START_TIMEOUT_MS});
v.src=matchMedia("(orientation: portrait)").matches?"/videos/opening-tall.mp4":"/videos/opening-wide.mp4";
var p=v.play();if(p)p.catch(skip);
}
document.addEventListener("visibilitychange",start);
start();
})();`;

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/**
 * トップを開いたときに一度だけ流れるオープニング動画（6.7 秒・無音、クリック・キー入力でスキップ）。
 * 各地でともった小さな灯が海を渡って東京に集まり、X を描き、角印が押され、幕が上がってヒーローが現れる。
 *
 * React の外で表示を切り替えるため、中身は静的な HTML として出す（ハイドレーションの差分を出さない）。
 * 見た目は globals.css の .splash-*。動画は装飾なので読み上げない。
 */
export async function ComingSoonSplash() {
  const t = await getTranslations("splash");

  const html = `<div class="splash">
  <video class="splash-video" muted playsinline disablepictureinpicture preload="none" aria-hidden="true" tabindex="-1"></video>
  <button type="button" class="splash-skip">${escapeHtml(t("skip"))}</button>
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
