'use strict';
const get = id => document.getElementById(id);
const types = {
  all: ['All', 'focus'],
  showcases: ['Showcases', 'play'],
  aircraft: ['Aircraft', 'fly'],
  spacecraft: ['Spacecraft', 'rocket'],
  crew: ['Crew', 'crew'],
  ground: ['Ground vehicles', 'drive'],
  carrier: ['Ships', 'wings'],
  facilities: ['Facilities', 'tools'],
  misc: ['Miscellaneous', 'cargo']
};
// Showcase films are alternate views of existing models. Keep the generated
// catalog and saved model IDs independent of the available films.
const films = {
  f4j: { file: 'f4j-open-canopies', duration: '0:24', caption: 'Open canopies' },
  'lot-mustang': { file: 'mustang-blue', duration: '0:20', caption: 'Blue hardtop · 1966' }
};
const hasFilm = item => Object.hasOwn(films, item.id);
const belongs = (item, key) => key === 'showcases' ? hasFilm(item) : key === 'all' || item.group === key;
const poster = item => 'films/' + films[item.id].file + '.webp';
const coverPath = item => group === 'showcases' ? poster(item) : imagePath(item, true);
const filmCount = n => n + (n === 1 ? ' film' : ' films');
const spotlightPicks = {
  showcases: Object.keys(films),
  all: ['sca905', 'uh1n', 'vandenberg-slc6', 'sts-1', 'voskhod-2', 'lot-crown-vic'],
  aircraft: ['uh1n', 'kc135q', 'sca905', 'lockheed-t-33a-shooting-star-90939', 'nb52b', 'x15a2'],
  spacecraft: ['voskhod-2', 'vostok-1', 'apollo-13-aquarius', 'prometheus', 'sts-135', 'sts-1'],
  crew: ['crew-mercury-astronaut', 'crew-apollo-eva', 'crew-voskhod-berkut', 'crew-shuttle-s1030a', 'crew-security-forces', 'crew-pad-firefighter'],
  ground: ['lot-crown-vic', 'lot-gaz69', 'lot-laz695b', 'edwards-crash-truck', 'lunar-roving-vehicle-apollo-lunar-surface', 'ksc-crawler'],
  carrier: ['ksc-tug', 'pegasus-barge', 'uss-lake-champlain-cvs-39-starboard-bow', 'uss-randolph-cvs-15-starboard-bow', 'uss-noa-dd-841'],
  facilities: ['baikonur-site1', 'baikonur-mik-interior', 'patrick', 'edwards-06', 'lc-5-mercury-launch-pad', 'mercury-control'],
  misc: ['lox-topping-trailer-lc-5-liquid-oxygen', 'mobile-searchlight-lc-5-60-inch-carbon-arc', 'emergency-shower-lc-5-mobile-stall', 'tank-cart-lc-5-single-axle']
};
// Published facility records carry a stable site key. Keep existing bookmarks
// usable while older versions of the catalog are still in browser caches.
const sites = {
  vandenberg: ['Vandenberg Space Force Base', 'California', 'vandenberg-slc6'],
  edwards: ['Edwards Air Force Base', 'California', 'edwards-town'],
  cape: ['Cape Canaveral', 'Florida', 'lc-5-mercury-launch-pad'],
  kennedy: ['Kennedy Space Center', 'Florida', 'ksc-39a-1969'],
  patrick: ['Patrick Air Force Base', 'Florida', 'patrick'],
  baikonur: ['Baikonur Cosmodrome', 'Kazakhstan', 'baikonur-site1']
};
function siteOf(item) {
  if (item.group !== 'facilities') return '';
  if (Object.hasOwn(sites, item.site)) return item.site;
  if (item.id.startsWith('vandenberg-')) return 'vandenberg';
  if (/^patrick(?:-|$)/.test(item.id)) return 'patrick';
  if (item.id.startsWith('edwards-')) return 'edwards';
  if (item.id.startsWith('baikonur-')) return 'baikonur';
  if (/^(ksc|slf)-/.test(item.id)) return 'kennedy';
  if (/^(lc-|skid-|hangar-|apron$|engineering$|mercury-control$)/.test(item.id)) return 'cape';
  return '';
}
const siteViews = key => catalog.filter(row => siteOf(row) === key);
const viewCount = n => n + (n === 1 ? ' view' : ' views');
let site = '';

