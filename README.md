# VIOLET — Drinks & Desserts (Фрязино)

Лендинг будущего бара кофе, матчи и десертов во Фрязино.

**Сайт:** https://abrorismurzaev2-cpu.github.io/VIOLET/  
**Telegram:** [@violetRF](https://t.me/violetRF)

---

## Как это работает (всё внутри GitHub, без Google)

| Что | Где хранится |
|-----|--------------|
| Счётчик голосов «Я приду» | `data.json` → `votesCount` + список `voters` |
| Опрос «что закажете» | `data.json` → `poll` |
| Подписки (email) | GitHub Issues с меткой `subscribe` (email не публикуется в data.json) |

### Как голосуют люди

1. На сайте нажимают «Я приду» / выбирают пункт опроса / вводят почту.
2. Открывается страница создания **GitHub Issue** с уже заполненным текстом.
3. Пользователь нажимает **Submit new issue** (нужен бесплатный аккаунт GitHub).
4. **GitHub Action** автоматически:
   - читает Issue
   - обновляет `data.json`
   - закрывает Issue
5. Через ~30–60 секунд счётчик на сайте обновляется у всех.

### Файлы

- `index.html` — сайт
- `data.json` — живые данные (счётчики)
- `.github/workflows/process-votes.yml` — бот, который обрабатывает Issues

---

## Включение GitHub Pages

1. Репозиторий → **Settings → Pages**
2. Source: **Deploy from a branch**
3. Branch: `main`, folder: `/ (root)`
4. Save

Сайт будет здесь: **https://abrorismurzaev2-cpu.github.io/VIOLET/**

---

## Первая настройка (один раз)

1. Загрузи все файлы в репозиторий (`index.html`, `data.json`, `.github/workflows/...`, README).
2. Включи GitHub Pages (см. выше).
3. Создай метки (labels) в репозитории (если их ещё нет):
   - `vote`
   - `poll`
   - `subscribe`
   
   (Issues → Labels → New label)

После этого всё работает автоматически.

---

## Приватность

- Email’ы **не** попадают в публичный `data.json`.
- Они остаются только внутри Issues (владелец репозитория может их экспортировать).
- `voterId` — случайный UUID, не связан с личностью человека.
