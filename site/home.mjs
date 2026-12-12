import { association, centre, centreStories, centreVideos } from './content.mjs';
import { icon } from './components.mjs';
import { filmPreview, films } from './films.mjs';
import { guideArt } from './health-articles.mjs';
import { fiveStepsPreview } from './five-steps.mjs';

const visitQuestions = [
  ['Когда приходить?', 'По телефону выберите со Светланой день и время. Она подскажет, сколько продлится встреча.'],
  ['Сколько стоит первое занятие?', 'Знакомство с группой и аппаратами бесплатное. Продолжать ли занятия, решаете вы.'],
  ['Что взять с собой?', 'Возьмите сменную обувь. Подойдёт удобная повседневная одежда. Нужна ли справка, уточните при записи.'],
  ['Можно просто посмотреть?', 'Да. Вы можете наблюдать за занятием и присоединиться, когда захотите.'],
  ['Как найти зал в ТЦ «Факел»?', 'Светлана подскажет вход и этаж. Если вам нужен путь без ступеней, скажите об этом при звонке.']
];

const reading = [
  ['vision-changes', 'Зрение', 'Почему стало труднее читать мелкий текст?'],
  ['back-pain', 'Спина', 'Что делать, если после дачи болит поясница?'],
  ['knee-arthritis', 'Суставы', 'Почему стало трудно спускаться по лестнице?']
];

const formatDate = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
});

function archiveLinks(p) {
  const links = [
    ['otzyv-posetitelnitsy', p + 'reviews/', 'Рассказ участницы'],
    ['den-rossii-v-centre', p + 'articles/den-rossii-v-centre/', 'День России в зале']
  ];
  return links.map(([slug, href, label]) => {
    const { date } = centreStories.find(story => story.slug === slug);
    return `<a href="${href}"><span>${label}</span><time datetime="${date}">${formatDate.format(new Date(date))}</time></a>`;
  }).join('');
}

