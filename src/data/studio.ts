export interface ComplexOffer {
  id: string;
  code: string;
  title: string;
  zonesText: string;
  zoneIds: string[];
  price: number;
  regularPrice: number;
  duration: string;
  badge?: string;
  featured?: boolean;
  dikidiServiceId?: number;
}

export interface ZoneItem {
  id: string;
  name: string;
  category: 'face-body' | 'bikini' | 'arms-legs';
  price: number;
  duration: string;
  dikidiServiceId?: number;
}

export interface VkServiceCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  priceFrom: string;
  duration: string;
  isDarkGraphic?: boolean;
  dikidiServiceId?: number;
}

export interface BrandElement {
  id: string;
  title: string;
  meaning: string;
  symbol: 'flower' | 'butterfly' | 'heart' | 'laser';
}

export interface PromoItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  actionLabel: string;
  servicePrefill: string;
  dikidiServiceId?: number;
}

export interface ReviewItem {
  id: string;
  author: string;
  source: string;
  rating: number;
  date: string;
  text: string;
  service: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_INFO = {
  brandName: 'вайб',
  fullName: 'Студия лазерной эпиляции «Вайб»',
  slogan: 'все будет гладко',
  city: 'Саратов',
  district: 'Заводской район',
  addressShort: 'пл. им. Орджоникидзе Г. К., 1в',
  addressFull: 'г. Саратов, Заводской район, пл. им. Орджоникидзе Г. К., 1в, 3 этаж',
  phoneDisplay: '+7 (927) 138-76-66',
  phoneHref: 'tel:+79271387666',
  telegramUrl: 'https://t.me/+79271387666',
  whatsappPhone: '79271387666',
  hours: 'Ежедневно, 10:00 – 19:00',
  dikidiUrl: 'https://dikidi.ru/profile/vibe_1977698/#create-record',
  dikidiRecordUrl: 'https://dikidi.ru/record/1977698',
  yandexMapsUrl:
    'https://yandex.ru/maps/?text=%D0%A1%D0%B0%D1%80%D0%B0%D1%82%D0%BE%D0%B2%2C%20%D0%BF%D0%BB%D0%BE%D1%89%D0%B0%D0%B4%D1%8C%20%D0%B8%D0%BC%D0%B5%D0%BD%D0%B8%20%D0%93.%D0%9A.%20%D0%9E%D1%80%D0%B4%D0%B6%D0%BE%D0%BD%D0%B8%D0%BA%D0%B8%D0%B4%D0%B7%D0%B5%2C%201%D0%92',
  twoGisUrl:
    'https://2gis.ru/saratov/search/%D0%92%D0%B0%D0%B9%D0%B1%20%D0%9E%D1%80%D0%B4%D0%B6%D0%BE%D0%BD%D0%B8%D0%BA%D0%B8%D0%B4%D0%B7%D0%B5%201%D0%B2',
  yandexMapEmbedUrl:
    'https://yandex.ru/map-widget/v1/?text=%D0%A1%D0%B0%D1%80%D0%B0%D1%82%D0%BE%D0%B2%2C+%D0%BF%D0%BB%D0%BE%D1%89%D0%B0%D0%B4%D1%8C+%D0%B8%D0%BC%D0%B5%D0%BD%D0%B8+%D0%93.%D0%9A.+%D0%9E%D1%80%D0%B4%D0%B6%D0%BE%D0%BD%D0%B8%D0%BA%D0%B8%D0%B4%D0%B7%D0%B5%2C+1%D0%92&z=16',
};

export function getDikidiProfileUrl(serviceId?: number): string {
  return serviceId
    ? `https://dikidi.ru/profile/vibe_1977698/#create-record-service-${serviceId}`
    : STUDIO_INFO.dikidiUrl;
}

export function getDikidiRecordUrl(serviceId?: number): string {
  return serviceId
    ? `https://dikidi.ru/record/1977698?st_m=2&ss_s=${serviceId}`
    : STUDIO_INFO.dikidiRecordUrl;
}

export const VK_SERVICE_CARDS: VkServiceCard[] = [
  {
    id: 'body-full',
    title: 'Тело полностью',
    subtitle: 'Максимальный уход и гладкость без компромиссов',
    image: './vk-cards/body-full.webp',
    priceFrom: 'от 4 500 ₽',
    duration: '75–90 мин',
  },
  {
    id: 'legs-full',
    title: 'Ноги полностью',
    subtitle: 'Голени и бёдра — бархатная кожа каждый день',
    image: './vk-cards/legs-full.webp',
    priceFrom: '1 800 ₽',
    duration: '30 мин',
    dikidiServiceId: 22930747,
  },
  {
    id: 'bikini-deep',
    title: 'Бикини глубокое',
    subtitle: 'Деликатное охлаждение и бережная работа мастера',
    image: './vk-cards/bikini-deep.webp',
    priceFrom: '1 200 ₽',
    duration: '30 мин',
    dikidiServiceId: 22930761,
  },
  {
    id: 'arms-elbow',
    title: 'Руки до локтя',
    subtitle: 'Лёгкость и комфорт для открытых образов',
    image: './vk-cards/arms-elbow.webp',
    priceFrom: '800 ₽',
    duration: '30 мин',
    isDarkGraphic: true,
    dikidiServiceId: 22930724,
  },
];

export const BRAND_ELEMENTS: BrandElement[] = [
  {
    id: 'flower',
    title: 'Цветок',
    meaning: 'Трёхлепестковый клевер — добрый знак, нежность и безупречная гладкость кожи',
    symbol: 'flower',
  },
  {
    id: 'butterfly',
    title: 'Бабочка',
    meaning: 'Символизирует лёгкость на подъём, свободу от бритвы и одну из деликатных зон ухода',
    symbol: 'butterfly',
  },
  {
    id: 'heart',
    title: 'Сердце',
    meaning: 'Искренняя забота о вашем комфорте, спокойствии и атмосфере без неловкости',
    symbol: 'heart',
  },
  {
    id: 'laser',
    title: 'Луч лазера',
    meaning: 'Плавная геометрия и точный прицельный импульс с заботой о каждом участке кожи',
    symbol: 'laser',
  },
];

export const COMPLEXES: ComplexOffer[] = [
  {
    id: 'complex-s',
    code: 'S',
    title: 'Комплекс S',
    zonesText: 'Подмышки + Голени',
    zoneIds: ['underarms', 'shins'],
    price: 1400,
    regularPrice: 1600,
    duration: '30 мин',
    dikidiServiceId: 22549234,
  },
  {
    id: 'complex-m',
    code: 'M',
    title: 'Комплекс M',
    zonesText: 'Подмышки + Бикини тотал',
    zoneIds: ['underarms', 'bikini-total'],
    price: 1700,
    regularPrice: 2100,
    duration: '30 мин',
    badge: 'Хит',
    dikidiServiceId: 22549251,
  },
  {
    id: 'complex-l',
    code: 'L',
    title: 'Комплекс L',
    zonesText: 'Подмышки + Бикини тотал + Голени',
    zoneIds: ['underarms', 'bikini-total', 'shins'],
    price: 2800,
    regularPrice: 3100,
    duration: '45 мин',
    badge: 'Выбор гостей',
    dikidiServiceId: 22549284,
  },
  {
    id: 'complex-xl',
    code: 'XL',
    title: 'Комплекс XL',
    zonesText: 'Подмышки + Бикини тотал + Ноги полностью',
    zoneIds: ['underarms', 'bikini-total', 'legs-full'],
    price: 3500,
    regularPrice: 3900,
    duration: '60 мин',
    badge: 'Максимум',
    featured: true,
    dikidiServiceId: 22549302,
  },
];

export const ZONE_CATEGORIES: { id: ZoneItem['category']; label: string }[] = [
  { id: 'face-body', label: 'Лицо и тело' },
  { id: 'bikini', label: 'Деликатные зоны' },
  { id: 'arms-legs', label: 'Ноги и руки' },
];

export const SINGLE_ZONES: ZoneItem[] = [
  { id: 'belly-line', name: 'Дорожка на животе', category: 'face-body', price: 200, duration: '20 мин', dikidiServiceId: 22930837 },
  { id: 'face-zone', name: 'Лицо (одна зона)', category: 'face-body', price: 300, duration: '10 мин', dikidiServiceId: 22874660 },
  { id: 'lower-back', name: 'Поясница', category: 'face-body', price: 400, duration: '30 мин', dikidiServiceId: 22930842 },
  { id: 'underarms', name: 'Подмышки', category: 'face-body', price: 600, duration: '20 мин', dikidiServiceId: 22930834 },
  { id: 'glutes', name: 'Ягодицы', category: 'face-body', price: 600, duration: '30 мин', dikidiServiceId: 22930846 },
  { id: 'body-full', name: 'Тело полностью', category: 'face-body', price: 4500, duration: '90 мин' },

  { id: 'bikini-classic', name: 'Бикини классика', category: 'bikini', price: 900, duration: '30 мин', dikidiServiceId: 22930755 },
  { id: 'bikini-deep', name: 'Бикини глубокое', category: 'bikini', price: 1200, duration: '30 мин', dikidiServiceId: 22930761 },
  { id: 'bikini-total', name: 'Бикини тотал', category: 'bikini', price: 1500, duration: '30 мин', dikidiServiceId: 22930770 },

  { id: 'arms-elbow', name: 'Руки до локтя', category: 'arms-legs', price: 800, duration: '30 мин', dikidiServiceId: 22930724 },
  { id: 'shins', name: 'Голени', category: 'arms-legs', price: 1000, duration: '30 мин', dikidiServiceId: 22930737 },
  { id: 'thighs', name: 'Бёдра', category: 'arms-legs', price: 1100, duration: '30 мин', dikidiServiceId: 22930740 },
  { id: 'arms-full', name: 'Руки полностью', category: 'arms-legs', price: 1300, duration: '25 мин', dikidiServiceId: 22930733 },
  { id: 'legs-full', name: 'Ноги полностью', category: 'arms-legs', price: 1800, duration: '30 мин', dikidiServiceId: 22930747 },
];

export const PROMOS: PromoItem[] = [
  {
    id: 'promo-complex',
    tag: 'Выгода до 400 ₽',
    title: 'Готовые комплексы S–XL',
    description: 'Выбирайте сочетание самых нужных зон и экономьте на каждом визите по сравнению с отдельным прайсом.',
    actionLabel: 'Выбрать комплекс',
    servicePrefill: 'Комплекс M (Подмышки + Бикини тотал)',
    dikidiServiceId: 22549251,
  },
  {
    id: 'promo-subscription',
    tag: 'Курсовой уход',
    title: 'Абонемент на 5, 8 или 10 визитов',
    description: 'Фирменный абонемент фиксирует стоимость курса и помогает не пропускать график процедур.',
    actionLabel: 'Оформить абонемент',
    servicePrefill: 'Абонемент на курс процедур',
  },
  {
    id: 'promo-first',
    tag: 'Первый визит',
    title: 'Консультация и тест-вспышка',
    description: 'Подберём комфортную мощность под ваш фототип кожи и ответим на все вопросы перед началом курса.',
    actionLabel: 'Записаться на визит',
    servicePrefill: 'Первичный визит и консультация',
  },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Подготовка и консультация',
    text: 'Знакомимся, оцениваем фототип кожи и густоту волос, наносим прозрачный охлаждающий гель и надеваем защитные очки.',
  },
  {
    num: '02',
    title: 'Деликатный импульс',
    text: 'Мощная контактная система охлаждения снижает чувствительность — вы ощущаете лишь мягкое тепло и лёгкое покалывание.',
  },
  {
    num: '03',
    title: 'Заботливое завершение',
    text: 'Убираем остатки геля и наносим успокаивающий крем с пантенолом. Никакого раздражения после сеанса.',
  },
  {
    num: '04',
    title: 'Накопительная гладкость',
    text: 'Через 10–14 дней волоски мягко выпадают сами, а интервал между визитами составляет комфортные 4–6 недель.',
  },
];

