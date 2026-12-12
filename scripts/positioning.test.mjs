import { execFileSync } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: root, stdio: 'pipe' });

async function collectPages(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectPages(file));
    else if (entry.name === 'index.html') files.push(file);
  }
  return files;
}

const files = await collectPages(path.join(root, 'dist'));
const rendered = await Promise.all(files.map(async file => ({
  route: path.relative(path.join(root, 'dist'), file).replaceAll('\\', '/'),
  html: await readFile(file, 'utf8')
})));

// Inspect what visitors read and assistive technology announces. Technical
// route names and CSS classes deliberately remain compatible with old links.
function readableContent(html) {
  const attributes = [...html.matchAll(/\b(?:aria-label|alt|title|content)="([^"]*)"/giu)].map(match => match[1]);
  const text = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/giu, '')
    .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  return [text, ...attributes].join(' ');
}

const healthSlugs = ['blood-pressure', 'swollen-ankles', 'sleep', 'back-pain', 'knee-arthritis', 'steady-walking', 'diabetes-foot-care', 'vision-changes'];
const healthPaths = new Set(healthSlugs.map(slug => `articles/${slug}/index.html`));
const articles = rendered.filter(page => healthPaths.has(page.route));
const mainContent = html => html.match(/<main\b[\s\S]*?<\/main>/iu)?.[0] ?? '';
const home = rendered.find(page => page.route === 'index.html');
const homeMain = mainContent(home.html);
const homeSections = [...homeMain.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/giu)].map(match => match[0]);
const homeHero = homeSections[0];
const heroFigures = [...homeHero.matchAll(/<figure\b[^>]*>[\s\S]*?<\/figure>/giu)].map(match => match[0]);
const approvedStories = new Map([
  ['zanyatie-v-zale', ['2023-03-07', '4414548478691', 'zanyatie.jpg']],
  ['otzyv-posetitelnitsy', ['2023-01-27', '4274475829987', 'feedback.jpg']],
  ['den-pensionera', ['2025-09-24', '9605424941795', 'den-pensionera.webp']],
  ['den-rossii-v-centre', ['2024-06-19', '7050131409635', 'den-rossii-astrakhan.jpg']],
  ['novueye-v-kresle', ['2023-01-18', '4247297264355', 'novueye-ok.jpg']],
  ['teplovoy-kovrik-voprosy', ['2026-10-08', null, 'novuheat-autumn.jpg']],
  ['kogda-vyveski-rasplyvayutsya', ['2026-03-17', null, 'vision-street-ok.jpg']]
]);
const photoSources = new Map([
  ['teplovoy-kovrik-voprosy', 'https://ok.ru/profile/583466162659/statuses/157546717183459'],
  ['kogda-vyveski-rasplyvayutsya', 'https://ok.ru/profile/583466162659/statuses/157318563626467']
]);
const relatedGuides = new Map([
  ['novueye-v-kresle', 'vision-changes'],
  ['teplovoy-kovrik-voprosy', 'blood-pressure'],
  ['kogda-vyveski-rasplyvayutsya', 'vision-changes']
]);
const stories = rendered.filter(page => /^articles\/[^/]+\/index\.html$/.test(page.route) && approvedStories.has(page.route.split('/')[1]));
const archiveRoutes = new Set(['articles/index.html', ...stories.map(page => page.route)]);
const editorialRoutes = new Set([...archiveRoutes, ...healthPaths]);

