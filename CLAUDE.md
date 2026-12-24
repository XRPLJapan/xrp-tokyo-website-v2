# CLAUDE.md

XRP TOKYO のイベントサイト（2027 年版・Coming Soon 期間）。Coming Soon だけのティザー（`/`）と、2026 年の記録（`/2026`。旧 `/agenda` のプログラムを統合）の 2 ページ。`/agenda` は `/2026#program` へ恒久リダイレクト（`next.config.ts`）。

## コマンド

パッケージマネージャは **pnpm**（`packageManager` で固定）。npm / yarn は使わない。

| コマンド | 用途 |
|---|---|
| `pnpm dev` | 開発サーバー（http://localhost:3000） |
| `pnpm build` | 本番ビルド。型チェックもここで走る |
| `pnpm lint` | Biome（lint + import 整理チェック） |
| `pnpm format` | Biome で整形 |

テストはない。変更後は `pnpm build` が通ることを確認する。`pnpm lint` は既存コードのエラーが残っていて現状失敗するため、変更したファイルを `pnpm exec biome check <files>` で確認し、新しいエラーを増やさないこと。ESLint / Prettier は入っていない（Biome のみ）。

## スタック

Next.js 16（App Router）/ React 19 / TypeScript / Tailwind CSS v4（`src/app/globals.css`、設定ファイルなし）/ next-intl / Motion / Radix UI・Headless UI / shadcn（new-york）+ animate-ui。

- import エイリアスは `@/*` → `src/*`

## 構成

- `src/app/` — `page.tsx`（トップ）、`2026/`、`api/speakers/`（外部サイト向け CORS 付き JSON API）、`sitemap.ts` / `robots.ts`
- `src/components/section/hero` — トップの Coming Soon ティザー（2026 の内容は載せない）
- `src/components/splash/coming-soon-splash.tsx` — トップを開いたとき同じタブで 1 回だけ流れるオープニング動画（`public/videos/opening-{wide,tall}.mp4`、無音 6.7 秒。クリック・キーでスキップ。動きを減らす設定・データ節約・遅い回線・JS なしでは出ず、2 秒で再生が始まらなければ本編へ進む）。表示の切り替えは React の外（インラインスクリプト + data-*）で行い、ヒーローの登場は `--enter-state` で幕が上がるまで止める
- `src/components/recap/*` — `/2026` の各セクション（recap-intro = 数字と写真、program-section = 午前・午後・夜のプログラム、sponsors-section = Tier 別の全スポンサー）
- 締めは `src/components/home/closing-section.tsx`（`/2026` のみ）、全ページ共通のフッターは `site-footer.tsx`。セクション番号（01〜04）はページ側で `index` として渡す
- デザイン: 墨の黒（`--background`）＋生成りの文字（`--foreground`）＋赤の角印（`src/components/brand/seal-mark.tsx`）、ワードマーク（`brand/wordmark.tsx`）。縦組みの明朝（`.tate` / `font-mincho` / `SECTION_STYLES.tate`）は装飾の印だけに使い、本文・見出しは Geist。ネオンの発光・グロー・点滅は使わない
- `src/components/ui/` — 基本部品。`src/components/animate-ui/` — animate-ui レジストリから入れた部品
- `src/config/` — アジェンダ・スポンサー表示・Tier などの静的設定
- `src/lib/` — データ読み込み、ロケール、メタデータ、gtag など
- `messages/{ja,en}.json` — UI 文言
- `docs/` — 調査メモ・既知の課題（日本語）

## データ

- スピーカー / スポンサーは **`public/data.json`** が唯一のソース。`src/lib/site-data.ts` の `loadSiteData()` がサーバー側で読み、セクションに props で渡す
- 2026 のプログラムは `src/config/agenda.ts`（`start` / `end` は 24 時間表記 "HH:MM"。開始時刻で午前・午後・夜に分ける）
- スポンサーの Tier 名の揺れ（`"Media Partner"` など）は `site-data.ts` の `TIER_MAP` で吸収している
- data.json / アジェンダの中身は 2026 年の実績。トップでは「2026 の記録」として数字・顔写真・上位 Tier のロゴだけを出している
- 今回の開催情報（年・日程・会場・チケット URL）は `src/lib/constants.ts` の `EVENT_INFO` に集約。未確定の項目は `null`。2026 の実績値は `PAST_EVENT`

