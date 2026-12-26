import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { projects } from './projects.mjs';
import { models } from './bim-models.mjs';

const destination = resolve(process.argv[2] ?? 'dist');
const publishedImages = resolve(destination, 'assets');
const imageDirectory = resolve(process.argv[3] ?? publishedImages);
const offlinePath = process.argv[4] && resolve(process.argv[4]);
const publishedBim = resolve(destination, 'bim');
const bimDirectory = resolve(process.argv[5] ?? publishedBim);
const site = 'https://andreyvelichko.ru';
const email = 'i-a-vo@yandex.ru';
const telegram = 'https://t.me/odinsgate';
const name = 'Андрей Величко';
const jobTitle = 'Инженер-конструктор КМ и КЖ';
const pageTitle = `${name} — инженер-конструктор КМ и КЖ`;
const description = 'Портфолио Андрея Величко, инженера-конструктора промышленных зданий. Проекты КМ и КЖ, BIM-модели в Tekla Structures, расчёт конструкций и узлов.';
const professionalProfile = [
  'С 2023 года проектирую промышленные здания. Разрабатываю конструктивные решения на стадиях П и РД, выпускаю рабочую документацию КМ и КЖ. Моделирую конструкции и детализирую узлы в Tekla Structures.',
  'Рассчитываю конструкции в ЛИРА и SCAD, стальные соединения проверяю в IDEA StatiCa. Есть опыт защиты проектных решений в экспертизе, обследования зданий и подготовки заключений по усилению конструкций.',
];
const technologies = ['Tekla Structures', 'ЛИРА', 'SCAD', 'IDEA StatiCa', 'Revit', 'Dynamo', 'C++', 'VitroCAD'];
const filters = [['all', 'Все проекты'], ['steel', 'Металлоконструкции'], ['concrete', 'Железобетон']];
const skills = [
  ['Рабочая документация КМ и КЖ', 'Разрабатываю рабочие чертежи стальных каркасов, фасадного фахверка, фундаментов и монолитных плит.'],
  ['Конструктивное BIM-моделирование', 'Основной инструмент — Tekla Structures. Моделирую несущие конструкции, детализирую соединения и использую IFC для обмена моделями.'],
  ['Расчёт конструкций и соединений', 'Работаю с расчётными схемами и проверяю элементы в ЛИРА и SCAD. Стальные соединения прорабатываю в IDEA StatiCa.'],
  ['Координация со смежниками', 'Увязываю конструктивные решения с коллегами по ТХ, АР, ЭОМ, ГП, ВК и ОВ.'],
];
const automation = [
  ['C++', 'Массовая расстановка стальных узлов', ['На крупных каркасах одинаковые соединения повторяются много раз. Написал плагин на C++, который находит однотипные места соединения и расставляет выбранный узел сразу на всех подходящих участках модели.', 'Добавил гибкие правила для префиксов марок. Это позволяет применять нужную маркировку к разным группам элементов в одной модели.']],
  ['Dynamo · Revit · ЛИРА', 'Передача расчётной схемы из Revit в ЛИРА', ['Разработал сценарий Dynamo для подготовки аналитической модели Revit перед выгрузкой. Он собирает элементы расчётной схемы в представление, пригодное для передачи в ЛИРА.', 'Подготовка схемы выполняется одним сценарием. Далее я могу продолжить работу с ней в расчётной программе.']],
  ['VitroCAD · 30 сотрудников', 'Внедрение среды общих данных', ['Внедрил VitroCAD в строительной компании с командой из 30 человек. Обучил сотрудников работать с проектными материалами в общей среде и сопровождал переход на новый порядок работы.', 'Довёл внедрение до использования системы в реальных проектах.']],
];

const css = await readFile(new URL('./styles.css', import.meta.url), 'utf8');
const script = await readFile(new URL('./interactions.js', import.meta.url), 'utf8');
const bimLaunch = await readFile(new URL('./bim-launch.js', import.meta.url), 'utf8');
const fileNames = await readdir(imageDirectory);
const sizes = Object.fromEntries(await Promise.all(fileNames.map(async (file) => {
  const data = await readFile(resolve(imageDirectory, file));
  return [file, getWebpSize(data)];
})));

