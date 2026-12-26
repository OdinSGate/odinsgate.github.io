# Портфолио Андрея Величко

Сайт работает на [andreyvelichko.ru](https://andreyvelichko.ru/). GitHub Pages публикует готовые файлы из корня ветки `main`.

## Где менять текст

| Что изменить | Где искать |
| --- | --- |
| Имя, должность и контакты | [`source/build.mjs`](source/build.mjs) → `name`, `jobTitle`, `email`, `telegram`. Видимый заголовок первого экрана задаётся отдельно в `id="hero-title"`. |
| «Обо мне» | [`source/build.mjs`](source/build.mjs) → `professionalProfile` для опыта и секция `id="about"` для личного абзаца. |
| Компетенции и автоматизация | [`source/build.mjs`](source/build.mjs) → `technologies`, `skills`, `automation`. |
| Карточки проектов, вклад и подписи к чертежам | [`source/projects.mjs`](source/projects.mjs) → массив `projects`. |
| Карточки раздела «BIM-модели» | [`source/bim-models.mjs`](source/bim-models.mjs) → массив `models`. |
| Заголовок в браузере, описание страницы и структурированные данные для поиска | [`source/build.mjs`](source/build.mjs) → `pageTitle`, `description` и `searchData` (`knowsAbout` описывает навыки). Структурированные данные карточек собираются из `projects` и `models`. |
| Цвета, шрифты и оформление | [`source/styles.css`](source/styles.css). |

## Как добавить объект в портфолио

1. Подготовьте обезличенные фрагменты реальных чертежей. Для галереи подойдут общий план, разрез, узел или схема армирования. Обрежьте штампы и проверьте подписи и метаданные на названия заказчика и проектировщика. Экспортируйте изображения в WebP и положите в папку `assets/`. Используйте имена латиницей в нижнем регистре, как `new-workshop-plan.webp`, `new-workshop-section.webp` и `new-workshop-joint.webp`.
2. Откройте [`source/projects.mjs`](source/projects.mjs), скопируйте ближайшую по типу карточку и вставьте её в массив `projects` перед закрывающей строкой `];`. Задайте новый уникальный `id` латиницей через дефисы. `building` — обезличенное название или назначение здания, `title` — конструктив, `scope` — какие конструкции входят в проект, `summary` — краткое описание, `contribution` — что вы лично сделали.
3. В `images` укажите имя файла без `.webp`, подпись и материал. Используйте `steel` для металла и `concrete` для железобетона. Первая картинка служит обложкой в общем списке, а материалы определяют, в каких фильтрах появится карточка и какие изображения там покажутся. Для смешанного объекта добавьте чертежи обоих материалов и выберите соответствующую категорию для каждого изображения. Поле `tools` можно опустить. `featured: true` поднимает карточку в начало списка.

### Пример карточки с металлоконструкциями

```js
  {
    id: 'new-workshop-frame',
    building: 'Производственный цех',
    title: 'Стальной каркас покрытия',
    scope: [primaryFrame],
    summary: 'Колонны, балки и связи покрытия производственного здания.',
    contribution: 'Разработал модель каркаса в Tekla Structures. Выпустил планы, разрезы и чертежи узлов.',
    tools: 'Tekla Structures',
    images: [
      ['new-workshop-plan', 'План балок покрытия', 'steel'],
      ['new-workshop-section', 'Поперечный разрез каркаса', 'steel'],
      ['new-workshop-joint', 'Узел опирания балки', 'steel'],
    ],
  },
```

Для карточки с BIM-моделью добавьте запись в [`source/bim-models.mjs`](source/bim-models.mjs). В `project` укажите `id` карточки проекта. Сохраните превью и подготовленную из IFC обезличенную геометрию в `bim/` под именами `<id>.webp` и `<id>.glb.gz`, где `<id>` — идентификатор самой модели.

## Как опубликовать изменения

Для локальной правки понадобятся Git и Node.js. Если копии ещё нет, клонируйте репозиторий командой `git clone https://github.com/OdinSGate/odinsgate.github.io.git`. Откройте его папку в терминале. Перед редактированием существующей копии обновите её через `git pull --ff-only`.

Выполните эти команды в корне репозитория после правок.

```sh
node source/build.mjs .
git status --short
git add -- source assets bim index.html styles.css interactions.js bim-launch.js robots.txt sitemap.xml
git commit -m "Обновить портфолио"
git push origin main
```

Точка в команде сборки указывает на корень репозитория, откуда публикуется сайт. Правьте тексты в `source/`, потому что `index.html` пересоздаётся при сборке. После отправки коммита дождитесь успешного запуска **pages build and deployment** во вкладке [Actions](https://github.com/OdinSGate/odinsgate.github.io/actions) и откройте сайт.
