import { centre, centreStories, centreVideos } from './content.mjs';
import { faqMarkup, heatPreview, icon } from './components.mjs';

const visitQuestions = [
  ['Сколько стоит первое занятие?', 'Первая встреча в центре и знакомство с аппаратами бесплатны. Вы сами решите, хочется ли продолжить. О расписании и условиях следующих встреч расскажет Светлана Михайловна.'],
  ['Нужна ли спортивная форма или справка от врача?', 'Приходите в удобной повседневной одежде и возьмите сменную обувь. Нужна ли справка для выбранного занятия, Светлана Михайловна подскажет при записи.'],
  ['Можно ли прийти просто посмотреть?', 'Конечно. Можно посидеть в зале, послушать беседу и познакомиться с группой. Присоединяйтесь к разминке, когда захотите.'],
  ['Я впервые вижу такой аппарат. Кто мне поможет?', 'Консультант останется рядом. Например, если вам интересна массажная накидка, он покажет, как расположить её на плечах, изменить силу массажа и выключить прибор.'],
  ['Как найти зал в ТЦ «Факел»?', `Наш адрес — ${centre.address}. При записи Светлана Михайловна подскажет, через какой вход удобнее зайти и на какой этаж подняться. <a href="${centre.mapUrl}">Открыть карту</a>`]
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
    ['zanyatie-v-zale', centreVideos.lesson.url, 'Занятие в зале · Видео в ОК'],
    ['otzyv-posetitelnitsy', p + 'reviews/', 'Три месяца в центре · Рассказ участницы'],
    ['den-rossii-v-centre', p + 'articles/den-rossii-v-centre/', 'День России на Савушкина']
  ];
  return links.map(([slug, href, label]) => {
    const { date } = centreStories.find(story => story.slug === slug);
    return `<a href="${href}"><span><time datetime="${date}">${formatDate.format(new Date(date))}</time>${label}</span>${icon('arrow')}</a>`;
  }).join('');
}

