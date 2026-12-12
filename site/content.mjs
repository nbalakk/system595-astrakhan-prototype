import { readFile } from 'node:fs/promises';

export const healthArticles = JSON.parse(await readFile(new URL('./articles.json', import.meta.url), 'utf8'));
export const centreStories = JSON.parse(await readFile(new URL('./centre-stories.json', import.meta.url), 'utf8'));

const city = 'Астрахань';
const streetAddress = 'ул. Савушкина, 46А, ТЦ «Факел»';
const address = city + ', ' + streetAddress;

export const centre = {
  name: 'Центр здоровья и долголетия',
  city,
  streetAddress,
  contact: 'Светлана Михайловна Бабак',
  phone: '+7 909 373-80-94',
  phoneHref: 'tel:+79093738094',
  secondaryPhone: '+7 917 086-73-29',
  secondaryPhoneHref: 'tel:+79170867329',
  address,
  mapUrl: 'https://yandex.ru/maps/?text=' + encodeURIComponent(address),
  instagram: 'https://www.instagram.com/novumedical_astrakhan/',
  instagramLabel: '@novumedical_astrakhan',
  okUrl: 'https://ok.ru/profile/583466162659',
  scheduleNote: 'Время встречи согласуйте по телефону.',
  healthNote: 'Перед использованием аппарата прочитайте инструкцию к конкретной модели. Если у вас есть вопросы о здоровье или ограничениях, обсудите их с лечащим врачом.'
};

export const association = {
  name: 'Международная ассоциация NovuMedical',
  description: 'В Ассоциации NovuMedical работают исследователи, врачи и разработчики из Японии и Южной Кореи. Оборудование для массажа и прогрева они выпускают под двумя марками — NovuMedical и System 5/95.',
  url: 'https://novumedical.org/o-nas/'
};

export const centreVideos = {
  lesson: {
    title: 'Занятие в астраханском центре',
    url: 'https://ok.ru/video/4414548478691',
    id: '4414548478691',
    date: '2023-03-07',
    published: '7 марта 2023',
    duration: '1 мин 39 с',
    description: 'Ведущая помогает участнице надеть массажную накидку и показывает, где находятся кнопки.',
    poster: 'astrakhan-lesson-poster.jpg',
    alt: 'Ведущая показывает кнопки на массажной накидке, надетой на плечи участницы',
    width: 1280,
    height: 720
  },
  feedback: {
    title: 'Отзыв посетительницы',
    url: 'https://ok.ru/video/4274475829987',
    id: '4274475829987',
    date: '2023-01-27',
    published: '27 января 2023',
    duration: '1 мин 36 с',
    description: 'Посетительница делится впечатлениями перед камерой. На странице центра эта запись опубликована под названием «Отзыв о нас».',
    poster: 'feedback.jpg',
    alt: 'Посетительница смотрит в камеру во время записи отзыва',
    width: 199,
    height: 294
  }
};

export const products = [
  {
    slug: 'eyesystem', name: 'EyeSystem', category: 'eyes', area: 'Для области глаз',
    image: 'eyesystem.png', lifestyle: 'hero-source.jpg',
    description: 'Маска для ухода за областью вокруг глаз. Во время занятия можно сидеть в кресле и менять режимы с помощью пульта.',
    question: 'Как сидит маска и что я почувствую?',
    demonstration: 'Пока маска у вас в руках, попросите консультанта показать её изнутри и объяснить, чем отличаются режимы. Так вы заранее будете знать, чего ожидать и как остановить сеанс.',
    source: 'https://system595.com/ru/eyesystem-ru/'
  },
  {
    slug: 'spinesystem', name: 'SpineSystem', category: 'body', area: 'Для спины',
    image: 'spinesystem.png',
    description: 'Накидка для массажа спины и плеч с прогревом. Мягкая часть ложится на плечи, а обе ручки остаются перед вами.',
    question: 'Как сделать массаж мягче?',
    demonstration: 'На встрече можно попросить консультанта показать, как расположить накидку, чтобы удобно было сидеть, и как меняется сила массажа. Если хочется сделать паузу, скажите об этом сразу.',
    source: 'https://system595.com/ru/spinesystem-ru/'
  },
  {
    slug: 'sleepsystem', name: 'SleepSystem', category: 'body', area: 'Для тела',
    image: 'sleepsystem.png', lifestyle: 'sleep-use.jpg',
    description: 'Тепловой коврик для отдыха. Его можно развернуть во всю длину или укрыть им плечи, как на фотографии производителя.',
    question: 'Как меняется температура?',
    demonstration: 'Попросите консультанта развернуть коврик и показать на пульте, как регулируется нагрев. Уточните, какие ограничения для прогрева указаны в инструкции.',
    source: 'https://system595.com/ru/sleepsystem-ru/'
  },
  {
    slug: 'footsystem', name: 'FootSystem', category: 'feet', area: 'Для стоп',
    image: 'footsystem.png', lifestyle: 'foot-use.jpg',
    description: 'Аппарат для массажа стоп. Во время занятия человек сидит в кресле, обе ноги стоят на площадке внутри аппарата, а пульт можно держать в руке.',
    question: 'Что я почувствую под стопами?',
    demonstration: 'Попросите показать площадку и рассказать, как работает массаж. С консультантом можно заранее обсудить, удобно ли вам будет поставить и вынуть ноги.',
    source: 'https://system595la.com/ru/'
  },
  {
    slug: 'moxi', name: 'Moxi', category: 'body', area: 'Точечный массаж',
    image: 'moxi.png',
    description: 'У Moxi небольшая круглая насадка. Она нагревается и вибрирует, поэтому массаж ощущается на небольшом участке тела.',
    question: 'Чем отличаются режимы Moxi?',
    demonstration: 'У прибора есть настройки нагрева и вибрации. Сначала можно просто посмотреть, как консультант держит прибор и меняет режимы. Попросите объяснить, для каких участков тела предназначена насадка.',
    source: 'https://novumedical.org/products/moxi/'
  },
  {
    slug: 'bodyhealth', name: 'BodyHealth', category: 'feet body', area: 'Для стоп и тела',
    image: 'bodyhealth.jpg', lifestyle: 'bodyhealth-use.jpg',
    description: 'В кресле можно дать ногам отдохнуть. Аппарат сочетает прогрев и вибромассаж сразу для обеих стоп.',
    source: 'https://novumedical.org/products/bodyhealth/'
  }
];

export const faqs = [
  ['Как договориться о первом визите?', 'Позвоните в центр и скажите, что хотите прийти впервые. Выберите удобное время и уточните, сколько продлится встреча.'],
  ['Можно ли прийти с близким человеком?', 'Скажите Светлане, что хотите прийти вместе. Если вам важен вход без ступеней, лифт или возможность отдохнуть по дороге, спросите об этом до поездки.'],
  ['Как узнать об ограничениях у аппарата?', 'Назовите модель и попросите показать её инструкцию. Найдите раздел об ограничениях. Вопрос о том, подходит ли аппарат при вашем состоянии здоровья, обсудите с лечащим врачом.'],
  ['Что взять с собой?', 'Запишите вопросы, которые хотите задать. Во время звонка уточните, понадобятся ли какие-либо документы или сменная обувь.']
];
