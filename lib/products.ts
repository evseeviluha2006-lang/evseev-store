// Единый источник правды по товарам.
// Используется и витриной, и корзиной, и серверным расчётом цены в /api/create-payment.
// Цена хранится числом (в рублях), форматируется только на выводе.

export type Product = {
  id: string;
  name: string;
  price: number;
  images: string[];
  description: string;
  sizes: string[];
  collection: string;
  /** Материал для блока характеристик на карточке товара */
  material?: string;
  hasSizeGuide?: boolean;
  isPreorder?: boolean;
  preorderDate?: string;
  /** Ограниченный дроп */
  limitedDrop?: boolean;
  /** Товар-сюрприз: покупатель не выбирает конкретный вариант */
  isMystery?: boolean;
  /** Товар распродан / недоступен для покупки */
  soldOut?: boolean;
  /** Скрыть из общего каталога, но оставить карточку и покупку доступными */
  hidden?: boolean;
  /** Максимум штук в заказе (для уникальных вещей — 1) */
  maxQuantity?: number;
  /** Заметка о коллекционном статусе вещи */
  collectorNote?: string;
  /** Ручная категория для составных образов */
  category?: ProductCategory;
};

export type CartLine = {
  id: string;
  size: string;
  quantity: number;
};

/** Товары, которые дают скидку 15% при покупке полным комплектом */
export const BUNDLE_IDS = ["school-jeans", "sex-shirt", "el-shirt"] as const;
export const BUNDLE_DISCOUNT = 0.15;

export const MAX_QUANTITY = 10;

/** Уникальные вещи нельзя положить в корзину больше одной штуки */
export function getMaxQuantity(product: Product | undefined): number {
  return product?.maxQuantity ?? MAX_QUANTITY;
}

const PROTEST_COLLECTOR_NOTE =
  "Это изделие создано исключительно для коллекционирования и не предназначено для эксплуатации. Мы не гарантируем надёжность и качество изделия. Каждое изделие изготовлено исключительно в единственном экземпляре.";

