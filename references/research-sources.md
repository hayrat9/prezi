# Prezi: исследование и источники (по открытым источникам)

Дата: 13.12.2026 (MSK). Автор: черновик A. Без логина, без вскрытия кода Prezi, без платных шаблонов.
Сырые копии страниц в пакет навыка не входят.

## 0. Надёжность источников (читать первым)

| Класс | Что это | Как относиться |
|---|---|---|
| A. Официальный блог/справка/инженерный блог Prezi | prezi.com/blog, support.prezi.com, engineering.prezi.com, medium.com/prezi-engineering | Основа. Но часть постов старая (2014–2017), про Flash/Classic/Next |
| B. Страницы `prezi.com/page/...` и `prezi.com/p/...` | Это **презентации пользователей/сгенерированные ИИ** (у каждой свой автор: «by Bayu 1311», «by zyra Patorito», «by Steve King») | Не официальная документация. Беру только как «как Prezi сам показывает стиль», цифры из них («80% вовлечённости» и т. п.) **не использую** |
| C. Зеркало справки | comparably.com/companies/prezi/faqs — копия текста справки Prezi Next | Использую для определений planet/stack/overview, но это не оригинал support.prezi.com |
| D. Сторонние | Ned Potter (2014), prezibase.com (продавец шаблонов), UCLA, Kitchen Budapest | Полезно, но это мнение/каталог третьих лиц |

## 1. Модель Prezi

**Происхождение ZUI.** Zooming user interface — метод показа информации на большой плоскости с зумом, движением и поворотом; «презентация — не набор слайдов, а исследуемое пространство». Редактор и плеер были одним Flash-приложением, сам редактор — тоже ZUI. Исследовательская лаборатория Kitchen Budapest, 2007. Источник: https://www.somlai-fischer.com/sites/kitchenbudapest/zui-prezi

**Prezi Classic = Flash, с 2009.** «Built on Adobe Flash… users could move freely around an open canvas, and zoom in or out». Конец Flash → Classic переносят в Prezi Present, добавляя zoom reveals, topic structuring, trackable links. https://prezi.com/blog/the-future-of-prezi-classic-the-end-of-adobe-flash-and-next-steps/

**Бесконечный холст + path + frames.** Объекты кладутся на один холст, группируются во frames; презентатор задаёт путь (path) по ним; Home — вернуться к обзору всего холста; Transformation Tool — двигать/масштабировать/вращать. https://prezi.com/5nm-ma9ij-ym/navigate-the-canvas/ (класс B, 2013, Classic) и UCLA: https://bookstack.kb.ucla.edu/books/applicationssoftware/page/prezi-the-zooming-presentation-editor («As Prezi moves between ideas, it automatically zooms out, spins the canvas, then zooms back»)

**Prezi Next: overview, topics, subtopics, planets, stacks** (справка, зеркало): 
- Первое, что видно, — overview; в нём topics, у каждого могут быть subtopics; connectors идут по path.
- Overview показывает «обложки» (covers) тем; содержимое и подтемы скрыты, пока не зумишь глубже.
- Два типа тем: **planet** (подтемы «вращаются» вокруг главной идеи, можно прыгать между областями, превью для ориентации) и **stack** (страницы по порядку, шаг за шагом). Подтема может быть planet или stack; planet в stack добавить нельзя; есть advanced subtopics (несколько уровней).
- Subtopic layouts: Style → Shape & Layout → автораскладка подтем; или свободное перетаскивание.
- Порядок показа меняется в левой панели и не двигает объекты на холсте.
- «Pro Tip: use as few topics as possible, resize them to fit your canvas, put them in a strategic position that supports your story»; «sketch a mind map first»; «preview the path so the audience doesn't get lost».
- Story blocks — темы с готовыми раскладками контента. 
Источник: https://www.comparably.com/companies/prezi/faqs (раздел «Structuring in Prezi Next»), в копии: raw/comparably_faq.md

