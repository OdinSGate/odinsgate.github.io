const primaryFrame = 'Базовый каркас';
const wallFraming = 'Конструкции фахверков';
const concreteFoundations = 'Железобетонные конструкции фундамента';
const concreteAbove = 'Железобетонные конструкции выше нуля';
const concreteBelow = 'Железобетонные конструкции ниже нуля';
const mainBuilding = 'Главный производственный корпус';
const processingBuilding = 'Корпус сушки и упаковки продукции';

export const projects = [
  {
    id: 'production-frame',
    building: mainBuilding,
    title: 'Несущий каркас и плиты покрытия',
    scope: [primaryFrame, wallFraming, concreteAbove],
    summary: 'Стальной каркас с балками и связями покрытия, фасадным фахверком и железобетонными плитами.',
    contribution: 'Собрал в Tekla Structures модель несущего каркаса с проработкой геометрии, достаточной для расчёта. Передал модель в ЛИРА, где сформировал расчётную схему и выполнил расчёт конструкций.',
    tools: 'Tekla Structures · ЛИРА',
    images: [
      ['production-frame', 'План балок и связей покрытия', 'steel'],
      ['production-frame-section', 'Продольные разрезы стального каркаса', 'steel'],
      ['production-frame-joints', 'Узлы опирания колонн и крепления связей', 'steel'],
      ['production-deck-plan', 'План армирования железобетонной плиты покрытия', 'concrete'],
      ['production-deck-sections', 'Сечения железобетонной плиты покрытия', 'concrete'],
    ],
    featured: true,
  },
  {
    id: 'columns-and-bracing',
    building: mainBuilding,
    title: 'Стальной каркас со связями и фундаментной плитой',
    scope: [primaryFrame, wallFraming, concreteFoundations, concreteAbove],
    summary: 'Стальные колонны, вертикальные связи и фахверк в увязке с железобетонными конструкциями.',
    contribution: 'Разрабатывал рабочую документацию по стальной и железобетонной частям корпуса. Прорабатывал схемы каркаса и фахверка, а также чертежи, по которым читается сопряжение стальных конструкций с фундаментной плитой.',
    images: [
      ['columns-and-bracing', 'Развёртки стального фахверка', 'steel'],
      ['column-wall-joints', 'Узлы стального фахверка', 'steel'],
      ['column-foundation-plan', 'Опалубочный план фундаментной плиты', 'concrete'],
      ['column-foundation-sections', 'Разрезы железобетонной фундаментной плиты', 'concrete'],
      ['column-foundation-rebar', 'Схемы армирования фундаментной плиты', 'concrete'],
    ],
  },
  {
    id: 'steel-wall-framing',
    building: mainBuilding,
    title: 'Стальной фахверк наружных стен',
    scope: [wallFraming],
    summary: 'Система стоек и ригелей для крепления наружного ограждения к несущему каркасу.',
    contribution: 'Выпустил рабочие чертежи по фасадному фахверку. Подготовил развёртки по осям и показал, как стойки и ригели привязываются к несущим конструкциям корпуса.',
    images: [
      ['steel-wall-framing', 'Развёртка фахверка наружной стены', 'steel'],
      ['wall-framing-line', 'Схемы фахверка по осям корпуса', 'steel'],
      ['wall-framing-joints', 'Узлы крепления элементов фахверка', 'steel'],
    ],
  },
  {
    id: 'wall-framing-and-slabs',
    building: mainBuilding,
    title: 'Фахверк и монолитные плиты перекрытия и покрытия',
    scope: [wallFraming, concreteAbove],
    summary: 'Стальные элементы фахверка и монолитные плиты с опалубкой из профилированного настила.',
    contribution: 'Разработал модель и рабочие чертежи стального фахверка и железобетонных плит. В комплектах показал схемы и узлы фахверка, раскладку профилированного настила и армирование плит.',
    images: [
      ['wall-framing-and-slabs', 'Схемы стального фахверка', 'steel'],
      ['wall-frame-attachments', 'Узлы крепления фахверка', 'steel'],
      ['reinforced-slab-detail', 'Раскладка профнастила и нижнее армирование плиты перекрытия', 'concrete'],
      ['roof-slab-rebar', 'Планы армирования железобетонных плит покрытия', 'concrete'],
    ],
  },
  {
    id: 'foundation-slab',
    building: processingBuilding,
    title: 'Монолитная фундаментная плита',
    scope: [concreteFoundations],
    summary: 'Плитный фундамент с участками усиленного армирования и анкерными блоками.',
    contribution: 'Доработал рабочий комплект по фундаментной плите. Уточнил графическую часть, в которой показаны раскладка арматуры, сечения плиты и размещение анкерных блоков.',
    images: [
      ['foundation-slab', 'План армирования монолитной фундаментной плиты', 'concrete'],
      ['foundation-slab-sections', 'Сечения железобетонной фундаментной плиты', 'concrete'],
      ['foundation-anchor-block', 'План и сечения анкерного блока фундамента', 'concrete'],
    ],
  },
  {
    id: 'process-platforms',
    building: processingBuilding,
    title: 'Многоуровневый стальной каркас под оборудование',
    scope: [primaryFrame, 'Балки и технологические площадки'],
    summary: 'Балки перекрытий на нескольких отметках с проёмами под технологическое оборудование.',
    contribution: 'Доработал модель каркаса в Tekla Structures, разработал соединения и выпустил планы, разрезы и узлы для рабочей документации. Рассчитал отдельные элементы каркаса, а соединения проверил в IDEA StatiCa.',
    tools: 'Tekla Structures · IDEA StatiCa',
    images: [
      ['process-platforms', 'План балок с проёмами под оборудование', 'steel'],
      ['process-platform-section', 'Разрез многоуровневого стального каркаса', 'steel'],
      ['process-platform-joints', 'Узлы сопряжения балок и колонн', 'steel'],
    ],
    featured: true,
  },
  {
    id: 'outdoor-steel-frames',
    building: 'Наружные сооружения производственной площадки',
    title: 'Стальные рамы и монолитные основания',
    scope: [primaryFrame, concreteFoundations],
    summary: 'Рамы и связи наружных сооружений с монолитными железобетонными основаниями.',
    contribution: 'Собрал модель наружных сооружений и выпустил два связанных комплекта рабочей документации. По металлу подготовил схемы рам и узлы, по железобетону — планы, разрезы и схемы армирования оснований.',
    images: [
      ['outdoor-steel-frames', 'Разрезы по стальным рамам', 'steel'],
      ['outdoor-steel-joints', 'Соединения элементов стальных рам', 'steel'],
      ['outdoor-rc-plan', 'План и сечения железобетонных оснований', 'concrete'],
      ['outdoor-rc-rebar', 'Схемы армирования железобетонных элементов основания', 'concrete'],
    ],
  },
  {
    id: 'trusses-and-pile-foundations',
    building: 'Навесы для хранения вспомогательных материалов',
    title: 'Каркасы двух навесов на свайных фундаментах',
    scope: [primaryFrame, concreteFoundations],
    summary: 'Стальные рамы с фермами покрытия и железобетонные плиты на сваях.',
    contribution: 'Разработал модель двух навесов и рабочую документацию по их конструкциям. Для стальной части подготовил разрезы по рамам, схемы ферм и узлы, для фундаментов — планы свай и схемы армирования плит.',
    images: [
      ['trusses-and-pile-foundations', 'Разрезы каркаса и схема стальной фермы', 'steel'],
      ['truss-bracing-joint', 'Узел крепления стальных связей', 'steel'],
      ['canopy-pile-plan', 'Планы железобетонных плит и схема свай', 'concrete'],
      ['canopy-slab-rebar', 'Армирование и сечения железобетонных плит', 'concrete'],
    ],
  },
  {
    id: 'warehouse-frame',
    building: 'Склад технологических жидкостей',
    title: 'Стальной каркас склада на железобетонной плите',
    scope: [primaryFrame, concreteBelow, 'Фундаменты под оборудование'],
    summary: 'Стальные колонны, балки и связи складского здания с плитным фундаментом.',
    contribution: 'Разработал детализированную модель складского каркаса в Tekla Structures и проработал его соединения. Выполнил локальные расчёты конструкций и проверил стальные узлы в IDEA StatiCa.',
    tools: 'Tekla Structures · IDEA StatiCa',
    images: [
      ['warehouse-frame', 'Разрезы по стальному каркасу склада', 'steel'],
      ['warehouse-column-plan', 'План стальных колонн и балок склада', 'steel'],
      ['steel-connection', 'Узел крепления стальных связей', 'steel'],
      ['warehouse-foundation-plan', 'План железобетонной фундаментной плиты', 'concrete'],
      ['warehouse-foundation-sections', 'Разрезы железобетонных фундаментов под оборудование', 'concrete'],
      ['warehouse-equipment-base-rebar', 'Схемы армирования фундаментов под оборудование', 'concrete'],
    ],
    featured: true,
  },
];