export const products: Product[] = [
  {
    id: "burgenzipper",
    name: "BURGENZIPPER",
    price: 6490,
    images: [
      "/burgenzipper-front.jpg",
      "/burgenzipper-back.jpg",
      "/burgenzipper-open.jpg",
      "/burgenzipper-detail.jpg",
      "/burgenzipper-5.jpg",
    ],
    description:
      "Зип-худи из плотного футера. Свободный крой, капюшон с регулировкой, металлический зип.",
    material: "ФУТЕР 2 НИТКА С НАЧЁСОМ",
    sizes: ["L"],
    collection: "archive",
  },
  {
    id: "school-jeans",
    name: "SCHOOL JEANS",
    price: 5990,
    images: ["/school_jeans_front.jpg", "/school_jeans_back.jpg"],
    description:
      "Джинсы, созданные специально к началу учебного года. Плотный деним, прямой крой, идеальная посадка.",
    sizes: ["S", "M", "L", "XL"],
    collection: "school",
    hasSizeGuide: true,
  },
  {
    id: "sex-shirt",
    name: "SEX Shirt // BLACK",
    price: 3500,
    images: ["/sex_shirt.jpg"],
    description:
      "Эксклюзивная майка. Доступна только при заказе комплектом с School Jeans.",
    sizes: ["S", "M", "L", "XL"],
    collection: "school",
  },
  {
    id: "el-shirt",
    name: "LOG SHIRT // BLACK",
    price: 3500,
    images: ["/el_shirt.jpg"],
    description:
      "Футболка с логотипом. Доступна только в комплекте с джинсами SCHOOL JEANS.",
    sizes: ["S", "M", "L", "XL"],
    collection: "school",
    hidden: true,
  },
  {
    id: "hat-sex",
    name: "HAT - SEX",
    price: 750,
    images: ["/hat_front.jpg", "/hat_glav.jpg"],
    description: "Очень теплая шапка. Плотная вязка, не продувает.",
    sizes: ["S", "M"],
    collection: "accessories",
    hasSizeGuide: true,
    soldOut: true,
  },
  {
    id: "hat-sex-red",
    name: "HAT - SEX // RED",
    price: 1500,
    images: ["/hat-sex-red.jpg"],
    description: "Шапка SEX в красной расцветке. Ручное производство.",
    material: "РУЧНОЕ ПРОИЗВОДСТВО",
    sizes: ["ONE SIZE"],
    collection: "accessories",
  },
  {
    id: "distress-wallet",
    name: "DISTRESS WALLET // ARCHIVE",
    price: 750,
    images: [
      "/wallet-distress-1.jpg",
      "/wallet-distress-2.jpg",
      "/wallet-distress-3.jpg",
      "/wallet-distress-4.jpg",
    ],
    description: "Архивный дистресс кошелек из производственного хлопка.",
    material: "ПРОИЗВОДСТВЕННЫЙ ХЛОПОК",
    sizes: ["ONE SIZE"],
    collection: "accessories",
    limitedDrop: true,
  },
  {
    id: "random-keychain",
    name: "RANDOM KEY HOLDER",
    price: 1490,
    images: [
      "/keychain-random-1.jpg",
      "/keychain-random-2.jpg",
      "/keychain-random-3.jpg",
      "/keychain-random-4.jpg",
      "/keychain-random-5.jpg",
      "/keychain-random-6.jpg",
      "/keychain-random-7.jpg",
      "/keychain-random-8.jpg",
    ],
    description:
      "Ключница-сюрприз: вы получаете одну случайную ключницу из дропа. Конкретный дизайн заранее неизвестен и выбрать его нельзя. Крепление на стену с помощью двустороннего скотча — скотч уже идёт в комплекте, сверлить стену не нужно.",
    material: "ДЕРЕВО / МЕТАЛЛ",
    sizes: [],
    collection: "keychains",
    isMystery: true,
  },
  {
    id: "hoodie-tvar",
    name: "TVAR HOODIE // BLACK",
    price: 5500,
    images: ["/tvar-front.jpg", "/tvar-glav.jpg"],
    description:
      "Новый худи из коллекции TVAR. Плотный хлопок, агрессивный крой.",
    sizes: ["S", "M", "L", "XL"],
    collection: "tvar",
  },
  {
    id: "vlad-tee",
    name: "VLAD DROBYSHEV // TEE",
    price: 4500,
    images: ["/vlad-tee-front.jpg", "/vlad-tee-full1.jpg", "/vlad-tee-full2.jpg"],
    description:
      "Футболка из коллекции, посвященной Владу. Уникальный крой и принт.",
    sizes: ["S", "M", "L", "XL"],
    collection: "vlad",
  },
  {
    id: "vlad-ls",
    name: "VLAD DROBYSHEV // LONGSLEEVE",
    price: 5900,
    images: ["/vlad-ls-front.jpg", "/vlad-ls-full.jpg", "/vlad-ls-full1.jpg"],
    description: "Лонгслив с агрессивным дизайном. Плотный хлопок.",
    sizes: ["S", "M", "L", "XL"],
    collection: "vlad",
  },
  {
    id: "vlad-cape",
    name: "VLAD DROBYSHEV // CAPE",
    price: 7500,
    images: [
      "/vlad-cape-front.jpg",
      "/vlad-cape-full.jpg",
      "/vlad-cape-full1.jpg",
      "/vlad-cape-full2.jpg",
    ],
    description:
      "Накидка для завершения образа из коллекции ВЛАД ДРОБЫШЕВ.",
    sizes: ["S", "M", "L", "XL"],
    collection: "vlad",
  },
  {
    id: "hat-test-2",
    name: "ШАПКА ТЕСТ-2 // GREY",
    price: 2000,
    images: [
      "/test-front.jpg",
      "/test-full.jpg",
      "/test-full1.jpg",
      "/test-full2.jpg",
      "/test-full3.jpg",
    ],
    description:
      "Материал: 100% хлопок. Принт 'ТЕСТ-2'. Размер универсальный.",
    sizes: ["ONE SIZE"],
    collection: "test",
  },
  {
    id: "hoodie-spasibo",
    name: "ХУДИ СПАСИБО // BLACK",
    price: 5000,
    images: ["/hodie-thanks.jpg"],
    description:
      "Довольно давняя работа. Сделал базовый худак для повседневной носки.",
    sizes: ["L"],
    collection: "archive",
  },
  {
    id: "fuck-its-evs-top",
    name: "FUCK IT'S EVS // TOP",
    price: 3500,
    images: ["/product2.jpg"],
    description: "Укороченный топ с агрессивным принтом. Плотный хлопок.",
    sizes: ["S", "M", "L", "XL"],
    collection: "18plus",
  },
  {
    id: "18-plus-w-evs-top",
    name: "18+ W EVS // TOP",
    price: 3500,
    images: ["/18+w-front.jpg", "/18+w-full1.jpg", "/18+w-full2.jpg"],
    description: "Белый топ с красным трафаретным принтом. Оверсайз крой.",
    sizes: ["S", "M", "L", "XL"],
    collection: "18plus",
  },
  {
    id: "18-plus-evs-top",
    name: "18+ EVS // TOP",
    price: 3500,
    images: ["/18+-front.jpg", "/18+-full1.jpg", "/18+-full2.jpg", "/18+-full3.jpg"],
    description: "Черный топ с оранжевым принтом. Укороченная длина.",
    sizes: ["S", "M", "L", "XL"],
    collection: "18plus",
  },
  {
    id: "distressed-pants",
    name: "DISTRESSED PANTS",
    price: 7990,
    images: [
      "/dipa-front.jpg",
      "/dipa-back.jpg",
      "/dipa-full.jpg",
      "/dipa-full2.jpg",
      "/dipa-glav.jpg",
    ],
    description: "Джинсы с эффектом дистресс из коллекции DIPA.",
    sizes: ["S", "M", "L", "XL"],
    collection: "dipa",
    hasSizeGuide: true,
  },
  {
    id: "radioevs-shirt",
    name: "RADIOEVS SHIRT // INSPIRED BY RADIOHEAD",
    price: 5990,
    images: [
      "/radioevs-shirt-front.jpg",
      "/radioevs-shirt-full.jpg",
      "/radioevs-shirt-full2.jpg",
      "/radioevs-shirt-full3.jpg",
      "/radioevs-shirt-full4.jpg",
      "/radioevs-shirt-full5.jpg",
    ],
    description: "Футболка, созданная по вдохновению группой Radiohead.",
    sizes: ["S", "M", "L", "XL"],
    collection: "radioevs",
  },
  {
    id: "krest-jacket",
    name: "KREST JACKET // CRUSADER",
    price: 18990,
    images: [
      "/krest-jacket-front.jpg",
      "/krest-jacket-double.jpg",
      "/krest-jacket-full.jpg",
    ],
    description:
      "Куртка выполнена по технике сшивания множества маленьких кусочков ткани.",
    sizes: ["S", "M", "L", "XL"],
    collection: "archive",
  },
  {
    id: "psyho-jacket",
    name: "PSYHO JACKET // SLIM FIT",
    price: 14990,
    images: ["/psyho-jacket-front.jpg", "/psyho-jacket-full.jpg"],
    description: "Эта куртка выполнена в слим фит.",
    sizes: ["S", "M", "L", "XL"],
    collection: "archive",
  },
  {
    id: "capsule-hat-01",
    name: "CAPSULE HAT // WHITE",
    price: 1500,
    images: ["/capsule/hat-white.jpg"],
    description: "Белая шапка из капсульного дропа. Предзаказ: отшиваем после набора 10 заказов на этот цвет. Закрытие предзаказа 12.12.2026.",
    sizes: ["ONE SIZE"],
    collection: "capsule",
    isPreorder: true,
    preorderDate: "после 12.12.2026",
  },
  {
    id: "capsule-hat-02",
    name: "CAPSULE HAT // BLACK",
    price: 1500,
    images: ["/capsule/hat-black.jpg"],
    description: "Черная шапка из капсульного дропа. Предзаказ: отшиваем после набора 10 заказов на этот цвет. Закрытие предзаказа 12.12.2026.",
    sizes: ["ONE SIZE"],
    collection: "capsule",
    isPreorder: true,
    preorderDate: "после 12.12.2026",
  },
  {
    id: "capsule-tee-white",
    name: "CAPSULE TEE // WHITE",
    price: 2490,
    images: ["/capsule/tee-white-1.jpg", "/capsule/tee-white-2.jpg"],
    description: "Белая футболка из капсульного дропа по предзаказу. Закрытие предзаказа 12.12.2026.",
    sizes: ["S", "M", "L", "XL"],
    collection: "capsule",
    isPreorder: true,
    preorderDate: "после 12.12.2026",
  },
  {
    id: "capsule-tee-black",
    name: "CAPSULE TEE // BLACK",
    price: 2490,
    images: ["/capsule/tee-black-1.jpg", "/capsule/tee-black-2.jpg"],
    description: "Черная футболка из капсульного дропа по предзаказу. Закрытие предзаказа 12.12.2026.",
    sizes: ["S", "M", "L", "XL"],
    collection: "capsule",
    isPreorder: true,
    preorderDate: "после 12.12.2026",
  },
  {
    id: "capsule-tee-sex-white",
    name: "CAPSULE TEE SEX // WHITE",
    price: 2490,
    images: ["/capsule/tee-sex-white.jpg"],
    description: "Футболка SEX (белая) из капсульного дропа по предзаказу. Закрытие предзаказа 12.12.2026.",
    sizes: ["S", "M", "L", "XL"],
    collection: "capsule",
    isPreorder: true,
    preorderDate: "после 12.12.2026",
  },
  {
    id: "capsule-tee-sex-black",
    name: "CAPSULE TEE SEX // BLACK",
    price: 2490,
    images: ["/capsule/tee-sex-black.jpg"],
    description: "Футболка SEX (черная) из капсульного дропа по предзаказу. Закрытие предзаказа 12.12.2026.",
    sizes: ["S", "M", "L", "XL"],
    collection: "capsule",
    isPreorder: true,
    preorderDate: "после 12.12.2026",
  },
  {
    id: "protest-apocalypse",
    name: "APOCALYPSE",
    price: 17420,
    images: ["/collections/protest/apocalypse-1.webp", "/collections/protest/apocalypse-2.webp"],
    description:
      "Цельный образ: переконструированный поварской китель с гвоздями на спине и высоким воротом, а также деконструированные шорты анатомической посадки. Материал — производственный хлопок.",
    material: "ПРОИЗВОДСТВЕННЫЙ ХЛОПОК",
    sizes: [],
    collection: "couture",
    category: "outerwear",
    limitedDrop: true,
    maxQuantity: 1,
    collectorNote: PROTEST_COLLECTOR_NOTE,
  },
  {
    id: "protest-confusion",
    name: "CONFUSION",
    price: 22120,
    images: ["/collections/protest/confusion-1.webp", "/collections/protest/confusion-2.webp"],
    description:
      "Цельный образ: футболка из мягкой кулирки плотностью 220 г/м², вываренная в чайном растворе на протяжении трёх месяцев. Из-за неравномерного окраса и плесневения чайных молекул цвет получился уникальным. Штаны прямого фасона из двух материалов — производственного хлопка и лёгкого брезента.",
    material: "КУЛИРКА 220 Г/М² / ХЛОПОК / ЛЁГКИЙ БРЕЗЕНТ",
    sizes: [],
    collection: "couture",
    category: "tops",
    limitedDrop: true,
    maxQuantity: 1,
    collectorNote: PROTEST_COLLECTOR_NOTE,
  },
  {
    id: "protest-stealth",
    name: "STEALTH",
    price: 33770,
    images: ["/collections/protest/stealth-1.webp", "/collections/protest/stealth-2.webp"],
    description:
      "Цельный образ: майка из мягкой кулирки 220 г/м², вываренная в чае вместе с предыдущей майкой, но с изначально зелёным оттенком. Камуфляжный комбинезон 1989 года с завода по строительству мостов и дорог города Капшагай, фасон переработан.",
    material: "КУЛИРКА 220 Г/М² / КОМБИНЕЗОН 1989",
    sizes: [],
    collection: "couture",
    category: "outerwear",
    limitedDrop: true,
    maxQuantity: 1,
    collectorNote: PROTEST_COLLECTOR_NOTE,
  },
  {
    id: "protest-kiray",
    name: "KIRAY",
    price: 111111,
    images: ["/collections/protest/kiray-1.webp", "/collections/protest/kiray-2.webp"],
    description: "???",
    material: "НЕ УКАЗАН",
    sizes: [],
    collection: "couture",
    category: "outerwear",
    limitedDrop: true,
    maxQuantity: 1,
    collectorNote: PROTEST_COLLECTOR_NOTE,
  },
  {
    id: "protest-pieces-of-trash",
    name: "PIECES OF TRASH",
    price: 20110,
    images: ["/collections/protest/pieces-of-trash-cover.webp", "/collections/protest/pieces-of-trash-1.webp"],
    description:
      "Цельный образ: куртка, сшитая из разных кусков плотного белого хлопка в единое полотно. Окрашена естественным образом — подвешена на тонкой нити на высоте 20 метров над уровнем земли, сверху посыпана порошковой чёрной краской, а капли дождя завершили окрашивание. Джинсы классического прямого фасона — в честь протеста, как и сама куртка.",
    material: "ПЛОТНЫЙ БЕЛЫЙ ХЛОПОК / ДЕНИМ",
    sizes: [],
    collection: "couture",
    category: "outerwear",
    limitedDrop: true,
    maxQuantity: 1,
    collectorNote: PROTEST_COLLECTOR_NOTE,
  },
  {
    id: "protest-ideal",
    name: "IDEAL",
    price: 22111,
    images: ["/collections/protest/ideal-1.webp", "/collections/protest/ideal-2.webp"],
    description:
      "Цельный образ: плащ из мягкой натуральной хлопковой ткани советских времён, приятной к телу. Джинсы под плащом — из плотной белой саржи, полностью по деконструктивным лекалам, окрашены методом шелкографии производственным чёрным матовым акрилом, с расклешением от колена.",
    material: "СОВЕТСКИЙ ХЛОПОК / ПЛОТНАЯ БЕЛАЯ САРЖА",
    sizes: [],
    collection: "couture",
    category: "outerwear",
    limitedDrop: true,
    maxQuantity: 1,
    collectorNote: PROTEST_COLLECTOR_NOTE,
  },
  {
    id: "protest-voltage",
    name: "VOLTAGE",
    price: 15120,
    images: ["/collections/protest/voltage-1.webp", "/collections/protest/voltage-2.webp"],
    description:
      "Цельный образ: слим-фит куртка из плотного чёрного денима 320 г/м², на подкладке — производственный белый натуральный хлопок. Анатомическая куртка, изначально разработанная для выступлений по игре на пианино. Джинсы-клёш с деконструктивным лекалом и швами в форме креста на передней части, материал — плотный деним 300 г/м².",
    material: "ДЕНИМ 320 Г/М² / ХЛОПОК / ДЕНИМ 300 Г/М²",
    sizes: [],
    collection: "couture",
    category: "outerwear",
    limitedDrop: true,
    maxQuantity: 1,
    collectorNote: PROTEST_COLLECTOR_NOTE,
  },
  {
    id: "protest-perversion",
    name: "PERVERSION",
    price: 32700,
    images: ["/collections/protest/perversion-1.webp", "/collections/protest/perversion-2.webp"],
    description:
      "Цельный образ на повседневную основу. Большой капюшон с множеством вариаций носки. Укороченная линия талии — ровно по бёдрам. Завязки на рукавах для укорачивания или поддержки. Огромное полотно ткани в нижней части изделия — для множества вариаций носки и изменения фасона без каких-либо усилий.",
    material: "НЕ УКАЗАН",
    sizes: [],
    collection: "couture",
    category: "outerwear",
    limitedDrop: true,
    maxQuantity: 1,
    collectorNote: PROTEST_COLLECTOR_NOTE,
  },
  {
    id: "potrad",
    name: "POTRAD",
    price: 7117,
    images: ["/potrad-1.jpg", "/potrad-2.jpg", "/potrad-3.jpg"],
    description: "Топ в форме креста.",
    sizes: ["ONE SIZE"],
    collection: "couture",
    category: "tops",
    limitedDrop: true,
    maxQuantity: 1,
  },
  {
    id: "trahs",
    name: "TRAHS",
    price: 12110,
    images: ["/trahs-1.jpg", "/trahs-2.jpg"],
    description: "Деконструктивная зип-куртка, собранная из остатков мусора. Подходит для повседневной носки.",
    sizes: ["ONE SIZE"],
    collection: "couture",
    category: "outerwear",
    limitedDrop: true,
    maxQuantity: 1,
  },
  {
    id: "eimoom",
    name: "EIMOOM",
    price: 20990,
    images: ["/eimoom-1.jpg", "/eimoom-2.jpg", "/eimoom-3.jpg"],
    description: "Цельный костюм, состоящий из топа и юбки. Производственный хлопок, неокрашенный.",
    sizes: ["ONE SIZE"],
    collection: "couture",
    limitedDrop: true,
    maxQuantity: 1,
  }
];