export const PREP_TIPS = {
  before: [
    'За 12–24 часа до визита аккуратно сбрейте волосы в зоне эпиляции станком (без воска и шугаринга за 3–4 недели).',
    'В день процедуры не наносите на кожу масла, автозагар и плотные жирные кремы.',
    'За 5–7 дней до сеанса избегайте активного загара на солнце и в солярии.',
    'Перед процедурой очистите кожу — на ней не должно быть дезодоранта или тональных средств.',
  ],
  after: [
    'В первые 24–48 часов избегайте горячей ванны, бани, сауны и интенсивного спорта.',
    'Используйте мягкое увлажняющее средство с пантенолом при необходимости.',
    'Не выдёргивайте отрастающие волоски пинцетом или эпилятором между визитами — разрешена только бритва.',
    'На открытые участки кожи наносите SPF 30–50 при выходе на активное солнце в течение недели.',
  ],
};

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Алина К.',
    source: '2ГИС · Саратов',
    rating: 5,
    date: 'Недавно',
    service: 'Комплекс M',
    text: 'Очень уютная и светлая студия на Орджоникидзе. Мастер всё подробно объяснила перед первой процедурой, по ощущениям максимально комфортно, никакого дискомфорта.',
  },
  {
    id: 'rev-2',
    author: 'Мария Д.',
    source: 'Яндекс Карты',
    rating: 5,
    date: 'Постоянный гость',
    service: 'Комплекс L + абонемент',
    text: 'Взяла абонемент после второго визита — уже после первых сеансов заметила, как сильно замедлился рост волос. Удобно записываться онлайн через DIKIDI, всегда всё вовремя.',
  },
  {
    id: 'rev-3',
    author: 'Екатерина С.',
    source: 'DIKIDI',
    rating: 5,
    date: 'Подтверждённый визит',
    service: 'Ноги полностью',
    text: 'Чисто, стерильно, приятный эстетичный интерьер и очень деликатное отношение. Действительно оправдывает слоган «все будет гладко». Рекомендую!',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Больно ли делать лазерную эпиляцию в «Вайб»?',
    answer:
      'Нет, процедура проходит комфортно благодаря встроенному охлаждению манипулы и индивидуальному подбору параметров. Большинство гостей ощущают лишь мягкое тепло и лёгкое пощипывание.',
  },
  {
    id: 'faq-2',
    question: 'Сколько процедур нужно для устойчивой гладкости?',
    answer:
      'В среднем полный курс составляет 6–10 процедур с интервалом 4–6 недель. Первое заметное сокращение роста волос видно уже через 2–3 недели после стартового визита.',
  },
  {
    id: 'faq-3',
    question: 'Как правильно подготовиться к первому визиту?',
    answer:
      'За 3–4 недели до процедуры откажитесь от шугаринга, воска и эпилятора. За 12–24 часа до прихода в студию аккуратно побрейте нужные зоны бритвой и не наносите масла или кремы.',
  },
  {
    id: 'faq-4',
    question: 'Где вы находитесь в Саратове и как записаться?',
    answer:
      'Мы находимся в Заводском районе Саратова: площадь им. Орджоникидзе Г. К., 1в, 3 этаж. Записаться можно круглосуточно онлайн через DIKIDI по кнопке на сайте или по телефону +7 (927) 138-76-66.',
  },
  {
    id: 'faq-5',
    question: 'Как работает абонемент на процедуры?',
    answer:
      'Вы выбираете удобный комплекс или зону на курс из 5, 8 или 10 визитов. На каждом посещении мы отмечаем пройденный сеанс в вашем фирменном абонементе, а цена фиксируется на весь курс.',
  },
  {
    id: 'faq-6',
    question: 'Какие есть ограничения и противопоказания?',
    answer:
      'Стандартные ограничения: беременность и период лактации, свежий интенсивный загар, повреждения кожи в зоне обработки, онкологические и острые дерматологические заболевания. На консультации мастер обязательно уточнит все детали.',
  },
];