**Zoom reveal.** «Prezi Next incorporates zooming into the transitions, so your content is revealed with you in control… first impression is sleek and uncluttered». Тот же источник (C). В Prezi Present добавлены «zoom reveals» (https://prezi.com/blog/the-future-of-prezi-classic-the-end-of-adobe-flash-and-next-steps/).

**Переходы/движение** (класс B, 2026): «Zoom to Area», progressive reveal, поворот «sparingly», hidden layers. https://prezi.com/page/rzvqj4oi2nn7/mastering-prezi-present — **не официальная справка**, проверять в справке не удалось.

**Conversational presenting.** Идея: не линейно, а как диалог; аудитория может «рулить». Официальный способ подготовки (3 шага): 1) цель — как должен измениться взгляд аудитории; 2) реальные разговоры → сложить реакции в три колонки: вопросы, возражения, наблюдения; 3) mind map: цель в центре → ~4 самых частых вопроса = topics → возражения и наблюдения = subtopics. https://prezi.com/blog/conversational-presenting-creating-content-blueprint/

**Prezi Video.** Вы стоите рядом с контентом при стриме/записи; шаблоны; один визуал (JPEG, PNG, GIF, mp4) на слайд; скачивание в mp4; десктоп-приложение подключается к Zoom, Webex, GoToWebinar; можно импортировать PowerPoint, Google Slides, Prezi. https://support.prezi.com/hc/en-us/articles/360038795513-What-is-Prezi-Video , https://support.prezi.com/hc/en-us/articles/360058525994-Adding-visuals-in-Prezi-Video . Camera mode (блог 2026-09-15): веб-камера внутри холста, как ведущий новостей рядом с графикой. https://prezi.com/blog/camera-mode-presentations/

**Prezi AI.** Из промпта или файла (PPTX/PDF/DOCX; лимит 170 000 знаков) делает презентацию «в зуминг-формате»; переписывает текст, генерирует картинки; сначала outline, потом презентация. https://support.prezi.com/hc/en-us/articles/18089227852567-Prezi-AI-FAQ . Блог 2026: prompt-to-deck, бренд (цвета, шрифты, логотип) по URL сайта, чат-правки, редактируемые overviews, перестановка слайдов в timeline, квизы. https://prezi.com/blog/whats-new-in-prezi-ai-2026-features/ . **Наблюдение (моя интерпретация):** в описании 2026 года Prezi всё чаще говорит «slides» и «timeline», а не «холст» — похоже на гибрид «слайды + overview». Прямого заявления об этом у Prezi я не нашёл.

**Backgrounds/темы.** В Next фон меняется в Style → Background (картинка или цвет); «если фон-картинка — расставьте темы так, чтобы они вписывались в картинку» (источник C). Про Theme Wizard и цветовые схемы Classic: https://prezi.com/5nm-ma9ij-ym/navigate-the-canvas/ ; статью support «Customizing colors…» открыть не удалось.