// Resolve old links and saved views to the same model. Only alias exact IDs
// so a new variant can never be mistaken for a retired camera angle.
const retiredViews = {
  'b747-100': ['b747-100-cabin'],
  c141b: ['c141b-aft', 'c141b-gear'],
  c17a: ['c17a-stance'],
  c47h: ['c47h-nose'],
  c5m: ['c5m-aft', 'c5m-stance', 'c5m-trucks'],
  'convair-c-131b-samaritan-53-7790': ['convair-c-131b-aft-quarter-53-7790', 'c131b-props'],
  f15a: ['f15a-profile'],
  'grumman-s2f-1-tracker-wings-spread': ['grumman-s2f-1-tracker-deck-fold'],
  jc130b: [
    'jc130b-props', 'jc130b-gear', 'jc130b-nose',
    'jc130b-cockpit', 'jc130b-engine-panel', 'jc130b-overhead',
    'jc130b-fire', 'jc130b-radio', 'jc130b-radio-aft'
  ],
  'lockheed-f-104n-research-nasa-011': ['lockheed-f-104n-aft-quarter-nasa-011'],
  nb52b: ['nb52b-launch'],
  pby5a: ['pby5a-waist', 'pby5a-wheel'],
  'pregnant-guppy-377pg-n1024v': ['pregnant-guppy-aft-quarter-n1024v'],
  sa16: ['sa16-hull'],
  sca905: ['sca905-aft', 'sca905-alt1', 'sca905-front', 'sca905-deck'],
  sr71: ['sr71-aft', 'sr71-profile', 'sr71-hoods', 'sr71-inlet'],
  tf1: ['tf1-cabin', 'tf1-nose'],
  uh1n: ['uh1n-cockpit'],
  x15a2: ['x15a2-skids'],
  x37b: ['x37b-gear'],
  yr13: ['yr13-cockpit'],
  'uss-lake-champlain-cvs-39-starboard-bow': ['uss-lake-champlain-cvs-39-port-quarter'],
  'uss-randolph-cvs-15-starboard-bow': ['uss-randolph-cvs-15-port-quarter'],
  'ksc-slf': ['ksc-slf-1990'],
  'chevrolet-biscayne-1959-blue-finish': ['chevrolet-biscayne-1959-white-finish'],
  'ford-country-sedan-1957-station-wagon': [
    'lot-country-sedan-front', 'lot-country-sedan-tail', 'lot-country-sedan-dash',
    'lot-country-sedan-engine', 'lot-country-sedan-underbody', 'lot-country-sedan-cargo'
  ],
  'ford-f-100-flareside-1957-60-tow-pickup-1': ['ford-f-100-flareside-1957-60-tow-pickup-2'],
  'ford-fairlane-1956-town-sedan': ['ford-sedan-1956-green-finish'],
  'lot-crown-vic': ['lot-crown-vic-trim', 'lot-crown-vic-engine', 'lot-crown-vic-underbody'],
  'm275-tractor-6-6-olive-finish': ['m275-tractor-6-6-nasa-transfer'],
  'alt-1': ['alt-5'],
  'aurora-7-mercury-ma-7': ['mercury-ma-7-cabin'],
  'faith-7-mercury-ma-9': ['mercury-ma-9-cabin'],
  'freedom-7-mercury-mr-3': ['mercury-mr-3-cabin'],
  'friendship-7-mercury-ma-6': ['mercury-ma-6-cabin'],
  'liberty-bell-7-mercury-mr-4': ['mercury-mr-4-cabin'],
  'sigma-7-mercury-ma-8': ['mercury-ma-8-cabin'],
  'sts-1': ['sts-1-stack'],
  'sts-134': ['sts-134-stack'],
  'sts-135': ['sts-135-stack'],
  'sts-26': ['sts-26-stack'],
  'sts-6': ['sts-6-stack']
};
const aliases = new Map();
for (const [id, views] of Object.entries(retiredViews)) {
  for (const view of views) aliases.set(view, id);
}
const canonical = id => aliases.get(id) || id;

const portrait = item => item.group === 'crew' ||
  (item.group === 'spacecraft' && !item.landscape);
const viewer = get('viewer');
let catalog = [], featured = [], visible = [], featuredKey = '';
let group = 'all', savedOnly = false, slide = 0, current = null, sequence = [];
let saved = new Set(), toastTimer, focusPoint = null;
try { saved = new Set((JSON.parse(localStorage.getItem('downrange.saved')) || []).map(canonical)); } catch {}
const fmt = n => String(n).padStart(2, '0');
const plural = n => n + (n === 1 ? ' model' : ' models');
function imagePath(item, small = false) {
  const file = 'collection/' + (small ? 'small-' : '') + item.id + '.webp';
  return item.revision ? file + '?v=' + encodeURIComponent(item.revision) : file;
}
const label = item => {
  const base = item.detail.replaceAll(' / ', ' · ');
  const year = item.year && !base.includes(item.year) ? ' · ' + item.year : '';
  return base + year;
};
const describe = item => item.title + ' — ' + label(item);
const groupTitle = key => key === 'all' ? 'All models' : types[key][0];

function svgIcon(href) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS(node.namespaceURI, 'use');
  use.setAttribute('href', href);
  node.append(use);
  return node;
}

