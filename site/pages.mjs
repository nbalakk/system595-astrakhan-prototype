import { association, centre, centreVideos, products } from './content.mjs';
import { breadcrumbs, consultation, icon, pageHead, visitActions } from './components.mjs';
import { filmPreview } from './films.mjs';
import { bodyhealthPage } from './bodyhealth.mjs';

export { home } from './home.mjs';
export { rehabilitation } from './rehabilitation.mjs';
export { reviewsPage as reviews } from './reviews.mjs';

function modelList(p, models) {
  return `<ul role="list">${models.map(model => `<li id="${model.slug}">
    <a href="${p}equipment/${model.slug}/" class="equipment-row">
      <img src="${p}assets/${model.image}" alt="" width="100" height="78" loading="lazy">
      <span><strong>${model.name}</strong><small>${model.area}</small></span>
      <span class="equipment-description">${model.description}</span>${icon('arrow')}
    </a>
  </li>`).join('')}</ul>`;
}

export function catalog(p) {
  const featured = products.filter(model => model.slug === 'bodyhealth' || model.slug === 'moxi');
  const otherModels = products.filter(model => !featured.includes(model));
  return `${breadcrumbs(p, 'Аппараты системы 5/95')}
    <header class="container equipment-welcome">
      <h1>Аппараты системы 5/95</h1>
      <p class="lead">Как ощущается массаж? Можно ли сделать его мягче? На встрече консультант покажет, как работает аппарат, и ответит на ваши вопросы. Сначала можно просто посмотреть.</p>
      <div class="visit-entry-actions">
        <a class="button" href="${centre.phoneHref}" aria-label="Узнать о занятии по телефону ${centre.phone}">${icon('phone')}Узнать о занятии</a>
        <a href="#massage-title">Другие аппараты</a>
      </div>
    </header>

    <div class="container equipment-stories">
      <section id="novueye" class="equipment-eye" aria-labelledby="eye-title">
        <figure>
          <img src="${p}assets/novueye-studio.jpg" width="1920" height="950" fetchpriority="high" alt="Маска NovuEye с мягким краем и выносным пультом">
          <figcaption>Фото и <a href="https://novumedical.org/products/novueye/">описание NovuEye</a> от производителя</figcaption>
        </figure>
        <div>
          <h2 id="eye-title">Маска для глаз NovuEye</h2>
          <p>Пока глаза закрыты, пульт остаётся под рукой. У маски есть режимы точечного массажа, вибрации и прогрева области вокруг глаз.</p>
          <p>В короткой записи из зала на Савушкина видно, как участница устроилась в кресле с маской.</p>
          <a class="text-link" href="${p}articles/novueye-v-kresle/">Посмотреть занятие · 22 секунды ${icon('arrow')}</a>
        </div>
      </section>
      <section id="novuheat" aria-labelledby="heat-title">
        ${filmPreview(p, 'heat')}
        <h2 id="heat-title">Тепловой коврик NovuHeat</h2>
        <p>В ролике женщина разворачивает коврик на диване и меняет настройки с пульта. На нём можно выбрать температуру и время прогрева.</p>
        <a class="text-link" href="${p}articles/teplovoy-kovrik-voprosy/">Что спросить перед прогревом ${icon('arrow')}</a>
      </section>
      <section id="toprelax" aria-labelledby="wrap-title">
        <figure>
          <img src="${p}assets/toprelax-studio.jpg" width="1920" height="1080" alt="Красная массажная накидка TopRelax с двумя длинными ручками" loading="lazy">
          <figcaption>Фото и <a href="https://novumedical.org/products/toprelax/">описание TopRelax</a> от производителя</figcaption>
        </figure>
        <h2 id="wrap-title">Массажная накидка TopRelax</h2>
        <p>Накидка ложится на плечи и спину. Она сочетает массаж и прогрев. У консультанта можно узнать, как удобнее держать ручки и менять силу массажа.</p>
        <a class="text-link" href="${p}articles/zanyatie-v-zale/">Как надевают накидку в зале ${icon('arrow')}</a>
      </section>
    </div>

    <section class="container equipment-directory" aria-labelledby="massage-title">
      <h2 id="massage-title">Точечный массаж и уход за стопами</h2>
      ${modelList(p, featured)}
    </section>
    <section class="container equipment-directory" aria-labelledby="other-models">
      <h2 id="other-models">Справочник моделей System 5/95</h2>
      <p>Ассоциация выпускает оборудование под двумя марками — NovuMedical и System 5/95. У похожих аппаратов могут отличаться настройки. Если хотите увидеть конкретную модель, назовите её Светлане при записи.</p>
      ${modelList(p, otherModels)}
      <p class="photo-caption"><a href="${p}media/#equipment">Источники фотографий и описаний</a></p>
      <a class="text-link" href="${p}articles/first-visit/#documents">Где посмотреть документы на аппарат ${icon('arrow')}</a>
    </section>
    ${consultation(p)}`;
}

