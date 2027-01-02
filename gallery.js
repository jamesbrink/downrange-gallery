'use strict';
const get = id => document.getElementById(id);
const types = {
  all: ['All', 'focus'],
  showcases: ['Showcases', 'play'],
  aircraft: ['Aircraft', 'fly'],
  spacecraft: ['Spacecraft', 'rocket'],
  crew: ['Crew & Flight Gear', 'crew'],
  ground: ['Ground vehicles', 'drive'],
  carrier: ['Ships', 'wings'],
  facilities: ['Facilities', 'tools'],
  misc: ['Miscellaneous', 'cargo']
};
// Showcase films are alternate views of existing models. Keep the generated
// catalog and saved model IDs independent of the available films.
const films = {
  'sts-1': {
    file: 'sts1-opf-showcase-web', duration: '0:30', caption: 'OPF Bay 1 · STS-1', loop: true,
    thumb: 'films/thumb-sts1-opf-showcase-web.jpg'
  },
  'lot-cts-v': {
    file: 'ctsv-showcase-web', duration: '0:24', caption: 'Crystal White · 2019', loop: true,
    thumb: 'films/thumb-ctsv-showcase-web.jpg'
  },
  'lot-chevelle-sp14': {
    file: 'chevelle-sp14-showcase-web', duration: '0:24', caption: 'USAF Security Police · 1969 · Rebuilt zero-gap body, teal dash & active beacons', loop: true,
    thumb: 'films/thumb-chevelle-sp14-showcase-web.jpg'
  },
  'lot-f100-chassis': {
    file: 'f100-meadow-green', duration: '0:24', caption: 'Meadow Green · 1957', uhd: true,
    thumb: 'films/thumb-f100-meadow-green.jpg'
  },
  f4j: { file: 'f4j-open-canopies', duration: '0:24', caption: 'Open canopies' },
  'lot-mustang': { file: 'mustang-blue', duration: '0:20', caption: 'Blue hardtop · 1966' }
};
const DOSSIERS = window.DOWNRANGE_DOSSIERS || {};
const RELATED = window.DOWNRANGE_RELATED || {};
const DOSSIER_CATS = window.DOSSIER_CATEGORIES || [];
const FAMILIES = window.DOWNRANGE_FAMILIES || [];

const hasFilm = item => Object.hasOwn(films, item.id);
const belongs = (item, key) => key === 'showcases' ? hasFilm(item) : key === 'all' || item.group === key;
// Phones stream the 1080p encode. Larger high-density screens get the 4K master.
const filmPath = film => {
  const wide = matchMedia('(min-width: 1000px)').matches && innerWidth * devicePixelRatio > 1920;
  return 'films/' + film.file + (film.uhd && wide && !navigator.connection?.saveData ? '-4k' : '') + '.mp4';
};
const poster = item => 'films/' + films[item.id].file + '.webp';
const coverPath = item => group === 'showcases' ? poster(item) : imagePath(item, true);
const filmCount = n => n + (n === 1 ? ' film' : ' films');

function getDossier(item) {
  if (!item) return null;
  const base = DOSSIERS[item.id];
  if (!base) return null;
  const views = base.views.slice();
  // Siblings on the same chassis follow the vehicle's own views.
  const family = FAMILIES.find(ids => ids.includes(item.id)) || [];
  for (const id of family) {
    const row = id !== item.id && DOSSIERS[id] && catalog.find(r => r.id === id);
    if (!row) continue;
    const lead = DOSSIERS[id].views[0];
    views.push({ id, category: 'variants', title: row.title, caption: row.blurb, src: lead.src, thumb: lead.thumb, link: row });
  }
  if (hasFilm(item) && !views.some(v => v.category === 'film')) {
    const f = films[item.id];
    views.push({
      id: 'showcase-film',
      category: 'film',
      title: 'Showcase Film',
      caption: f.caption + ' · ' + f.duration,
      film: f,
      thumb: f.thumb || poster(item)
    });
  }
  // Ships and ordnance name their own sections.
  const categories = DOSSIER_CATS.filter(cat => views.some(v => v.category === cat.id))
    .map(cat => ({ ...cat, ...base.tabs?.[cat.id] }));
  return { ...base, views, categories };
}

const hasDossier = item => Boolean(item && DOSSIERS[item.id]);
const dossierViewCount = item => {
  const d = getDossier(item);
  return d ? d.views.length : 0;
};