function getWebpSize(buffer) {
  for (let offset = 12; offset + 8 < buffer.length;) {
    const type = buffer.toString('ascii', offset, offset + 4);
    const length = buffer.readUInt32LE(offset + 4);
    const start = offset + 8;
    if (type === 'VP8 ') return [buffer.readUInt16LE(start + 6) & 0x3fff, buffer.readUInt16LE(start + 8) & 0x3fff];
    if (type === 'VP8L') {
      const bits = buffer.readUInt32LE(start + 1);
      return [(bits & 0x3fff) + 1, ((bits >>> 14) & 0x3fff) + 1];
    }
    if (type === 'VP8X') return [buffer.readUIntLE(start + 4, 3) + 1, buffer.readUIntLE(start + 7, 3) + 1];
    offset = start + length + (length % 2);
  }
  throw new Error('Invalid WebP asset');
}

const html = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
const contentPolicy = "default-src 'self'; base-uri 'none'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; object-src 'none'; form-action 'none'; frame-src 'none'; worker-src 'none'";
const securityMeta = `  <meta http-equiv="Content-Security-Policy" content="${contentPolicy}">\n  <meta name="referrer" content="no-referrer">\n`;
const tags = (items) => items.map((item) => `<li>${html(item)}</li>`).join('');
const imageUrl = (image) => `./assets/${image}.webp`;
const previewUrl = (id) => `./bim/${id}.webp`;
const galleryButtons = `<div class="gallery-controls" hidden>
  <button type="button" class="gallery-arrow previous" data-step="-1" aria-label="Предыдущий чертёж"><span aria-hidden="true">‹</span></button>
  <button type="button" class="gallery-arrow next" data-step="1" aria-label="Следующий чертёж"><span aria-hidden="true">›</span></button>
</div>`;

