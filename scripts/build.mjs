// サイトを組み立てる：src/ のテンプレートに content/*.yml の文字を流し込み、_site/ に書き出す
// 使い方：npm run build（GitHub Actions が公開前に実行する）
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import nunjucks from "nunjucks";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "_site");
// 公開URL。独自ドメインにしたらここを直す
const SITE_URL = "https://inari1978.github.io/farm-website/";
// 公開URLのうちドメインより後ろ（"/farm-website/"）。404ページの絶対パスに使う
const BASE_PATH = new URL(SITE_URL).pathname;

const PAGES = [
  { page: "top", template: "index.njk", out: "index.html", root: "",
    title: "DiDiFarm｜長野の畑",
    description: "長野の畑で野菜を育てています。東京と長野の二拠点で、ゼロから畑をはじめます。" },
  { page: "farm", template: "farm.njk", out: "farm/index.html", root: "../",
    title: "長野の畑｜DiDiFarm",
    description: "東京と長野の二拠点で、ゼロから畑をはじめます。" },
  { page: "contact", template: "contact.njk", out: "contact/index.html", root: "../",
    title: "お問い合わせ｜DiDiFarm",
    description: "DiDiFarmへのお問い合わせはこちらから。畑や野菜について、お気軽にどうぞ。",
    // 送信先（Googleスプレッドシート）とつなぐまでは検索に載せない
    noindex: true, ogp: false },
  // どの階層のURLからでも表示されるため、リンクは公開URLからの絶対パスにする
  { page: "404", template: "404.njk", out: "404.html", root: BASE_PATH,
    title: "ページが見つかりません｜DiDiFarm",
    description: "お探しのページは見つかりませんでした。",
    noindex: true, ogp: false },
];

const content = {};
for (const name of ["site", "top", "farm"]) {
  content[name] = yaml.load(fs.readFileSync(path.join(ROOT, "content", `${name}.yml`), "utf8")) ?? {};
}

// 作り置きは別のサイト（別のリポジトリ）。URLが入っているときだけリンクし、空のあいだは「準備中」と出す。
// 入力ミスでおかしなリンクを出さないよう、http(s) のURLだけを使う
const kitchenUrl = /^https?:\/\/[^\s"'<>]+$/.test(String(content.site.kitchen_site_url ?? "").trim())
  ? String(content.site.kitchen_site_url).trim() : "";

const escapeHtml = (s) => nunjucks.lib.escape(String(s ?? ""));
const safeHtml = (html) => new nunjucks.runtime.SafeString(html);
const isAbsoluteUrl = (s) => /^https?:\/\//.test(s);

// SNS用の画像は、ファイルがあるときだけ出す（消し忘れたパスで、表示されない画像を案内しないため）
const ogpImage = String(content.site.ogp_image ?? "").trim();
if (ogpImage && !isAbsoluteUrl(ogpImage) && !fs.existsSync(path.join(ROOT, ogpImage))) {
  console.warn(`warning: content/site.yml の ogp_image（${ogpImage}）が見つからないため、og:image を出しません`);
  content.site.ogp_image = "";
}

const env = new nunjucks.Environment(new nunjucks.FileSystemLoader(path.join(ROOT, "src")), {
  autoescape: true,
  throwOnUndefined: false,
});

// 改行を <br> にする（キャッチコピー用）
env.addFilter("lines", (s) => safeHtml(escapeHtml(s).trim().replace(/\r?\n/g, "<br>")));
// 1行を1段落にする（本文用）
env.addFilter("paras", (s) => safeHtml(
  String(s ?? "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
    .map((l) => `<p>${escapeHtml(l)}</p>`).join("\n        "),
));
// 見出し用：読点のあと・空白の位置で折り返せるようにする（空白は表示しない）
env.addFilter("heading", (s) => safeHtml(
  escapeHtml(s).trim().replace(/[ \u3000]+/g, "<wbr>").replace(/、(?!$)/g, "、<wbr>"),
));
// 写真のパスをページの階層に合わせる。content には "images/xxx.jpg" の形で入っている
env.addFilter("media", (src, root) => {
  const s = String(src ?? "").trim();
  if (isAbsoluteUrl(s)) return s;
  return root + s.replace(/^\/+/, "");
});
env.addFilter("absUrl", (src) => {
  const s = String(src ?? "").trim();
  if (isAbsoluteUrl(s)) return s;
  return SITE_URL + s.replace(/^\/+/, "");
});
// リンク先は http(s) だけ許す。入力ミスや javascript: などはインスタのトップに置き換える
env.addFilter("safeUrl", (u) => {
  const s = String(u ?? "").trim();
  return /^https?:\/\/[^\s"'<>]+$/.test(s) ? s : "https://www.instagram.com/";
});

// CSS・JS を更新したときにブラウザの古いキャッシュを使わせないための番号
const version = new Date().toISOString().replace(/\D/g, "").slice(0, 12);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const p of PAGES) {
  const html = env.render(p.template, {
    ...content,
    ...p,
    noindex: p.noindex ?? false,
    kitchenUrl,
    ogp: p.ogp ?? true,
    path: p.out.replace(/index\.html$/, ""),
    siteUrl: SITE_URL,
    version,
  });
  const file = path.join(OUT, p.out);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
for (const dir of ["assets", "images"]) {
  fs.cpSync(path.join(ROOT, dir), path.join(OUT, dir), {
    recursive: true,
    filter: (f) => !f.endsWith("README.md"),
  });
}

// JS が読み込む共通部品（import "./form.js"）にも同じ番号を付け、新旧のファイルが混ざらないようにする
const assetsOut = path.join(OUT, "assets");
for (const name of fs.readdirSync(assetsOut).filter((n) => n.endsWith(".js"))) {
  const file = path.join(assetsOut, name);
  const js = fs.readFileSync(file, "utf8");
  fs.writeFileSync(file, js.replace(/(from "\.\/[\w-]+\.js)"/g, `$1?v=${version}"`));
}

console.log(`built ${PAGES.length} pages -> _site/`);
