# CLAUDE.md

XRP Tokyo 2026 のイベントサイト。ダークトーンの Web3 イベント LP（`/`）とアジェンダページ（`/agenda`）で構成。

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

Next.js 16（App Router）/ React 19 / TypeScript / Tailwind CSS v4（`src/app/globals.css`、設定ファイルなし）/ next-intl / Motion / Lenis / Radix UI・Headless UI / shadcn（new-york）+ animate-ui。

- import エイリアスは `@/*` → `src/*`

## 構成

- `src/app/` — `page.tsx`（トップ）、`agenda/`、`api/speakers/`（外部サイト向け CORS 付き JSON API）、`sitemap.ts` / `robots.ts`
- `src/components/section/*` — トップページの各セクション（hero, hub, highlights, speaker, sponsor, next）
- `src/components/ui/` — 基本部品。`src/components/animate-ui/` — animate-ui レジストリから入れた部品
- `src/config/` — アジェンダ・スポンサー表示・Tier などの静的設定
- `src/lib/` — データ読み込み、ロケール、メタデータ、gtag など
- `messages/{ja,en}.json` — UI 文言
- `docs/` — 調査メモ・既知の課題（日本語）

## データ

- スピーカー / スポンサーは **`public/data.json`** が唯一のソース。`src/lib/site-data.ts` の `loadSiteData()` がサーバー側で読み、セクションに props で渡す
- アジェンダは `src/config/agenda.ts`。data.json にいない登壇者は `src/config/agenda-speaker-overrides.ts`
- スポンサーの Tier 名の揺れ（`"Media Partner"` など）は `site-data.ts` の `TIER_MAP` で吸収している

## public/ の画像

- 置き場所: `images/<セクション>/`（hero, overview, hub, highlights, next, giveaway, brand）、`speakers/`、`sponsors/<tier>/`、`partners/<種別>/`。ルート直下は `data.json` と `ogp.jpg` のみ
- ファイル名は小文字の kebab-case・ASCII のみ。空白・日本語・連番サフィックス（`logo1.webp`）は使わない
- ラスター画像は **WebP**・長辺 1600px 以内（写真 quality 80、ロゴ 90）。例外は `ogp.jpg`（SNS クローラ向け）。ベクターは SVG のまま
- スピーカーは人名（`taro-yamada.webp`）、スポンサー・パートナーは組織名（`ripple.webp`）
- 差し替え時は旧ファイルを残さず削除する

## i18n

- 対応ロケールは `ja`（デフォルト）/ `en`。**URL にロケールは含めない**（`/[locale]` ルートはない）。Cookie `locale` から `src/i18n/request.ts` で決定し、クライアント側は localStorage と同期
- UI 文言は必ず `messages/ja.json` と `messages/en.json` の両方に追加する。ハードコードしない
- データ側の日本語は `nameJa` / `roleJa` / `companyJa` / `titleJa` などの `*Ja` フィールドで持ち、`pickLocalizedString()`（`src/lib/i18n-fields.ts`）で選ぶ

## 注意点

- 計測（GA / Google 広告コンバージョン）は `src/lib/gtag.ts` と `src/components/google-analytics.tsx`。チケット CTA の計測を壊さないこと（詳細は `docs/conversion-setup.md`）
- `/api/speakers` の許可オリジンは route 内の既定値 + 環境変数 `SPEAKERS_API_ALLOWED_ORIGINS`（カンマ区切り）
- スクロールは Lenis 管理。スクロール位置を扱うときは `src/lib/lenis-scroll.ts` と既存フックを使う
- 新しい課題を見つけたら `docs/known-issues.md` に追記する

## デザインスキル

`.claude/skills/` にデザイン系スキルを入れている（出典は `.claude/skills/SOURCES.md`）。既存サイトの改善が主目的なので、以下の使い分けを基本とする。

- 既存 UI の仕上げ・レビュー: `better-ui`, `better-typography`, `better-colors`, `better-layout`, `better-motion`, `better-accessibility`, `better-interface`, `interface-review`
- セクション単位の見た目・構成の底上げ: `taste-skill`
- 新規ページ・新規セクションを作るとき: `hallmark`（既存デザインには明示的に指定された場合のみ）
- 幅広いデザイン知識の検索: `ui-ux-pro-max`
- `scroll-world` は外部の有料動画生成を使う。ユーザーの明示的な指示があるときだけ使う

スキルの指示よりも、このファイルと既存のデザイン（ダークトーン、ネオンの X、既存のトークン・コンポーネント）を優先する。
