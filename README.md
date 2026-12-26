# BEAUTY HUB

Онлайн-платформа записи к beauty-мастерам (тема №13 «Online Marketplace with Recommendation Engine», адаптация).
Команда: Maratova Kymbat, Kanagat Araylym, группа SIS 2410 CS.

## Как запустить

**1. Сайт (обязательно)**
```
cd frontend
npm install
npm run dev
```
Откроется адрес http://localhost:5173. На Windows, если `npm` не запускается, пиши `npm.cmd install` и `npm.cmd run dev`.

**2. Сервер для регистрации и входа (по желанию)**
Во втором терминале:
```
cd backend
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe -m uvicorn main:app --reload
```
Без настроек сервер сам создаёт файл базы `beauty_hub.db` (SQLite), pgAdmin не нужен.
Чтобы работать с PostgreSQL, скопируй `.env.example` в `.env` и впиши `DATABASE_URL`.

Всё, кроме входа и регистрации (мастера, запись, цены, статусы, уведомления), работает и без сервера.

## Где паттерны

| Паттерн | Вид | Файл |
|---|---|---|
| Factory Method | порождающий | `frontend/src/patterns/ServiceFactory.js` |
| Decorator | структурный | `frontend/src/patterns/ServiceDecorator.js` |
| Strategy | поведенческий | `frontend/src/patterns/DiscountStrategy.js`, `RecommendStrategy.js` |
| Observer | поведенческий | `frontend/src/patterns/BookingEvents.js` |
| State | поведенческий | `frontend/src/patterns/BookingState.js` |

`frontend/src/BookingService.js` показывает, как все паттерны работают вместе.

## Промокоды для показа
BEAUTY10 (−10%), VIP20 (−20%), WELCOME2000 (−2000 ₸).

## Документы

- `docs/BEAUTY_HUB_Presentation.pptx` – презентация к защите
- `docs/BEAUTY_HUB_Отчёт.docx` – отчёт по проекту

## Видео защиты

- [Видеоэкзам 1 (7:00)](<видеоэкзам/видеоэкзам 1.mp4>)
- [Видеоэкзам 2 (5:08)](<видеоэкзам/видеоэкзам 2.mp4>)
