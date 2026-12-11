/**
 * LIFTLAB — Product catalog, bundle, price list, and initial reviews data.
 */

const PRODUCTS = [
  {
    id: 'whey-protein-80',
    name: 'Whey Protein Concentrate 80%',
    subtitle: '1 000 г • Шоколад',
    shortName: 'Whey Protein 80%',
    weightOrSpec: '1 000 г',
    defaultVariant: 'Шоколад',
    variantLabel: 'Оберіть смак',
    variants: ['Шоколад', 'Ваніль', 'Солона карамель', 'Подвійний еспресо'],
    price: 1290,
    badge: 'ХІТ',
    category: 'Спортпіт',
    goals: ['Маса', 'Рельєф'],
    image: 'assets/images/whey-protein.jpg',
    description:
      'Ультрафільтрований концентрат сироваткового білка з високим вмістом BCAA (5,6 г на порцію) та мінімальною кількістю цукру. Швидко засвоюється після тренування та ідеально розмішується без грудочок.',
    specsTitle: 'Харчова цінність (БЖВ)',
    specs: [
      { label: 'Порція', value: '30 г (1 мірна ложка)' },
      { label: 'Порцій в упаковці', value: '33' },
      { label: 'Енергетична цінність', value: '118 ккал' },
      { label: 'Білки', value: '24,0 г (80%)' },
      { label: 'Жири', value: '1,6 г' },
      { label: 'Вуглеводи', value: '1,9 г (цукор 1,2 г)' },
      { label: 'BCAA + L-глютамін', value: '5,6 г + 4,2 г' }
    ]
  },
  {
    id: 'creatine-monohydrate',
    name: 'Creatine Monohydrate Micronized',
    subtitle: '300 г • Без смаку',
    shortName: 'Creatine Monohydrate',
    weightOrSpec: '300 г',
    defaultVariant: 'Без смаку',
    variantLabel: 'Оберіть смак',
    variants: ['Без смаку', 'Лимон-лайм', 'Ягідний мікс'],
    price: 650,
    badge: 'ТОП',
    category: 'Спортпіт',
    goals: ['Сила', 'Маса'],
    image: 'assets/images/creatine.jpg',
    description:
      'Мікронізований креатин моногідрат ступеня очищення 200 mesh для максимальної розчинності та біодоступності. Збільшує вибухову силу, робочу вагу у базових вправах та прискорює відновлення АТФ.',
    specsTitle: 'Склад та харчова цінність',
    specs: [
      { label: 'Порція', value: '5 г (1 чайна ложка)' },
      { label: 'Порцій в упаковці', value: '60' },
      { label: 'Креатин моногідрат', value: '5 000 мг (100% чистий)' },
      { label: 'Калорійність / БЖВ', value: '0 ккал / 0 г / 0 г / 0 г' },
      { label: 'Дисперсність', value: '200 mesh (мікронізований)' },
      { label: 'Рекомендація прийому', value: '5 г щодня після тренування' }
    ]
  },
  {
    id: 'pre-workout-complex',
    name: 'Pre-Workout Energy Complex',
    subtitle: '250 г • Цитрус / Енергія',
    shortName: 'Pre-Workout Complex',
    weightOrSpec: '250 г',
    defaultVariant: 'Тропічний пунш',
    variantLabel: 'Оберіть смак',
    variants: ['Тропічний пунш', 'Зелене яблуко', 'Блакитна малина'],
    price: 780,
    badge: null,
    category: 'Спортпіт',
    goals: ['Сила'],
    image: 'assets/images/preworkout.jpg',
    description:
      'Концентрований передтренувальний комплекс для граничного фокусу, потужного пампінгу та витривалості на важких підходах без різкого енергетичного спаду після залу.',
    specsTitle: 'Активна матриця на порцію (10 г)',
    specs: [
      { label: 'Порцій в упаковці', value: '25' },
      { label: 'L-Цитрулін малат (2:1)', value: '4 000 мг' },
      { label: 'Бета-аланін', value: '2 500 мг' },
      { label: 'Аргінін AKG', value: '1 500 мг' },
      { label: 'Безводний кофеїн', value: '200 мг' },
      { label: 'L-Тирозин + віт. B6/B12', value: '500 мг + 100% ДН' },
      { label: 'Білки / Жири / Вуглеводи', value: '0 г / 0 г / 0,4 г' }
    ]
  },
  {
    id: 'lifting-straps-pro',
    name: 'Тягові лямки Pro з неопреновою подушкою',
    subtitle: 'Пара • Підсилений шов',
    shortName: 'Тягові лямки Pro',
    weightOrSpec: 'Пара (58 см)',
    defaultVariant: 'Стандарт (58 см)',
    variantLabel: 'Оберіть розмір',
    variants: ['Стандарт (58 см)', 'Подовжені (65 см)'],
    price: 420,
    badge: null,
    category: 'Інвентар',
    goals: ['Сила', 'Маса'],
    image: 'assets/images/lifting-straps.jpg',
    description:
      'Надійні бавовняні лямки для станової тяги, тяги штанги у нахилі та підтягувань з додатковою вагою. М’яка неопренова вставка захищає зап’ястя від натирання при максимальних навантаженнях.',
    specsTitle: 'Технічні характеристики',
    specs: [
      { label: 'Матеріал стрічки', value: 'Щільна 100% бавовна (Heavy Duty)' },
      { label: 'Подушка зап’ястя', value: 'Неопрен 5 мм' },
      { label: 'Ширина стрічки', value: '38 мм' },
      { label: 'Довжина', value: '58 см або 65 см' },
      { label: 'Макс. робоче навантаження', value: 'До 320 кг' },
      { label: 'Комплектація', value: '2 шт. (пара)' }
    ]
  },
  {
    id: 'leather-belt-10mm',
    name: 'Атлетичний пояс шкіряний (10 мм)',
    subtitle: 'Натуральна шкіра • Подвійна пряжка',
    shortName: 'Атлетичний пояс 10 мм',
    weightOrSpec: 'Товщина 10 мм',
    defaultVariant: 'M (75–92 см)',
    variantLabel: 'Оберіть розмір (обхват талії)',
    variants: ['S (65–80 см)', 'M (75–92 см)', 'L (88–105 см)', 'XL (100–118 см)'],
    price: 1450,
    badge: null,
    category: 'Інвентар',
    goals: ['Сила'],
    image: 'assets/images/leather-belt.jpg',
    description:
      'Професійний силовий пояс із багатошарової натуральної шкіри товщиною 10 мм. Жорстко фіксує поперек та створює надійний внутрішньочеревний тиск під час присідань і станової тяги.',
    specsTitle: 'Технічні характеристики',
    specs: [
      { label: 'Матеріал', value: '100% натуральна ремінна шкіра' },
      { label: 'Товщина', value: '10 мм' },
      { label: 'Ширина по всій довжині', value: '10 см (стандарт IPF)' },
      { label: 'Фіксація', value: 'Литий сталевий замок (2 зубці)' },
      { label: 'Прошивка', value: 'Посилена нейлонова нитка' },
      { label: 'Призначення', value: 'Присідання, тяга, жим стоячи' }
    ]
  },
  {
    id: 'shaker-700ml',
    name: 'Шейкер спортивний з металевою кулькою',
    subtitle: '700 мл • BPA-Free',
    shortName: 'Шейкер LIFTLAB 700 мл',
    weightOrSpec: '700 мл',
    defaultVariant: 'Графіт / Lime',
    variantLabel: 'Оберіть колір',
    variants: ['Графіт / Lime', 'Матовий чорний'],
    price: 260,
    badge: null,
    category: 'Інвентар',
    goals: ['Маса', 'Рельєф', 'Сила'],
    image: 'assets/images/shaker.jpg',
    description:
      'Герметичний спортивний шейкер об’ємом 700 мл із пружинним вінчиком з нержавіючої сталі. Не протікає у спортивній сумці, легко миється та не вбирає сторонні запахи.',
    specsTitle: 'Технічні характеристики',
    specs: [
      { label: 'Робочий об’єм', value: '700 мл (шкала в мл та oz)' },
      { label: 'Матеріал корпусу', value: 'Харчовий пластик PP (BPA-Free)' },
      { label: 'Змішувач', value: 'Кулька-вінчик з нерж. сталі AISI 304' },
      { label: 'Кришка', value: 'Гвинтова + герметичний кліп-клапан' },
      { label: 'Петля для перенесення', value: 'Інтегрована в кришку' },
      { label: 'Догляд', value: 'Підходить для посудомийної машини' }
    ]
  }
];