const spotlightPicks = {
  showcases: Object.keys(films),
  all: ['sts-1', 'lot-chevelle-sp14', 'edwards-museum', 'gemini-iii-gt-3-molly-brown', 'lot-f100-chassis', 'x29a'],
  aircraft: ['x29a', 'nb52b', 'uh1n', 'kc135q', 'sca905', 'x15a2'],
  spacecraft: ['gemini-iii-gt-3-molly-brown', 'voskhod-2', 'vostok-1', 'apollo-13-aquarius', 'sts-135', 'sts-1'],
  crew: ['crew-study245-suits', 'crew-study245-duty', 'crew-study245-flight', 'crew-study245-wardrobe', 'crew-apollo-eva'],
  ground: ['lot-chevelle-sp14', 'lot-chevelle-wagon', 'lot-d100-sweptline', 'lot-p30-astrovan', 'lot-f550-rescue', 'ksc-crawler'],
  carrier: ['uss-hornet-cvs-12', 'uss-lake-champlain-cvs-39-starboard-bow', 'uss-randolph-cvs-15-starboard-bow', 'uss-noa-dd-841', 'ksc-tug', 'pegasus-barge'],
  facilities: ['edwards-museum', 'ksc-press-site', 'edwards-dining', 'integration-hangar', 'ksc-hq', 'baikonur-site1'],
  misc: ['aircraft-ordnance', 'engine-f100-pw', 'engine-j58-p4', 'lox-topping-trailer-lc-5-liquid-oxygen', 'mobile-searchlight-lc-5-60-inch-carbon-arc', 'emergency-shower-lc-5-mobile-stall']
};

// The crew shelf is filed by job. Each section opens with its group portrait.
const crewSections = [
  ['Space suits', 'crew-study245-suits', /^crew-(mercury|gemini|apollo|cosmonaut|voskhod|shuttle)-/],
  ['Base operations', 'crew-study245-duty', /^crew-(security|flight-controller|control|pad|utility|water)/],
  ['Flight crew', 'crew-study245-flight', /^crew-(jet|helicopter|airlift|naval)-/],
  ['Hair & civilian clothes', 'crew-study245-wardrobe', /^crew-civilian/]
];
function crewSection(item) {
  const index = crewSections.findIndex(([, lead, members]) => item.id === lead || members.test(item.id));
  return index < 0 ? 1 : index;
}
const byCrewSection = (a, b) => crewSection(a) - crewSection(b) || hasDossier(b) - hasDossier(a);
function relatedLinks(item) {
  if (RELATED[item.id]) return RELATED[item.id];
  const lead = item.group === 'crew' && catalog.find(row => row.id === crewSections[crewSection(item)][1]);
  return lead ? [{ id: lead.id, label: lead.title }] : null;
}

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

