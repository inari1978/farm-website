# .claude の中身

Claude Code でこのサイトを直すときに使う、レビュー役とスキル。サイトの動作には関係しない（消してもサイトは動く）。
作業の前提（技術構成・コマンド・決まり）は、リポジトリ直下の `CLAUDE.md` に書いてある。

## レビュー役

| ファイル | 用途 | 頼み方の例 |
|---|---|---|
| `agents/customer-reviewer.md` + `personas/customer/CLAUDE.md` | サイト訪問者の目で、伝わるか・信頼できるか・予約や問い合わせまで進めるかを見る。読むだけで、ファイルは書き換えない | 「customer-reviewer でトップページをレビューして」 |

## スキル

| スキル | 用途 | 出典・ライセンス |
|---|---|---|
| `skills/webapp-testing` | Playwright でページを実際に開いて表示確認・スクリーンショット | https://github.com/anthropics/skills （コミット 8a1541c）。Apache License 2.0（`LICENSE.txt`） |
