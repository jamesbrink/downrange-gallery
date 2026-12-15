'use strict';
const get = id => document.getElementById(id);
const types = {
  all: ['All views', 'focus'], aircraft: ['Aircraft', 'fly'], spacecraft: ['Spacecraft', 'rocket'],
  ground: ['Ground vehicles', 'drive'], carrier: ['Carriers','wings'], facilities: ['Launch sites','tools']
};
const viewer = get('viewer');
let catalog = [], featured = [], visible = [];
let group = 'all', savedOnly = false, slide = 0, current = null, sequence = [];
let saved = new Set(), toastTimer;
try { saved = new Set(JSON.parse(localStorage.getItem('downrange.saved')) || []); } catch {}
const fmt = n => String(n).padStart(2,'0');
const imagePath = (item, small = false) => 'collection/' + (small ? 'small-' : '') + item.id + '.webp';
const label = item => item.detail.replace(' / ', '   ·   ') + (item.year ? '   ·   ' + item.year : '');
const describe = item => item.title + ' — ' + label(item);

function button(text, icon, fn) {
  const b = document.createElement('button');
  b.type = 'button';
  if (icon) {
    const node = document.createElementNS('http://www.w3.org/2000/svg','svg');
    const use = document.createElementNS(node.namespaceURI,'use');
    use.setAttribute('href',icon);
    node.append(use);
    b.append(node);
  }
  b.append(text);
  b.onclick = fn;
  return b;
}

// Extend only the empty studio backdrop for portrait plates. Keep the original
// in the inspector. A single column also preserves the height of the horizon.
function backdrop(img) {
  const box = img.parentElement;
  box.style.backgroundImage = '';
  if (!img.naturalWidth || img.naturalWidth >= img.naturalHeight) return;
  const strip = document.createElement('canvas');
  strip.width = 1;
  strip.height = img.naturalHeight;
  strip.getContext('2d').drawImage(img,0,0,1,strip.height,0,0,1,strip.height);
  box.style.backgroundImage = 'url(' + strip.toDataURL() + ')';
}

function feature(index) {
  slide = (index + featured.length) % featured.length;
  const item = featured[slide];
  document.querySelector('.canvas').classList.toggle('tall',item.group==='spacecraft');
  document.querySelector('.copy').classList.toggle('long',item.title.length>17);
  get('heroImage').onload = event => backdrop(event.target);
  get('heroImage').src = imagePath(item);
  get('heroImage').alt = describe(item);
  get('featureGroup').textContent = 'Featured  /  ' + types[item.group][0];
  get('featureName').textContent = item.title;
  get('featureDetail').textContent = label(item);
  get('plate').textContent = 'View  ' + fmt(slide+1) + ' / ' + fmt(featured.length);
  [...get('dots').children].forEach((el,i) => el.setAttribute('aria-current', i===slide));
}

function savedState(b, item) {
  const on = saved.has(item.id);
  b.setAttribute('aria-pressed', on);
  b.setAttribute('aria-label',(on ? 'Unsave ' : 'Save ') + describe(item));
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
    const next = visible[Math.min(index,visible.length-1)];
    if (!viewer.open) {
      (next ? get('star-'+next.id) : get('reset')).focus({preventScroll:true});
    } else if (index >= 0 && sequence !== catalog) {
      sequence = visible.slice();
      if (!next) closePlate();
      else {
        history.replaceState(null,'','#'+next.id);
        openPlate(next);
      }
    }
  } else {
    get('count').textContent = saved.size;
    const star = get('star-' + item.id);
    if (star) savedState(star, item);
  }
}

function card(item) {
  const article = document.createElement('article');
  const link = document.createElement('a');
  link.href = '#' + item.id;
  link.className = 'card';
  const pic = document.createElement('div');
  pic.className = 'picture' + (item.group === 'spacecraft' ? ' portrait' : '');
  const image = new Image();
  image.loading = 'lazy';
  image.decoding = 'async';
  image.alt = '';
  if (item.group==='spacecraft') image.onload = () => backdrop(image);
  image.src = imagePath(item,true);
  pic.append(image);
  const h = document.createElement('h3'), info = document.createElement('p');
  h.textContent = item.title;
  info.textContent = label(item);
  link.append(pic,h,info);
  const star = button('', '#bookmark', () => toggle(item));
  star.id = 'star-' + item.id;
  star.className = 'star';
  savedState(star,item);
  article.append(link,star);
  return article;
}

function filter() {
  const tokens = get('query').value.toLowerCase().split(/\s+/);
  visible = catalog.filter(item => {
    if ((savedOnly && !saved.has(item.id)) || (group!=='all' && item.group !== group)) return false;
    const haystack = (describe(item) + ' ' + types[item.group][0]).toLowerCase().replace(/-/g,'');
    return tokens.every(term=>haystack.includes(term.replace(/-/g,'')));
  });
  get('catalogtitle').textContent = savedOnly ? 'Saved' : 'Collection';
  get('favorites').setAttribute('aria-pressed',savedOnly);
  get('count').textContent = saved.size;
  get('total').textContent = visible.length + (visible.length===1 ? ' view' : ' views');
  get('grid').replaceChildren(...visible.map(card));
  get('empty').hidden = visible.length>0;
  get('empty').querySelector('p').textContent = savedOnly && !saved.size ?
    'Use the bookmark on a render to save it here.' : 'No matching views.';
  [...get('groups').children].forEach(b => b.setAttribute('aria-pressed',b.dataset.group===group));
}