// Resolve old links, short dossier slugs, and saved views to the same model.
const retiredViews = {
  'lot-f100-chassis': ['f100-chassis', 'f100'],
  'lot-c10-chassis': ['c10-chassis', 'ck-chassis', 'c10'],
  'lot-d100-chassis': ['d100-chassis', 'd100'],
  'lot-m35a2-chassis': ['m35a2-chassis', 'm35a2', 'deuce-and-a-half'],
  'lot-p30-chassis': ['p30-chassis', 'p30'],
  'lot-hmmwv-chassis': ['hmmwv-chassis', 'hmmwv', 'm998', 'humvee'],
  'lot-f550-chassis': ['f550-chassis', 'f550', 'superduty-chassis', 'superduty', 'lot-superduty-chassis'],
  'lot-p30-astrovan': ['p30-astrovan', 'astrovan', 'nasa-astrovan'],
  'lot-c10-fleetside': ['c10-fleetside', 'ck-fleetside', 'fleetside'],
  'lot-c10-followme': ['c10-followme', 'ck-followme', 'followme', 'follow-me'],
  'lot-m35a2-cargo': ['m35a2-cargo', 'm35-cargo'],
  'lot-m49a2c-fueler': ['m49a2c', 'm49-fueler', 'm49'],
  'lot-hmmwv-patrol': ['hmmwv-patrol', 'm998-patrol'],
  'lot-hmmwv-ambulance': ['hmmwv-ambulance', 'm997', 'maxi-ambulance'],
  'lot-f550-utility': ['f550-utility', 'superduty-utility'],
  'lot-f550-rescue': ['f550-rescue', 'superduty-rescue', 'squad1', 'squad-1'],
  'crew-study245-suits': [
    'space-suits', 'astronauts',
    // Retired 19-joint crew cards
    'crew-mercury-astronaut', 'crew-mercury-mr-4', 'crew-mercury-ma-6', 'crew-mercury-ma-7',
    'crew-mercury-ma-8', 'crew-mercury-ma-9', 'crew-mercury-astronaut-f', 'crew-gemini-astronaut',
    'crew-gemini-astronaut-f', 'crew-apollo-astronaut', 'crew-apollo-astronaut-f', 'crew-cosmonaut-sk1',
    'crew-cosmonaut-sk2', 'crew-voskhod-berkut', 'crew-shuttle-s1030a'
  ],
  'crew-study245-duty': [
    'base-operations', 'security-forces',
    // Retired 19-joint crew cards
    'crew-flight-controller', 'crew-control-engineer', 'crew-pad-technician', 'crew-pad-firefighter',
    'crew-pad-firefighter-f', 'crew-utility-driver', 'crew-utility-driver-f', 'crew-water-driver',
    'crew-water-driver-f', 'crew-security-forces', 'crew-security-forces-f', 'crew-pad-technician-f'
  ],
  'crew-study245-flight': [
    'flight-crew', 'pilots',
    // Retired 19-joint crew cards
    'crew-jet-pilot', 'crew-jet-pilot-f', 'crew-helicopter-pilot', 'crew-helicopter-pilot-f', 'crew-airlift',
    'crew-airlift-f', 'crew-naval-aviator', 'crew-naval-aviator-f'
  ],
  'crew-study245-wardrobe': ['wardrobe', 'hairstyles'],
  'lot-malibu-sedan': ['malibu', 'chevelle', 'gm-abody-sedan', 'lot-gm-abody-sedan'],
  'lot-chevelle-sp14': ['chevelle-sp14', 'sp14', 'sp-14', 'chevelle-police', 'gm-abody-police'],
  'lot-chevelle-wagon': ['chevelle-wagon', 'nasa-wagon', 'gm-abody-wagon'],
  'lot-d100-utiline': ['dodge-d100-utiline-1967-cape-study', 'd100-utiline', 'utiline'],
  'lot-d100-sweptline': ['d100-sweptline', 'sweptline'],
  'edwards-commissary': ['commissary', 'edw-commissary'],
  'edwards-exchange': ['exchange', 'edw-exchange'],
  'edwards-lodging': ['high-desert-inn', 'edw-lodging'],
  'edwards-dining': ['joshua-tree', 'joshua-tree-dining', 'edw-dining'],
  'edwards-museum': ['flight-test-museum', 'edw-museum'],
  'edwards-desert-high': ['desert-high', 'edw-desert-high', 'edwards-school'],
  'edwards-lanes': ['high-desert-lanes', 'edw-lanes'],
  'edwards-burger': ['edw-burger'],
  'edwards-coffee': ['edw-coffee'],
  'edwards-hangar-1600': ['hangar-1600', 'edw-hangar-1600'],
  'integration-hangar': ['gallery-hangar', 'cape-integration-hangar'],
  'ksc-press-site': ['press-site', 'countdown-clock', 'ksc-news-center'],
  'ksc-hq': ['m6-0399', 'ksc-headquarters'],
  'ksc-oc': ['m7-0355', 'ksc-oc-bldg', 'operations-and-checkout'],
  'vandenberg-tower': ['vbg-tower', 'kvbg-tower'],
  'vandenberg-ops': ['vbg-ops', 'kvbg-ops'],
  'vandenberg-exchange': ['vbg-exchange'],
  'vandenberg-fire-station': ['vbg-fire-station', 'vandenberg-fire'],
  'aircraft-ordnance': ['ordnance'],
  'uss-hornet-cvs-12': ['uss-hornet', 'hornet', 'cvs-12'],
  'gemini-iii-gt-3-molly-brown': ['gemini-iii', 'gt3', 'molly-brown'],
  x29a: ['x-29a', 'grumman-x29a'],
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
  'uss-lake-champlain-cvs-39-starboard-bow': ['uss-lake-champlain-cvs-39-port-quarter', 'uss-lake-champlain', 'cvs-39'],
  'uss-randolph-cvs-15-starboard-bow': ['uss-randolph-cvs-15-port-quarter', 'uss-randolph', 'cvs-15'],
  'ksc-slf': ['ksc-slf-1990'],
  'chevrolet-biscayne-1959-blue-finish': ['chevrolet-biscayne-1959-white-finish'],
  'ford-country-sedan-1957-station-wagon': [
    'lot-country-sedan-front', 'lot-country-sedan-tail', 'lot-country-sedan-dash',
    'lot-country-sedan-engine', 'lot-country-sedan-underbody', 'lot-country-sedan-cargo'
  ],
  'ford-f-100-flareside-1957-60-tow-pickup-1': [
    'ford-f-100-flareside-1957-60-tow-pickup-2', 'lot-f100-flareside', 'f100-flareside'
  ],
  'lot-f100-styleside': ['f100-styleside'],
  'ford-f-100-utility-1957-60-enclosed-body': ['lot-f100-service', 'f100-service', 'f100-utility'],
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

const portrait = item => ['crew', 'spacecraft'].includes(item.group) && !item.landscape;
const viewer = get('viewer');
let catalog = [], featured = [], visible = [], featuredKey = '';
let group = 'all', savedOnly = false, slide = 0, current = null, sequence = [];
let activeDossier = null, activeViewIndex = 0, activeTab = 'all';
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
  const dViews = dossierViewCount(item);
  const canvas = document.querySelector('.canvas');
  canvas.classList.toggle('film-cover', !!film);
  canvas.classList.toggle('tall', portrait(item));
  document.querySelector('.copy').classList.toggle('long', item.title.length > 14);
  // Group portraits fill the frame from edge to edge, so the title needs its own space.
  for (const el of [canvas, document.querySelector('.copy')]) el.classList.toggle('lineup', item.group === 'crew' && !portrait(item));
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
    : film ? 'Showcase film'
    : dViews ? 'Deep-dive dossier'
    : (group === 'all' ? 'Featured spotlight' : types[group][0] + ' spotlight');
  get('featureGroup').textContent = types[item.group][0];
  get('featureGroup').hidden = group !== 'all';
  document.querySelector('.eyebrow .sep').hidden = group !== 'all';
  get('featureName').textContent = item.id === 'vandenberg-slc6' ? 'Enterprise at SLC-6' : item.title;
  get('featureDetail').textContent = film ? film.caption + ' · ' + film.duration : label(item);
  const action = film ? 'Watch showcase' : dViews ? 'Deep Dive · ' + dViews + ' views' : 'Inspect model';
  const openBtn = get('open');
  openBtn.classList.toggle('is-dossier', !film && dViews > 0);
  openBtn.setAttribute('aria-label', action);
  openBtn.querySelector('span').textContent = action;
  openBtn.querySelector('use').setAttribute('href', film ? '#play' : dViews ? '#layers' : '#expand');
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
  const dViews = !film ? dossierViewCount(item) : 0;
  const article = document.createElement('article');
  if (dViews) article.className = 'has-dossier-card';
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
  body.className = 'card-body';
  if (showGroupBadge || dViews) {
    const metaRow = document.createElement('div');
    metaRow.className = 'card-meta-row';
    if (showGroupBadge) {
      const badge = document.createElement('span');
      badge.className = 'card-badge mono';
      badge.textContent = types[item.group][0];
      metaRow.append(badge);
    }
    if (dViews) {
      const pill = document.createElement('span');
      pill.className = 'dossier-pill mono';
      const lead = document.createElement('span');
      lead.className = 'pill-lead';
      lead.textContent = 'Deep Dive · ';
      pill.append(svgIcon('#layers'), lead, viewCount(dViews));
      metaRow.append(pill);
    }
    body.append(metaRow);
  }
  const h = document.createElement('h3');
  const info = document.createElement('p');
  const caption = film ? film.caption : site && label(item) === sites[site][0] ? (item.specs?.[0] || label(item)) : label(item);
  // Keep numbers such as 747-100 and 82-0003 whole, and never start a line with a dot.
  const whole = text => text.replace(/-(?=\d)/g, '-\u2060').replaceAll(' · ', '\u00a0· ');
  h.textContent = whole(item.title);
  info.textContent = whole(caption);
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

function syncFade(scroller, target = scroller) {
  const max = scroller.scrollWidth - scroller.clientWidth;
  target.classList.toggle('fade-left', scroller.scrollLeft > 6);
  target.classList.toggle('fade-right', max - scroller.scrollLeft > 6);
}

function syncScrollFades() {
  syncFade(get('groups'), get('groupsShell'));
  syncFade(get('dossierTabs'));
  syncFade(get('filmstrip'));
}

function scrollToCollection() {
  const section = get('collection');
  if (!section) return;
  const rect = section.getBoundingClientRect();
  const targetY = window.scrollY + rect.top;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (rect.top > 12 || rect.top < -90) {
    window.scrollTo({ top: Math.max(0, targetY), behavior: reduce ? 'auto' : 'smooth' });
  }
}

function matchesTokens(item, tokens) {
  if (!tokens.length) return true;
  const place = sites[siteOf(item)]?.slice(0, 2).join(' ') || '';
  const d = getDossier(item);
  const dText = d ? [d.subtitle, d.lineage?.badge, ...d.specs.map(s => s.label + ' ' + s.value), ...d.views.filter(v => !v.link).map(v => v.title)].join(' ') : '';
  const haystack = [describe(item), types[item.group][0], place, films[item.id]?.caption, ...(item.specs || []), dText]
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
  if (group === 'crew') visible.sort(byCrewSection);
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
  const headed = group === 'crew' && !savedOnly && !query;
  grid.replaceChildren(...visible.flatMap((item, i) => {
    const section = headed && crewSection(item);
    if (!headed || (i && crewSection(visible[i - 1]) === section)) return card(item, showGroupBadge);
    const heading = document.createElement('h2');
    heading.textContent = crewSections[section][0];
    return [heading, card(item, showGroupBadge)];
  }));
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
  const frame = get('photo');
  frame.classList.toggle('zoomed', active);
  frame.classList.remove('dragging');
  get('zoom').setAttribute('aria-pressed', active);
  get('zoom').setAttribute('aria-label', active ? 'Fit image' : 'Zoom image');
  if (active) {
    frame.scrollTo(frame.scrollWidth * x - frame.clientWidth / 2, frame.scrollHeight * y - frame.clientHeight / 2);
  }
}

function stopFilm() {
  const video = get('film');
  if (video.hidden) return;
  video.pause();
  video.loop = false;
  video.hidden = true;
  video.removeAttribute('src');
  video.removeAttribute('poster');
  video.load();
}

function playShowcase(item) {
  history.pushState(null, '', '#' + item.id);
  openPlate(item, { watch: true });
  playFilm();
}

function playFilm() {
  const video = get('film');
  video.focus({ preventScroll: true });
  video.play().catch(() => {});
}

function switchView() {
  const watch = get('film').hidden;
  const suffix = watch === (group === 'showcases') ? '' : watch ? '/film' : '/still';
  history.replaceState(null, '', '#' + current.id + suffix);
  openPlate(current, { watch });
  if (watch) playFilm();
}

/* Interactive Day ↔ Night Split Controls */
function setCompareSplit(pct) {
  const clamped = Math.max(0, Math.min(100, Math.round(pct)));
  get('compareFrame').style.setProperty('--split', clamped + '%');
  get('compareSlider').value = String(clamped);
  for (const btn of document.querySelectorAll('.compare-controls button')) {
    const target = Number(btn.dataset.split);
    const active = (target === 100 && clamped >= 95) ||
      (target === 0 && clamped <= 5) ||
      (target === 50 && clamped > 5 && clamped < 95);
    btn.setAttribute('aria-pressed', active);
  }
}

function renderProvenance(dossier) {
  const bar = get('provenanceBar');
  const scoreBadge = get('scoreBadge');
  const lineageBadge = get('lineageBadge');
  const lineageLinks = get('lineageLinks');
  // Phones hide the toolbar strip and show the same links under the caption.
  const familyLinks = get('familyLinks');

  if (!dossier) {
    bar.hidden = familyLinks.hidden = true;
    return;
  }
  bar.hidden = false;
  if (dossier.score && dossier.score !== 'fly-family') {
    scoreBadge.textContent = 'Blind Review · ' + dossier.score;
    scoreBadge.title = dossier.scoreNote || '';
    scoreBadge.hidden = false;
  } else {
    scoreBadge.hidden = true;
  }

  if (dossier.lineage?.badge) {
    lineageBadge.replaceChildren(svgIcon('#branch'), document.createTextNode(dossier.lineage.badge));
    lineageBadge.title = dossier.scoreNote || '';
    lineageBadge.hidden = false;
  } else {
    lineageBadge.hidden = true;
  }

  const validLinks = (dossier.lineage?.links || []).filter(l => catalog.some(c => c.id === l.id));
  for (const box of [lineageLinks, familyLinks]) {
    box.replaceChildren(...validLinks.map(l => {
      const a = document.createElement('a');
      a.className = 'lineage-link';
      a.href = '#' + l.id;
      a.textContent = '→ ' + l.label;
      return a;
    }));
    box.hidden = !validLinks.length;
  }
}

// Tabs and thumbnails are built once per vehicle. Stepping through views only
// moves the highlight, so the strip keeps its scroll position and loaded images.
function buildDossierNav(dossier) {
  const { views, categories } = dossier;
  const tabs = [
    { id: 'all', label: 'All', short: 'All', icon: '#layers', count: views.length },
    ...categories.map(cat => ({ ...cat, count: views.filter(v => v.category === cat.id).length }))
  ];
  const tabsEl = get('dossierTabs');
  tabsEl.replaceChildren(...tabs.map((tab, key) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'tab';
    btn.className = 'dossier-tab';
    btn.dataset.category = tab.id;
    btn.append(svgIcon(tab.icon));
    for (const [cls, text] of [['tab-long', tab.label], ['tab-short', tab.short], ['tab-count', tab.count], ['tab-key', key]]) {
      const span = document.createElement('span');
      span.className = cls;
      span.textContent = text;
      btn.append(span);
    }
    btn.onclick = () => selectDossierTab(tab.id);
    return btn;
  }));
  tabsEl.scrollLeft = 0;

  const strip = get('filmstrip');
  get('filmstripWrap').hidden = views.length < 2;
  strip.style.setProperty('--views', views.length);
  // Long sets wrap into compact rows on wide screens, so no picture is out of sight.
  strip.classList.toggle('many', views.length > 14);
  strip.style.setProperty('--rows', Math.ceil(views.length / 16));
  tabsEl.classList.toggle('many', tabs.length > 6);
  strip.style.setProperty('--breaks', categories.length - 1);
  strip.replaceChildren(...views.map((view, index) => {
    const cat = categories.find(c => c.id === view.category);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'thumb-btn';
    btn.classList.toggle('section-start', index > 0 && views[index - 1].category !== view.category);
    btn.classList.toggle('is-film', Boolean(view.film));
    btn.title = view.title;
    btn.setAttribute('aria-label', `View ${index + 1} of ${views.length}, ${cat.label}: ${view.title}`);
    const wrap = document.createElement('span');
    wrap.className = 'thumb-img-wrap';
    const img = new Image();
    img.decoding = 'async';
    img.alt = '';
    img.src = view.thumb || view.src;
    const section = document.createElement('span');
    section.className = 'thumb-section';
    section.append(svgIcon(cat.icon));
    wrap.append(img, section);
    const note = view.film ? view.film.duration : view.day && view.night ? 'Day / Night' : '';
    if (note) {
      const tag = document.createElement('span');
      tag.className = 'thumb-badge';
      tag.textContent = note;
      wrap.append(tag);
    }
    const labelEl = document.createElement('span');
    labelEl.className = 'thumb-label';
    labelEl.textContent = view.title;
    btn.append(wrap, labelEl);
    btn.onclick = () => selectDossierView(index);
    return btn;
  }));
  strip.scrollLeft = 0;
}