**Экспорт.** Portable Prezi (офлайн) и PDF — через десктоп-приложение на платных тарифах (источник C). **С февраля 2026 есть и экспорт в PPTX** («download your Prezi presentation as a PowerPoint deck», [журнал обновлений](https://support.prezi.com/hc/en-us/articles/360050232633-What-s-new-in-Prezi-Product-updates), найдено черновиком B и проверено автором черновика A); https://prezi.com/page/iLBRvK2tok4xybVKn5QEre/downloading-a-prezi-presentation (класс B).

## 2. Чем Prezi отличается от слайдов и типовые ошибки

Официально (блог Prezi, 2016): три осмысленных применения зума — **показать пространственные связи** (пан по карте: пример «штат Колорадо оживает, когда аудитория идёт от города к городу»), **нырнуть в детали** (приблизить точку перегиба на графике, не теряя контекста), **раскрыть общую картину** (зум-аут: «Сэнди Пентленд показывает сеть из всех своих тезисов в одном кадре»). И предупреждение: «there is such a thing as too much Prezi zoom… rollercoaster». https://prezi.com/blog/mastering-the-prezi-zoom/

Ned Potter (сторонний, 2014): пять правил против укачивания — **positioning** (двигаться слева направо или сверху вниз), **distancing** (одинаковые короткие расстояния; рядом стоящие объекты не требуют зума), **sizing** (одинаковые размеры → нет лишнего зума), **rotation** (99,9 % вращений бесполезны — «Number One cause of queasiness»; он сам пишет, что цифра шуточная), **pacing** (держать точку минуты, а не секунды). Двойное нажатие → переход вдвое быстрее. Он же: «Prezi should be used for a reason», «don't let the medium get in the way of the message»; критики называют Prezi «style over substance». https://www.ned-potter.com/blog/how-to-stop-your-prezi-making-people-sick

Prezi Engineering (2014) про причину сложности: «We zoom, they don't» — одно и то же содержимое надо показывать с разной дистанции, сохраняя чёткость. https://medium.com/prezi-engineering/how-and-why-prezi-turned-to-javascript-56e0ca57d135

Разница в одной строке: **слайд — страница в очереди; Prezi — место на карте, где контекст остаётся виден.** Для навыка: если у истории нет пространственной/иерархической логики (карта, путь, части целого), Prezi-стиль — лишний; делай слайды.

## 3. Каталог стилей (с примерами)

Прямого перечня «типов шаблонов» на prezi.com/templates получить не удалось (страница отдала только меню — raw/templates.md). Каталог ниже собран из: блога Prezi (применения зума), справки Next (planet/stack) и каталога **стороннего** продавца Prezibase. Это моя классификация, не официальная.

| # | Стиль | Приём | Примеры-ссылки |
|---|---|---|---|
| 1 | **Метафора-картинка как карта** | Один большой образ (дорога, гора, город, календарь); остановки лежат «на нём» | Prezi: «pick a template that matches your topic's metaphor (e.g., a mountain for goals)» — https://prezi.com/page/1bf3192b-0704-4337-8b05-b81d8e7276f7/mastering-prezi-presentations (кл. B). Prezibase: «Climb the Mountain», «Distant Goal», «Business Roadmap» — https://prezibase.com/roadmap-presentation/ |
| 2 | **Дорога / линия времени** | 3D- или плоская дорога с метками-остановками | https://prezibase.com/timeline-prezi-templates-for-presentations/ (Road Timeline, Milestones, Speed Challenge) |
| 3 | **Календарь / годовой план** | Ячейки-месяцы как топики | там же: Calendar, Year Timeline |
| 4 | **Круговая линия времени** | «время вращается вокруг идеи»; размер круга = важность события | там же: Circle Timeline, Timeline Template (Circles) |
| 5 | **Планеты (topics/subtopics)** | Круги-обложки в overview, внутри — подтемы; zoom reveal | справка Next (planet/stack), raw/comparably_faq.md |
| 6 | **Stack** | Внутри темы — линейные страницы | то же |
| 7 | **Карта-география** | Пан по местности; пример Колорадо | https://prezi.com/blog/mastering-the-prezi-zoom/ |
| 8 | **Детализация графика** | Зум в точку на диаграмме | то же |
| 9 | **Раскрытие общей картины** | Финальный зум-аут на все тезисы | то же |
| 10 | **Mind map как чертёж** | Цель в центре → вопросы → возражения | https://prezi.com/blog/conversational-presenting-creating-content-blueprint/ |
| 11 | **Ведущий + графика (Video / camera mode)** | Ведущий рядом с картинкой, как в новостях | https://prezi.com/blog/camera-mode-presentations/ |
| 12 | **Инфографика / интерактивные отчёты (Prezi Design)** | Не презентация, а читаемый документ | https://prezi.com/templates/ (раздел Prezi Design в меню) |

## 4. Технологии: что публично рассказывает Prezi

Все факты из блога Prezi Engineering (2014, поэтому **про состояние тогда, не сейчас**):
- Переезд Flash → JavaScript занял около четырёх лет, 15 инженеров, 18 независимых компонентов; тесты на 7 браузерах после каждого коммита. https://medium.com/prezi-engineering/how-and-why-prezi-turned-to-javascript-56e0ca57d135
- **Рендер на Canvas (2D)**, не на DOM. «Мы пробовали vanilla HTML5: DOM + CSS3 анимации… Never could turn this version into a high-quality enough product» (в прод не вышла). Это важно для нас: наш рекомендованный движок — как раз DOM + CSS3. Причина провала в посте не раскрыта.
- Свой **текстовый рендерер**: разные браузеры рисуют шрифты по-разному, при зуме разница усиливается; нужна ещё и пиксель-в-пиксель идентичность с нативной мобильной версией. Часть кода рендерера на C скомпилирована Emscripten.
- Свой **векторный рендерер на основе Shumway** (Mozilla), добавили clipping, чтобы рисовать куски огромных векторных файлов (PDF). «SVG was not the best solution for us» — почему, не объяснили.
- Самое сильное ускорение дало **bitmap-кеширование** небольших сложных рисунков; нужно >30 fps; измерения автоматизированы.
- Язык — в основном Haxe; пробовали TypeScript.
- Отдельный пост про баги Chrome Canvas2D: потеря кеш-канвасов (watchdog, который по простоям проверяет канвасы), нет антиалиасинга при drawImage с поворотом. https://engineering.prezi.com/rendering-f857b6e09551 (открыть напрямую не удалось — использован текст из поискового ответа, он обрезан).
- Доклад «Prezi@DisruptiveCode»: плюсы JS/HTML/CSS (деплой, портативность), минус — «Performance: the browser environment is relatively limited». https://prezi.com/9syzntcug6fe/prezidisruptivecode/
- Open source: github.com/prezi — 223 репозитория, топ — инфраструктурные (changelog, snakebasket, reddalert, pride, r2048, repoguard). Движка презентаций или рендерера там **не нашёл**. «Publish improvements to Shumway» — обещание из поста; публикацию не проверял. https://github.com/prezi

Что нельзя утверждать: как устроен рендер Prezi сегодня (2026), используют ли WebGL — публичных источников не нашёл.

### Сравнение открытых вариантов для нашей задачи

| Критерий | impress.js 1.1.0 | reveal.js | Sozi | Свой HTML (CSS transform/WebGL) |
|---|---|---|---|---|
| Идея | CSS3 transforms/transitions, «inspired by the idea behind prezi.com» (README) | слайды + вложенные (vertical); Auto-Animate, PDF-экспорт, markdown (README) | презентация SVG-документа как «видов на карте» (about-sozi) | что напишем |
| Лицензия | MIT | MIT | MPL 2.0 | своя |
| Зум-холст из коробки | **Да**: data-x/y/scale/rotate | Нет (слайдовая модель) | **Да**, но только на SVG | Надо писать |
| Офлайн, один файл + локальная либа | Да (impress.min.js 45 КБ — проверено) | Да | Результат — HTML со встроенным SVG; сам редактор — десктоп/Node-сборка | Да |
| Создание контента | Правка HTML | Правка HTML/Markdown | Рисовать в Inkscape; Sozi — не редактор рисунков (about-sozi) | Любое |
| Экспорт PDF/видео | Нет встроенного; делаем через headless Chrome (проверено) | PDF встроен | Видео через ffmpeg в десктопном приложении (README Sozi) | Что напишем |
| Минусы | см. раздел 5 | не про холст | доступность не рассматривалась («no effort… screen reader»), только перенос/поворот/зум | дорого |

Источники: https://github.com/impress/impress.js/ , https://github.com/hakimel/reveal.js , https://github.com/sozi-projects/Sozi , https://sozi.guide/en/about-sozi.html . Страницу плагина zoom для reveal.js открыть не удалось (ошибка), поэтому про неё ничего не утверждаю.

## 5. Выбор движка и проверка выбора

**Основной: impress.js 1.1.0 (MIT) + тонкий слой prezi-kit (CSS+JS, ~70 строк) + экспорт через Playwright-core и headless Chromium.**

Почему: (1) единственный из рассмотренных, у кого холст с зумом — штатная модель; (2) один HTML + 45 КБ локально, ноль CDN (проверено: 10 запросов, все file://); (3) текст остаётся векторным и чётким (смотрел скриншоты на всех шагах, 29× между overview и подтемой); (4) контент пишется как HTML — мне это проще всего генерировать; (5) экспорт в PNG/PDF/mp4 собрал и прогнал на этом боксе.

**Что может сломать выбор (честно):**
1. Prezi сам отказался от DOM+CSS3 из-за качества (см. п. 4). У нас это работало в Chrome, но проверено только в headless Chromium на этом боксе, **не в Safari/Firefox/на слабом проекторе**. Уверенность, что на 6–15 остановках и зуме до ~30× всё нормально: высокая (≈85 %). На 100× и 1000+ объектов — не проверял, рассчитывать нельзя.
2. Ловушка масштаба: data-scale у impress масштабирует **сам элемент**, а не только камеру. Я сразу наступил (планеты вышли в 1,6× больше). Правило в навыке.
3. Нет встроенных zoom-reveal/topics. Я сделал их классами CSS (.active → показать детали). Работает, но это наша доработка.
4. mp4 пишется как запись экрана реального времени (CDP screencast ~34 кадра/с, потом 30 fps), а не покадровый рендер: при нагрузке на CPU возможны рывки. Для строгого качества нужен детерминированный режим — не сделан.
5. PDF — растровый (PNG на страницу, текст не выделяется).
6. impress.js: npm latest — 1.1.0 (версии на npm: 0.6.0, 1.0.0, 1.1.0), в README упомянута v2.0.0 только через CDN. Я взял 1.1.0 с npm и положил локально; 2.0.0 не проверял.

**Альтернативы и когда их брать:** Sozi — если исходник это большая иллюстрация/карта в SVG (Inkscape) и нужен визуальный редактор «видов»; reveal.js — если по сути слайды и нужны PDF/заметки докладчика; свой Canvas/WebGL — только если нужен зум >100× или тысячи объектов (дорого, и Prezi потратил на это годы).

**Попытка опровергнуть выбор:** «Если Prezi не смог DOM+CSS3, почему мы сможем?» Ответ: у Prezi задача шире (редактор, 2.5D, пиксель-идентичность с нативом, огромные PDF/векторы); у нас — статичный показ ≤15 остановок. Проверка: сделан демо, 8 шагов, ошибок консоли 0. Пока не опровергнут, но граница применимости — выше.

## 6. Что не удалось узнать
- Официальный список шаблонов Prezi по категориям (страница отдала меню без списка) — каталог стилей собран по сторонним источникам.
- support.prezi.com «Customizing colors…» (не открылась); prezi.com/presentation-gallery/ (не открылась) — примеры «живых» работ по ссылкам галереи не изучены.
- Подробности про Prezi Next-рендер (WebGL?) — публично не нашёл; вся инженерная информация — 2014 года.
- Отдельных официальных гайдов Prezi по цвету/типографике overview-обложек не нашёл.
- Что именно «Prezi Design» делает технически — не изучал.
- Реальные Prezi-презентации в редакторе не открывал (логин запрещён).

## 7. Дополнение: источники и наблюдения из навыка черновика B (проверка черновика A)

черновик B исследовал Prezi 13.12.2026 в рамках одного проекта с помощью реверс-инжиниринга и веб-инструментов. Её таблица источников проверена так:

| Источник/утверждение | Статус |
|---|---|
| [Каталог шаблонов](https://prezi.com/presentation-template/) | Открывается; текст — общий маркетинговый, список шаблонов не отдаёт. **Проверено частично**: числа «282 записи / 21 категория» из текста страницы не видны |
| [Главная Prezi](https://prezi.com/) | Проверено: QR-код, опросы, квизы, Q&A, облака слов; ресурсы `_next/static` — признак Next.js (в адресе картинки `craft-app.prezi.cloud/craft/_next/...`) |
| [Road Timeline](https://prezi.com/p/-fzilkn6ijsg/road-timeline-prezi-next-template/) | Проверено: это шаблон стороннего автора Prezibase (2 417 просмотров, 2022). Совпадает с каталогом Prezibase в п. 3 |
| What's new, PPTX-импорт AI, анимации и библиотека Infographics, Video из сохранённых кадров, качество Video, Analytics, tracking links | **Проверено**, см. `prezi-workflows.md` и `quality-and-analytics.md` |
| Наблюдения про плеер: DOM `webgl-viewer-app`, canvas с классом `emscripten`, флаг `wasm: true`, React 17.0.0 в оболочке embed | **Не проверено автором черновика A.** Получены черновиком B анализом загруженных страниц и скриптов через реверс-инжиниринг (Evidence-ID в её пакете, самих файлов нет). Не противоречит нашему: в 2014 Prezi писал про Canvas2D и собственные рендереры, спустя 12 лет WebGL/WASM правдоподобен. Но подтверждения в официальных публикациях нет, поэтому в выводах навыка **не используется** |
| «15 превью, 12 семейств стилей» | Авторская классификация, файлов нет — см. `styles-and-storytelling.md` |

**Граница методики.** Наше поручение запрещало вскрывать код Prezi. черновик B применил реверс-инжиниринг к публичному плееру и бандлам Prezi; сам реверс-инжиниринг по правилам владельца предназначен для артефактов, которыми он владеет или которые разрешено разбирать. Поэтому режим «Разобрать эффект через реверс-инжиниринг» из её навыка в нашу версию **не перенесён**; для изучения эффектов берём публичные посты, справку и поведение в браузере.