function zoom(active) {
  get('photo').classList.toggle('zoomed', active);
  get('zoom').setAttribute('aria-pressed',active);
  get('zoom').setAttribute('aria-label',active?'Fit image':'Zoom image');
  const frame = get('photo');
  frame.scrollTo((frame.scrollWidth-frame.clientWidth)/2,(frame.scrollHeight-frame.clientHeight)/2);
}

function openPlate(item) {
  if (!viewer.open) {
    sequence = visible.includes(item) ? visible.slice() : catalog;
    viewer.showModal();
  }
  current = item;
  get('position').textContent = types[item.group][0] + ' / ' + fmt(sequence.indexOf(item)+1) + ' of ' + fmt(sequence.length);
  get('model').textContent = item.title;
  get('details').textContent = label(item);
  get('photo').classList.toggle('vertical',item.group==='spacecraft');
  get('large').src = imagePath(item);
  get('large').alt = describe(item);
  get('toast').textContent = '';
  savedState(get('save'),item);
  zoom(false);
  get('forward').disabled = get('back').disabled = sequence.length < 2;
  document.title = item.title + ' — Downrange';
}

function route() {
  const item = catalog.find(v => v.id===location.hash.slice(1));
  if (item) openPlate(item);
  else if (viewer.open) viewer.close();
}

function move(step) {
  const next = sequence[(sequence.indexOf(current)+step+sequence.length)%sequence.length];
  history.replaceState(null,'','#'+next.id);
  openPlate(next);
}
function closePlate() {
  history.replaceState(null,'', location.pathname + location.search);
  viewer.close();
}
function reset() {
  group='all';
  get('query').value='';
  filter();
}
function wire() {
  for (const [key, [name,icon]] of Object.entries(types)) {
    const b = button(name,'collection/objects.svg#'+icon,()=>{group=key;filter();});
    b.dataset.group = key;
    get('groups').append(b);
  }
  featured.forEach((item,index) => {
    const b=button('',null,()=>feature(index));
    b.setAttribute('aria-label','Feature '+item.title);
    get('dots').append(b);
  });
  get('prev').onclick = () => feature(slide-1);
  get('next').onclick = () => feature(slide+1);
  get('open').onclick = get('heroImage').onclick = () => {location.hash=featured[slide].id;};
  get('query').oninput = filter;
  get('about').onclick = () => get('story').showModal();
  get('favorites').onclick = () => {savedOnly=!savedOnly; reset();get('collection').scrollIntoView();};
  get('reset').onclick = () => {savedOnly=false;reset();};
  get('photo').onclick = get('zoom').onclick = () => zoom(!get('photo').classList.contains('zoomed'));
  get('save').onclick = () => toggle(current);
  get('share').onclick = async () => {
    clearTimeout(toastTimer);
    try {await navigator.clipboard.writeText(location.href); get('toast').textContent='Link copied';}
    catch {get('toast').textContent=location.href;}
    toastTimer=setTimeout(()=>get('toast').textContent='',3300);
  };
  get('back').onclick=()=>move(-1);
  get('forward').onclick=()=>move(1);
  get('close').onclick=closePlate;
  viewer.addEventListener('cancel',e=>{e.preventDefault();closePlate();});
  viewer.onclose=()=>{
    if (savedOnly && current && sequence !== catalog) {
      const link = get('star-'+current.id)?.closest('article').querySelector('.card');
      (link || get('reset')).focus();
    }
    current=null;
    document.title='Downrange — Model gallery';
  };
  window.addEventListener('hashchange',route);
  document.addEventListener('keydown', e=>{
    if (e.target.matches('input') || e.metaKey || e.ctrlKey || e.altKey || get('story').open) return;
    const step = {ArrowRight:1,ArrowLeft:-1}[e.key];
    if (viewer.open && get('photo').classList.contains('zoomed') && e.key.startsWith('Arrow')) {
      const vertical = {ArrowUp:-1,ArrowDown:1}[e.key];
      e.preventDefault();
      get('photo').scrollBy((step||0)*80,(vertical||0)*80);
      return;
    }
    if (step) { e.preventDefault(); if(viewer.open) move(step);else feature(slide+step); }
    if (!viewer.open && e.key==='/') {e.preventDefault();get('query').focus();}
  });
}

fetch('collection/catalog.json').then(response=>response.json()).then(rows=>{
  const picks=['Northrop T-38A','Gemini III','Volkswagen Type 1','USS Randolph','LC-5','Pregnant Guppy'];
  const first=picks.map(t=>rows.find(r=>r.title===t)).filter(Boolean);
  catalog=[...first,...rows.filter(r=>!first.includes(r))];
  saved=new Set(rows.filter(i=>saved.has(i.id)).map(i=>i.id));
  featured=['Lockheed T-33A','Falcon','Engine 1','USS Lake Champlain','LC-34']
    .map(title=>rows.find(r=>r.title===title)).filter(Boolean);
  if (!featured.length) featured=rows.slice(0,5);
  wire();
  feature(0);
  filter();
  route();
}).catch(err=>{
  get('featureDetail').textContent='Gallery unavailable. Please reload the page.';
  console.error(err);
});