function syncDossierNav(behavior) {
  const tabsEl = get('dossierTabs');
  const strip = get('filmstrip');
  const { views } = activeDossier;
  // A section tab follows the view into the next section. All stays put.
  if (activeTab !== 'all') activeTab = views[activeViewIndex].category;
  for (const tab of tabsEl.children) tab.setAttribute('aria-selected', tab.dataset.category === activeTab);
  [...strip.children].forEach((thumb, index) => {
    thumb.setAttribute('aria-current', index === activeViewIndex);
    thumb.classList.toggle('is-outside', activeTab !== 'all' && views[index].category !== activeTab);
  });
  const activeThumb = strip.children[activeViewIndex];
  if (strip.contains(document.activeElement)) activeThumb.focus({ preventScroll: true });
  tabsEl.querySelector('[aria-selected="true"]').scrollIntoView({ behavior: 'auto', inline: 'nearest', block: 'nearest' });
  activeThumb.scrollIntoView({ behavior, inline: 'center', block: 'nearest' });
  syncScrollFades();
}

function updateDossierHash(item, view) {
  if (!item || !view) return;
  const firstOfCat = activeDossier.views.find(v => v.category === view.category);
  const path = view === firstOfCat && view === activeDossier.views[0]
    ? item.id
    : view === firstOfCat
      ? `${item.id}/${view.category}`
      : `${item.id}/${view.category}/${view.id}`;
  history.replaceState(null, '', '#' + path);
}