// Resolve real links as the browser does on a repository subpath, even when a
// card includes an illustration, a title and an excerpt inside the same anchor.
function linksInMain({ route, html }, markup = mainContent(html)) {
  const base = new URL(route, 'https://site.test/prototype/');
  return [...markup.matchAll(/<a\b[^>]*?\bhref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/giu)].map(match => {
    const url = new URL(match[1].replaceAll('&amp;', '&'), base);
    return { url, label: match[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() };
  });
}

test('the established pages, eight health guides and centre archive are built', () => {
  assert.equal(stories.length, approvedStories.size);
  assert.equal(rendered.length, 17 + healthSlugs.length + stories.length);
  assert.equal(articles.length, 8);
  assert(rendered.some(page => page.route === 'articles/first-visit/index.html'));
  assert(rendered.some(page => page.route === 'five-steps/index.html'));
});

for (const { route, html } of rendered) {
  test(`${route} keeps the centre identity and visit-only positioning`, () => {
    const publicCopy = readableContent(html);
    if (!editorialRoutes.has(route)) {
      assert.doesNotMatch(publicCopy, /реабилитац/iu);
      assert.doesNotMatch(publicCopy, /(?<!\p{L})(?:покуп[ак]|купить|продаж|приобрест|приобрет|заказать|доставк|корзин|каталог|(?:стоимость|цена|цену|цены)\s+(?:на\s+)?(?:аппарат|модел|оборудован))/iu,
        'Service pages must guide a visit, including on former shop routes');
      assert.doesNotMatch(publicCopy, /(?:выбрать|выбор[ае]?|подобрать|подбор[ае]?)\s+(?:модел|аппарат|оборудован)/iu);
    } else {
      // A health source may discuss rehabilitation or buying a walking aid.
      // It must never turn this centre into a clinic or a shop.
      assert.doesNotMatch(publicCopy, /наш(?:ем|его|им)?\s+реабилитационн|(?:купить|заказать|прода[её]м)\s+(?:аппарат|оборудован)|узнать\s+(?:стоимость|цену)\s+(?:аппарат|оборудован)|добавить\s+в\s+корзину/iu);
    }
    assert.doesNotMatch(publicCopy, /(?:систем[аы]\s*5\/95|BodyHealth)\s+(?:лечит|излечивает|нормализует давление|восстанавливает зрение|гарантирует выздоровление)/iu);
    for (const brand of html.matchAll(/<a\b(?=[^>]*\bclass="[^"]*\bbrand\b[^"]*")[^>]*>[\s\S]*?<\/a>/giu)) {
      assert.doesNotMatch(readableContent(brand[0]), /факел/iu, 'The address landmark must not become the centre brand');
    }
    const header = html.match(/<header\b[\s\S]*?<\/header>/iu)?.[0] || '';
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/iu)?.[0] || '';
    for (const region of [header, footer]) {
      assert.match(readableContent(region), /Центр здоровья и долголетия/u);
    }
  });
}

test('the first screen invites visitors to a named programme and makes the first call clear', () => {
  const title = homeHero.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/iu)?.[1];
  assert.equal(title, '«Здоровый пенсионер»');
  const copy = readableContent(homeHero);
  for (const topic of [/Астрахан/iu, /Савушкина/u, /зрени/iu, /спине/iu, /суставах/iu,
    /школу здоровья/iu, /разминк/iu, /общени/iu, /5\/95/u, /первое занятие бесплатно/iu]) assert.match(copy, topic);
  const links = linksInMain(home, homeHero);
  assert(links.some(link => link.url.href === 'tel:+79093738094' && /записаться/iu.test(link.label)));
  assert(links.every(link => link.url.href === 'tel:+79093738094'));
  assert.match(copy, /\+7 909 373-80-94/u);
  assert.match(copy, /Савушкина, 46А, ТЦ «Факел»/u);
  assert.match(copy, /Светлана Бабак/u);
  assert.match(copy, /понедельника по субботу/iu);
  assert.doesNotMatch(copy, /NovuEye|TopRelax|EyeSystem|SpineSystem|SleepSystem|FootSystem|BodyHealth|NovuHeat|\bMoxi\b/iu);
  assert.doesNotMatch(readableContent(homeMain), /(?:25|30)\s*(?:дней|мест)|месяц бесплатно/iu);
});

function homeSection(id) {
  const matches = homeSections.filter(section => section.split('>')[0].includes('id="' + id + '"'));
  assert.equal(matches.length, 1, 'Expected one home section #' + id);
  return matches[0];
}

test('the visit and school come before the equipment, archive and invitation', () => {
  const sequence = ['about-centre', 'first-meeting', 'visit-reasons', 'technology', 'for-families', 'visit-questions', 'appointment'];
  const indices = sequence.map(id => homeMain.indexOf(homeSection(id)));
  assert.deepEqual(indices, [...indices].sort((a,b) => a - b));
  const visit = homeSection('first-meeting');
  assert.match(visit, /с близким человеком/iu);
  assert.match(visit, /просто посмотреть/iu);
  assert.doesNotMatch(visit, /<ol\b/u, 'Avoid competing numbered sequences on the same page');
  for (const topic of [/Светлана/u, /групп/iu, /разминк/iu, /в своём темпе/iu, /консультант/iu, /накидк/iu]) {
    assert.match(readableContent(visit), topic);
  }
  assert(linksInMain(home, visit).some(link => link.url.pathname === '/prototype/rehabilitation/'));
});