const FEATURED_BUNDLE = {
  id: 'bundle-mass-base',
  name: 'Набір «База для маси»',
  subtitle: 'Whey 1 кг + Creatine 300 г + Шейкер 700 мл',
  defaultVariant: 'Шоколад + Без смаку',
  price: 1990,
  oldPrice: 2200,
  category: 'Готовий набір',
  goals: ['Маса', 'Сила'],
  image: 'assets/images/whey-protein.jpg',
  itemsIncluded: [
    'Whey Protein Concentrate 80% (1 000 г)',
    'Creatine Monohydrate Micronized (300 г)',
    'Шейкер LIFTLAB з металевою кулькою (700 мл)'
  ]
};

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Максим, 19 років',
    city: 'Львів • Сихів',
    tag: 'Набір «База для маси»',
    rating: 5,
    date: '14.11.2026',
    text: 'Взяв сет «База для маси» прямо в точці на Науковій. Whey зі смаком шоколаду заходить без жодних грудочок, креатин робочий — за місяць додав +10 кг у жимі й присяді. Економія 210 грн на старті — супер!'
  },
  {
    id: 'rev-2',
    author: 'Олена, 25 років',
    city: 'Львів • Центр',
    tag: 'Whey Protein Concentrate 80%',
    rating: 5,
    date: '29.11.2026',
    text: 'Дуже приємний насичений смак шоколаду без хімічного присмаку. Замовила в обід на сайті, а ввечері вже забрала зі зручним шейкером. Підтримка в Telegram допомогла підібрати норму білка під сушку.'
  },
  {
    id: 'rev-3',
    author: 'Тарас, 32 роки',
    city: 'Львів • Франківський р-н',
    tag: 'Пояс 10 мм + Тягові лямки Pro',
    rating: 5,
    date: '05.12.2026',
    text: 'Шкіряний пояс на 10 мм тримає поперек як бетон, пряжка масивна, жодного люфту. Лямки з неопреном не ріжуть кисть на тязі 180+ кг. Реально відчувається якісний підбір інвентаря.'
  }
];
