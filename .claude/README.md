# .claude の中身

Claude Code でこのサイトを直すときに使う、レビュー役とスキル。サイトの動作には関係しない（消してもサイトは動く）。
作業の前提（技術構成・コマンド・決まり）は、リポジトリ直下の `CLAUDE.md` に書いてある。

## レビュー役

| ファイル | 用途 | 頼み方の例 |
|---|---|---|
| `agents/customer-reviewer.md` + `personas/customer/CLAUDE.md` | サイト訪問者の目で、伝わるか・信頼できるか・予約や問い合わせまで進めるかを見る。読むだけで、ファイルは書き換えない | 「customer-reviewer でトップページをレビューして」 |
| `agents/designer-reviewer.md` + `personas/designer/CLAUDE.md` | 画面の見た目・使いやすさ・アクセシビリティ（WCAG 2.2 AA）を見る | 「designer-reviewer でお問い合わせページをレビューして」 |
| `agents/qa-reviewer.md` + `personas/qa/CLAUDE.md` | テストの網羅性・テストできる仕様になっているかを見る | 「qa-reviewer でテスト計画をレビューして」 |

## スキル

| スキル | 用途 | 出典・ライセンス |
|---|---|---|
| `skills/webapp-testing` | Playwright でページを実際に開いて表示確認・スクリーンショット | https://github.com/anthropics/skills （コミット 8a1541c）。Apache License 2.0（`LICENSE.txt`） |
| `skills/1600-test-policy` | テスト方針書を作る（何をどのテストで確かめるか、テストデータの扱い）（「テスト方針」等で起動） | ClaudeCode-skills（`FRAMEWORK_VERSION.json`） |
| `skills/1602-test-master-plan` | 全体テスト計画書を作る（レベル別の日程・規模・環境・体制）（「全体テスト計画」等で起動） | 同上 |
| `skills/1603`〜`1606` | 単体・結合・総合（システム）・受入テストの計画書を作る（「単体テスト計画」「総合テスト計画」「受入テスト計画」等で起動） | 同上 |
| `skills/1607-detailed-design-test` | テスト観点・テストケースを作る（「テストケース」「テスト仕様」等で起動） | 同上 |
| `skills/1601-test-common` | テスト文書の共通定義（テストレベル、ケースの網羅基準、品質目標の決め方）。1600〜1607・1620 が読む部品で、単独では呼ばない | 同上 |
| `skills/1620-test-completion-report` | テスト結果をまとめ、公開してよいかを判定する（「テスト完了報告」等で起動） | 同上 |
| `skills/1500-document-review` | 文書を複数の視点でレビューし、指摘を Must／Should／Nice に分ける（「レビューして」等で起動） | 同上 |

ClaudeCode-skills 由来のものは、サイトに必要な一部だけを入れている。1500 は他のレビュー役（PM・TechLead 等）にも触れるが、このリポジトリにあるのは customer・designer・qa の3つだけなので、その3つでレビューする。テスト系（1600〜1606）が名前を挙げる security・sre・pmo・tech-lead・se の各レビュー役も入れていないため、同じく3つで代える。なお、テスト系が customer-reviewer に期待するのは「発注者」の視点だが、このリポジトリの customer はサイト訪問者の視点である。発注者として確かめたい点（受入テストの範囲・合否の判断）はオーナー自身が見る。customer はサイト訪問者向けに書き換えた版で、導入元の版では上書きしない。`skills/1100-project-plan/references/pm-practice-checklist.md` は、1500 のゲートチェックが参照する資料だけを置いたもので、計画書のスキル本体は入れていない。