function selectDossierView(index, { opening = false } = {}) {
  if (!activeDossier || !current) return;
  const total = activeDossier.views.length;
  activeViewIndex = ((index % total) + total) % total;
  const view = activeDossier.views[activeViewIndex];

  stopFilm();
  zoom(false);

  const isCompare = Boolean(view.day && view.night);
  const isFilm = Boolean(view.film);

  get('photo').hidden = isCompare || isFilm;
  get('compare').hidden = !isCompare;
  get('zoom').hidden = isCompare || isFilm;

  if (isFilm) {
    const video = get('film');
    video.poster = poster(current);
    video.loop = Boolean(view.film.loop);
    video.src = filmPath(view.film);
    video.hidden = false;
  } else if (isCompare) {
    const dayImg = get('compareDay');
    const nightImg = get('compareNight');
    const frame = get('compareFrame');
    dayImg.onload = () => {
      if (dayImg.naturalWidth && dayImg.naturalHeight) {
        frame.style.aspectRatio = dayImg.naturalWidth + '/' + dayImg.naturalHeight;
      }
    };
    dayImg.src = view.day;
    dayImg.alt = view.title + ' (Daylight)';
    nightImg.src = view.night;
    nightImg.alt = view.title + ' (Night backlit)';
    if (dayImg.complete && dayImg.naturalWidth) {
      frame.style.aspectRatio = dayImg.naturalWidth + '/' + dayImg.naturalHeight;
    }
    setCompareSplit(50);
  } else {
    get('photo').classList.remove('vertical');
    const large = get('large');
    large.src = view.src;
    large.alt = current.title + ' — ' + view.title;
  }

  const jump = opening || matchMedia('(prefers-reduced-motion: reduce)').matches;
  syncDossierNav(jump ? 'auto' : 'smooth');

  get('viewCounter').textContent = (activeViewIndex + 1) + ' / ' + total;
  get('viewPrev').hidden = get('viewNext').hidden = total < 2;

  get('viewTitle').textContent = view.title;
  const caption = get('viewCaption');
  caption.textContent = view.caption || '';
  if (view.link) {
    const a = document.createElement('a');
    a.className = 'variant-link';
    a.href = '#' + view.link.id;
    a.textContent = 'Open the ' + view.link.title;
    caption.append(' ', a);
  }
  get('viewMeta').hidden = false;
  get('notes').scrollTop = 0;

  if (!opening) updateDossierHash(current, view);
  document.title = current.title + ' · ' + view.title + ' — Downrange';
}

