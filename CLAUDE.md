# farm-website

DiDiFarm（長野の畑）のホームページ。GitHub Pages で公開する静的サイト。全体像は `README.md`。
作り置き（料理代行）は別事業として別のサイト・別のリポジトリに分けた（将来の法人化・売却で事業ごとに渡せるようにするため）。このリポジトリに作り置きのページや予約の仕組みを戻さない。作り置きへは `content/site.yml` の `kitchen_site_url` からリンクするだけにする

## 技術構成

- ページのひな形：Nunjucks（`src/*.njk`。共通部品は `_base.njk`・`_macros.njk`）
- 文字と写真のパス：YAML（`content/*.yml`）。編集画面（Pages CMS）が書き換える。項目の定義は `.pages.yml`
- 動き：素の JavaScript の ES モジュール（`assets/*.js`。フォームの共通部品は `assets/form.js`）
- 見た目：`assets/farm.css` の1ファイル
- 組み立て：Node.js 22 以上（`scripts/build.mjs` が `_site/` に書き出す）
- React・TypeScript・CSS フレームワーク・バンドラーは使わない。増やさない

## コマンド

```bash
npm ci
```

```bash
npm run lint
```

```bash
npm run build
```

変更したら lint と build を通す。表示に関わる変更は、`_site/` をブラウザで開き、幅1280pxと390pxで確かめる。

## 決まり

- **文字は `content/*.yml` に置く**。ひな形に文章を直接書かない（編集画面から直せなくなる）。項目を足したら `.pages.yml` にも足す
- **`content/*.yml` と `images/` は編集画面から変わる**。頼まれていない限り、文章や写真を書き換えない
- **公開URLは `scripts/build.mjs` の `SITE_URL` だけに書く**。ほかの場所に直接書かない
- ひな形の値は自動でエスケープされる。HTML を出すフィルター（`lines`・`paras`・`heading`）を足すときは、必ずエスケープしてから組み立てる
- リンク先のURLは `safeUrl` を通す。作り置きのサイトのURL（`kitchenUrl`）は `scripts/build.mjs` で http(s) か確かめてから渡す（空なら「準備中」。`safeUrl` はインスタに置き換えるため使わない）
- CSS は `!important` とインラインの `style` を使わない。色は `:root` の変数を使う
- CSS は「共通の部品 → ページごと → フォーム」の順に並べ、スマホ向け（幅760px以下）の指定はそのまとまりの直後に置く。末尾に継ぎ足さない
- ページ間のリンクは `{{ root }}` から書く（`../` を直接書かない）
- コメントは日本語で、「何をしているか」より「なぜそうしているか」を書く
- フォームの送信先（`ENDPOINT`）が空のあいだは「準備中」として動く。この動きを壊さない
- お客さんの個人情報、事業の構想や検討メモは、このリポジトリに置かない（公開リポジトリのため）

## 文書

仕様書・運用ガイド・Google Apps Script（お問い合わせの受け口）は、別のリポジトリ `farm-website-docs` にある。
しくみや手順を変えたら、そちらの運用ガイドと仕様書も合わせて直す。

## 公開

`main` に入ると GitHub Actions（`.github/workflows/deploy.yml`）が自動で公開する。
デザインやしくみの変更はプルリクエストで行い、`main` に直接プッシュしない。