export function home(p) {
  return `<section class="home-intro container" id="about-centre" aria-labelledby="welcome-title">
    <div class="home-intro-copy">
      <span class="place-tag">${centre.address}</span>
      <h1 id="welcome-title">«Здоровый пенсионер»</h1>
      <p>Приходите в школу здоровья на лёгкую разминку и общение. Поговорим о зрении, спине и суставах. Покажем, как работают аппараты системы 5/95.</p>
      <strong class="first-free">Первое занятие бесплатно</strong>
      <div class="intro-actions">
        <a class="button" href="${centre.phoneHref}">${icon('phone')}Позвонить и записаться</a>
        <a class="intro-number" href="${centre.phoneHref}">${centre.phone}</a>
      </div>
      <small class="call-note">Светлана Бабак отвечает на звонки с понедельника по субботу.</small>
    </div>
    <figure class="intro-image">
      <img src="${p}assets/programme-group.webp" width="1500" height="1000" fetchpriority="high" alt="Иллюстрация к программе. Улыбающаяся женщина в красном свитере среди сверстников">
      <button type="button" class="intro-film" aria-label="Смотреть видео о встрече в центре сети со звуком, ${films.visit.seconds} секунд" aria-controls="network-visit" data-start-film="network-visit" hidden>
        <span class="play-disc" aria-hidden="true"></span>Смотреть видео <span class="clip-length">0:${films.visit.seconds}</span>
      </button>
    </figure>
  </section>

  <section class="first-visit-band" id="first-meeting" aria-labelledby="meeting-title">
    <div class="container first-meeting-layout">
      <div>
        <h2 id="meeting-title">Как проходит первая встреча</h2>
        <p>Светлана познакомит вас с группой. Можно прийти с близким человеком и сначала просто посмотреть.</p>
        <p>На разминке ведущая покажет движения для плеч, спины и ног. Повторяйте в своём темпе, с перерывами на отдых.</p>
        <p>Хотите попробовать массажную накидку? Консультант поможет удобно сесть и настроить массаж.</p>
        <a class="text-link" href="${p}rehabilitation/">Подробнее о первом визите ${icon('arrow')}</a>
      </div>
      ${filmPreview(p, 'visit')}
    </div>
  </section>

  <section class="school-section container" id="visit-reasons" aria-labelledby="school-title">
    <div class="school-feature">
      <div>
        <h2 id="school-title">Школа здоровья и долголетия</h2>
        <p>Как дать глазам отдохнуть за книгой? Как больше двигаться дома? На занятие можно прийти со своим вопросом.</p>
        <p>Разучите с группой пару движений для утренней зарядки. Попробуйте их дома, а на следующей встрече расскажите, что получилось и что пока даётся с трудом.</p>
        ${filmPreview(p, 'movement')}
        <p>Расписание и условия встреч в Астрахани подскажет Светлана.</p>
        <a class="text-link" href="${centre.phoneHref}">${icon('phone')}Позвонить и узнать время занятия</a>
      </div>
      ${fiveStepsPreview(p)}
    </div>
  </section>

  <section class="technology-band" id="technology" aria-labelledby="technology-title">
    <div class="container home-technology">
      <div>
        <h2 id="technology-title">Знакомство с аппаратами 5/95</h2>
        <p>Консультант покажет, как выбрать режим и остановить сеанс.</p>
        <ul class="device-examples">
          <li><a href="${p}equipment/#novueye">Маска для глаз</a> массирует область вокруг глаз с помощью вибрации. Есть и режим прогрева.</li>
          <li><a href="${p}equipment/#toprelax">Накидка для плеч и спины</a> сочетает массаж и прогрев. Силу массажа можно менять.</li>
          <li><a href="${p}equipment/#novuheat">Тепловой коврик</a> управляется с пульта. Вы выбираете температуру и время прогрева.</li>
        </ul>
        <a class="text-link" href="${p}equipment/">Все аппараты и их применение ${icon('arrow')}</a>
      </div>
      <div class="technology-demo">
        ${filmPreview(p, 'wrap')}
        <p>В <a href="${association.url}">Ассоциации NovuMedical</a> над аппаратами работают специалисты из Японии и Южной Кореи. Технику выпускают под марками NovuMedical и System 5/95. Какие модели есть в зале, уточните при записи.</p>
        <a class="text-link" href="${p}articles/first-visit/#documents">Как проверить документы на аппарат ${icon('arrow')}</a>
      </div>
    </div>
  </section>

  <section id="for-families" class="people-section container" aria-labelledby="people-title">
    <div>
      <span class="place-tag">Кто вас встретит</span>
      <h2 id="people-title">${centre.contact}</h2>
      <p>Светлана Михайловна ведёт запись. Расскажите, что вас интересует, и она подберёт день для знакомства с группой.</p>
      <p>После занятия можно остаться на чай и поговорить с теми, кто ходит сюда давно.</p>
      <p>Выбираете занятия для родителей? Приходите вместе с мамой или папой. Предупредите при записи, что вас будет двое.</p>
      <a class="text-link" href="${centre.phoneHref}">${icon('phone')}Уточнить расписание <span>${centre.phone}</span></a>
    </div>
    <div class="archive-panel" id="video-iz-zala">
      <h3>Из зала на Савушкина</h3>
      <figure class="local-scene">
        <a href="${centreVideos.lesson.url}">
          <img src="${p}assets/${centreVideos.lesson.poster}" width="1280" height="720" loading="lazy" alt="${centreVideos.lesson.alt}">
          <span>Смотреть занятие в ОК · 1:39 ${icon('arrow')}</span>
        </a>
        <figcaption>Архив центра · <time datetime="${centreVideos.lesson.date}">${formatDate.format(new Date(centreVideos.lesson.date))}</time></figcaption>
      </figure>
      <p>В архиве есть рассказ участницы о первых трёх месяцах в центре и праздничное выступление группы на День России.</p>
      ${archiveLinks(p)}
    </div>
  </section>

  <section id="visit-questions" class="visit-questions container" aria-labelledby="questions-title">
    <h2 id="questions-title">Перед поездкой в центр</h2>
    <dl class="visit-answers">${visitQuestions.map(([question, answer]) => `<div><dt>${question}</dt><dd>${answer}</dd></div>`).join('')}</dl>
    <a class="text-link" href="${p}articles/first-visit/">Памятка для первого визита ${icon('arrow')}</a>
  </section>

  <section class="home-invite container" id="appointment" aria-labelledby="arrival-footer-title">
    <div class="invite-panel">
      <div><h2 id="arrival-footer-title">Договоримся о встрече?</h2>
        <p>Для записи достаточно одного звонка Светлане Михайловне.</p>
        <blockquote>«Хочу прийти на первое бесплатное занятие. Когда можно познакомиться с группой?»</blockquote>
      </div>
      <div class="invite-contacts"><a class="invite-phone" href="${centre.phoneHref}">${centre.phone}</a>
        <span class="invite-location">${icon('pin')}${centre.address}</span>
        <div class="invite-actions"><a class="button" href="${centre.phoneHref}">${icon('phone')}Позвонить</a>
          <a class="button button-secondary" href="${centre.mapUrl}">${icon('pin')}Открыть карту</a></div>
        <a class="invite-save" href="${p}assets/centre-contact.vcf" download="centre-contact.vcf">Сохранить телефон и адрес</a>
      </div>
    </div>
    <div class="invite-detail-links"><a href="${p}booking/">Что спросить при записи</a><a href="${p}contacts/">Все контакты центра</a></div>
  </section>

  <section class="school-reading container" id="reading" aria-labelledby="reading-title">
    <div class="reading-head"><h2 id="reading-title">Почитать дома</h2><a class="text-link" href="${p}articles/">Все статьи ${icon('arrow')}</a></div>
    <div class="topic-links">${reading.map(([slug, topic, title]) => `<a href="${p}articles/${slug}/">${guideArt(p, slug)}<span>${topic}</span>${title}${icon('arrow')}</a>`).join('')}</div>
  </section>`;
}
