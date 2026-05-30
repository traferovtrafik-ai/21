# ЕГЭ Планировщик — Деплой на Vercel

## Что изменено по сравнению с Claude Artifact версией

| Было (Claude Artifact) | Стало (Vercel/браузер) |
|---|---|
| `window.storage.get/set` | `localStorage.getItem/setItem` |
| `window.sendPrompt(q)` | `navigator.clipboard.writeText(q)` |

## Структура проекта

```
ege-planner/
├── index.html          # Точка входа
├── vite.config.js      # Конфиг сборки
├── package.json        # Зависимости
├── vercel.json         # Роутинг для SPA
└── src/
    ├── main.jsx        # React точка входа
    └── App.jsx         # Весь код приложения
```

## Деплой на Vercel

### Вариант 1 — Через GitHub (рекомендуется)

1. Создай репозиторий на GitHub и загрузи эту папку
2. Зайди на [vercel.com](https://vercel.com) → New Project
3. Импортируй репозиторий
4. Vercel автоматически определит Vite — нажми Deploy

### Вариант 2 — Через Vercel CLI

```bash
npm install -g vercel
cd ege-planner
npm install
vercel
```

## Локальный запуск

```bash
npm install
npm run dev
```

Открой http://localhost:5173

## Сборка для продакшна

```bash
npm run build
```

Файлы появятся в папке `dist/`.

## Заметки

- Данные хранятся в `localStorage` браузера — не синхронизируются между устройствами
- Кнопка "AI-куратор" копирует вопрос в буфер обмена вместо отправки в чат Claude
- `vercel.json` обязателен для правильной работы SPA-роутинга