test('the home header offers shortcuts within this page and leaves in-depth navigation in the footer', () => {
  const masthead = home.html.match(/<header\b[\s\S]*?<\/header>/iu)[0];
  const shortcuts = masthead.match(/<nav\b[\s\S]*?<\/nav>/iu)[0];
  assert.doesNotMatch(masthead, /menu-toggle|aria-controls="main-nav"/u);
  const links = linksInMain(home, shortcuts);
  assert.deepEqual(links.map(link => link.url.hash), ['#first-meeting', '#visit-reasons', '#appointment']);
  for (const { url, label } of links) {
    assert.equal(url.pathname, '/prototype/index.html');
    assert(label);
    homeSection(url.hash.slice(1));
  }
  const footer = home.html.match(/<footer\b[\s\S]*?<\/footer>/iu)[0];
  for (const route of ['rehabilitation/', 'five-steps/', 'equipment/', 'reviews/', 'articles/', 'contacts/']) {
    assert(linksInMain(home, footer).some(link => link.url.pathname === '/prototype/' + route));
  }
});

test('the five steps and local visit conditions are readable before leaving the landing page', () => {
  const school = homeSection('visit-reasons');
  assert.match(school, /Школа здоровья и долголетия/u);
  const list = school.match(/<ol\b[^>]*>[\s\S]*?<\/ol>/u)[0];
  const steps = [...list.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gu)].map(match => readableContent(match[1]));
  assert.equal(steps.length, 5);
  [/абонемент/iu, /анкет/iu, /школ/iu, /оборудован|аппарат/iu, /повторн/iu].forEach((term, i) => assert.match(steps[i], term));
  assert.doesNotMatch(list, /<a\b|<button\b/u);
  assert.match(school, /фильм[^.]{0,80}сет/iu);
  assert.match(school, /услови[^.]{0,80}Астрахан/iu);
  assert(linksInMain(home, school).some(link => link.url.pathname === '/prototype/five-steps/'));
});

test('optional guides follow the invitation and families can reach Svetlana directly', () => {
  const reading = homeSection('reading');
  assert(homeMain.indexOf(reading) > homeMain.indexOf(homeSection('appointment')));
  for (const target of ['articles/vision-changes/', 'articles/back-pain/', 'articles/knee-arthritis/']) {
    assert(linksInMain(home, reading).some(link => link.url.pathname === '/prototype/' + target && link.label), target);
  }
  const family = homeSection('for-families');
  assert.match(family, /Светлана Михайловна Бабак/u);
  assert.match(family, /вместе с мамой или папой/iu);
  assert(linksInMain(home, family).some(link => link.url.href === 'tel:+79093738094' && /расписание/iu.test(link.label)));
});

test('the visit checklist and all other essential details are visible without expanding controls', () => {
  assert.doesNotMatch(homeMain, /<details\b|<summary\b|aria-expanded="false"/iu);
  const preparation = homeSection('visit-questions');
  const answers = [...preparation.matchAll(/<dt>([^<]+)<\/dt><dd>([\s\S]+?)<\/dd>/gu)];
  assert.equal(answers.length, 5);
  for (const [, question, answer] of answers) {
    assert.match(question, /\?/u);
    assert.match(answer, /[а-яё]/iu);
  }
  for (const term of [/бесплатн/iu, /дальн|продолж/iu, /одежд/iu, /справк/iu,
    /сменную обувь/iu, /просто посмотреть/iu, /ступен/iu, /этаж/iu, /время/iu]) assert.match(preparation, term);
});

test('the articles hub leads with practical guides and keeps every archived story reachable', () => {
  const hub = rendered.find(page => page.route === 'articles/index.html');
  const main = mainContent(hub.html);
  assert.match(main, /<h1\b[^>]*>\s*Статьи\s*<\/h1>/iu);
  const guides = main.indexOf('id="health"');
  const archive = [...main.matchAll(/<details\b[^>]*>[\s\S]*?<\/details>/giu)]
    .find(match => match[0].includes('id="archive-index-title"'));
  assert(guides >= 0 && archive && archive.index > guides, 'Practical guides precede the optional archive');
  const hubLinks = linksInMain(hub);
  const site = 'https://site.test/prototype/';
  const archivedLinks = linksInMain(hub, archive[0]);
  for (const slug of approvedStories.keys()) {
    assert(archivedLinks.some(link => link.url.href === site + 'articles/' + slug + '/'), slug);
  }
  for (const page of [...stories, ...articles]) {
    const url = site + page.route.replace(/index\.html$/, '');
    assert(hubLinks.some(link => link.url.href === url && /[а-яё]/iu.test(link.label)),
      `The hub needs a text link to ${url}`);
  }
  for (const suffix of ['articles/first-visit/', 'articles/first-visit/#documents']) {
    assert(hubLinks.some(link => link.url.href === site + suffix && link.label), `The visit guide remains reachable at ${suffix}`);
  }
});