function button(text, icon, fn) {
  const b = document.createElement('button');
  b.type = 'button';
  if (icon) b.append(svgIcon(icon));
  if (text) b.append(text);
  b.onclick = fn;
  return b;
}

// Extend only the empty studio backdrop for portrait plates. Keep the original
// in the inspector. A single column also preserves the height of the horizon.
function backdrop(img) {
  const box = img.parentElement;
  if (!box) return;
  box.style.backgroundImage = '';
  if (!img.naturalWidth) return;
  const strip = document.createElement('canvas');
  strip.width = 1;
  strip.height = img.naturalHeight;
  const ctx = strip.getContext('2d');
  if (!ctx) return;
  ctx.drawImage(img, 0, 0, 1, strip.height, 0, 0, 1, strip.height);
  box.style.backgroundImage = 'url(' + strip.toDataURL() + ')';
}

// Landmarks are normalized against the original renders, independent of viewport.
const landmarks = {
  'sts-1': [['Flight deck', 32, 71, -1], ['Delta wing', 75, 64, 1]],
  'falcon-apollo-15-lunar-module': [['Antenna', 44, 31, -1], ['Landing gear', 77, 81, 1]],
  'lockheed-t-33a-shooting-star-90939': [['Tip tank', 21, 73, -1], ['Canopy', 63, 46, 1]],
  'engine-1-usaf-750-series-pumper': [['Ladder', 29, 32, -1], ['Cab', 83, 53, 1]],
  'uss-lake-champlain-cvs-39-starboard-bow': [['Island', 48, 51, -1], ['Flight deck', 78, 64, 1]],
  'lunar-roving-vehicle-apollo-lunar-surface': [['Antenna', 71, 25, 1], ['Wheel', 23, 71, -1]]
};

function annotate(item) {
  const pins = get('pins');
  pins.replaceChildren();
  for (const [name, x, y, direction] of landmarks[item.id] || []) {
    const pin = button('', null, () => {
      focusPoint = [x / 100, y / 100];
      location.hash = item.id;
    });
    const text = document.createElement('span');
    text.textContent = name;
    pin.append(text);
    pin.className = direction === 1 ? 'pin right' : 'pin left';
    pin.style.left = x + '%';
    pin.style.top = y + '%';
    pin.setAttribute('aria-label', 'Zoom in on ' + name.toLowerCase());
    pins.append(pin);
  }
}

function resolveFeatured() {
  const byId = id => catalog.find(item => item.id === id);
  const key = [group, site, savedOnly ? [...saved].join(',') : ''].join(':');
  if (key === featuredKey && featured.length) return;
  featuredKey = key;

  let pool = [];
  if (site) {
    const rows = siteViews(site);
    const cover = byId(sites[site][2]);
    pool = [cover, ...rows.filter(i => i !== cover)].filter(Boolean).slice(0, 6);
  } else if (group === 'facilities' && !savedOnly) {
    pool = Object.values(sites).map(([, , id]) => byId(id)).filter(Boolean);
  }
  if (savedOnly) {
    pool = catalog.filter(item => saved.has(item.id) && belongs(item, group)).slice(0, 6);
  }
  if (!pool.length) {
    const ids = spotlightPicks[group] || [];
    pool = ids.map(byId).filter(Boolean);
    if (!pool.length) {
      pool = (group === 'all' ? catalog : catalog.filter(item => item.group === group)).slice(0, 6);
    }
  }
  featured = pool;
  renderDots();
  feature(0);
}

function renderDots() {
  const dots = get('dots');
  dots.replaceChildren();
  featured.forEach((item, index) => {
    const b = button('', null, () => feature(index));
    b.setAttribute('aria-label', 'Spotlight ' + item.title);
    const preview = new Image();
    preview.src = coverPath(item);
    preview.alt = '';
    b.title = item.title;
    b.append(preview);
    dots.append(b);
  });
  const multi = featured.length > 1;
  get('prev').disabled = !multi;
  get('next').disabled = !multi;
}

