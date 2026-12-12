import { centre, centreStories, centreVideos } from './content.mjs';
import { breadcrumbs, icon } from './components.mjs';

export function reviewsPage(p) {
  const video = centreVideos.feedback;
  const story = centreStories.find(item => item.videoId === video.id);
  return `${breadcrumbs(p, 'Отзывы')}
    <div class="container visitor-account">
      <h1>Отзывы</h1>
      <article class="visitor-story" aria-labelledby="visitor-story-title">
        <div class="visitor-story-copy">
          <h2 id="visitor-story-title">${story.title}</h2>
          <p class="interview-meta"><time datetime="${video.date}">${video.published} года</time> · ${video.duration}</p>
          <p>«Три месяца», — отвечает посетительница на вопрос, как давно она ходит в центр. В разговоре она вспоминает, почему пришла на занятия, и рассказывает о своём самочувствии.</p>
          <p class="archive-meta">В записи упоминается инсулин. Изменение дозы обсуждают с лечащим врачом.</p>
        </div>
        <div class="visitor-recording">
          <h3>Из архива Светланы Бабак</h3>
          <p><a href="${video.url}">Смотреть отзыв в Одноклассниках</a></p>
          <a href="${p}articles/${story.slug}/">Публикация в архиве центра</a>
        </div>
      </article>
      <div class="visitor-afterword">
        <a class="button" href="${p}rehabilitation/">Как прийти на первую встречу ${icon('arrow')}</a>
        <p>Уже были в центре? <a href="${centre.phoneHref}">Рассказать Светлане о своём посещении</a> можно по телефону.</p>
      </div>
    </div>`;
}