test('illustrations and real photographs are distinguished from Astrakhan archive footage', () => {
  assert.equal(heroFigures.length, 1);
  assert.match(heroFigures[0], /assets\/programme-group\.webp/);
  assert.match(heroFigures[0], /fetchpriority="high"/);
  assert.match(heroFigures[0], /alt="Иллюстрация[^"]+"/u);
  const media = mainContent(rendered.find(page => page.route === 'media/index.html').html);
  assert.match(media, /создали с помощью ИИ/u);
  assert.match(media, /pexels\.com\/photo\/seniors-exercising-11674389/);
  assert.match(media, /novumedical\.org\/wp-content\/uploads\/2020\/07\/slides-2\.jpg/);
  const visit = mainContent(rendered.find(page => page.route === 'rehabilitation/index.html').html);
  assert.match(visit, /centre-ageing-better-seated-exercise\.webp/);
  assert.match(homeSection('for-families'), /astrakhan-lesson-poster\.jpg/);
  assert.match(media, /2024 года/u);
  assert.match(media, /Савушкина/u);
  assert.match(media, /Рисунки для трёх статей[^.]+с помощью ИИ/u);
  for (const slug of ['vision-changes', 'back-pain', 'knee-arthritis']) {
    const cover = 'assets/guide-' + slug + '.webp';
    const page = articles.find(item => item.route === 'articles/' + slug + '/index.html');
    for (const html of [homeSection('reading'), mainContent(page.html)]) {
      assert(html.includes(cover), cover);
      assert.match(html, /<img class="guide-art" [^>]*loading="lazy" alt=""/);
    }
  }
  assert.match(visit, /Фото сети/u);
  assert.match(visit, /media\/#centre-photographs/);
});

test('short films start on request with audio, Russian captions and local covers', async () => {
  const section = homeSection('technology');
  const equipment = mainContent(rendered.find(page => page.route === 'equipment/index.html').html);
  const films = [
    [homeSection('first-meeting'), 'network-visit', 19],
    [homeSection('visit-reasons'), 'network-movement', 13],
    [section, 'network-wrap', 6],
    [equipment, 'novuheat-preview', 16]
  ];
  assert.equal((homeMain.match(/<video\b/g) || []).length, 3);
  assert.match(homeHero, /data-start-film="network-visit" hidden/u);
  for (const [main, file, seconds] of films) {
    const players = [...main.matchAll(/<video\b[^>]*>[\s\S]*?<\/video>/giu)];
    assert.equal(players.length, 1);
    const film = players[0][0];
    assert.match(film, /controls playsinline preload="none"/u);
    assert.doesNotMatch(film, /autoplay|loop|muted/iu);
    assert(film.includes('id="' + file + '"'));
    assert(film.includes('assets/' + file + '.jpg'));
    assert(film.includes('assets/' + file + '.mp4'));
    assert.match(film, /aria-label="[^"]+" aria-describedby="[^"]+"/u);
    assert(main.includes('aria-controls="' + file + '"'));
    assert(main.includes('со звуком, ' + seconds + ' секунд'));
    assert.match(film, /<track kind="captions" srclang="ru"[^>]+ default>/u);
    assert(film.includes('assets/' + file + '-ru.vtt"'));
    const captions = await readFile(path.join(root, 'dist/assets', file + '-ru.vtt'), 'utf8');
    assert.match(captions, /^WEBVTT/u);
    const cues = [...captions.matchAll(/^00:00:(\d{2}\.\d{3}) --> 00:00:(\d{2}\.\d{3})\r?\n\S/gmu)];
    assert(cues.length > 0 && cues.every((cue, i) =>
      Number(cue[1]) < Number(cue[2]) && Number(cue[2]) <= seconds &&
      (!i || Number(cue[1]) >= Number(cues[i - 1][2]))), file + ': caption timing');
    const video = await readFile(path.join(root, 'dist/assets', file + '.mp4'));
    assert(video.includes('soun') && video.includes('mp4a'), file + ': missing audio track');
  }
  assert.doesNotMatch(homeMain + equipment, /без звука/iu);
  assert.doesNotMatch(homeMain + equipment, /data-ok-player|<iframe|feedback\.jpg|den-rossii-astrakhan\.jpg/iu);
  assert.match(homeSection('first-meeting'), /центрах сети/u);
  assert.match(section, /Японии и Южной Кореи/u);
  assert.match(section, /novumedical\.org\/o-nas\//u);
  for (const topic of [/вибрац/iu, /сил[ау] массажа/iu, /температур/iu, /консультант/iu]) assert.match(section, topic);
  for (const name of ['novueye', 'novuheat', 'toprelax']) assert(section.includes('equipment/#' + name));
  for (const name of ['novueye', 'novuheat', 'toprelax', 'moxi', 'bodyhealth']) {
    assert(equipment.includes('id="' + name + '"'), name);
  }
});

test('every article has a distinct title, subheadings and named source links', () => {
  const titles = new Set();
  for (const page of articles) {
    const article = mainContent(page.html).match(/<article\b[\s\S]*?<\/article>/iu)?.[0] ?? '';
    const headings = [...article.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/giu)];
    assert.equal(headings.length, 1, `${page.route}: one article title`);
    const title = readableContent(headings[0][1]).trim();
    assert(/[а-яё]/iu.test(title) && !titles.has(title), `${page.route}: unique readable article title`);
    titles.add(title);
    assert.match(article, /<h2\b[^>]*>[^<\s]/iu, `${page.route}: named sections`);
    const sources = article.match(/<section\b[^>]*\bclass="[^"]*\bhealth-sources\b[^"]*"[^>]*>([\s\S]*?)<\/section>/iu)?.[1] ?? '';
    const sourceLinks = [...sources.matchAll(/<a\b[^>]*?\bhref="(https?:\/\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/giu)];
    assert(sourceLinks.length > 0, `${page.route}: sources must have actual links`);
    assert.equal(sourceLinks.length, [...sources.matchAll(/<li\b/gi)].length, `${page.route}: every listed source needs a link`);
    for (const [, address, name] of sourceLinks) {
      const url = new URL(address.replaceAll('&amp;', '&'));
      assert.equal(url.protocol, 'https:', `${page.route}: secure source link`);
      assert(url.pathname !== '/', `${page.route}: link to the referenced material`);
      assert(/[\p{L}]/u.test(name.replace(/<[^>]+>/g, '').replace(/https?:\/\/\S+/g, '')), `${page.route}: source links need publication names`);
    }
    assert(linksInMain(page).some(link => link.url.href === 'https://site.test/prototype/articles/' && link.label),
      `${page.route}: readers can return to all articles`);
  }
});

test('each centre story identifies its original dated OK publication', () => {
  for (const page of stories) {
    const main = mainContent(page.html);
    const article = main.match(/<article\b[\s\S]*?<\/article>/iu)?.[0] ?? '';
    const slug = page.route.split('/')[1];
    const [date, videoId, poster] = approvedStories.get(slug);
    assert.equal([...article.matchAll(/<h1\b/giu)].length, 1, `${page.route}: one story title`);
    assert(article.includes(`<time datetime="${date}">`), `${page.route}: original publication date`);
    const links = linksInMain(page, article);
    const original = videoId ? 'https://ok.ru/video/' + videoId : photoSources.get(slug);
    assert(links.some(link => link.url.href === original && link.label), `${page.route}: direct source fallback`);
    const players = [...article.matchAll(/<button\b[^>]*\bdata-ok-player="([^"]+)"[^>]*>/gi)];
    assert.deepEqual(players.map(match => match[1]), videoId ? [videoId] : [], `${page.route}: only source videos have a play button`);
    assert(article.includes('assets/' + poster + '"'), `${page.route}: matching local cover`);
    assert.doesNotMatch(article, /<(?:iframe|video|audio)\b/i, `${page.route}: no embedded player on first load`);
    if (!videoId) {
      assert.doesNotMatch(article, /data-video-frame|data-ok-player|ok\.ru\/video/iu, `${page.route}: no video controls or video links for a photo story`);
      assert.doesNotMatch(readableContent(article), /видео|смотреть (?:запись|ролик)/iu, `${page.route}: its source and media are labelled as a publication`);
    }
    if (relatedGuides.has(slug)) {
      const related = 'https://site.test/prototype/articles/' + relatedGuides.get(slug) + '/';
      assert(linksInMain(page).some(link => link.url.href === related && link.label), `${page.route}: related health guide`);
    }
    assert(linksInMain(page).some(link => link.url.href === 'https://site.test/prototype/articles/' && link.label),
      `${page.route}: return to the articles hub`);
  }
});

test('the association and equipment illustrations have sources on the relevant pages', () => {
  const main = route => rendered.find(page => page.route === route)?.html.match(/<main\b[\s\S]*?<\/main>/iu)?.[0] ?? '';
  assert.match(main('media/index.html'), /href="https:\/\/novumedical\.org\/o-nas\/"/);
  assert.match(main('equipment/bodyhealth/index.html'), /href="https:\/\/novumedical\.org\/products\/bodyhealth\/"/);
  const sources = readableContent(main('media/index.html'));
  assert.match(sources, /(?:фото|иллюстрац)/iu);
  assert.match(sources, /(?:NovuMedical|5\s*\/\s*95)/iu);
});

test('the feedback area does not reuse the retired sample testimonials or ratings', () => {
  const reviews = rendered.find(page => page.route === 'reviews/index.html');
  assert(reviews, 'Old review links need a visitor page');
  const main = reviews.html.match(/<main\b[\s\S]*?<\/main>/iu)?.[0] ?? '';
  assert.match(readableContent(main), /(?:отзыв|отклик|впечатлен|впечатлён|посетител)/iu);
  const retiredQuotes = [
    'Я пришла с несколькими вопросами',
    'Сначала кнопки на аппарате показались сложными',
    'Понравилось, что можно спокойно сесть',
    'Я присматривала аппарат для дома'
  ];
  for (const { route, html } of rendered) {
    const text = readableContent(html);
    for (const sample of retiredQuotes) assert(!text.includes(sample), `${route}: retired placeholder testimonial`);
    assert.doesNotMatch(html, /aggregateRating|reviewRating|itemprop="ratingValue"/iu);
  }
});

test('dated local stories are available deliberately, without low-resolution covers on landing pages', () => {
  const archive = homeSection('for-families');
  assert.match(archive, /id="video-iz-zala"/);
  for (const date of ['2023-01-27','2023-03-07','2024-06-19']) assert(archive.includes('datetime="' + date + '"'));
  const links = linksInMain(home, archive);
  for (const href of ['https://ok.ru/video/4414548478691','https://site.test/prototype/reviews/',
    'https://site.test/prototype/articles/den-rossii-v-centre/']) {
    assert(links.some(link => link.url.href === href && link.label), href);
  }
  const reviews = mainContent(rendered.find(page => page.route === 'reviews/index.html').html);
  assert.match(reviews, /https:\/\/ok\.ru\/video\/4274475829987/u);
  assert.match(reviews, /2023-01-27/u);
  assert.match(reviews, /articles\/otzyv-posetitelnitsy\//u);
  assert.doesNotMatch(reviews, /data-ok-player|<iframe|feedback\.jpg/u);
});

test('a closing invitation keeps the real address, call action and directions together', () => {
  const invitation = homeSection('appointment');
  const links = linksInMain(home, invitation);
  assert.match(invitation, /href="\.\/assets\/centre-contact\.vcf" download=/u);
  assert.match(invitation, /Астрахань, ул\. Савушкина, 46А, ТЦ «Факел»/u);
  assert(links.some(link => link.url.href === 'tel:+79093738094' && /Позвонить/iu.test(link.label)));
  assert(links.some(link => link.url.hostname === 'yandex.ru' && link.url.pathname === '/maps/' && link.label));
  for (const path of ['booking/','contacts/']) assert(links.some(link => link.url.pathname === '/prototype/' + path && link.label));
});

test('the downloadable contact includes both phone numbers and the address in UTF-8', async () => {
  const contacts = rendered.find(page => page.route === 'contacts/index.html');
  assert.match(mainContent(contacts.html), /<a\b(?=[^>]*\bdownload\b)(?=[^>]*href="\.\.\/assets\/centre-contact\.vcf")[^>]*>/iu);
  const file = await readFile(path.join(root, 'dist/assets/centre-contact.vcf'));
  const text = new TextDecoder('utf-8', { fatal: true }).decode(file);
  assert.doesNotMatch(text.replaceAll('\r\n', ''), /[\r\n]/);
  assert(text.split('\r\n').every(line => Buffer.byteLength(line) <= 75));
  const lines = text.replace(/\r\n[ \t]/g, '').split('\r\n');
  assert.deepEqual(lines.slice(0, 2), ['BEGIN:VCARD', 'VERSION:3.0']);
  assert.deepEqual(lines.slice(-2), ['END:VCARD', '']);
  for (const expected of [
    'FN:Центр здоровья и долголетия',
    'TEL;TYPE=WORK,VOICE,PREF:+79093738094', 'TEL;TYPE=WORK,VOICE:+79170867329',
    'ADR;TYPE=WORK:;;ул. Савушкина\\, 46А\\, ТЦ «Факел»;Астрахань;;;Россия',
    'NOTE:Консультант — Светлана Михайловна Бабак'
  ]) assert(lines.includes(expected), expected);
});

test('the first visit explains the school and leads to archive clips without embedding them', () => {
  const visit = rendered.find(page => page.route === 'rehabilitation/index.html');
  const main = mainContent(visit.html);
  const text = readableContent(main);
  assert.match(text, /Здоровый пенсионер/u);
  assert.match(main, /id="school"[\s\S]*?Школа здоровья и долголетия/u);
  assert.match(text, /разминк/iu);
  assert.match(text, /сменную обувь/iu);
  assert.doesNotMatch(main, /<(?:iframe|video)\b|data-ok-player/iu);
  assert.match(main, /id="video-iz-zala"/u);
  const links = linksInMain(visit);
  for (const target of ['booking/', 'five-steps/#step-3', 'articles/first-visit/', 'articles/zanyatie-v-zale/', 'articles/novueye-v-kresle/']) {
    assert(links.some(link => link.url.href === 'https://site.test/prototype/' + target && link.label), target);
  }
});

test('editorial pages link back to the first visit or its school section', () => {
  for (const page of rendered.filter(page => editorialRoutes.has(page.route))) {
    const section = healthPaths.has(page.route) ? '#school' : '';
    assert(linksInMain(page).some(link => link.url.href === 'https://site.test/prototype/rehabilitation/' + section && link.label),
      page.route + ': link back to the visit guide');
  }
});

test('visitors can ask about the duration and route before travelling together', () => {
  const booking = rendered.find(page => page.route === 'booking/index.html');
  const memo = rendered.find(page => page.route === 'articles/first-visit/index.html');
  const contacts = rendered.find(page => page.route === 'contacts/index.html');
  for (const page of [booking, memo, contacts]) {
    const text = readableContent(mainContent(page.html));
    assert.match(text, /Здоровый пенсионер/u);
    assert.match(text, /ступен/iu);
    const links = linksInMain(page);
    assert(links.some(link => link.url.href === 'tel:+79093738094' && link.label));
    assert(links.some(link => link.url.origin === 'https://yandex.ru' &&
      link.url.searchParams.get('text') === 'Астрахань, ул. Савушкина, 46А, ТЦ «Факел»' && link.label));
    if (page !== memo) assert(links.some(link => link.url.href === 'tel:+79170867329' && link.label));
    if (page !== contacts) {
      assert.match(text, /сколько (?:длится|времени)/iu);
      assert.match(text, /вдвоём|близким человеком/iu);
    }
  }
  assert.match(readableContent(mainContent(memo.html)), /сменную обувь/iu);
});

test('the five-step guide keeps every old chapter address and optional film', async () => {
  const stepsTitle = /(?:пять|5)\s+шагов/iu;
  assert(rendered.some(page => page.route !== 'five-steps/index.html' &&
    linksInMain(page).some(link => link.url.pathname === '/prototype/five-steps/' && link.label)), 'The programme is reachable from the site');
  const steps = rendered.find(page => page.route === 'five-steps/index.html');
  assert(steps, 'The five-step guide must be built');
  const main = mainContent(steps.html);
  assert.match(readableContent(main), stepsTitle);
  const chapters = [...main.matchAll(/<li\b[^>]*>\s*<h[2-4]\b[^>]*>([^<]+)<\/h[2-4]>([\s\S]*?)<\/li>/giu)];
  const titles = chapters.map(match => match[1].trim());
  assert.deepEqual(titles, [
    'Абонемент на посещения', 'Анкета и беседа', 'Школа здоровья и долголетия',
    'Знакомство с оборудованием', 'Повторная встреча'
  ]);
  const times = chapters.map(match => {
    const control = match[2].match(/<button\b[^>]*\bdata-video-time="(\d+(?:\.\d+)?)"[^>]*>/i);
    assert(control, `Chapter “${match[1]}” needs a numeric seek time`);
    assert.match(control[0], /aria-controls="visit-film"/u);
    assert.match(control[0], /\bhidden\b/u, 'Only offer seeking once the player script is ready');
    return Number(control[1]);
  });
  assert(times.every((seconds, index) => Number.isFinite(seconds) && (!index || seconds > times[index - 1])),
    'Each scene must start after the preceding scene');
  for (const [index, chapter] of chapters.entries()) {
    assert(chapter[0].split('>')[0].includes(`id="step-${index + 1}"`), 'The original chapter links must still resolve');
  }
  const film = main.match(/(<details\b[^>]*>)[\s\S]*?<\/details>/iu);
  assert(film && film.index > chapters.at(-1).index, 'Visitors can read all five chapters before the film');
  assert.doesNotMatch(film[1], /\bopen\b/iu);
  assert.match(film[0], /<summary\b[^>]*>[^<]*57\s+сек/iu);
  assert.match(main, /<figcaption\b[^>]*>[^<]*сети[^<]*Светлана Бабак/iu);
  assert.equal([...main.matchAll(/<video\b/giu)].length, 1);
  const video = film[0].match(/(<video\b[^>]*>)[\s\S]*?<\/video>/i);
  assert(video, 'The recording plays directly in the guide');
  assert.match(video[1], /\bid="visit-film"/u);
  assert.match(video[1], /\bcontrols\b/i, 'The visitor controls playback');
  assert.doesNotMatch(video[1], /\bautoplay\b/i);
  assert.match(video[1], /\bpreload="none"/i, 'The film is optional on the visit guide');
  assert.match(video[0], /\bsrc="\.\.\/assets\/five-steps\.mp4"/iu, 'The recording loads from this site');
  assert(linksInMain(steps, film[0]).some(link => link.url.pathname === '/prototype/assets/five-steps.mp4' && link.label));
  const track = video[0].match(/<track\b[^>]*>/iu)?.[0] ?? '';
  assert.match(track, /\bkind="captions"/u);
  assert.match(track, /\bsrclang="ru"/u);
  assert.match(track, /\bdefault\b/u);
  assert.match(track, /\bsrc="\.\.\/assets\/five-steps-ru\.vtt"/u);
  const captions = await readFile(path.join(root, 'dist/assets/five-steps-ru.vtt'), 'utf8');
  const cues = [...captions.matchAll(/^00:00:(\d{2}\.\d{3}) --> .*\r?\nШаг /gmu)];
  assert.deepEqual(times, cues.map(cue => Number(cue[1])), 'Buttons seek to the spoken chapter headings');
});

test('programme timings describe the film and visitors can confirm current local conditions', () => {
  const dayCount = /(?<!\d)(?:25|20)[\s-]*(?:дн|сут)/iu;
  for (const { route, html } of rendered) {
    if (route !== 'five-steps/index.html') {
      const text = readableContent(html);
      if (editorialRoutes.has(route)) {
        assert.doesNotMatch(text, /(?:абонемент|посещени[яей]\s+центра|программ[аеы]\s+(?:центра|системы\s+5\/95))[^.!?]{0,55}(?:20|25)\s+дн|25\s+дней\s+бесплатн/iu,
          `${route}: articles must not advertise the film's visit conditions`);
      } else {
        assert.doesNotMatch(text, dayCount, `${route}: local visit conditions must not be inferred from the film`);
      }
      continue;
    }
    const main = mainContent(html);
    const text = readableContent(main);
    assert.match(text, /в фильме[^.]{0,90}25\s+дней/iu);
    assert.match(text, /в фильме[^.]{0,60}через\s+20\s+дней/iu);
    assert.match(text, /(?:фильм|видео)[^.]{0,60}программ|программ[^.]{0,60}(?:фильм|видео)/iu);
    const local = main.match(/<aside\b[^>]*>[\s\S]*?<\/aside>/iu)?.[0] ?? '';
    const localText = readableContent(local);
    assert.match(localText, /Здоровый пенсионер/iu);
    assert.match(localText, /первое занятие[^.]*бесплатн/iu);
    assert.doesNotMatch(localText, dayCount);
    assert(linksInMain({ route, html }, local).some(link => link.url.href === 'tel:+79093738094' && link.label));
    const paragraphs = [...local.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/giu)].map(match => readableContent(match[1]));
    assert(paragraphs.some(paragraph => /уточни|спроси|узнай/iu.test(paragraph) &&
      /доступ|действ|услови/iu.test(paragraph) && /Астрахан/iu.test(paragraph)),
      'Visitors should know to check whether this programme is available in Astrakhan');
  }
});
