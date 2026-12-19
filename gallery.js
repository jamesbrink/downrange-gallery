'use strict';
const get = id => document.getElementById(id);
const types = {
  all: ['All views', 'focus'], aircraft: ['Aircraft', 'fly'], spacecraft: ['Spacecraft', 'rocket'],
  shuttle: ['Orbiters', 'orbit'], crew: ['Crew', 'crew'],
  ground: ['Ground vehicles', 'drive'], carrier: ['Ships','wings'], facilities: ['Facilities','tools']
};
const portrait = item => item.group === 'spacecraft' || item.group === 'crew';
const viewer = get('viewer');
let catalog = [], featured = [], visible = [];
let group = 'all', savedOnly = false, slide = 0, current = null, sequence = [];
let saved = new Set(), toastTimer, focusPoint = null;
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
  if (!img.naturalWidth) return;
  const strip = document.createElement('canvas');
  strip.width = 1;
  strip.height = img.naturalHeight;
  strip.getContext('2d').drawImage(img,0,0,1,strip.height,0,0,1,strip.height);
  box.style.backgroundImage = 'url(' + strip.toDataURL() + ')';
}

// Landmarks are normalized against the original renders, independent of viewport.
const landmarks = {
  'sts-1': [['Flight deck',32,71,-1],['Delta wing',75,64,1]],
  'falcon-apollo-15-lunar-module': [['Antenna',48,19,-1],['Landing gear',81,72,1]],
  'lockheed-t-33a-shooting-star-90939': [['Tip tank',21,73,-1],['Canopy',63,46,1]],
  'engine-1-usaf-750-series-pumper': [['Ladder',29,32,-1],['Cab',83,53,1]],
  'uss-lake-champlain-cvs-39-starboard-bow': [['Island',48,51,-1],['Flight deck',78,64,1]],
  'lunar-roving-vehicle-apollo-lunar-surface': [['Antenna',71,25,1],['Wheel',23,71,-1]]
};

function annotate(item) {
  const pins = get('pins');
  pins.replaceChildren();
  for (const [name,x,y,direction] of landmarks[item.id] || []) {
    const pin = button('',null,()=>{
      focusPoint = [x/100,y/100];
      location.hash=item.id;
    });
    const text = document.createElement('span');
    text.textContent = name;
    pin.append(text);
    pin.className = direction === 1 ? 'pin right' : 'pin left';
    pin.style.left=x+'%';
    pin.style.top=y+'%';
    pin.setAttribute('aria-label','Zoom in on '+name.toLowerCase());
    pins.append(pin);
  }
}

function feature(index) {
  slide = (index + featured.length) % featured.length;
  const item = featured[slide];
  document.querySelector('.canvas').classList.toggle('tall',portrait(item));
  document.querySelector('.copy').classList.toggle('long',item.title.length>12);
  document.querySelector('.canvas').classList.toggle('wide',item.id !== 'sts-1' && !portrait(item));
  const img=get('heroImage');
  img.onload = () => {
    img.parentElement.style.aspectRatio=img.naturalWidth+'/'+img.naturalHeight;
    annotate(item);
  };
  get('heroImage').src = imagePath(item);
  get('heroImage').alt = describe(item);
  document.querySelector('.eyebrow use').setAttribute('href','collection/objects.svg#'+types[item.group][1]);
  get('featureGroup').textContent = types[item.group][0];
  get('featureName').textContent = item.title;
  get('featureDetail').textContent = label(item);
  get('plate').textContent = fmt(slide+1) + ' / ' + fmt(featured.length);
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
  pic.className = 'picture' + (portrait(item) ? ' portrait' : '');
  const image = new Image();
  image.loading = 'lazy';
  image.decoding = 'async';
  image.alt = '';
  if (portrait(item)) image.onload = () => backdrop(image);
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
  const query = get('query').value.trim();
  const url = new URL(location.href);
  for (const [key,value] of [['q',query],['group',group==='all'?'':group]]) {
    if (value) url.searchParams.set(key,value);
    else url.searchParams.delete(key);
  }
  if (url.href !== location.href) history.replaceState(null,'',url);
  const tokens = query.toLowerCase().split(/\s+/);
  visible = catalog.filter(item => {
    if ((savedOnly && !saved.has(item.id)) || (group!=='all' && item.group !== group)) return false;
    const haystack = (describe(item) + ' ' + types[item.group][0]).toLowerCase().replace(/-/g,'');
    return tokens.every(term=>haystack.includes(term.replace(/-/g,'')));
  });
  get('catalogtitle').textContent = savedOnly ? 'Saved models' : 'Model gallery';
  get('favorites').setAttribute('aria-pressed',savedOnly);
  get('unsaveFilter').hidden = !savedOnly;
  get('count').textContent = saved.size;
  get('total').textContent = visible.length + (visible.length===1 ? ' view' : ' views');
  get('grid').replaceChildren(...visible.map(card));
  get('empty').hidden = visible.length>0;
  get('empty').querySelector('p').textContent = savedOnly && !saved.size ?
    'Use the bookmark on a render to save it here.' : 'No matching views.';
  [...get('groups').children].forEach(b => b.setAttribute('aria-pressed',b.dataset.group===group));
}