function feature(index) {
  if (!featured.length) return;
  slide = (index + featured.length) % featured.length;
  const item = featured[slide];
  const film = group === 'showcases' && films[item.id];
  const canvas = document.querySelector('.canvas');
  canvas.classList.toggle('film-cover', !!film);
  canvas.classList.toggle('tall', portrait(item));
  document.querySelector('.copy').classList.toggle('long', item.title.length > 14);
  canvas.classList.toggle('wide', item.id !== 'sts-1' && !portrait(item));
  const img = get('heroImage');
  img.onload = () => {
    img.parentElement.style.aspectRatio = img.naturalWidth + '/' + img.naturalHeight;
    annotate(item);
  };
  img.src = film ? poster(item) : imagePath(item);
  img.alt = film ? item.title + ' — ' + film.caption : describe(item);
  if (img.complete && img.naturalWidth) {
    img.parentElement.style.aspectRatio = img.naturalWidth + '/' + img.naturalHeight;
    annotate(item);
  }
  document.querySelector('.eyebrow use').setAttribute('href', film ? '#play' : 'collection/objects.svg#' + types[item.group][1]);
  get('spotlightLabel').textContent = savedOnly && saved.size
    ? 'Saved spotlight'
    : film ? 'Showcase film' : (group === 'all' ? 'Featured spotlight' : types[group][0] + ' spotlight');
  get('featureGroup').textContent = types[item.group][0];
  get('featureGroup').hidden = group !== 'all';
  document.querySelector('.eyebrow .sep').hidden = group !== 'all';
  get('featureName').textContent = item.id === 'vandenberg-slc6' ? 'Enterprise at SLC-6' : item.title;
  get('featureDetail').textContent = film ? film.caption + ' · ' + film.duration : label(item);
  const action = film ? 'Watch showcase' : 'Inspect model';
  get('open').setAttribute('aria-label', action);
  get('open').querySelector('span').textContent = action;
  get('open').querySelector('use').setAttribute('href', film ? '#play' : '#expand');
  get('plate').textContent = fmt(slide + 1) + ' / ' + fmt(featured.length);
  [...get('dots').children].forEach((el, i) => el.setAttribute('aria-current', i === slide));
}

function savedState(b, item) {
  const on = saved.has(item.id);
  b.setAttribute('aria-pressed', on);
  b.setAttribute('aria-label', (on ? 'Unsave ' : 'Save ') + describe(item));
  b.title = on ? 'Remove from saved' : 'Save on this device';
}

function toggle(item) {
  if (saved.has(item.id)) saved.delete(item.id);
  else saved.add(item.id);
  try { localStorage.setItem('downrange.saved', JSON.stringify([...saved])); } catch {}
  if (current) savedState(get('save'), current);
  if (savedOnly) {
    const index = visible.indexOf(item);
    filter();
    const next = visible[Math.min(index, visible.length - 1)];
    if (!viewer.open) {
      (next ? get('star-' + next.id) : get('reset')).focus({ preventScroll: true });
    } else if (index >= 0 && sequence !== catalog) {
      sequence = visible.slice();
      if (!next) closePlate();
      else {
        history.replaceState(null, '', '#' + next.id);
        openPlate(next);
      }
    }
  } else {
    get('count').textContent = saved.size;
    const star = get('star-' + item.id);
    if (star) savedState(star, item);
  }
}

