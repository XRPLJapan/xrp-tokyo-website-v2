# コードベース調査 — 既知の課題一覧

> 最終更新: 2026-12-24  
> 対象: `xrp-tokyo-website-v2`（Next.js 16 + TypeScript + next-intl）

新たな課題が見つかった場合はこのドキュメントに追記してください。

## 未対応（2026-12-08 / 2027 リデザイン時に記録）

| ID | 内容 |
|----|------|
| ISSUE-020 | 2027 年の日程・会場・チケット URL が未定。確定したら `src/lib/constants.ts` の `EVENT_INFO` と `messages/*.json` の `hero.facts` / `closing` を更新する（日程が入ると JSON-LD も出力される） |
| ISSUE-021 | スポンサー募集フォーム（`SPONSOR_LINKS.teamz`）が 2027 年も有効か要確認 |
| ISSUE-022 | 2026 年のお礼ダイアログ（giveaway）は自動表示をやめ、フッターの「2026 のお礼メッセージ」からのみ開く。不要になったら削除する |
| ISSUE-023 | `/2026` の OGP 画像はトップと共通（`ogp.jpg`）。2026 の記録用の画像を作るなら `generateMetadata` で差し替える |
| ISSUE-024 | `/2026` の当日写真が 4 枚（`public/images/highlights/`）しかなく、パーティーに偏り、午後の章には写真がない。登壇中・会場・ブースの写真を運営から追加でもらう（記録ページなのでフリー素材では埋めない） |

---

## 対応済み（2026-12-24）

| ID | 内容 |
|----|------|
| ISSUE-018 | `public/ogp.jpg` を 2027 年版（1200x630）に差し替え |
| ISSUE-019 | 2027 年の公式ロゴに差し替え。`logo-wordmark.svg` は公式ロゴからワードマーク部分（'27 を含む）だけを切り出したもの。年が変わったら画像ごと差し替える |

---

## 対応済み（2026-06-14）

| ID | 内容 |
|----|------|
| ISSUE-001 | sitemap / metadata を `/` `/agenda` に修正 |
| ISSUE-002 | `GoogleAnalyticsPageView` を Suspense でラップ |
| ISSUE-003 | `public/partners/community/Downloads/` 削除 + `.gitignore` 追加 |
| ISSUE-004 | ロケール Cookie ↔ localStorage 同期時のリロード |
| ISSUE-005 | アジェンダページ UI 文言の i18n 化 |
| ISSUE-006 | `public/data.json` に全45名の `nameJa` / `roleJa` / `companyJa` を追加 |
| ISSUE-007 | `/agenda` からのハッシュナビを `window.location.href` に変更 |
| ISSUE-008 | `/api/speakers` に try/catch 追加 |
| ISSUE-009 | JSON-LD の日時（JST）・price 修正 |
| ISSUE-010 | SVG filter ID の重複解消 |
| ISSUE-011 | スプラッシュの `Math.random()` hydration リスク解消 |
| ISSUE-012 | ローディング文言の i18n 化 |
| ISSUE-013 | 未使用 Sanity CMS コード・依存関係を削除 |
| ISSUE-014 | `pnpm-lock.yaml` 整備・pnpm 統一（`packageManager` 指定） |
| ISSUE-015 | Lenis 連携のスクロールフック |
| ISSUE-016 | 登録枠を `notice` フィールドで専用表示 |
| ISSUE-017 | 全アジェンダセッションに `titleJa` を追加 |

---

## 更新履歴

| 日付 | 内容 |
|------|------|
| 2026-06-14 | 初版作成 |
| 2026-06-14 | ISSUE-001〜016 対応 |
| 2026-06-14 | ISSUE-006 / 013 / 017 対応、全課題クローズ |
| 2026-12-08 | 2027 リデザインに伴い ISSUE-018〜022 を追加 |
| 2026-12-08 | トップを Coming Soon のみにし、2026 の記録を `/2026` に分離。ISSUE-023 を追加 |
| 2026-12-09 | 校正・改行・スポンサーの Tier 差のフィードバック対応。ISSUE-024 を追加 |
| 2026-12-24 | 2027 年の公式素材に差し替え、ISSUE-018 / 019 をクローズ |