function picture(image, alt, isHero = false) {
  const [width, height] = sizes[`${image}.webp`];
  return `<img src="${imageUrl(image)}" alt="${html(alt)}" width="${width}" height="${height}" ${isHero ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function caseCard(project) {
  const [[cover, caption]] = project.images;
  const materials = [...new Set(project.images.map(([, , material]) => material))];
  const model = models.find(({project: id}) => id === project.id);
  const slides = project.images.map(([image, label, material]) => {
    const [width, height] = sizes[`${image}.webp`];
    return `<a href="${imageUrl(image)}" data-material="${material}" data-width="${width}" data-height="${height}">${html(label)}</a>`;
  }).join('');

  return `<article class="case" id="${project.id}" data-filters="${materials.join(' ')}" aria-labelledby="${project.id}-title">
    <figure class="drawing" aria-label="Чертежи проекта">
      <div class="drawing-view">
        <a class="drawing-link" href="${imageUrl(cover)}" aria-label="Увеличить: ${html(caption.toLowerCase())}">${picture(cover, caption)}<span class="zoom" aria-hidden="true">+</span></a>
        ${galleryButtons}
        <span class="gallery-count" aria-hidden="true" hidden></span>
      </div>
      <figcaption aria-live="polite" aria-atomic="true">${html(caption)}</figcaption>
      <template>${slides}</template>
    </figure>
    <div class="case-body">
      <p class="case-meta">${html(project.building)}</p>
      <h3 id="${project.id}-title">${html(project.title)}</h3>
      <p class="case-text">${html(project.summary)}</p>
      <ul class="case-scope" aria-label="Конструкции">${tags(project.scope)}</ul>
      <div class="case-contribution">
        <h4>Мой вклад</h4>
        <p>${html(project.contribution)}</p>
        ${project.tools ? `<p class="case-tools">${html(project.tools)}</p>` : ''}
      </div>
      ${model ? `<a class="case-model-link" href="#bim-${model.id}">Посмотреть 3D-модель</a>` : ''}
    </div>
  </article>`;
}

function modelCard(model) {
  return `<article class="bim-card" id="bim-${model.id}" aria-labelledby="bim-${model.id}-title">
    <figure class="bim-poster"><img src="${previewUrl(model.id)}" alt="${html(`Изометрический вид: ${model.title.toLowerCase()}`)}" width="1320" height="800" loading="lazy" decoding="async"></figure>
    <div class="bim-card-body">
      <p class="case-meta">${html(model.building)}</p>
      <h3 id="bim-${model.id}-title">${html(model.title)}</h3>
      <p class="bim-description">${html(model.description)}</p>
      <button type="button" class="bim-open" data-model="${model.id}" data-title="${html(model.title)}" aria-haspopup="dialog" hidden>Открыть 3D-модель</button>
    </div>
  </article>`;
}

const projectOrder = [...projects.filter(({featured}) => featured), ...projects.filter(({featured}) => !featured)];
const searchData = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  name: pageTitle,
  url: `${site}/`,
  inLanguage: 'ru',
  description,
  mainEntity: {
    '@type': 'Person',
    '@id': `${site}/#andrey`,
    name,
    jobTitle,
    description: professionalProfile.join(' '),
    email: `mailto:${email}`,
    url: `${site}/`,
    image: `${site}/assets/andrey.webp`,
    sameAs: [telegram],
    knowsAbout: ['Проектирование промышленных зданий', 'Металлоконструкции (КМ)', 'Железобетонные конструкции (КЖ)', 'Рабочая документация', 'BIM-моделирование', 'IFC', 'Расчёт конструкций и стальных соединений', 'Автоматизация проектирования', ...technologies],
  },
  hasPart: [
    ...projects.map(({id, title, summary, contribution, building}) => ({'@type': 'CreativeWork', name: `${building} — ${title}`, description: `${summary} ${contribution}`, url: `${site}/#${id}`, contributor: {'@id': `${site}/#andrey`}})),
    ...models.map(({id, title, description}) => ({'@type': '3DModel', name: title, description, url: `${site}/#bim-${id}`, thumbnailUrl: `${site}/bim/${id}.webp`})),
  ],
};

