// お問い合わせフォーム
import { EMAIL_PATTERN, createValidator, isBot, setBusy, showDemoNotes, wait } from "./form.js";

// 送信先：Google Apps Script のウェブアプリのURLを入れる。空のあいだは「準備中」として動く（送信しない）
const ENDPOINT = "";
const isDemo = ENDPOINT === "";

const form = document.getElementById("contact-form");
// form.name はフォーム自身の name 属性と重なるため、入力欄は elements から取る
const f = form.elements;
const done = document.getElementById("done");
const sendError = document.getElementById("e-send");

if (isDemo) showDemoNotes();

// 「個人情報の取り扱い」へのリンク（#privacy）で来たときは、説明を開いておく
if (location.hash === "#privacy") document.querySelector("#privacy details").open = true;

// 文字数の表示
const count = document.getElementById("count");
f["message"].addEventListener("input", () => { count.textContent = f["message"].value.length; });

const validate = createValidator(form, [
  { id: "email", ok: () => EMAIL_PATTERN.test(f["email"].value.trim()) },
  { id: "message", ok: () => f["message"].value.trim() !== "" },
  { id: "agree", ok: () => f["agree"].checked },
], "e-");

async function send() {
  // 準備中と自動送信は、送ったふりだけする
  if (isDemo || isBot(form)) return wait(600);
  const body = new URLSearchParams({
    name: f["name"].value.trim(),
    email: f["email"].value.trim(),
    topic: form.querySelector('input[name="topic"]:checked')?.value ?? "",
    message: f["message"].value.trim(),
  });
  // Apps Script は別ドメインのため、応答の中身は読まずに送るだけにする
  await fetch(ENDPOINT, { method: "POST", mode: "no-cors", body });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  sendError.hidden = true;
  if (!validate()) return;

  const restore = setBusy(form.querySelector(".submit"), "送信しています…");
  try {
    await send();
    form.hidden = true;
    done.hidden = false;
    done.focus();
  } catch {
    sendError.hidden = false;
    restore();
  }
});