function selectDossierTab(id) {
  if (!activeDossier) return;
  activeTab = id;
  // All keeps the current view. A section opens on its first view.
  selectDossierView(id === 'all' ? activeViewIndex : activeDossier.views.findIndex(v => v.category === id));
}

function stepDossierView(delta) {
  if (!activeDossier) return;
  selectDossierView(activeViewIndex + delta);
}

function openPlate(item, opts = {}) {
  const { watch = group === 'showcases', category = '', viewId = '' } = opts;
  stopFilm();
  const dossier = getDossier(item);
  activeDossier = dossier;
  viewer.classList.toggle('has-dossier', Boolean(dossier));

  if (!viewer.open) {
    const key = siteOf(item);
    sequence = visible.includes(item) ? visible.slice()
      : group === 'showcases' && hasFilm(item) ? catalog.filter(hasFilm)
      : key ? siteViews(key) : catalog;
    viewer.showModal();
    viewer.focus({ preventScroll: true });
  }
  current = item;

  const scopeLabel = group === 'showcases' && hasFilm(item) ? 'Showcases' : types[item.group][0];
  const scope = document.createElement('span');
  scope.textContent = scopeLabel + ' · ';
  get('position').replaceChildren(scope, fmt(sequence.indexOf(item) + 1) + ' / ' + fmt(sequence.length));
  get('viewerGroup').textContent = dossier ? 'Deep-Dive Dossier · ' + types[item.group][0] : (sites[siteOf(item)]?.[0] || types[item.group][0]);
  get('model').textContent = item.title;
  get('toast').textContent = '';
  savedState(get('save'), item);

  const multiModel = sequence.length >= 2;
  get('forward').disabled = get('back').disabled = !multiModel;
  get('prevModelTop').hidden = get('nextModelTop').hidden = !dossier;
  get('prevModelTop').disabled = get('nextModelTop').disabled = !multiModel;

  if (dossier) {
    get('watch').hidden = true;
    get('dossierTabsBar').hidden = false;
    get('details').textContent = dossier.subtitle || label(item);
    get('blurb').textContent = '';
    get('specs').replaceChildren();
    renderProvenance(dossier);

    const specList = get('dossierSpecs');
    specList.replaceChildren(...(dossier.specs || []).map(s => {
      const wrap = document.createElement('div');
      wrap.className = 'dossier-spec-item';
      const dt = document.createElement('dt');
      dt.textContent = s.label;
      const dd = document.createElement('dd');
      dd.textContent = s.value;
      wrap.append(dt, dd);
      return wrap;
    }));
    specList.hidden = !(dossier.specs && dossier.specs.length);
    get('notes').hidden = false;

    let startIndex = 0;
    if (viewId) {
      const byId = dossier.views.findIndex(v => v.id === viewId);
      if (byId >= 0) startIndex = byId;
    } else if (category) {
      const byCat = dossier.views.findIndex(v => v.category === category);
      if (byCat >= 0) startIndex = byCat;
    } else if (watch && hasFilm(item)) {
      const filmIdx = dossier.views.findIndex(v => v.category === 'film');
      if (filmIdx >= 0) startIndex = filmIdx;
    }
    activeTab = 'all';
    buildDossierNav(dossier);
    selectDossierView(startIndex, { opening: true });
    return;
  }

  // Standard single-plate / showcase-film inspection mode
  const related = relatedLinks(item);
  renderProvenance(related && { lineage: { links: related } });
  get('dossierTabsBar').hidden = true;
  get('filmstripWrap').hidden = true;
  get('compare').hidden = true;
  get('viewPrev').hidden = get('viewNext').hidden = true;
  get('viewMeta').hidden = true;
  get('dossierSpecs').hidden = true;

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
    video.src = filmPath(film);
    video.hidden = false;
  }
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
  zoom(false);
  if (focusPoint) {
    const point = focusPoint;
    focusPoint = null;
    get('large').decode().then(() => {
      if (viewer.open && current === item) zoom(true, point);
    }).catch(() => {});
  }
  document.title = item.title + ' — Downrange';
}