function modelPhotos(p, product) {
  return `<div class="product-gallery">
    <div class="gallery-main"><img id="product-main-image" src="${p}assets/${product.image}" alt="Аппарат ${product.name}" width="720" height="540"></div>
    ${product.lifestyle ? `<div class="gallery-thumbs" role="group" aria-label="Фотографии аппарата" hidden>
      <button class="selected" aria-label="Показать ${product.name} отдельно" aria-pressed="true" data-gallery-src="${p}assets/${product.image}" data-gallery-alt="Аппарат ${product.name}"><img src="${p}assets/${product.image}" alt="" width="100" height="80"></button>
      <button aria-label="Показать, как пользуются ${product.name}" aria-pressed="false" data-gallery-lifestyle data-gallery-src="${p}assets/${product.lifestyle}" data-gallery-alt="Пример использования ${product.name} из материалов системы 5/95"><img src="${p}assets/${product.lifestyle}" alt="" width="100" height="80"></button>
    </div><noscript><p><a href="${p}assets/${product.lifestyle}">Открыть пример использования ${product.name}</a></p></noscript>` : ''}
    <p class="photo-caption"><a href="${p}media/#equipment">Фотографии System 5/95</a> · <a href="${product.source}">Описание ${product.name} у производителя</a></p>
  </div>`;
}

export function productPage(p, product) {
  if (product.slug === 'bodyhealth') return bodyhealthPage(p, product);
  return `${breadcrumbs(p, product.name, ['equipment/', 'Аппараты системы 5/95'])}
    <section class="container product-detail model-spread">
      <header class="model-heading"><h1>${product.name}</h1><p class="lead">${product.description}</p></header>
      ${modelPhotos(p, product)}
      <div class="model-question">
        <h2>${product.question}</h2><p>${product.demonstration}</p>
        <p>Если хотите увидеть ${product.name}, уточните у Светланы, будет ли этот аппарат в зале в день вашего визита.</p>
        <a class="text-link" href="${centre.phoneHref}">Позвонить в центр ${centre.phone}</a>
      </div>
    </section>
    <section class="container model-documents"><div class="product-information">
      <div><h2>Инструкция к ${product.name}</h2></div><div><p>В инструкции указано, для чего предназначен аппарат и какие у него есть ограничения. Попросите Светлану показать документ с тем же названием модели, что и на корпусе.</p>
      <a class="text-link" href="${p}articles/first-visit/#documents">Как узнать о сертификате или декларации${icon('arrow')}</a></div>
    </div><a class="text-link" href="${p}equipment/">Все аппараты системы 5/95${icon('arrow')}</a></section>`;
}

export function article(p) {
  return `${breadcrumbs(p, 'Памятка перед поездкой', ['articles/', 'Статьи'])}
    <article class="container article-layout visit-memo">
      <header class="memo-heading"><h1>Памятка перед поездкой</h1><p class="article-lead">Первое занятие программы «Здоровый пенсионер» бесплатное. Можно прийти вдвоём с близким человеком и сначала просто посмотреть, как проходит встреча.</p></header>
      <nav class="memo-jump" aria-label="Содержание памятки"><a href="#before">До поездки</a><a href="#bring">Что взять</a><a href="#questions">Что спросить</a><a href="#documents">Документы к аппарату</a></nav>
      <div class="article-body">
        <h2 id="before">До поездки</h2><p>Позвоните Светлане по номеру <a href="${centre.phoneHref}">${centre.phone}</a>. Выберите день, спросите, сколько времени займёт встреча, и скажите, сколько вас будет. Если нужен вход без ступеней, уточните, как удобнее пройти в зал.</p>
        <p><a href="${centre.mapUrl}">${centre.address} на карте</a></p>
        <h2 id="bring">Что взять с собой</h2><p>Для разминки подойдёт удобная повседневная одежда. Возьмите сменную обувь. Понадобится ли справка для выбранного занятия, Светлана подскажет при записи.</p>
        <p>Перед выходом можно <a href="${p}contacts/#contact-details">сохранить адрес и телефоны центра</a> и переслать их близким.</p>
        <h2 id="questions">Что спросить в зале</h2><ul class="article-checklist"><li>Какие движения из сегодняшней разминки можно повторять дома?</li><li>Для чего нужен этот аппарат и что я почувствую, когда он заработает?</li><li>Как изменить режим или остановить аппарат?</li><li>Какая тема будет на следующей встрече и на каких условиях можно продолжить занятия?</li></ul>
        <h2 id="documents">Как посмотреть документы на аппарат</h2><p id="home">Попросите показать полное название модели на корпусе и инструкцию с тем же обозначением. В инструкции найдите назначение, правила использования и ограничения.</p>
        <p>Назовите Светлане модель и спросите, есть ли для неё сертификат или декларация и где посмотреть документ.</p>
        <p>Если у вас есть вопросы о своём здоровье, обсудите возможность использования аппарата с лечащим врачом.</p>
      </div>
    </article>${consultation(p)}`;
}

