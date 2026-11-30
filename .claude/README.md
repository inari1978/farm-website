# .claude の中身

Claude Code でこのサイトを直すときに使う、レビュー役とスキル。サイトの動作には関係しない（消してもサイトは動く）。
作業の前提（技術構成・コマンド・決まり）は、リポジトリ直下の `CLAUDE.md` に書いてある。

## レビュー役

「〇〇-reviewer でレビューして」と頼むと起動する。読むだけで、ファイルは書き換えない。

| ファイル | 用途 | 頼み方の例 |
|---|---|---|
| `agents/customer-reviewer.md` + `personas/customer/CLAUDE.md` | サイト訪問者の目で、伝わるか・信頼できるか・予約や問い合わせまで進めるかを見る | 「customer-reviewer でトップページをレビューして」 |
| `agents/designer-reviewer.md` + `personas/designer/CLAUDE.md` | UI/UX・アクセシビリティの観点で見る。元は設計書向けの書き方なので、ページを対象にするときは `src/` と `assets/farm.css` を指定する | 「designer-reviewer で予約フォームをレビューして」 |
| `agents/security-reviewer.md` + `personas/security/CLAUDE.md` | 特定のページ・コードをセキュリティの観点で見る | 「security-reviewer で assets/reserve.js をレビューして」 |

## スキル

| スキル | 用途 | 出典・ライセンス |
|---|---|---|
| `skills/frontend-design` | テンプレ感のない見た目づくり（配色・書体・レイアウトの方向性） | https://github.com/anthropics/skills （コミット 8a1541c）。`LICENSE.txt` |
| `skills/webapp-testing` | Playwright でページを実際に開いて表示確認・スクリーンショット | 同上（`frontend-design` と同じ） |
| `skills/9110-theme-factory` | 配色・書体のテーマ見本10種。色決めのたたき台に使う | Apache License 2.0（`LICENSE.txt`）。取得元のコミットは記録なし |
| `skills/9020-canvas-design` | チラシ・SNSシェア画像（OGP）などを PNG/PDF で作る。`canvas-fonts/` にフォントを同梱（約5.6MB。使わないなら消してよい） | Apache License 2.0（`LICENSE.txt`）。取得元のコミットは記録なし。フォントは各 `*-OFL.txt` |
| `skills/1610-security-audit` | コード全体のセキュリティ監査（「セキュリティ監査して」で起動） | 方法論は Cloudflare security-audit-skill（MIT、`references/LICENSE`） |

フォルダ名の番号（`1610-` など）は、ファイル同士の参照を保つために元のまま残している。

## 注意

- レビュー役・スキルの文中に、このリポジトリにない別のスキル名（`1500-document-review`、`1311-basic-design-security`、`1600-detailed-design-test`）が出てくる。なくても動く
- このサイトは React も TypeScript も使っていない。レビュー役が React 前提の指摘をしたら、読み替えるか無視する