function route() {
  const parts = location.hash.slice(1).split('/').filter(Boolean);
  const [raw = '', seg1 = '', seg2 = ''] = parts;
  const id = canonical(raw);
  const item = catalog.find(v => v.id === id);
  if (item?.group === 'misc' && group === 'ground') {
    group = item.group;
    site = '';
    filter();
  }
  if (item && id !== raw) {
    const suffix = [seg1, seg2].filter(Boolean).join('/');
    history.replaceState(null, '', '#' + id + (suffix ? '/' + suffix : ''));
  }
  if (item) {
    if (hasDossier(item)) {
      const catIds = new Set(DOSSIER_CATS.map(c => c.id));
      const category = catIds.has(seg1) ? seg1 : '';
      const viewId = category ? seg2 : seg1;
      openPlate(item, { watch: seg1 === 'film', category, viewId });
    } else {
      openPlate(item, { watch: seg1 ? seg1 === 'film' : group === 'showcases' });
    }
  } else if (viewer.open) {
    viewer.close();
  }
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

function swipe(target, step, allow = () => !target.classList.contains('zoomed')) {
  let start = null;
  target.addEventListener('touchstart', event => {
    start = event.touches.length === 1 && allow(event.touches[0]) ? event.touches[0] : null;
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

function wirePhotoPan() {
  const photo = get('photo');
  let drag = null;
  let didDrag = false;

  photo.addEventListener('pointerdown', e => {
    if (!photo.classList.contains('zoomed') || e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, left: photo.scrollLeft, top: photo.scrollTop };
    didDrag = false;
    photo.classList.add('dragging');
    photo.setPointerCapture(e.pointerId);
  });
  photo.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) didDrag = true;
    photo.scrollLeft = drag.left - dx;
    photo.scrollTop = drag.top - dy;
  });
  const endDrag = () => {
    drag = null;
    photo.classList.remove('dragging');
  };
  photo.addEventListener('pointerup', endDrag);
  photo.addEventListener('pointercancel', endDrag);

  photo.onclick = e => {
    if (didDrag) { didDrag = false; return; }
    if (photo.classList.contains('zoomed')) return zoom(false);
    const box = get('large').getBoundingClientRect();
    const ratio = get('large').naturalWidth / get('large').naturalHeight;
    const w = Math.min(box.width, box.height * ratio), h = w / ratio;
    zoom(true, [.5 + (e.clientX - box.x - box.width / 2) / w, .5 + (e.clientY - box.y - box.height / 2) / h]);
  };
}

function wireCompare() {
  const frame = get('compareFrame');
  const slider = get('compareSlider');
  let dragging = false;

  const updateFromClientX = clientX => {
    const rect = frame.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setCompareSplit(pct);
  };

  slider.addEventListener('input', () => setCompareSplit(Number(slider.value)));
  frame.addEventListener('pointerdown', e => {
    if (e.target === slider) return;
    dragging = true;
    frame.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });
  frame.addEventListener('pointermove', e => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });
  const stop = () => { dragging = false; };
  frame.addEventListener('pointerup', stop);
  frame.addEventListener('pointercancel', stop);

  for (const btn of document.querySelectorAll('.compare-controls button')) {
    btn.onclick = () => setCompareSplit(Number(btn.dataset.split));
  }
}