/** Старые id товаров, которые могли остаться в корзинах пользователей. */
const LEGACY_IDS: Record<string, string> = {
  burgziper: "burgenzipper",
};

export function getProduct(id: string): Product | undefined {
  const normalized = LEGACY_IDS[id] ?? id;
  return products.find((product) => product.id === normalized);
}

/** Детерминированное форматирование цены (одинаково на сервере и клиенте) */
export function formatPrice(value: number): string {
  const rounded = Math.round(value);
  return `${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0")} ₽`;
}

export type ProductCategory = "tops" | "bottoms" | "outerwear" | "accessories" | "keychains";

export const productCategories: { id: ProductCategory | "all"; label: string }[] = [
  { id: "all", label: "ВСЁ" },
  { id: "tops", label: "ВЕРХ" },
  { id: "bottoms", label: "НИЗ" },
  { id: "outerwear", label: "ВЕРХНЯЯ ОДЕЖДА" },
  { id: "accessories", label: "АКСЕССУАРЫ" },
  { id: "keychains", label: "КЛЮЧНИЦЫ" },
];

/** Категория выводится из названия и коллекции, чтобы не дублировать данные в каталоге. */
export function getProductCategory(product: Product): ProductCategory {
  if (product.category) return product.category;
  if (product.collection === "keychains") return "keychains";
  if (product.collection === "accessories") return "accessories";
  if (/(ШАПКА|HAT|CAP)/i.test(product.name)) return "accessories";
  if (/(PANTS|JEANS|ШТАНЫ|БРЮКИ)/i.test(product.name)) return "bottoms";
  if (/(JACKET|CAPE|КУРТКА|НАКИДКА)/i.test(product.name)) return "outerwear";
  return "tops";
}

/**
 * Считает итоги корзины по каталогу.
 * Одна и та же функция используется для витрины, корзины и серверного платежа,
 * поэтому клиент не может подменить цену.
 */
export function computeTotals(lines: CartLine[]) {
  const items = lines
    .map((line) => ({ ...line, product: getProduct(line.id) }))
    .filter(
      (line): line is CartLine & { product: Product } =>
        Boolean(line.product) && line.quantity > 0
    );

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const hasBundle = BUNDLE_IDS.every((id) =>
    items.some((item) => item.id === id)
  );

  const bundleSubtotal = items
    .filter((item) => (BUNDLE_IDS as readonly string[]).includes(item.id))
    .reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const discount = hasBundle ? Math.round(bundleSubtotal * BUNDLE_DISCOUNT) : 0;

  return {
    items,
    subtotal,
    discount,
    total: subtotal - discount,
    hasBundle,
  };
}