const page = `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
${securityMeta}  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${html(pageTitle)}</title>
  <meta name="description" content="${html(description)}">
  <meta name="theme-color" content="#34454c">
  <link rel="canonical" href="${site}/">
  <meta property="og:type" content="profile">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:title" content="${html(pageTitle)}">
  <meta property="og:description" content="${html(description)}">
  <meta property="og:url" content="${site}/">
  <meta property="og:image" content="${site}/assets/andrey.webp">
  <meta property="og:image:alt" content="${html(name)}">
  <script type="application/ld+json">${JSON.stringify(searchData).replaceAll('<', '\\u003c')}</script>
  <link rel="stylesheet" href="./styles.css">
  <script defer src="./interactions.js"></script>
  <script defer src="./bim-launch.js"></script>
</head>
<body>
  <a class="skip-link" href="#content">К содержанию</a>
  <header class="top">
    <div class="wrap top-inner">
      <a class="wordmark" href="#home"><span class="mark" aria-hidden="true">АВ</span><span>${name}</span></a>
      <nav class="main-nav" aria-label="Разделы портфолио">
        <a href="#about">Обо мне</a><a href="#projects">Проекты</a><a href="#bim">BIM-модели</a><a href="#competencies">Компетенции</a><a href="#automation">Автоматизация</a>
      </nav>
      <a class="top-contact" href="#contacts">Контакты</a>
    </div>
  </header>
  <main id="content">
    <section class="hero" id="home" aria-labelledby="hero-title">
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <p class="hero-label">${name}</p>
          <h1 id="hero-title">Инженер<span class="word-hyphen">-</span><br>конструктор</h1>
          <p class="hero-description">Проектирую стальные и железобетонные конструкции промышленных объектов. Веду работу от BIM-модели и расчёта до рабочих чертежей и узлов.</p>
          <div class="hero-actions">
            <a class="button primary" href="#projects">Смотреть проекты</a>
            <details class="contact-popover">
              <summary class="button secondary">Связаться</summary>
              <div class="contact-popup">
                <a href="mailto:${email}"><span>Почта</span>${email}</a>
                <a href="${telegram}"><span>Telegram</span>@odinsgate</a>
              </div>
            </details>
          </div>
        </div>
        <figure class="portrait">${picture('andrey', name, true)}</figure>
      </div>
      <div class="hero-band"><div class="wrap hero-band-inner"><span>КМ и КЖ</span><span>Расчёт конструкций</span><span>BIM-моделирование</span><span>Автоматизация проектирования</span></div></div>
    </section>

    <section class="section about" id="about" aria-labelledby="about-title">
      <div class="wrap split">
        <h2 id="about-title">Обо мне</h2>
        <div class="about-copy">
          ${professionalProfile.map((line) => `<p>${html(line)}</p>`).join('\n          ')}
          <p>У меня двое детей. Занимаюсь тайским боксом, изучаю LLM-инжиниринг и внутреннее устройство нейросетей. Продолжаю учить английский.</p>
        </div>
      </div>
    </section>

    <section class="section wrap" id="projects" aria-labelledby="projects-title">
      <div class="section-head">
        <h2 id="projects-title">Проекты</h2>
        <p>Рабочие чертежи промышленных конструкций и мой вклад в каждый проект.</p>
      </div>
      <div class="project-filter" hidden>
        <div class="filters" role="group" aria-label="Фильтры проектов">
          ${filters.map(([id, title]) => `<button type="button" data-filter="${id}" aria-pressed="${id === 'all'}">${title}</button>`).join('')}
        </div>
        <span class="project-count" role="status">Показано ${projects.length} из ${projects.length}</span>
      </div>
      <div class="project-grid">${projectOrder.map(caseCard).join('\n')}</div>
    </section>

    <section class="section bim" id="bim" aria-labelledby="bim-title">
      <div class="wrap">
        <div class="section-head"><h2 id="bim-title">BIM-модели</h2></div>
        <div class="bim-grid">${models.map(modelCard).join('\n')}</div>
      </div>
    </section>

    <section class="section expertise" id="competencies" aria-labelledby="competencies-title">
      <div class="wrap split">
        <div class="expertise-title"><h2 id="competencies-title">Компетенции</h2><ul class="tech-list" aria-label="Инструменты">${tags(technologies)}</ul></div>
        <div class="skill-list">${skills.map(([title, detail]) => `<article class="skill"><h3>${title}</h3><p>${detail}</p></article>`).join('')}</div>
      </div>
    </section>

    <section class="section wrap" id="automation" aria-labelledby="automation-title">
      <div class="section-head"><h2 id="automation-title">Автоматизация<br>проектирования</h2><p>Разработка инструментов для моделирования и расчёта, внедрение среды общих данных.</p></div>
      <div class="automation-grid">${automation.map(([tool, title, details]) => `<article class="automation-card"><p class="case-meta">${html(tool)}</p><h3>${html(title)}</h3><div class="automation-detail">${details.map((detail) => `<p>${html(detail)}</p>`).join('')}</div></article>`).join('')}</div>
    </section>

    <section class="contacts" id="contacts" aria-labelledby="contacts-title">
      <div class="wrap contacts-inner"><div><h2 id="contacts-title">Контакты</h2><p>${name} · инженер-конструктор</p></div><div class="contact-links"><a href="mailto:${email}"><span>Почта</span>${email}</a><a href="${telegram}"><span>Telegram</span>@odinsgate</a></div></div>
    </section>
  </main>
  <dialog class="lightbox" aria-labelledby="drawing-caption">
    <div class="lightbox-head"><h2 id="drawing-caption" aria-live="polite" aria-atomic="true"></h2><button type="button" class="lightbox-close" aria-label="Закрыть чертёж" autofocus>×</button></div>
    <div class="lightbox-view"><img alt="">${galleryButtons}</div>
    <span class="gallery-count" aria-hidden="true" hidden></span>
  </dialog>
  <dialog class="bim-dialog" aria-labelledby="bim-dialog-title">
    <div class="bim-dialog-head"><h2 id="bim-dialog-title"></h2><button type="button" class="lightbox-close" aria-label="Закрыть 3D-модель" autofocus>×</button></div>
    <div class="bim-viewport" tabindex="-1" role="region" aria-label="Интерактивная 3D-модель" aria-describedby="bim-help">
      <img class="bim-fallback" alt="Изометрический вид модели" width="1320" height="800">
    </div>
    <div class="bim-dialog-footer">
      <p class="bim-status" role="status" aria-live="polite"></p>
      <p id="bim-help" hidden>Перетащите для вращения. Масштаб меняется колёсиком или двумя пальцами. С клавиатуры используйте стрелки и клавиши «+» и «−».</p>
      <div class="bim-controls" role="group" aria-label="Управление видом" hidden>
        <button type="button" data-action="out" aria-label="Отдалить модель">−</button>
        <button type="button" data-action="in" aria-label="Приблизить модель">+</button>
        <button type="button" data-action="reset">Исходный вид</button>
      </div>
    </div>
  </dialog>
</body>
</html>`;

