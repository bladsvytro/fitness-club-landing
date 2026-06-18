/* form.js — заявка на пробную: валидация + отправка в Telegram (по ТЗ) + модалка.
 * Включите TELEGRAM.enabled и впишите token/chatId (BotFather + @userinfobot).
 * Fallback без бота — FormSubmit на email (вариант 2). См. README.
 */
"use strict";

const TELEGRAM = { enabled: false, token: "YOUR_BOT_TOKEN", chatId: "YOUR_CHAT_ID" };
const FORMSUBMIT_EMAIL = "club@example.ru"; // fallback (вариант 2)

const form = document.getElementById("trial-form");
const modal = document.getElementById("thanks-modal");
const modalClose = document.getElementById("thanks-close");

function showError(field, show) {
  const wrap = field.closest(".field");
  const err = wrap?.querySelector(".field__err");
  if (wrap) wrap.toggleAttribute("data-invalid", show);
  if (err) err.hidden = !show;
  field.toggleAttribute("aria-invalid", show);
}
const validPhone = (v) => { const d = v.replace(/\D/g, ""); return d.length >= 10 && d.length <= 15; };
function openModal() { if (typeof modal?.showModal === "function") modal.showModal(); else alert("Заявка принята!"); }
modalClose?.addEventListener("click", () => modal.close());
modal?.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

async function sendTelegram(d) {
  const text = `⚡ Пробная тренировка (Импульс)\n👤 ${d.name}\n📞 ${d.phone}\n🕐 ${d.time}`;
  const res = await fetch(`https://api.telegram.org/bot${TELEGRAM.token}/sendMessage`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: TELEGRAM.chatId, text }),
  });
  if (!res.ok) throw new Error("tg");
}
async function sendFormSubmit(d) {
  const res = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`, {
    method: "POST", headers: { Accept: "application/json" }, body: new FormData(form),
  });
  if (!res.ok) throw new Error("fs");
}

form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = form.elements.name, phone = form.elements.phone;
  let ok = true;
  if (!name.value.trim()) { showError(name, true); ok = false; } else showError(name, false);
  if (!validPhone(phone.value)) { showError(phone, true); ok = false; } else showError(phone, false);
  if (form.elements._honey?.value) { openModal(); return; }
  if (!ok) { (name.value ? phone : name).focus(); return; }

  const d = Object.fromEntries(new FormData(form).entries());
  const btn = form.querySelector("button[type=submit]");
  const original = btn.textContent; btn.disabled = true; btn.textContent = "Отправляем…";
  try {
    if (TELEGRAM.enabled) await sendTelegram(d); else await sendFormSubmit(d);
    form.reset(); openModal();
  } catch {
    alert("Не удалось отправить. Позвоните нам или попробуйте позже.");
  } finally { btn.disabled = false; btn.textContent = original; }
});
