// Locally served excerpts. Keep the title, duration, accessible description and poster together.
export const films = {
  visit: {
    file: 'network-visit', seconds: 19, title: 'Встреча в центре',
    description: 'Посетительницу встречают у двери, беседуют с ней и показывают массажную накидку и маску.',
    credit: 'Фильм NovuMedical о центрах сети'
  },
  movement: {
    file: 'network-movement', seconds: 13, title: 'Разминка на свежем воздухе',
    description: 'Участники встречи NovuMedical поднимают руки, повторяют движения вместе и машут в камеру.',
    credit: 'Встреча участников сети NovuMedical'
  },
  wrap: {
    file: 'network-wrap', seconds: 6, title: 'Как надеть накидку',
    description: 'Женщина помогает мужчине расположить накидку на плечах и показывает кнопки на ручке.',
    credit: 'Фильм System 5/95'
  },
  heat: {
    file: 'novuheat-preview', seconds: 16, title: 'Как настроить коврик NovuHeat',
    description: 'Женщина раскладывает коврик на диване и меняет температуру на пульте.',
    credit: 'Видео производителя NovuMedical'
  }
};

export function filmPreview(prefix, key) {
  const film = films[key];
  const src = prefix + 'assets/' + film.file;
  const time = '0:' + String(film.seconds).padStart(2, '0');
  return `<figure class="film-preview">
    <div class="video-preview">
      <video id="${film.file}" width="1280" height="720" controls muted playsinline preload="none" poster="${src}.jpg" aria-label="${film.title}. ${film.description}" aria-describedby="${key}-caption">
        <source src="${src}.mp4" type="video/mp4">
        <a href="${src}.mp4">Открыть видео «${film.title}»</a>
      </video>
      <button type="button" class="preview-start" aria-controls="${film.file}" aria-label="Смотреть видео «${film.title}», ${film.seconds} секунд без звука" hidden><span aria-hidden="true">${time}</span></button>
    </div>
    <figcaption id="${key}-caption"><strong>${film.title}</strong>${film.credit} · ${film.seconds} секунд без звука</figcaption>
  </figure>`;
}
