document.getElementById('gallery').replaceChildren(...projects.filter(p=>p.preview).map(p=>{
  const card=document.createElement('article'),image=document.createElement('img'),info=document.createElement('div'),title=document.createElement('h2'),category=document.createElement('small'),link=document.createElement('a');
  image.src=p.preview;image.alt='Actual screenshot of '+p.name;image.width=1280;image.height=720;image.loading='lazy';title.textContent=p.name;category.textContent=p.kind+(p.camera?' · Camera supported':'');link.href='games/'+p.file;link.target='_blank';link.rel='noopener';link.textContent='Open this project';info.append(title,category,link);card.append(image,info);return card;
}));