function card(item, showGroupBadge) {
  const film = group === 'showcases' && films[item.id];
  const article = document.createElement('article');
  const link = document.createElement('a');
  link.href = '#' + item.id;
  link.className = 'card';
  const pic = document.createElement('div');
  pic.className = 'picture' + (portrait(item) ? ' portrait' : '');
  const image = new Image();
  image.loading = 'lazy';
  image.decoding = 'async';
  image.alt = film ? '' : describe(item);
  if (portrait(item)) image.onload = () => backdrop(image);
  image.src = coverPath(item);
  pic.append(image);
  if (film) {
    link.setAttribute('aria-label', 'Watch ' + item.title + ' — ' + film.caption + ' (' + film.duration + ')');
    link.onclick = e => {
      if (e.button || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      e.preventDefault();
      playShowcase(item);
    };
    const time = document.createElement('span');
    time.className = 'runtime mono';
    time.textContent = film.duration;
    pic.append(svgIcon('#play'), time);
  }
  const body = document.createElement('div');
  if (showGroupBadge) {
    const badge = document.createElement('span');
    badge.className = 'card-badge mono';
    badge.textContent = types[item.group][0];
    body.append(badge);
  }
  body.className = 'card-body';
  const h = document.createElement('h3');
  const info = document.createElement('p');
  h.textContent = item.title;
  info.textContent = film ? film.caption : site && label(item) === sites[site][0] ? (item.specs?.[0] || label(item)) : label(item);
  body.append(h, info);
  link.append(pic, body);
  const star = button('', '#bookmark', () => toggle(item));
  star.id = 'star-' + item.id;
  star.className = 'star';
  savedState(star, item);
  article.append(link, star);
  return article;
}

function siteLink(key) {
  const url = new URL(location.href);
  url.searchParams.set('group', 'facilities');
  if (key) url.searchParams.set('site', key);
  else url.searchParams.delete('site');
  url.searchParams.delete('q');
  url.hash = '';
  return url;
}

function visitSite(e, key) {
  if (e.button || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
  e.preventDefault();
  const previous = site;
  history.pushState(null, '', siteLink(key));
  readFilters();
  filter({ animate: true });
  const focus = get('site-' + previous) || get('catalogtitle');
  focus.focus({ preventScroll: true });
  get('groups').querySelector('[aria-pressed="true"]').scrollIntoView({ inline: 'nearest', block: 'nearest' });
  scrollToCollection();
}

function siteCard(key, rows) {
  const [name, region, cover] = sites[key];
  const link = document.createElement('a');
  link.id = 'site-' + key;
  link.className = 'card site-card';
  link.href = siteLink(key);
  link.onclick = e => visitSite(e, key);
  const pic = document.createElement('div');
  pic.className = 'picture';
  const img = new Image();
  img.loading = 'lazy';
  img.alt = '';
  img.src = imagePath(rows.find(item => item.id === cover) || rows[0], true);
  pic.append(img);
  const body = document.createElement('div');
  body.className = 'card-body';
  const title = document.createElement('h3');
  title.textContent = name;
  const detail = document.createElement('p');
  detail.textContent = region + ' · ' + viewCount(rows.length);
  const arrow = svgIcon('#right');
  arrow.setAttribute('aria-hidden', 'true');
  body.append(title, detail, arrow);
  link.append(pic, body);
  const article = document.createElement('article');
  article.append(link);
  return article;
}

function siteGrid(keys) {
  const list = document.createElement('section');
  list.className = 'site-grid';
  list.setAttribute('aria-label', 'Facilities by location');
  if (group === 'all') {
    const heading = document.createElement('h2');
    heading.textContent = 'Facilities by location';
    list.append(heading);
  }
  list.append(...keys.map(key => siteCard(key, siteViews(key))));
  return list;
}

function updateGroupCounts() {
  const base = savedOnly ? catalog.filter(item => saved.has(item.id)) : catalog;
  const counts = { all: base.length, showcases: base.filter(hasFilm).length };
  for (const item of base) counts[item.group] = (counts[item.group] || 0) + 1;
  for (const b of get('groups').children) {
    const key = b.dataset.group;
    const n = counts[key] || 0;
    const badge = b.querySelector('.pill-count');
    if (badge) badge.textContent = n;
    b.classList.toggle('empty-cat', savedOnly && key !== 'all' && n === 0);
  }
}

function syncScrollFades() {
  const scroller = get('groups');
  const shell = get('groupsShell');
  if (!scroller || !shell) return;
  const max = scroller.scrollWidth - scroller.clientWidth;
  shell.classList.toggle('fade-left', scroller.scrollLeft > 6);
  shell.classList.toggle('fade-right', max - scroller.scrollLeft > 6);
}

function scrollToCollection() {
  const section = get('collection');
  if (!section) return;
  const rect = section.getBoundingClientRect();
  const targetY = window.scrollY + rect.top;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Scroll cleanly to the top of #collection if user is above it OR scrolled deep past its header.
  if (rect.top > 12 || rect.top < -90) {
    window.scrollTo({ top: Math.max(0, targetY), behavior: reduce ? 'auto' : 'smooth' });
  }
}

function matchesTokens(item, tokens) {
  if (!tokens.length) return true;
  const place = sites[siteOf(item)]?.slice(0, 2).join(' ') || '';
  const haystack = [describe(item), types[item.group][0], place, films[item.id]?.caption, ...(item.specs || [])]
    .join(' ').toLowerCase().replace(/-/g, '');
  return tokens.every(term => haystack.includes(term.replace(/-/g, '')));
}

function filter({ animate = false } = {}) {
  const query = get('query').value.trim();
  const url = new URL(location.href);
  for (const [key, value] of [['q', query], ['group', group === 'all' ? '' : group], ['site', site]]) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.href !== location.href) history.replaceState(null, '', url);
  const tokens = query ? query.toLowerCase().split(/\s+/).filter(Boolean) : [];
  const baseForGroup = catalog.filter(item =>
    (!savedOnly || saved.has(item.id)) && belongs(item, group) &&
    (!site || siteOf(item) === site)
  );
  const grouped = !site && !savedOnly && !query && ['all', 'facilities'].includes(group);
  const keys = grouped ? Object.keys(sites).filter(key => siteViews(key).length) : [];
  visible = baseForGroup.filter(item => !(grouped && siteOf(item)) && matchesTokens(item, tokens));
  get('allSites').hidden = !site;
  get('siteNote').hidden = site !== 'vandenberg';
  get('allSites').href = siteLink('');
  if (!viewer.open) document.title = pageTitle();

  const titleText = savedOnly
    ? (group === 'all' ? 'Saved models' : 'Saved · ' + types[group][0])
    : site ? sites[site][0] : groupTitle(group);
  get('catalogtitle').textContent = titleText;
  get('favorites').setAttribute('aria-pressed', savedOnly);
  get('count').textContent = saved.size;
  get('clearQuery').hidden = !query;
  get('query').placeholder = group === 'all' ? 'Search all models' : 'Search ' + types[group][0].toLowerCase();

  const hasFilter = savedOnly || group !== 'all' || Boolean(query);
  get('clearFilters').hidden = !hasFilter || Boolean(site);
  const count = group === 'showcases' ? filmCount : group === 'facilities' ? viewCount : plural;
  const tally = query ? visible.length + ' of ' + count(baseForGroup.length) : count(visible.length);
  const locations = keys.length + (keys.length === 1 ? ' location' : ' locations');
  const siteTotal = baseForGroup.length - visible.length;
  get('total').textContent = !keys.length ? tally : group === 'facilities'
    ? locations + ' · ' + viewCount(baseForGroup.length)
    : tally + ' · ' + locations + ' (' + viewCount(siteTotal) + ')';

  const showGroupBadge = group === 'all';
  const grid = get('grid');
  grid.classList.toggle('showcases', group === 'showcases');
  grid.classList.toggle('misc', group === 'misc');
  grid.replaceChildren(...visible.map(item => card(item, showGroupBadge)));
  if (keys.length) grid.append(siteGrid(keys));
  if (animate) {
    grid.classList.remove('grid-refresh');
    void grid.offsetWidth;
    grid.classList.add('grid-refresh');
  }

  const isEmpty = !keys.length && !visible.length;
  get('empty').hidden = !isEmpty;
  if (isEmpty) {
    const otherMatches = (group !== 'all' && query)
      ? catalog.filter(item => (!savedOnly || saved.has(item.id)) && matchesTokens(item, tokens)).length
      : 0;
    const msg = get('emptyMsg');
    const searchAllBtn = get('searchAll');
    if (savedOnly && !saved.size) {
      msg.textContent = 'Use the bookmark icon on any model to save it on this device.';
      searchAllBtn.hidden = true;
    } else if (otherMatches > 0) {
      msg.textContent = 'No matches in ' + (site ? sites[site][0] : types[group][0]) + '. Found ' + plural(otherMatches) + ' across all categories.';
      searchAllBtn.hidden = false;
    } else {
      msg.textContent = group === 'showcases' ? 'No matching films.' : 'No matching models.';
      searchAllBtn.hidden = true;
    }
  }

  updateGroupCounts();
  [...get('groups').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.group === group));
  resolveFeatured();
  syncScrollFades();
}

