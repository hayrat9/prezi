# prezi (#prezi)

Навык для AI-агентов и разработчиков: презентации **в стиле Prezi** — одна масштабируемая карта с обзором, темами и маршрутом вместо линейных слайдов. Результат — **офлайн-HTML** на [impress.js](https://github.com/impress/impress.js) (библиотека лежит рядом, без CDN) плюс экспорт в **PNG, PDF и mp4**. Можно добавить **озвучку голосом автора** и синхронизировать переходы между кадрами с записью.

Идея формата вдохновлена [prezi.com](https://prezi.com) — способом подачи «общий вид → раздел → деталь → возврат в контекст». Это не официальный Prezi и не его формат файлов; навык независимый и не связан с компанией Prezi.

## Что внутри

- `SKILL.md` — сам навык: когда зум-холст уместен, режимы работы, шаги, команды, приёмка, озвучка.
- `assets/demo/` — готовое демо «Ремонт грузовиков: путь клиента» (дорога с остановками-планетами), `prezi-kit.css/js`.
- `assets/scene/` — модель сцены `scene.json` (`nodes` + `route` + `theme`), геометрия камеры `camera.mjs`, `scene-kit.css/js`.
- `assets/tools/` — `scene-to-impress.mjs` (сцена → страница), `export.mjs` (PNG, PDF, mp4), `sync-voiceover.mjs` (видео под запись голоса), `cues.example.json`.
- `references/` — выбор движка, стили и сторителлинг, модель сцены и камера, продукты Prezi, качество и аналитика, источники, атрибуция.

## Как это связано с #reels

Это **не альтернатива #reels**. Reels — короткие вертикальные ролики со своим монтажом и динамикой. #prezi — другое: хорошая вещь, когда нужно **о чём-то рассказать своим голосом и в привычном формате презентации** — с обзором, разделами и понятным маршрутом, который зритель может листать сам в браузере или посмотреть как видео с голосом автора.

## Озвучка: видеоряд → текст для диктофона → видео под голос

1. Сначала собирается и **утверждается видеоряд** (HTML, PNG/PDF, mp4 без звука).
2. По утверждённым кадрам пишется **текст для озвучки**: от первого лица, по одному блоку на кадр, в том же порядке.
3. Автор читает текст **на диктофон или телефон** и присылает запись.
4. Запись расшифровывается с тайм-кодами; для каждого кадра отмечается секунда, когда начинается рассказ о нём (`cues.json`).
5. `sync-voiceover.mjs` записывает настоящие переходы impress.js и **прикладывает видеоряд соответственно тексту**: переход к кадру начинается там, где автор начинает о нём говорить. На выходе mp4 с исходным голосом.

Подробно — раздел «Озвучка своим голосом» в `SKILL.md`.

## Установка и использование

Скопируйте папку навыка туда, где ваш агент читает навыки (например, `.claude/skills/prezi/` или аналог), либо используйте файлы напрямую.

Нужны: Node.js 20+, ffmpeg + ffprobe, python3 + Pillow, headless Chromium или Chrome.

```bash
cp -r prezi/assets ./prezi-assets && cd prezi-assets/tools
npm install                                   # playwright-core

# путь A: править ../demo/index.html, затем экспорт
node export.mjs ../demo/index.html ../../out

# путь B: из scene.json
node scene-to-impress.mjs ../scene/scene.example.json ../../scene-out
node export.mjs ../../scene-out/index.html ../../out

# видео под запись голоса
node sync-voiceover.mjs ../demo/index.html ../../voice.mp3 cues.example.json ../../voiced.mp4 --lead 0.3
```

Управление в браузере: ← → пробел, O — обзор, Home/End. Если Chromium не находится сам, задайте `PW_CHROMIUM=/путь/к/chrome`.

## Лицензия

**MIT** — см. `LICENSE`, Copyright (c) 2026 Airat Zayniyev.

English: This skill is released under the MIT License. Anyone — including AI agents and developers — may freely read, copy, modify, adapt, redistribute, and contribute to it, in commercial or non-commercial projects, as long as the copyright and license notice are kept. There is no missing-license ambiguity. Bundled third-party components keep their own licenses: impress.js (MIT) and the Roboto font (Apache-2.0); see `THIRD_PARTY_NOTICES.md`.

## Идея и куда развивать

Оригинальная идея зум-презентаций принадлежит [prezi.com](https://prezi.com) — туда же удобно подсматривать за возможностями, которых в навыке пока не хватает (вложенные подтемы, более выразительные переходы и визуальные метафоры, режим докладчика, интерактивные элементы и сценарии подачи).

## Как участвовать

Pull requests и issues приветствуются: улучшения движка и экспорта, новые метафоры-карты и стили, приёмы из Prezi, которых пока нет в навыке, синхронизация озвучки, доступность, проверка в других браузерах, документация. Опишите, что меняете и как проверили результат (скриншоты, вывод экспорта).