export function contacts(p) {
  return `${breadcrumbs(p, 'Контакты')}
    <section class="container contacts-spread" id="contact-details"><h1>Контакты центра</h1>
      <div class="contacts-top">
        <div class="contacts-call"><h2>Телефон для записи</h2>
          <p>${centre.contact} ответит на вопросы о программе «Здоровый пенсионер» и поможет выбрать день для первой встречи.</p>
          <p>Звоните с понедельника по субботу.</p>
          <a class="contact-main-number" href="${centre.phoneHref}" aria-label="Позвонить в центр, ${centre.phone}">${icon('phone')}${centre.phone}</a>
          <p class="contact-alternate">Дополнительный телефон<br><a href="${centre.secondaryPhoneHref}">${centre.secondaryPhone}</a></p>
        </div>
        <div class="contacts-address"><h2>Адрес</h2><p class="contact-street">${centre.address}</p>
          <a class="button button-secondary" href="${centre.mapUrl}">${icon('pin')}Открыть в Яндекс Картах</a>
          <p class="contact-entry">Светлана подскажет, каким входом в ТЦ «Факел» удобнее воспользоваться и на какой этаж подняться. Если вам нужен путь без ступеней, скажите об этом при звонке.</p>
        </div>
      </div>
      <div class="contact-save">
        <a class="button" href="${p}assets/centre-contact.vcf" download="centre-contact.vcf">Сохранить контакт</a>
        <p>Адрес и телефоны будут под рукой. Карточку можно переслать близким.</p>
      </div>
      <div class="contacts-more"><a class="text-link" href="${p}booking/">Что уточнить при первом звонке${icon('arrow')}</a>
        <div><span>Страницы центра</span><a href="${centre.okUrl}">Одноклассники</a><a href="${centre.instagram}">Instagram · ${centre.instagramLabel}</a></div></div>
    </section>`;
}

export function booking(p) {
  return `${breadcrumbs(p, 'Договориться о посещении')}
    <div class="container booking-call-plan">
      <header><h1>Договориться о первом визите</h1>
        <p class="lead">«Здравствуйте! Хочу впервые прийти на программу „Здоровый пенсионер“. Когда можно познакомиться с группой?»</p>
        <p>${centre.contact} подскажет тему ближайшей встречи и поможет выбрать время. Звоните с понедельника по субботу.</p>
        <a class="button" href="${centre.phoneHref}" aria-label="Позвонить в центр, ${centre.phone}">${icon('phone')}${centre.phone}</a>
        <p class="booking-alternate">Дополнительный телефон<br><a href="${centre.secondaryPhoneHref}">${centre.secondaryPhone}</a></p>
      </header>
      <section class="booking-questions" aria-labelledby="questions-for-call"><h2 id="questions-for-call">Что уточнить по телефону</h2>
        <h3>О встрече</h3>
        <ul><li>Сколько длится бесплатное ознакомительное занятие?</li><li>Какие аппараты покажут в этот день?</li><li>На каких условиях можно продолжить занятия?</li></ul>
        <h3>О дороге</h3>
        <ul><li>Через какой вход в ТЦ «Факел» зайти?</li><li>На каком этаже зал? Есть ли по пути ступени?</li></ul>
        <p>Можно прийти с близким человеком. При записи скажите, что вас будет двое.</p>
        <a class="text-link" href="${p}articles/first-visit/">Что взять с собой${icon('arrow')}</a>
      </section>
      <div class="booking-directions"><p>${icon('pin')}<a href="${centre.mapUrl}">${centre.address} на карте</a></p>
        <a class="text-link" href="${p}contacts/">Контакты центра${icon('arrow')}</a></div>
    </div>`;
}