function selectGroup(key, triggerButton) {
  const changed = group !== key || !!site;
  site = '';
  group = key;
  filter({ animate: changed });
  if (triggerButton) {
    triggerButton.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
  scrollToCollection();
}

function zoom(active, [x, y] = [.5, .5]) {
  get('photo').classList.toggle('zoomed', active);
  get('zoom').setAttribute('aria-pressed', active);
  get('zoom').setAttribute('aria-label', active ? 'Fit image' : 'Zoom image');
  const frame = get('photo');
  frame.scrollTo(frame.scrollWidth * x - frame.clientWidth / 2, frame.scrollHeight * y - frame.clientHeight / 2);
}

function stopFilm() {
  const video = get('film');
  if (video.hidden) return;
  video.pause();
  video.hidden = true;
  video.removeAttribute('src');
  video.removeAttribute('poster');
  video.load();
}

function playShowcase(item) {
  // Stay in the click handler so mobile browsers can honor the play request.
  history.pushState(null, '', '#' + item.id);
  openPlate(item, true);
  playFilm();
}

function playFilm() {
  const video = get('film');
  video.focus({ preventScroll: true });
  // Leave native controls available when the browser requires another tap.
  video.play().catch(() => {});
}

function switchView() {
  const watch = get('film').hidden;
  const suffix = watch === (group === 'showcases') ? '' : watch ? '/film' : '/still';
  history.replaceState(null, '', '#' + current.id + suffix);
  openPlate(current, watch);
  if (watch) playFilm();
}

function openPlate(item, watch = group === 'showcases') {
  stopFilm();
  const film = watch && hasFilm(item) && films[item.id];
  get('photo').hidden = get('zoom').hidden = !!film;
  const toggleView = get('watch');
  toggleView.hidden = !hasFilm(item);
  if (!toggleView.hidden) {
    toggleView.querySelector('use').setAttribute('href', film ? '#expand' : '#play');
    toggleView.querySelector('span').textContent = film ? 'Inspect model' : 'Watch showcase · ' + films[item.id].duration;
  }
  if (film) {
    const video = get('film');
    video.poster = poster(item);
    video.src = 'films/' + film.file + '.mp4';
    video.hidden = false;
  }
  if (!viewer.open) {
    const key = siteOf(item);
    // A spotlight can sit outside the current search. Keep its arrows within
    // Showcases instead of stepping through unrelated models in the catalog.
    sequence = visible.includes(item) ? visible.slice()
      : group === 'showcases' && hasFilm(item) ? catalog.filter(hasFilm)
      : key ? siteViews(key) : catalog;
    viewer.showModal();
  }
  current = item;
  const scopeLabel = group === 'showcases' && hasFilm(item) ? 'Showcases' : types[item.group][0];
  get('position').textContent = scopeLabel + ' · ' + fmt(sequence.indexOf(item) + 1) + ' / ' + fmt(sequence.length);
  get('viewerGroup').textContent = sites[siteOf(item)]?.[0] || types[item.group][0];
  get('model').textContent = item.title;
  get('details').textContent = film ? film.caption + ' · ' + film.duration : label(item);
  const notes = get('notes');
  get('blurb').textContent = item.blurb || '';
  get('specs').replaceChildren(...(item.specs || []).map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
  notes.hidden = !!film || (!item.blurb && !item.specs?.length);
  notes.scrollTop = 0;
  get('photo').classList.toggle('vertical', portrait(item));
  if (!film) get('large').src = imagePath(item);
  get('large').alt = describe(item);
  get('toast').textContent = '';
  savedState(get('save'), item);
  zoom(false);
  if (focusPoint) {
    const point = focusPoint;
    focusPoint = null;
    get('large').decode().then(() => {
      if (viewer.open && current === item) zoom(true, point);
    }).catch(() => {});
  }
  get('forward').disabled = get('back').disabled = sequence.length < 2;
  document.title = item.title + ' — Downrange';
}

function route() {
  const [raw, mode] = location.hash.slice(1).split('/');
  const id = canonical(raw);
  const item = catalog.find(v => v.id === id);
  // Older saved links to the LC-5 equipment still name the ground filter.
  if (item?.group === 'misc' && group === 'ground') {
    group = item.group;
    site = '';
    filter();
  }
  if (item && id !== raw) history.replaceState(null, '', '#' + id);
  if (item) openPlate(item, mode ? mode === 'film' : group === 'showcases');
  else if (viewer.open) viewer.close();
}

function move(step) {
  if (!sequence.length || !current) return;
  const next = sequence[(sequence.indexOf(current) + step + sequence.length) % sequence.length];
  history.replaceState(null, '', '#' + next.id);
  openPlate(next);
}

function closePlate() {
  history.replaceState(null, '', location.pathname + location.search);
  viewer.close();
}

function pageTitle() {
  return (site ? sites[site][0] + ' — ' : group === 'showcases' ? 'Showcases — ' : '') + 'Downrange — Model gallery';
}

function readFilters() {
  const params = new URLSearchParams(location.search);
  const requested = params.get('group') === 'shuttle' ? 'spacecraft' : params.get('group');
  group = catalog.some(row => belongs(row, requested)) ? requested : 'all';
  const key = params.get('site');
  site = group === 'facilities' && Object.hasOwn(sites, key) && siteViews(key).length ? key : '';
  get('query').value = params.get('q') || '';
  savedOnly = false;
}

function reset() {
  site = '';
  group = 'all';
  get('query').value = '';
  filter({ animate: true });
}

function swipe(target, step) {
  let start = null;
  target.addEventListener('touchstart', event => {
    start = event.touches.length === 1 && !target.classList.contains('zoomed') ? event.touches[0] : null;
  }, { passive: true });
  target.addEventListener('touchcancel', () => { start = null; });
  target.addEventListener('touchend', event => {
    if (!start || !event.changedTouches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.6)) {
      if (event.cancelable) event.preventDefault();
      step(dx < 0 ? 1 : -1);
    }
  }, { passive: false });
}

function wire() {
  swipe(document.querySelector('.canvas'), step => feature(slide + step));
  swipe(get('photo'), move);

  for (const [key, [name, icon]] of Object.entries(types)) {
    if (!catalog.some(item => belongs(item, key))) continue;
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.group = key;
    b.append(svgIcon(key === 'showcases' ? '#play' : 'collection/objects.svg#' + icon));
    const text = document.createElement('span');
    text.className = 'pill-label';
    text.textContent = name;
    const count = document.createElement('span');
    count.className = 'pill-count mono';
    b.append(text, count);
    b.onclick = () => selectGroup(key, b);
    get('groups').append(b);
  }

  get('groups').addEventListener('scroll', syncScrollFades, { passive: true });
  window.addEventListener('resize', syncScrollFades, { passive: true });

  const dock = get('filterDock');
  const updateStuck = () => {
    if (!dock) return;
    dock.classList.toggle('is-stuck', dock.getBoundingClientRect().top <= 1);
  };
  window.addEventListener('scroll', updateStuck, { passive: true });
  updateStuck();

  get('prev').onclick = () => feature(slide - 1);
  get('next').onclick = () => feature(slide + 1);
  get('open').onclick = get('heroImage').onclick = () => {
    if (!featured[slide]) return;
    if (group === 'showcases') playShowcase(featured[slide]);
    else location.hash = featured[slide].id;
  };
  get('query').oninput = () => filter();
  get('clearQuery').onclick = () => {
    get('query').value = '';
    filter();
    get('query').focus();
  };
  get('browse').onclick = () => {
    savedOnly = false;
    filter();
    scrollToCollection();
  };
  get('about').onclick = () => get('story').showModal();
  get('favorites').onclick = () => {
    savedOnly = !savedOnly;
    reset();
    scrollToCollection();
  };
  get('clearFilters').onclick = () => {
    savedOnly = false;
    reset();
  };
  get('searchAll').onclick = () => {
    site = '';
    group = 'all';
    filter({ animate: true });
  };
  get('reset').onclick = () => {
    savedOnly = false;
    reset();
  };
  get('zoom').onclick = () => zoom(!get('photo').classList.contains('zoomed'));
  get('watch').onclick = switchView;
  get('photo').onclick = e => {
    if (get('photo').classList.contains('zoomed')) return zoom(false);
    const box = get('large').getBoundingClientRect();
    const ratio = get('large').naturalWidth / get('large').naturalHeight;
    const w = Math.min(box.width, box.height * ratio), h = w / ratio;
    zoom(true, [.5 + (e.clientX - box.x - box.width / 2) / w, .5 + (e.clientY - box.y - box.height / 2) / h]);
  };
  get('save').onclick = () => toggle(current);
  get('share').onclick = async () => {
    clearTimeout(toastTimer);
    try { await navigator.clipboard.writeText(location.href); get('toast').textContent = 'Link copied'; }
    catch { get('toast').textContent = location.href; }
    toastTimer = setTimeout(() => { get('toast').textContent = ''; }, 3300);
  };
  get('back').onclick = () => move(-1);
  get('forward').onclick = () => move(1);
  get('close').onclick = closePlate;
  viewer.addEventListener('click', e => { if (e.target === viewer) closePlate(); });
  get('story').addEventListener('click', e => { if (e.target === get('story')) get('story').close(); });
  viewer.addEventListener('cancel', e => { e.preventDefault(); closePlate(); });
  viewer.onclose = () => {
    // A fast history traversal can reopen the dialog before close is delivered.
    if (viewer.open) return;
    stopFilm();
    if (savedOnly && current && sequence !== catalog) {
      const link = get('star-' + current.id)?.closest('article')?.querySelector('.card');
      (link || get('reset')).focus();
    }
    current = null;
    document.title = pageTitle();
  };
  get('allSites').onclick = e => visitSite(e, '');
  window.addEventListener('popstate', () => {
    const params = new URLSearchParams(location.search);
    if ((params.get('site') || '') === site && (params.get('group') || 'all') === group &&
        (params.get('q') || '') === get('query').value.trim()) return;
    readFilters();
    filter();
  });
  window.addEventListener('hashchange', route);
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, video') || e.metaKey || e.ctrlKey || e.altKey || get('story').open) return;
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (viewer.open && get('photo').classList.contains('zoomed') && e.key.startsWith('Arrow')) {
      const vertical = { ArrowUp: -1, ArrowDown: 1 }[e.key];
      e.preventDefault();
      get('photo').scrollBy((step || 0) * 80, (vertical || 0) * 80);
      return;
    }
    if (step) { e.preventDefault(); if (viewer.open) move(step); else feature(slide + step); }
    if (!viewer.open && e.key === '/') { e.preventDefault(); get('query').focus(); }
  });
}

