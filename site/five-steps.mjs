import { breadcrumbs, icon } from './components.mjs';
import { centre } from './content.mjs';

const steps = [
  { start: 8.5, title: 'Абонемент на посещения', scene: 'В фильме новый участник получает абонемент на 25 дней бесплатных посещений. Условия в Астрахани уточните у Светланы при записи.' },
  { start: 17.2, title: 'Анкета и беседа', scene: 'Посетитель заполняет анкету, рассказывает о самочувствии и обсуждает с консультантом план посещений.' },
  { start: 29.2, title: 'Школа здоровья и долголетия', scene: 'На занятиях говорят о том, как устроено наше тело. Посмотрите, как группа делает разминку вместе с ведущей.' },
  { start: 41, title: 'Знакомство с оборудованием', scene: 'Консультант показывает, как работают аппараты. В этой главе можно рассмотреть маску для глаз и массажную накидку.' },
  { start: 50.2, title: 'Повторная встреча', scene: 'В фильме через 20 дней участника приглашают на повторное тестирование. Он снова встречается с консультантом и рассказывает о своём самочувствии.' }
];

function clockTime(seconds) {
  return '0:' + String(Math.floor(seconds)).padStart(2, '0');
}

export function fiveStepsPreview(p) {
  return `<section class="steps-preview container" aria-labelledby="steps-preview-title">
    <div class="steps-feature">
      <header class="steps-preview-intro">
        <h2 id="steps-preview-title">Пять шагов программы посещений</h2>
        <p>В коротком фильме о системе 5/95 показан путь от первой беседы до повторной встречи. Любую из пяти глав можно открыть отдельно.</p>
        <a class="text-link steps-film-link" href="${p}five-steps/">Открыть фильм · 57 секунд ${icon('arrow')}</a>
      </header>
      <ol class="steps-outline">${steps.map((step, index) => `<li>
        <a href="${p}five-steps/#step-${index + 1}"><span>${step.title}</span><time datetime="PT${step.start}S">${clockTime(step.start)}</time></a>
      </li>`).join('')}</ol>
    </div>
  </section>`;
}

export function fiveStepsPage(p) {
  return `${breadcrumbs(p, 'Пять шагов', ['rehabilitation/', 'Первое посещение'])}
    <div class="container steps-program">
      <header class="steps-page-head">
        <h1>Пять шагов программы посещений</h1>
        <p class="lead">За несколько встреч вы знакомитесь с консультантом, участвуете в школе здоровья и узнаёте, как работают аппараты. Эти пять шагов описаны в фильме о программе системы 5/95.</p>
      </header>
      <div class="steps-detail">
        <section class="steps-chapters" aria-labelledby="scenes-title"><h2 id="scenes-title">От знакомства до новой встречи</h2>
          <ol class="steps-scenes">${steps.map((step, index) => `<li id="step-${index + 1}"><h3>${step.title}</h3><p>${step.scene}</p>
            <button type="button" data-video-time="${step.start}" aria-controls="visit-film" aria-label="Смотреть фрагмент «${step.title}» с ${clockTime(step.start)}" hidden><span class="steps-play-icon" aria-hidden="true"></span>${clockTime(step.start)}</button></li>`).join('')}
          </ol>
        </section>
        <figure class="steps-video">
          <details class="steps-film-disclosure"><summary>Фильм «Пять шагов» · 57 секунд</summary>
            <video id="visit-film" controls playsinline preload="none" aria-label="Пять шагов программы посещений">
              <source src="${p}assets/five-steps.mp4" type="video/mp4">
              <track kind="captions" srclang="ru" label="Русские" src="${p}assets/five-steps-ru.vtt" default>
            </video>
            <a href="${p}assets/five-steps.mp4">Открыть фильм в формате MP4</a>
          </details>
          <figcaption>Фильм о центрах сети предоставила Светлана Бабак. Есть русские субтитры.</figcaption>
        </figure>
        <aside class="steps-local" aria-labelledby="steps-local-title">
          <h2 id="steps-local-title">«Здоровый пенсионер» в Астрахани</h2>
          <p>Первое занятие в зале на Савушкина бесплатное. Можно прийти вместе с близким человеком.</p>
          <p>Спросите у Светланы, когда собирается группа и какие условия программы сейчас действуют в Астрахани.</p>
          <a class="text-link" href="${centre.phoneHref}" aria-label="Позвонить Светлане ${centre.phone}">${icon('phone')}${centre.phone}</a>
          <a href="${p}rehabilitation/">О первом посещении</a>
        </aside>
      </div>
    </div>`;
}
