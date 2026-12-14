// フォームの共通部品（お問い合わせ contact.js から使う。作り置きのサイトの予約フォームと同じ部品）

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// 送信先が未設定（準備中）のあいだだけ見せる注意書きを出す
export function showDemoNotes() {
  document.querySelectorAll(".demo-note").forEach((el) => { el.hidden = false; });
}

// 人には見えない欄に入力がある＝自動送信とみなす
export const isBot = (form) => form.elements["website"].value !== "";

/**
 * 入力チェックを用意する。返した関数を呼ぶと、問題のある欄にメッセージを出して
 * 最初の欄へ移動し、すべて正しければ true を返す。
 *
 * @param {HTMLFormElement} form
 * @param {{ id: string, ok: () => boolean }[]} rules id は入力欄の name
 * @param {string} errorPrefix エラー文の要素の id の頭（"e-" なら email のエラーは #e-email）
 * @returns {() => boolean}
 */
export function createValidator(form, rules, errorPrefix) {
  const showError = (id, show) => {
    document.getElementById(errorPrefix + id).hidden = !show;
    form.elements[id].setAttribute("aria-invalid", String(show));
  };

  // 直したらすぐにエラー表示を消す。select は input ではなく change で知らせるので、両方で見る
  const clearOnFix = (e) => {
    const rule = rules.find((r) => r.id === e.target.name);
    if (rule && rule.ok()) showError(rule.id, false);
  };
  form.addEventListener("input", clearOnFix);
  form.addEventListener("change", clearOnFix);

  return function validate() {
    let first = null;
    for (const rule of rules) {
      const ok = rule.ok();
      showError(rule.id, !ok);
      if (!ok && !first) first = form.elements[rule.id];
    }
    if (first) first.focus();
    return first === null;
  };
}

/**
 * 送信中はボタンを押せなくして、文言を差し替える。返した関数で元に戻す。
 *
 * @param {HTMLButtonElement} button
 * @param {string} busyLabel
 * @returns {() => void}
 */
export function setBusy(button, busyLabel) {
  const label = button.textContent;
  button.disabled = true;
  button.textContent = busyLabel;
  return () => {
    button.disabled = false;
    button.textContent = label;
  };
}
