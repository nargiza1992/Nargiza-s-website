# Портфолио — Иманалиева Наргиза Артуровна

Премиальный сайт-портфолио с 3D-графикой и motion-анимациями.

**Стек:** Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · Three.js / React Three Fiber / Drei / Postprocessing · собственные GLSL-шейдеры · GSAP (ScrollTrigger, SplitText) · Motion · Lenis · react-hook-form + zod · sonner.

## Запуск локально

Нужен Node.js 20+.

```bash
npm install
```

```bash
npm run dev
```

Откройте http://localhost:3000

Продакшен-сборка:

```bash
npm run build && npm start
```

## Где что менять

| Что | Где |
|---|---|
| Все тексты, контакты, навыки, проекты, опыт | `lib/content.ts` |
| Цвета и шрифты (тёмная/светлая тема) | `app/globals.css` (`:root`), `app/layout.tsx` |
| 3D-объект на главном экране | `components/canvas/HeroScene.tsx`, шейдеры — `components/canvas/shaders.ts` |
| Обложки проектов | `components/ui/ProjectCover.tsx` (сейчас генеративные — замените на фото) |
| Фото в блоке «Обо мне» | `components/sections/About.tsx` (положите фото в `public/images/`) |

## Форма контакта

Заявки отправляются в Telegram. Скопируйте `.env.example` в `.env.local` и заполните `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID`. Без них заявки пишутся в лог сервера.

## Что ещё заполнить

- Telegram (`profile.telegram`) и email (`profile.email`) в `lib/content.ts`
- Годы работы в таймлайне (`[гггг–гггг]`)
- Реальные фото и видео проектов
