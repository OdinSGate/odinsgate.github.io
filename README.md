# Портфолио Андрея Величко

Готовый сайт находится в `docs/`. В Settings → Pages выберите Deploy from a branch, ветку `main` и папку `/docs`.

- Общий текст, компетенции, контакты и SEO — `source/build.mjs`
- Карточки проектов и подписи к чертежам — `source/projects.mjs`
- Карточки BIM-моделей — `source/bim-models.mjs`
- Стили — `source/styles.css`

После правок запустите в корне репозитория `node source/build.mjs docs` и сохраните в Git изменения в `source/` и `docs/`. Иллюстрации для карточек лежат в `docs/assets/`, а превью и геометрия BIM-моделей — в `docs/bim/`.
