/* The selected collection is defined in projects.js. */
const $ = s => document.querySelector(s);
const windows = [...document.querySelectorAll('.window')];
let topLayer = 10;
const defaults = new Map(windows.map(w=>[w.id,{left:w.style.left,top:w.style.top}]));
function updateTasks(){
  $('#task-list').replaceChildren(...windows.filter(w=>!w.hidden).map(w=>{
    const b=document.createElement('button'); b.textContent=w.querySelector('h2').textContent;
    b.addEventListener('click',()=>openWindow(w.id));return b;
  }));
}
function openWindow(id){const w=document.getElementById(id);if(!w)return;w.hidden=false;w.style.zIndex=++topLayer;updateTasks();if(matchMedia('(max-width:760px)').matches)w.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});const target=w.querySelector('input,button');target?.focus({preventScroll:true});}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openWindow(b.dataset.open)));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>{b.closest('.window').hidden=true;updateTasks();}));
windows.forEach(w=>{
  w.addEventListener('pointerdown',()=>w.style.zIndex=++topLayer);
  const bar=w.querySelector('.titlebar');let drag;
  bar.addEventListener('pointerdown',e=>{
    if(w.classList.contains('library-expanded')||e.target.closest('button')||matchMedia('(max-width:760px)').matches)return;
    const parent=$('#desktop').getBoundingClientRect(),rect=w.getBoundingClientRect();
    drag={x:e.clientX,y:e.clientY,left:rect.left-parent.left,top:rect.top-parent.top};bar.setPointerCapture(e.pointerId);bar.style.cursor='grabbing';
  });
  bar.addEventListener('pointermove',e=>{if(!drag)return;const d=$('#desktop');w.style.left=Math.max(0,Math.min(d.clientWidth-w.offsetWidth,drag.left+e.clientX-drag.x))+'px';w.style.top=Math.max(0,Math.min(d.clientHeight-40,drag.top+e.clientY-drag.y))+'px';});
  function end(){drag=null;bar.style.cursor='';}bar.addEventListener('pointerup',end);bar.addEventListener('pointercancel',end);
});
$('#arrange').addEventListener('click',()=>{windows.forEach(w=>{w.style.left=defaults.get(w.id).left;w.style.top=defaults.get(w.id).top;});toast('A little order restored.');});