export function media(p) {
  return `${breadcrumbs(p, 'Фотографии и видео')}
    ${pageHead('Фотографии и видео', 'Здесь собраны ссылки на записи из астраханского зала и сведения о том, откуда взяты фотографии и иллюстрации.')}
    <section class="container legal-copy">
      <h2>Иллюстрации</h2>
      <p>Иллюстрацию к программе «Здоровый пенсионер» мы создали с помощью ИИ. На ней собирательные образы участников. Рисунки для трёх статей о зрении, спине и суставах также созданы с помощью ИИ.</p>
      <h2 id="network-films">Короткие фильмы на главной</h2>
      <p>В коротких роликах на главной и в разделе об аппаратах звучат фрагменты оригинальной озвучки. Для каждой сцены мы подобрали реплики из того же фильма и добавили русские субтитры.</p>
      <p>Встреча в зале и разминка на улице — фрагменты <a href="https://disk.yandex.ru/i/LUIW4PO913Lk4Q">фильма NovuMedical о центрах сети</a> 2024 года. В <a href="https://disk.yandex.ru/i/uKHNDNmqPSnBWQ">фильме о системе 5/95</a> мы выбрали сцену, где показано, как расположить накидку на плечах и найти кнопки. Материалы для этих роликов предоставила Светлана Бабак.</p>
      <h2>Из зала в Астрахани</h2>
      <p>Страница в Одноклассниках называется <a href="${centre.okUrl}">«Центр Здоровья и Долголетия»</a>. Порядок записи по телефону указан <a href="https://ok.ru/profile/583466162659/statuses/157577238805987">в сообщении центра</a>.</p>
      <p>На снимке в разделе о Светлане Бабак — кадр из занятия 7 марта 2023 года. Записи из зала на улице Савушкина можно открыть в Одноклассниках.</p>
      <ul>${Object.values(centreVideos).map(video => `<li><a href="${video.url}">${video.title}</a>, ${video.published} года, ${video.duration}.</li>`).join('')}</ul>
      <p><a href="${p}articles/">Фотографии и заметки из жизни центра</a>. В каждой истории указаны дата и ссылка на оригинальную публикацию.</p>
      <p>Светлана Бабак предоставила <a href="${p}five-steps/">фильм о пяти шагах программы</a>. Он длится 57 секунд.</p>
      <h2 id="centre-photographs">Фотографии встреч и занятий</h2>
      <p>Групповую разминку для британской организации Centre for Ageing Better снял Дэвид Поултни (David Poultney). <a href="https://www.pexels.com/photo/seniors-exercising-11674389/">Оригинал фотографии</a> опубликован по <a href="https://www.pexels.com/license/">лицензии Pexels</a>.</p>
      <p>На фотографии NovuMedical посетительницу встречают у стойки одного из центров сети. <a href="https://novumedical.org/wp-content/uploads/2020/07/slides-2.jpg">Открыть оригинал NovuMedical</a>.</p>
      <h2 id="equipment">Аппараты на фото и видео</h2>
      <p>В разделе <a href="${p}equipment/#novuheat">о тепловом коврике</a> использован фрагмент презентации NovuMedical 2023 года, которую предоставила Светлана Бабак. <a href="https://novumedical.org/products/novuheat/">Описание NovuHeat у производителя</a>.</p>
      <p>Студийные фотографии и описание функций опубликованы на страницах производителя — <a href="https://novumedical.org/products/novueye/">маска NovuEye</a> и <a href="https://novumedical.org/products/toprelax/">накидка TopRelax</a>. Возможности EyeSystem, SpineSystem, SleepSystem и FootSystem описаны в <a href="https://system595la.com/ru/#goods">разделе об аппаратах System 5/95</a>. Оттуда же взяты фотографии этих моделей и Moxi.</p>
      <p>Фотографии BodyHealth, панели управления и пример использования опубликованы <a href="https://novumedical.org/products/bodyhealth/">на странице модели NovuMedical</a>.</p>
      <h2>Об Ассоциации</h2><p>${association.description} <a href="${association.url}">Официальная страница Ассоциации</a>.</p>
      <h2>Шрифт</h2><p>Сайт использует шрифт <a href="https://fonts.google.com/specimen/Inter">Inter из коллекции Google Fonts</a>. <a href="${p}assets/inter-OFL.txt">Лицензия SIL Open Font License 1.1</a>.</p>
    </section>`;
}

export function privacy(p) {
  return `${breadcrumbs(p, 'О сайте')}
    ${pageHead('О сайте', 'Договориться о первом посещении Центра здоровья и долголетия в Астрахани можно по телефону.')}
    <section class="container legal-copy"><h2>Звонок и маршрут</h2>
      <p>Ссылка с номером телефона открывает набор номера, ссылка с адресом — карту. Имя и телефон для этого вводить не нужно.</p>
      ${visitActions()}
      <h2>Видео из Одноклассников</h2><p>Плеер Одноклассников загружается, когда вы нажимаете кнопку просмотра. Запись также можно открыть по ссылке в самих Одноклассниках.</p>
      <h2>Настройки отображения</h2><p>Если вы включите версию для слабовидящих, браузер запомнит размер текста и выбранные цвета на этом устройстве. Кнопка «Обычная версия» возвращает исходный вид.</p>
    </section>`;
}
