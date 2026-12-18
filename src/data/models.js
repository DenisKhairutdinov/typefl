/**
 * Названия, опции и характеристики моделей каталога. Фото лежат в public/photos.
 */
import { CONFIGURATORS } from './configurator.js'

const DOPOG = 'Соответствие ДОПОГ'
const ARSHIN = 'Сертификат поверки в АРШИН'
const DISCOUNT = 'Скидка до 3% до 31 декабря'

const TRUCK_SPECS = (pump, flow, volume, sections) => [
  ['Объём цистерны', volume],
  ...(sections ? [['Секции', sections]] : []),
  ['Шасси', 'КАМАЗ-43118 (6х6) / 65115 (6х4)'],
  ['Насос', pump],
  ['Выработка', flow],
]

/** Общие опции полуприцепов берём из конструктора. */
const CONFIG = CONFIGURATORS.find((c) => c.id === 'trailer')
const step = (key) => CONFIG.steps.find((x) => x.key === key)
const EXTRAS = step('extras').options

const PPC_OPTIONS = EXTRAS.filter((x) => !x.startsWith('Термоизоляция'))
const PPCN_OPTIONS = EXTRAS.filter(
  (option) => option !== 'Узел выдачи топлива' && option !== 'Нижний налив / рекуперация',
).map((option) =>
  option.startsWith('Термоизоляция') ? 'Термоизоляция 100 мм (пенополиуретан)' : option,
)
const SECTION_OPTIONS = step('sections').options

/** Фото лежат в public/photos/<модель>: cover.webp и пронумерованные 2.webp, 3.webp и т. д. */
const PHOTO_COUNT = { ac: 6, acn: 3, akn: 4, acv: 3, acpt: 3, ppc: 6, ppcn: 9 }
const photosOf = (id) => [
  `${id}/cover`,
  ...Array.from({ length: PHOTO_COUNT[id] - 1 }, (_, i) => `${id}/${i + 2}`),
]

const trailer = ({
  family,
  code,
  kind,
  volume,
  photoFamily,
  options,
  badges,
  axles = volume >= 32 ? '3 / 4' : '3',
  sections = `${SECTION_OPTIONS[0]}–${SECTION_OPTIONS.at(-1)}`,
  shape = 'круг / чемодан',
  photo = `${photoFamily}/cover`,
  gallery = photosOf(photoFamily).slice(1),
  withVariants = true,
}) => ({
  id: `${family}-${volume}`,
  group: 'trailer',
  kind,
  code: `${code}-${volume}`,
  family,
  volume,
  sections,
  shape,
  withVariants,
  badges,
  options,
  specs: [
    ['Объём цистерны', `${volume} м³`],
    ['Оси', axles],
    ['Секции', sections],
    ['Форма цистерны', shape],
  ],
  photo,
  gallery,
})

