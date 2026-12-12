import { breadcrumbs, icon } from './components.mjs';
import { centre } from './content.mjs';

export function rehabilitation(p) {
  return `${breadcrumbs(p, 'Первое посещение')}
  <div class="container visit-opening">
    <header class="visit-opening-copy"><h1>Первое посещение</h1>
      <p class="lead">Приходите на бесплатное знакомство с программой «Здоровый пенсионер». Посмотрите, как проходит занятие школы здоровья, и задайте свои вопросы консультанту.</p>
      <p>Запись ведёт ${centre.contact}. Расскажите, что вам интересно, и Светлана подскажет, в какой день лучше прийти. Можно взять с собой близкого человека.</p>
      <div class="visit-entry-actions"><a class="button" href="${centre.phoneHref}" aria-label="Позвонить в центр для записи, ${centre.phone}">${icon('phone')}Позвонить в центр</a>
        <a href="${p}booking/">Что уточнить при записи</a></div>
    </header>
    <figure class="visit-welcome-photo">
      <img src="${p}assets/network-welcome.webp" width="1152" height="768" alt="У входа сотрудница и посетительница в платье с цветами держат жёлтую карточку. За ними ждёт мужчина.">
      <figcaption>Встреча посетителей в одном из центров NovuMedical. <a href="${p}media/#centre-photographs">Фото сети</a></figcaption>
    </figure>
  </div>
  <div class="container visit-plan">
    <div class="visit-chapters">
      <section id="first-visit"><h2>С чего начать</h2>
        <p>В зале на Савушкина собираются люди старшего возраста. Светлана познакомит вас с группой. Можно сначала посидеть рядом и понаблюдать, а после занятия поговорить с теми, кто ходит сюда давно.</p></section>
      <section id="school"><h2>Школа здоровья и долголетия</h2>
        <p>На встречах разбирают, как устроено наше тело, и вместе делают лёгкую разминку. Можно повторять движения за ведущей в своём темпе. Если какое-то упражнение понравится, попросите показать его ещё раз, чтобы запомнить для дома.</p>
        <a href="${p}five-steps/#step-3">Как устроена программа посещений</a></section>
      <section id="visits"><h2>Как знакомятся с аппаратами</h2>
        <p>Например, при знакомстве с массажной накидкой консультант помогает удобно сесть, расположить её на плечах и выбрать интенсивность массажа. Скажите, если хочется сделать массаж мягче или остановиться.</p>
        <a href="${p}equipment/">Аппараты системы 5/95</a></section>
      <section id="after-visit"><h2 id="at-home">Перед следующей встречей</h2>
        <p>Узнайте у Светланы, какую тему группа будет разбирать дальше, когда состоится встреча и на каких условиях можно продолжить занятия. Участники собираются и по праздникам. На День России они подготовили целое выступление.</p>
        <div class="visit-plan-links"><a href="${p}articles/den-rossii-v-centre/">День России в зале</a><a href="${p}reviews/">Рассказ посетительницы</a></div></section>
    </div>
    <div class="visit-support">
      <aside class="visit-prep"><h2>Перед поездкой</h2>
        <p>${centre.address}. Приходите в удобной одежде и возьмите сменную обувь.</p>
        <nav class="visit-prep-links" aria-label="Подготовиться к поездке">
          <a href="${p}contacts/">Карта и телефоны центра</a>
          <a href="${p}articles/first-visit/">Памятка перед поездкой</a>
          <a href="${centre.phoneHref}">Позвонить ${centre.phone}</a>
        </nav>
      </aside>
      <figure class="visit-welcome-photo">
        <img src="${p}assets/centre-ageing-better-seated-exercise.webp" width="1800" height="1200" loading="lazy" alt="Группа выполняет разминку для плеч, сидя на стульях">
        <figcaption>Разминка в группе · <a href="${p}media/#centre-photographs">Centre for Ageing Better</a></figcaption>
      </figure>
      <nav class="visit-prep-links" id="video-iz-zala" aria-labelledby="archive-clips">
        <h2 id="archive-clips">Из архива Светланы</h2>
        <a href="${p}articles/zanyatie-v-zale/">Занятие с накидкой · 1 мин 39 с</a>
        <a href="${p}articles/novueye-v-kresle/">Маска для глаз · 22 секунды</a>
      </nav>
    </div>
  </div>`;
}