## public/ の画像

- 置き場所: `images/<セクション>/`（highlights, giveaway, brand）、`speakers/`、`sponsors/<tier>/`、`partners/<種別>/`。動画は `videos/`。ルート直下は `data.json` と `ogp.jpg` のみ
- ファイル名は小文字の kebab-case・ASCII のみ。空白・日本語・連番サフィックス（`logo1.webp`）は使わない
- ラスター画像は **WebP**・長辺 1600px 以内（写真 quality 80、ロゴ 90）。例外は `ogp.jpg` と `images/brand/ogp-2026.jpg`（SNS クローラ向け）。ベクターは SVG のまま
- スピーカーは人名（`taro-yamada.webp`）、スポンサー・パートナーは組織名（`ripple.webp`）
- 差し替え時は旧ファイルを残さず削除する

## i18n

- 対応ロケールは `ja`（デフォルト）/ `en`。**URL にロケールは含めない**（`/[locale]` ルートはない）。Cookie `locale` から `src/i18n/request.ts` で決定し、クライアント側は localStorage と同期
- UI 文言は必ず `messages/ja.json` と `messages/en.json` の両方に追加する。ハードコードしない
- イベント名は大文字の「XRP TOKYO」で統一する（"XRP Tokyo" と書かない）。URL・パッケージ名の `xrp-tokyo` はそのまま
- データ側の日本語は `nameJa` / `roleJa` / `companyJa` / `titleJa` などの `*Ja` フィールドで持ち、`pickLocalizedString()`（`src/lib/i18n-fields.ts`）で選ぶ

## 注意点

- 計測（GA / Google 広告コンバージョン）は `src/lib/gtag.ts` と `src/components/google-analytics.tsx`。チケット CTA の計測を壊さないこと（詳細は `docs/conversion-setup.md`）
- 主要 CTA は `src/components/primary-cta-link.tsx` に一本化。`EVENT_INFO.ticketUrl` があればチケット購入（`trackTicketButtonClick` で計測）、`null` の間は X フォロー導線になる
- ボタンは `BUTTON_STYLES.primary` / `secondary` の 2 種類、写真の枠は `MEDIA_FRAME`、左右の端は `SECTION_STYLES.container` で揃える（`src/lib/styles/common.ts`）
- `/api/speakers` の許可オリジンは route 内の既定値 + 環境変数 `SPEAKERS_API_ALLOWED_ORIGINS`（カンマ区切り）
- スクロールはブラウザ標準のまま。慣性スクロール（Lenis など）は違和感が出たので外した。入れ直さない。スクロール量の判定は `src/hooks/use-scrolled.ts`
- 新しい課題を見つけたら `docs/known-issues.md` に追記する

## デザインスキル

`.claude/skills/` にデザイン系スキルを入れている（出典は `.claude/skills/SOURCES.md`）。既存サイトの改善が主目的なので、以下の使い分けを基本とする。

- 既存 UI の仕上げ・レビュー: `better-ui`, `better-typography`, `better-colors`, `better-layout`, `better-motion`, `better-accessibility`, `better-interface`, `interface-review`
- セクション単位の見た目・構成の底上げ: `taste-skill`
- 新規ページ・新規セクションを作るとき: `hallmark`（既存デザインには明示的に指定された場合のみ）
- 幅広いデザイン知識の検索: `ui-ux-pro-max`
- `scroll-world` は外部の有料動画生成を使う。ユーザーの明示的な指示があるときだけ使う

スキルの指示よりも、このファイルと既存のデザイン（墨の黒、赤の角印と縦組みの明朝、既存のトークン・コンポーネント）を優先する。