await mkdir(publishedImages, {recursive: true});
if (imageDirectory !== publishedImages) {
  await Promise.all(fileNames.map((file) => copyFile(resolve(imageDirectory, file), resolve(publishedImages, file))));
}
await mkdir(publishedBim, {recursive: true});
const bimFiles = models.flatMap(({id}) => [`${id}.webp`, `${id}.glb.gz`]);
await Promise.all(bimFiles.map((file) => bimDirectory !== publishedBim
  ? copyFile(resolve(bimDirectory, file), resolve(publishedBim, file))
  : readFile(resolve(bimDirectory, file)).then(() => undefined)));
await Promise.all([
  writeFile(resolve(destination, 'index.html'), page),
  writeFile(resolve(destination, 'styles.css'), css),
  writeFile(resolve(destination, 'interactions.js'), script),
  writeFile(resolve(destination, 'bim-launch.js'), bimLaunch),
  writeFile(resolve(destination, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`),
  writeFile(resolve(destination, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc></url></urlset>\n`),
]);

if (offlinePath) {
  const assets = Object.fromEntries(await Promise.all(fileNames.map(async (file) => [file, (await readFile(resolve(imageDirectory, file))).toString('base64')])));
  const previews = Object.fromEntries(await Promise.all(models.map(async ({id}) => [id, (await readFile(resolve(bimDirectory, `${id}.webp`))).toString('base64')])));
  const geometry = await Promise.all(models.map(async ({id}) => `<script type="application/octet-stream" id="offline-model-${id}">${(await readFile(resolve(bimDirectory, `${id}.glb.gz`))).toString('base64')}</script>`));
  const viewerBundle = (await readFile(resolve(destination, 'bim-viewer.js'))).toString('base64');
  const viewerLicense = (await readFile(resolve(destination, 'bim-viewer.LICENSE.txt'), 'utf8')).replaceAll('--', '−−');
  const offline = page
    .replace(securityMeta, '')
    .replace('<link rel="stylesheet" href="./styles.css">', () => `<style>${css}</style>`)
    .replace('  <script defer src="./interactions.js"></script>\n', '')
    .replace('  <script defer src="./bim-launch.js"></script>\n', '')
    .replace('</body>', () => `<!--\n${viewerLicense}\n-->\n<script type="application/octet-stream" id="offline-bim-viewer">${viewerBundle}</script>\n${geometry.join('\n')}\n<script>${script}</script>\n<script>${bimLaunch}</script>\n</body>`)
    .replaceAll(/\.\/assets\/([\w-]+\.webp)/g, (_, file) => `data:image/webp;base64,${assets[file]}`)
    .replaceAll(/\.\/bim\/([\w-]+)\.webp/g, (_, id) => `data:image/webp;base64,${previews[id]}`);
  await writeFile(offlinePath, offline);
}
