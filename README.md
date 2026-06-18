# ⚡ ИМПУЛЬС — лендинг фитнес-клуба

Энергичный лендинг фитнес-клуба: чёрная тема, неоново-оранжевый акцент, крупная
шрифтовая динамика (Oswald), full-bleed hero с фото зала, **цветная таблица
расписания групповых занятий**, карточки тренеров, форма записи на бесплатную
пробную тренировку с отправкой в **Telegram** и интерактивная карта.

> Стек: **HTML5 + CSS3 (Grid/Flex, Custom Properties) + vanilla JS** · Google Fonts (Oswald / Inter).

![Превью](assets/img/og-cover.png)

## ✨ Фишки
- 🔥 Чёрный + неон-оранж, condensed-капс Oswald — агрессивная спортивная подача.
- 🗓 **Таблица расписания** на неделю (CSS Grid), цветовая кодировка занятий, горизонтальный скролл на мобиле.
- 🏋️ Карточки направлений с подчёркиванием на hover, карточки тренеров (ч/б → цвет).
- 🎯 Форма «записаться на пробную» (имя, телефон, удобное время) → Telegram, модалка «Спасибо».
- 🧭 Плавный скролл к якорям, появление блоков по `IntersectionObserver`.
- 🔍 SEO: OG, JSON-LD `SportsActivityLocation`, sitemap, robots, manifest.

## 📨 Заявки в Telegram (по ТЗ)
1. [@BotFather](https://t.me/BotFather) → `/newbot` → токен.
2. [@userinfobot](https://t.me/userinfobot) → chat_id.
3. В `js/form.js`: `const TELEGRAM = { enabled:true, token:"...", chatId:"..." };`
Fallback без бота — `FORMSUBMIT_EMAIL` (заявки на почту).

## ⚡ Производительность изображений (WebP)
Фото зала и тренеров стоит отдавать в WebP — он легче JPEG на 25–35%. Конвертация:
```powershell
# через cwebp (Google) — поставить: https://developers.google.com/speed/webp/download
cwebp -q 80 assets/img/hero.jpg -o assets/img/hero.webp
# или ffmpeg
ffmpeg -i assets/img/hero.jpg -q:v 80 assets/img/hero.webp
```
Затем в CSS/HTML использовать `<picture>` с `image/webp` и JPEG-фолбэком.

## 🚀 Деплой на GitHub Pages
```powershell
cd "путь\к\fitness-club-landing"
git init && git add . && git commit -m "Initial commit: лендинг фитнес-клуба"
git branch -M main
git remote add origin https://github.com/bladsvytro/fitness-club-landing.git
git push -u origin main
```
Затем **Settings → Pages → Source: GitHub Actions**. Подключение домена `site.ru` — в README `construction-landing`, шаг 6 (A-записи GitHub Pages).

## 📝 Заменить под клиента
- Телефон, адрес, координаты карты, расписание (в `index.html`), тренеры и фото.
- Токен Telegram/email (см. выше).

## 📄 Лицензия
MIT — см. [LICENSE](LICENSE).