fetch('collection/catalog.json', { cache: 'no-cache' }).then(response => response.json()).then(rows => {
  // Old catalogs can outlive a deployment in intermediary caches.
  for (const item of rows) {
    if (item.group === 'shuttle') Object.assign(item, {group: 'spacecraft', landscape: true});
  }
  const picks = [
    'Boeing 747-100 SCA', 'Bell UH-1N Twin Huey', 'Ford LTD Crown Victoria',
    'Columbia', 'KSC Harbor Tug', 'Oshkosh P-4 Crash Truck',
    'Agena Target Vehicle', 'NASA Barge Pegasus',
    'Boeing KC-135Q Stratotanker', 'Site 1, Pad 1', 'USCSS Prometheus',
    'Mercury Astronaut', 'LC-39A', 'Gemini VIII', 'Lockheed T-33A', 'Orbiter Purge Truck'
  ];
  const pick = name => rows.find(row => row.title === name);
  const first = picks.map(pick).filter(Boolean);
  catalog = [...first, ...rows.filter(r => !first.includes(r))];
  saved = new Set(rows.filter(i => saved.has(i.id)).map(i => i.id));
  readFilters();
  wire();
  filter();
  route();
  const activeBtn = get('groups').querySelector(`[data-group="${group}"]`);
  if (activeBtn && group !== 'all') {
    activeBtn.scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' });
  }
}).catch(err => {
  get('featureDetail').textContent = 'Gallery unavailable. Please reload the page.';
  console.error(err);
});