function wire() {
  swipe(document.querySelector('.canvas'), step => feature(slide + step));
  swipe(get('photo'), step => activeDossier ? stepDossierView(step) : move(step));
  // Leave the day/night slider and the film's playback controls to their own drags.
  swipe(get('compare'), stepDossierView, touch => !touch.target.closest('#compareFrame'));
  swipe(get('film'), stepDossierView, touch =>
    activeDossier && touch.clientY < get('film').getBoundingClientRect().bottom - 80);
  wirePhotoPan();
  wireCompare();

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

  for (const id of ['groups', 'dossierTabs', 'filmstrip']) {
    get(id).addEventListener('scroll', syncScrollFades, { passive: true });
  }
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
  get('save').onclick = () => toggle(current);
  get('share').onclick = async () => {
    clearTimeout(toastTimer);
    try { await navigator.clipboard.writeText(location.href); get('toast').textContent = 'Link copied'; }
    catch { get('toast').textContent = location.href; }
    toastTimer = setTimeout(() => { get('toast').textContent = ''; }, 3300);
  };
  get('back').onclick = get('prevModelTop').onclick = () => move(-1);
  get('forward').onclick = get('nextModelTop').onclick = () => move(1);
  get('viewPrev').onclick = () => stepDossierView(-1);
  get('viewNext').onclick = () => stepDossierView(1);
  get('close').onclick = closePlate;
  viewer.addEventListener('click', e => { if (e.target === viewer) closePlate(); });
  get('story').addEventListener('click', e => { if (e.target === get('story')) get('story').close(); });
  viewer.addEventListener('cancel', e => { e.preventDefault(); closePlate(); });
  viewer.onclose = () => {
    if (viewer.open) return;
    stopFilm();
    activeDossier = null;
    viewer.classList.remove('has-dossier');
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
    if (e.target.matches('input[type="search"], video') || e.metaKey || e.ctrlKey || e.altKey || get('story').open) return;
    if (e.target.matches('input[type="range"]')) {
      if (e.key === 'Escape') closePlate();
      return;
    }
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (viewer.open && get('photo').classList.contains('zoomed') && e.key.startsWith('Arrow')) {
      const vertical = { ArrowUp: -1, ArrowDown: 1 }[e.key];
      e.preventDefault();
      get('photo').scrollBy((step || 0) * 80, (vertical || 0) * 80);
      return;
    }
    if (viewer.open && activeDossier) {
      if (/^[0-9]$/.test(e.key)) {
        const tab = get('dossierTabs').children[Number(e.key)];
        if (tab) { e.preventDefault(); selectDossierTab(tab.dataset.category); }
        return;
      }
      if (e.key === '[') { e.preventDefault(); move(-1); return; }
      if (e.key === ']') { e.preventDefault(); move(1); return; }
      if (step) { e.preventDefault(); stepDossierView(step); return; }
    } else if (step) {
      e.preventDefault();
      if (viewer.open) move(step);
      else feature(slide + step);
      return;
    }
    if (!viewer.open && e.key === '/') { e.preventDefault(); get('query').focus(); }
  });
}

fetch('collection/catalog.json', { cache: 'no-cache' }).then(response => response.json()).then(rows => {
  // Old catalogs can outlive a deployment in intermediary caches.
  for (const item of rows) {
    if (item.group === 'shuttle') Object.assign(item, { group: 'spacecraft', landscape: true });
  }
  const picks = [
    'Ford F-100 Chassis Cab', 'Gemini III', 'Grumman X-29A', 'Boeing NB-52B',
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
