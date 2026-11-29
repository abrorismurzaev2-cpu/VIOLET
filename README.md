# VIOLET — Drinks & Desserts (Фрязино)

Лендинг будущего бара кофе, матчи и десертов во Фрязино.

**Сайт:** после включения GitHub Pages → `https://abrorismurzaev2-cpu.github.io/VIOLET/`

**Telegram:** [@violetRF](https://t.me/violetRF)

**Таблица с данными:** [VIOLET Data (Google Sheets)](https://docs.google.com/spreadsheets/d/1ox8tMuTInDGqsM-b9dUVCWlxOHKGj9nGFK9MTMWy3Bw/edit)

---

## Как подключить Google Sheets (чтобы голоса и подписки сохранялись)

1. Открой таблицу по ссылке выше.
2. **Расширения → Apps Script**.
3. Удали код по умолчанию и вставь содержимое файла `apps-script.js`.
4. Сохрани проект (Ctrl+S / Cmd+S).
5. **Развернуть → Новое развёртывание**:
   - Тип: **Веб-приложение**
   - Описание: `VIOLET API`
   - Выполнять от имени: **Меня**
   - У кого есть доступ: **Все**
6. Нажми **Развернуть**, разреши доступ Google-аккаунту.
7. Скопируй **URL веб-приложения** (вида `https://script.google.com/macros/s/XXXX/exec`).
8. Открой `index.html` в репозитории, найди строку:
   ```js
   var API_BASE = 'https://script.google.com/macros/s/ВАШ_ID_РАЗВЁРТЫВАНИЯ/exec';
   ```
   Замени на свой URL.
9. Закоммить и запушь изменения.
10. Готово — голоса, опрос и подписки будут писаться в Google Sheets, а счётчик на сайте обновляться.

### Листы в таблице (создаются автоматически скриптом)

| Лист         | Колонки                          | Назначение              |
|--------------|----------------------------------|-------------------------|
| Votes        | voterId, timestamp, pollOption   | Уникальные «Я приду»    |
| Subscribers  | email, timestamp                 | Подписки на открытие    |
| Poll         | option, count                    | Опрос «что закажете»    |

---

## GitHub Pages

1. Зайди в репозиторий → **Settings → Pages**.
2. Source: **Deploy from a branch**.
3. Branch: `main` / folder: `/ (root)`.
4. Save. Через 1–2 минуты сайт будет доступен.

---

## Локальный режим

Пока URL Apps Script не прописан, сайт работает на `localStorage` браузера (голоса и опрос не видны другим пользователям). После подключения API данные становятся общими.