function zoom(active, [x,y]=[.5,.5]) {
  get('photo').classList.toggle('zoomed', active);
  get('zoom').setAttribute('aria-pressed',active);
  get('zoom').setAttribute('aria-label',active?'Fit image':'Zoom image');
  const frame = get('photo');
  frame.scrollTo(frame.scrollWidth*x-frame.clientWidth/2,frame.scrollHeight*y-frame.clientHeight/2);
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
  get('photo').classList.toggle('vertical',portrait(item));
  get('large').src = imagePath(item);
  get('large').alt = describe(item);
  get('toast').textContent = '';
  savedState(get('save'),item);
  zoom(false);
  if (focusPoint) {
    const point = focusPoint;
    focusPoint = null;
    get('large').decode().then(() => {
      if (viewer.open && current === item) zoom(true,point);
    }).catch(()=>{});
  }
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
function swipe(target,step) {
  let start=null;
  target.addEventListener('touchstart',event=>{
    start=event.touches.length===1 && !target.classList.contains('zoomed') ? event.touches[0] : null;
  },{passive:true});
  target.addEventListener('touchcancel',()=>{start=null;});
  target.addEventListener('touchend',event=>{
    if (!start || !event.changedTouches.length) return;
    const end=event.changedTouches[0];
    const dx=end.clientX-start.clientX;
    const dy=end.clientY-start.clientY;
    start=null;
    if (Math.abs(dx)>Math.max(48,Math.abs(dy)*1.6)) {
      if(event.cancelable) event.preventDefault();
      step(dx<0 ? 1 : -1);
    }
  },{passive:false});
}



function wire() {
  swipe(document.querySelector('.canvas'),step=>feature(slide+step));
  swipe(get('photo'),move);
  for (const [key, [name,icon]] of Object.entries(types)) {
    const b = button(name,'collection/objects.svg#'+icon,()=>{group=key;filter();});
    b.dataset.group = key;
    if (key==='all' || catalog.some(item=>item.group===key)) get('groups').append(b);
  }
  featured.forEach((item,index) => {
    const b=button('',null,()=>feature(index));
    b.setAttribute('aria-label','Feature '+item.title);
    const preview = new Image();
    preview.src = imagePath(item,true);
    preview.alt = '';
    b.title = item.title;
    b.append(preview);
    get('dots').append(b);
  });
  get('prev').onclick = () => feature(slide-1);
  get('next').onclick = () => feature(slide+1);
  get('open').onclick = get('heroImage').onclick = () => {location.hash=featured[slide].id;};
  get('query').oninput = filter;
  get('browse').onclick = () => {savedOnly=false;filter();get('collection').scrollIntoView();get('query').focus({preventScroll:true});};
  get('about').onclick = () => get('story').showModal();
  get('favorites').onclick = () => {savedOnly=!savedOnly; reset();get('collection').scrollIntoView();};
  get('unsaveFilter').onclick = () => {savedOnly=false;reset();get('query').focus();};
  get('reset').onclick = () => {savedOnly=false;reset();};
  get('zoom').onclick = () => zoom(!get('photo').classList.contains('zoomed'));
  get('photo').onclick = e => {
    if (get('photo').classList.contains('zoomed')) return zoom(false);
    const box=get('large').getBoundingClientRect();
    const ratio=get('large').naturalWidth/get('large').naturalHeight;
    const w=Math.min(box.width,box.height*ratio), h=w/ratio;
    zoom(true,[.5+(e.clientX-box.x-box.width/2)/w,.5+(e.clientY-box.y-box.height/2)/h]);
  };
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
  const picks=['Lockheed T-33A','Columbia','Mercury Astronaut','LC-39A','Gemini III','Boeing NB-52B','Sikorsky SH-3D Sea King','Apollo Astronaut','Volkswagen Type 1','USS Randolph','Hangar S','Pregnant Guppy'];
  const pick = name => rows.find(row => row.title===name);
  const first=picks.map(pick).filter(Boolean);
  catalog=[...first,...rows.filter(r=>!first.includes(r))];
  saved=new Set(rows.filter(i=>saved.has(i.id)).map(i=>i.id));
  featured=['Columbia','Falcon','Lockheed T-33A','Engine 1','USS Lake Champlain','Lunar Roving Vehicle']
    .map(pick).filter(Boolean);
  if (!featured.length) featured=rows.slice(0,5);
  const params = new URLSearchParams(location.search);
  const requested = params.get('group');
  if (catalog.some(row => row.group===requested)) group=requested;
  get('query').value=params.get('q') || '';
  wire();
  feature(0);
  filter();
  route();
}).catch(err=>{
  get('featureDetail').textContent='Gallery unavailable. Please reload the page.';
  console.error(err);
});