export function home(p) {
  return `<section class="home-intro container" id="about-centre" aria-labelledby="welcome-title">
    <div class="home-intro-copy">
      <span class="place-tag">Программа центра в Астрахани</span>
      <h1 id="welcome-title">«Здоровый пенсионер»</h1>
      <p>Как заботиться о зрении, спине и суставах каждый день? Приходите в школу здоровья на Савушкина. Вас ждут лёгкая разминка, общение и знакомство с аппаратами системы 5/95.</p>
      <strong class="first-free">Первое занятие бесплатно</strong>
      <div class="intro-actions">
        <a class="button" href="${centre.phoneHref}">${icon('phone')}Позвонить и записаться</a>
        <a class="button button-secondary" href="#first-meeting">Как проходит встреча</a>
      </div>
      <small class="call-note">Ответим на вопросы по телефону без навязывания · Пн–Сб</small>
    </div>
    <figure class="intro-image">
      <img src="${p}assets/programme-group.webp" width="1500" height="1000" fetchpriority="high" alt="Иллюстрация к программе. Улыбающаяся женщина в красном свитере среди сверстников">
    </figure>
  </section>

  <section class="first-visit-band" id="first-meeting" aria-labelledby="meeting-title">
    <div class="container">
      <div class="first-visit-heading">
        <h2 id="meeting-title">Как проходит первая встреча</h2>
        <a class="text-link" href="${p}rehabilitation/">Подробнее о первом визите ${icon('arrow')}</a>
      </div>
      <ol class="visit-cards" role="list">
        <li><span class="step-number" aria-hidden="true">01</span><h3>Встреча в зале</h3>
          <p>Светлана Бабак познакомит вас с группой. Расскажите, что вас привело, или просто послушайте, о чём говорят участники.</p></li>
        <li><span class="step-number" aria-hidden="true">02</span><h3>Разминка в группе</h3>
          <p>Ведущая покажет простые движения для плеч, спины и ног. Повторяйте их в своём темпе. Можно сделать паузу или понаблюдать со стороны.</p></li>
        <li><span class="step-number" aria-hidden="true">03</span><h3>Знакомство с аппаратами</h3>
          <p>Если захотите, попробуйте массажную накидку. Консультант поможет удобно сесть, покажет кнопки и подберёт вместе с вами режим.</p></li>
      </ol>
    </div>
  </section>

  <section class="school-section container" id="visit-reasons" aria-labelledby="school-title">
    <div class="school-feature">
      <figure>
        <img src="${p}assets/centre-ageing-better-seated-exercise.webp" width="1800" height="1200" loading="lazy" alt="Группа выполняет разминку для плеч, сидя на стульях">
        <figcaption>Пример групповой разминки · <a href="${p}media/#centre-photographs">Centre for Ageing Better</a></figcaption>
      </figure>
      <div>
        <span class="place-tag">Занятия для старшего поколения</span>
        <h2 id="school-title">Школа здоровья и долголетия</h2>
        <p>В школе обсуждают знакомые ситуации. Как дать глазам отдохнуть за книгой? Как добавить движения в день, если много времени проводишь дома?</p>
        <p>На встрече можно задать свой вопрос, разучить движение для домашней зарядки, а в следующий раз рассказать группе, что получилось. После занятия есть время пообщаться за чаем.</p>
        <a class="text-link" href="${p}five-steps/">Пять шагов программы посещений ${icon('arrow')}</a>
      </div>
    </div>
    <div class="school-reading">
      <h3>Что почитать к занятию</h3>
      <div class="topic-links">${reading.map(([slug, topic, title]) => `<a href="${p}articles/${slug}/"><span>${topic}</span>${title}${icon('arrow')}</a>`).join('')}</div>
    </div>
  </section>

  <section class="technology-band" id="technology" aria-labelledby="technology-title">
    <div class="container home-technology">
      <div>
        <span class="place-tag">На занятии с консультантом</span>
        <h2 id="technology-title">Как устроены аппараты системы 5/95</h2>
        <p>Чем отличаются режимы <a href="${p}equipment/#novueye">маски для глаз</a>? Как сделать <a href="${p}equipment/#toprelax">массаж плеч</a> мягче? На встрече консультант покажет, как пользоваться пультом и остановить сеанс.</p>
        <p>Ассоциация NovuMedical выпускает аппараты под двумя марками — NovuMedical и System 5/95. О наличии конкретной модели в зале спросите при записи.</p>
        <a class="text-link" href="${p}equipment/">Об аппаратах и их применении ${icon('arrow')}</a>
      </div>
      ${heatPreview(p, `<a href="${p}equipment/#novuheat">Тепловой коврик NovuHeat</a> · Видео производителя, 16 секунд без звука`)}
    </div>
  </section>

  <section id="for-families" class="people-section container" aria-labelledby="people-title">
    <div>
      <span class="place-tag">На связи с вами</span>
      <h2 id="people-title">${centre.contact}</h2>
      <p>Светлана Михайловна ведёт запись и встречает новых участников. Позвоните ей, чтобы узнать тему ближайшего занятия и выбрать удобный день.</p>
      <p>Ищете занятия для родителей? Приходите вместе с мамой или папой. Просто скажите при записи, что вас будет двое.</p>
      <a class="text-link" href="${centre.phoneHref}">${icon('phone')}Уточнить расписание <span>${centre.phone}</span></a>
    </div>
    <div class="archive-panel" id="video-iz-zala">
      <h3>Из архива Светланы</h3>
      <p>Встречи и праздники в нашем зале на улице Савушкина.</p>
      ${archiveLinks(p)}
    </div>
  </section>

  <section id="visit-questions" class="visit-questions container" aria-labelledby="questions-title">
    <h2 id="questions-title">Частые вопросы перед первым визитом</h2>
    ${faqMarkup(visitQuestions)}
  </section>

  <section class="home-invite container" id="appointment" aria-labelledby="arrival-footer-title">
    <div class="invite-panel">
      <div><h2 id="arrival-footer-title">Договоримся о встрече?</h2>
        <p>Скажите Светлане Михайловне, что хотите на первое бесплатное занятие программы «Здоровый пенсионер».</p>
        <div class="invite-detail-links"><a href="${p}booking/">Что уточнить перед посещением</a>
          <a href="${p}contacts/">Как добраться до центра</a></div>
      </div>
      <div class="invite-contacts"><a class="invite-phone" href="${centre.phoneHref}">${centre.phone}</a>
        <span class="invite-location">${icon('pin')}${centre.address}</span>
        <div class="invite-actions"><a class="button" href="${centre.phoneHref}">${icon('phone')}Позвонить</a>
          <a class="button button-secondary" href="${centre.mapUrl}">${icon('pin')}Открыть карту</a></div>
      </div>
    </div>
  </section>`;
}