export const MODELS = [
  {
    id: 'ac',
    group: 'truck',
    kind: 'Автоцистерна для топлива',
    code: 'АЦ',
    badges: [DOPOG],
    options: ['Алюминиевые крылья', 'Установка доп. оборудования под ваши задачи'],
    specs: TRUCK_SPECS('СВН-80А', '583 л/мин', '10–22 м³', '1–3'),
    photo: photosOf('ac')[0],
    gallery: photosOf('ac').slice(1),
  },
  {
    id: 'atz',
    group: 'truck',
    kind: 'Автотопливозаправщик',
    code: 'АТЗ-10',
    badges: [DOPOG, ARSHIN],
    options: ['Алюминиевые крылья', 'Установка доп. оборудования под ваши задачи'],
    specs: TRUCK_SPECS('СВН-80А', '583 л/мин', '10 м³', '1–3'),
    photo: 'atz/cover',
    gallery: ['atz/3', 'atz/5'],
  },
  {
    id: 'acn',
    group: 'truck',
    kind: 'Автоцистерна для нефти',
    code: 'АЦН',
    badges: [DOPOG],
    options: [
      'Термоизоляция 100 мм (пенополиуретан)',
      'Утеплённый насосный отсек, подогрев',
      'Алюминиевые крылья',
      'Установка доп. оборудования под ваши задачи',
    ],
    specs: TRUCK_SPECS('СЦЛ-01', '633 л/мин', '10–16 м³', '1'),
    photo: photosOf('acn')[0],
    gallery: photosOf('acn').slice(1),
  },
  {
    id: 'akn',
    group: 'truck',
    kind: 'Автоцистерна вакуумная для сбора нефти',
    code: 'АКН-10',
    badges: [DOPOG],
    options: ['Термоизоляция 100 мм (пенополиуретан)', 'Горловины до 2', 'Алюминиевые крылья'],
    specs: TRUCK_SPECS('КО-505', '5167 л/мин', '10 м³'),
    photo: photosOf('akn')[0],
    gallery: photosOf('akn').slice(1),
  },
  {
    id: 'acv',
    group: 'truck',
    kind: 'Автоцистерна для технической воды',
    code: 'АЦВ',
    badges: [],
    options: [
      'Термоизоляция 100 мм (пенополиуретан)',
      'Утеплённый насосный отсек, подогрев',
      'Алюминиевые крылья',
      'Установка доп. оборудования под ваши задачи',
    ],
    specs: TRUCK_SPECS('СВН-80А', '583 л/мин', '10–16 м³'),
    photo: photosOf('acv')[0],
    gallery: photosOf('acv').slice(1),
  },
  {
    id: 'acpt',
    group: 'truck',
    kind: 'Автоцистерна для питьевой воды',
    code: 'АЦПТ-10',
    badges: ['Термоизоляция 100 мм (пенополиуретан)', 'Утеплённый насосный отсек, подогрев'],
    options: ['Алюминиевые крылья', 'Установка доп. оборудования под ваши задачи'],
    specs: TRUCK_SPECS('1СВН-80АС', '583 л/мин', '10 м³'),
    photo: photosOf('acpt')[0],
    gallery: photosOf('acpt').slice(1),
  },
  ...[
    {
      volume: 24,
      sections: '2',
      shape: 'чемодан',
      photo: 'ppc/4',
      gallery: [],
      withVariants: false,
    },
    { volume: 28, sections: '4', shape: 'круг', gallery: ['ppc/6'], withVariants: false },
    {
      volume: 30,
      sections: '3',
      shape: 'чемодан',
      photo: 'ppc/2',
      gallery: [],
      withVariants: false,
    },
    { volume: 32 },
  ].map((configuration) =>
    trailer({
      family: 'ppc',
      code: 'ППЦ',
      kind: 'Полуприцеп-цистерна для светлых нефтепродуктов',
      photoFamily: 'ppc',
      options: PPC_OPTIONS,
      badges: [DISCOUNT, DOPOG, ARSHIN],
      ...configuration,
    }),
  ),
  ...[
    { volume: 18, axles: '2', shape: 'чемодан', photo: 'ppcn/3', gallery: [] },
    { volume: 24, axles: '2', shape: 'чемодан', photo: 'ppcn/9', gallery: [] },
    { volume: 28, shape: 'круг', photo: 'ppcn/5', gallery: [] },
    { volume: 32, axles: '4', shape: 'круг', photo: 'ppcn/6', gallery: ['ppcn/cover'] },
  ].map((configuration) =>
    trailer({
      family: 'ppcn',
      code: 'ППЦН',
      kind: 'Полуприцеп-цистерна для тёмных нефтепродуктов',
      photoFamily: 'ppcn',
      sections: '1',
      withVariants: false,
      options: PPCN_OPTIONS,
      badges: [DISCOUNT, DOPOG],
      ...configuration,
    }),
  ),
  trailer({
    family: 'ppctv',
    code: 'ППЦТ',
    kind: 'Полуприцеп-цистерна для технической воды',
    volume: 26,
    photoFamily: 'ppctv',
    sections: '1',
    shape: 'чемодан',
    withVariants: false,
    gallery: [],
    options: PPCN_OPTIONS,
    badges: [],
  }),
]

/** Корень файлов: «/» на своём сайте, адрес хранилища при встраивании в Тильду. */
const BASE = import.meta.env.BASE_URL

export const photoUrl = (name) =>
  name.includes('.') ? `${BASE}photos/${name}` : `${BASE}photos/${name}.webp`

/**
 * Три размера одного фото: 640 и 1200 px для небольших экранов, исходная ширина для больших.
 */
export const photoSrcset = (name) => {
  const full = photoUrl(name)
  const width = full.endsWith('/acpt/cover.webp') ? 1536 : 2400
  return `${full.replace('.webp', '-640.webp')} 640w, ${full.replace('.webp', '-1200.webp')} 1200w, ${full} ${width}w`
}

/** Какую ширину займёт фото на странице: подсказка браузеру при выборе размера. */
export const CARD_SIZES = '(min-width: 1200px) 58vw, 100vw'

/** Лёгкое превью для миниатюр: лежит в thumbs рядом с оригиналом. */
export const thumbUrl = (name) => {
  const [id, file] = name.split('/')
  return `${BASE}photos/${id}/thumbs/${file}.webp`
}