function readStorage(key,fallback){try{return JSON.parse(localStorage.getItem(key))||fallback;}catch{return fallback;}}
function writeStorage(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{}}
let saved=new Set(readStorage('heartzo-saved',[])),recent=readStorage('heartzo-recent',[]),scope='all',listView=readStorage('heartzo-list',false);
function renderProjects(){
  const query=$('#search').value.trim().toLowerCase(),kind=$('#filter').value;
  let visible=projects.filter(p=>(kind==='all'||p.kind===kind)&&(p.name+' '+p.kind+' '+p.description).toLowerCase().includes(query)&&(scope!=='saved'||saved.has(p.id))&&(scope!=='recent'||recent.includes(p.id)));
  if(scope==='recent')visible.sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id));
  $('#project-list').classList.toggle('list-mode',listView);
  $('#view-toggle').textContent=listView?'▦ Grid':'☷ List';$('#view-toggle').setAttribute('aria-label',listView?'Switch to grid view':'Switch to list view');$('#view-toggle').setAttribute('aria-pressed',String(listView));
  function renderCard(p){
    const card=document.createElement('article');card.className='project-card';
    const b=document.createElement('button');b.className='project-launch';b.setAttribute('aria-label','Open '+p.name+(p.camera?' — camera supported':''));
    const img=document.createElement('img');if(p.preview)img.src=p.preview;img.alt='Actual screenshot of '+p.name;img.loading='lazy';img.width=1280;img.height=720;
    const info=document.createElement('span');info.className='project-copy';const title=document.createElement('strong');title.textContent=p.name;
    const category=document.createElement('span');category.className='project-category';category.textContent=p.kind+(p.camera?' · Camera':'');
    info.append(title,category);if(p.preview)b.append(img);b.append(info);b.addEventListener('click',()=>launch(p.id));
    const save=document.createElement('button');save.className='save-project';save.textContent=saved.has(p.id)?'♥':'♡';save.setAttribute('aria-pressed',String(saved.has(p.id)));save.setAttribute('aria-label',(saved.has(p.id)?'Unsave ':'Save ')+p.name);
    save.addEventListener('click',()=>{saved.has(p.id)?saved.delete(p.id):saved.add(p.id);writeStorage('heartzo-saved',[...saved]);renderProjects();});
    card.append(b,save);return card;
  }
  const namedSections=['Repo & Prompts Creator','Couple','Non Stop Simulator'];
  const grouped=new Map(namedSections.map(name=>[name,[]]));
  const other=[];
  for(const project of visible){
    (grouped.get(project.kind)||other).push(project);
  }
  if(other.length)grouped.set('More projects',other);
  const sections=[];
  for(const [name,items] of grouped){
    if(!items.length)continue;
    const section=document.createElement('section');
    section.className='project-section';
    const heading=document.createElement('h3');
    heading.textContent=name;
    section.append(heading,...items.map(renderCard));
    sections.push(section);
  }
  $('#project-list').replaceChildren(...sections);
  $('#empty').hidden=visible.length!==0;
  $('#empty').textContent=scope==='saved'?'No saved projects match. Tap a heart to save a project.':scope==='recent'?'No recent projects match. Open an experiment to start exploring.':'No experiments found. Try another search.';
  $('#result-count').textContent=visible.length+' of '+projects.length+' experiments';
}
document.querySelectorAll('[data-scope]').forEach(b=>b.addEventListener('click',()=>{scope=b.dataset.scope;document.querySelectorAll('[data-scope]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));renderProjects();}));
$('#view-toggle').addEventListener('click',()=>{listView=!listView;writeStorage('heartzo-list',listView);renderProjects();});
$('#expand-library').addEventListener('click',()=>{const expanded=$('#collection').classList.toggle('library-expanded');$('#expand-library').setAttribute('aria-pressed',String(expanded));$('#expand-library').setAttribute('aria-label',expanded?'Restore experiment library':'Expand experiment library');$('#collection').style.zIndex=++topLayer;});
$('#search').addEventListener('input',renderProjects);$('#filter').addEventListener('change',renderProjects);renderProjects();updateTasks();
let currentProject=null;
function launch(id){
  const p=projects.find(p=>p.id===id);if(!p)return;currentProject=p;recent=[p.id,...recent.filter(id=>id!==p.id)].slice(0,22);writeStorage('heartzo-recent',recent);renderProjects();
  $('#player-title').textContent=p.name;$('#player-description').textContent=p.description+(p.camera?' Camera permission may be needed.':'');$('#new-tab').href='games/'+p.file;
  mountFrame();if(!$('#player').open)$('#player').showModal();
}
function mountFrame(){
  const frame=document.createElement('iframe');frame.title=currentProject.name;frame.src='games/'+currentProject.file;
  frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-downloads allow-pointer-lock allow-forms');
  frame.setAttribute('allow',currentProject.camera?'camera; microphone; fullscreen; autoplay':'fullscreen; autoplay');frame.setAttribute('allowfullscreen','');
  $('#frame-host').replaceChildren(frame);
}
document.querySelectorAll('[data-launch]').forEach(b=>b.addEventListener('click',()=>launch(b.dataset.launch)));
document.querySelectorAll('[data-random]').forEach(b=>b.addEventListener('click',()=>{const choices=projects.filter(p=>!p.camera);launch(choices[Math.floor(Math.random()*choices.length)].id);}));
$('#player-close').addEventListener('click',()=>$('#player').close());
$('#player').addEventListener('close',()=>{$('#frame-host').replaceChildren();currentProject=null;});
$('#restart').addEventListener('click',()=>{if(currentProject)mountFrame();});
$('#fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('#player').requestFullscreen();}catch{toast('Fullscreen is unavailable here. Try opening in a new tab.');}});
function tick(){const now=new Date();$('#clock').dateTime=now.toISOString();$('#clock').textContent=now.toLocaleDateString(undefined,{month:'short',day:'numeric'}).toUpperCase()+' / '+now.toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'});}tick();setInterval(tick,30000);
let toastTimer;function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3000);}
/* Quiet hours: original locally synthesized rain, only starts on a click. */
let audioContext,noise,gain,playing=false;
$('#sound-toggle').addEventListener('click',async()=>{
  try{
    if(!audioContext){audioContext=new (window.AudioContext||window.webkitAudioContext)();gain=audioContext.createGain();gain.gain.value=0;gain.connect(audioContext.destination);
      const buffer=audioContext.createBuffer(1,audioContext.sampleRate*4,audioContext.sampleRate),data=buffer.getChannelData(0);let last=0;
      for(let i=0;i<data.length;i++){last=(last+.025*(Math.random()*2-1))/1.025;data[i]=last*6;}
      noise=audioContext.createBufferSource();noise.buffer=buffer;noise.loop=true;const filter=audioContext.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1600;noise.connect(filter);filter.connect(gain);noise.start();
    }
    await audioContext.resume();playing=!playing;setVolume();$('#sound-toggle').textContent=playing?'Ⅱ':'▶';$('#sound-toggle').setAttribute('aria-pressed',String(playing));$('#sound-toggle').setAttribute('aria-label',playing?'Pause ambient rain':'Play ambient rain');$('#sound-status').textContent=playing?'Now playing: soft rain.':'A little rain for your day.';
  }catch{toast('Audio is unavailable in this browser.');}
});
function setVolume(){if(gain)gain.gain.setTargetAtTime(playing?Number($('#volume').value)/100*.35:0,audioContext.currentTime,.15);}$('#volume').addEventListener('input',setVolume);

/* Featured images are unaltered browser screenshots of the selected files. */
const featuredProjects=projects.filter(p=>p.preview);
let featuredIndex=featuredProjects.findIndex(p=>p.id==='koi');
function showFeatured(){const p=featuredProjects[featuredIndex];$('#featured-image').src=p.preview;$('#featured-image').alt='Actual screenshot of '+p.name;$('#featured-name').textContent=p.name;$('#featured-kind').textContent=p.kind.toUpperCase()+' · ACTUAL SCREENSHOT';$('#feature-count').textContent=(featuredIndex+1)+' / '+featuredProjects.length;$('#featured-launch').replaceChildren(document.createTextNode('Explore '+p.name));}
$('#featured-launch').addEventListener('click',()=>launch(featuredProjects[featuredIndex].id));
$('#feature-prev').addEventListener('click',()=>{featuredIndex=(featuredIndex-1+featuredProjects.length)%projects.length;showFeatured();});
$('#feature-next').addEventListener('click',()=>{featuredIndex=(featuredIndex+1)%featuredProjects.length;showFeatured();});showFeatured();
