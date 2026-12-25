// Optional enhancements only: all quiz content and navigation work without JavaScript.
document.querySelectorAll('[data-save]').forEach(button => {
  const key = 'fraternal-times:' + button.dataset.save;
  const render = saved => {
    button.setAttribute('aria-pressed', String(saved));
    button.querySelector('.save-label').textContent = saved ? 'Saved' : 'Save';
  };
  try { render(localStorage.getItem(key) === 'true'); } catch (_) {}
  button.addEventListener('click', () => {
    const saved = button.getAttribute('aria-pressed') !== 'true';
    render(saved);
    try { localStorage.setItem(key, String(saved)); } catch (_) {}
  });
});
document.querySelectorAll('[data-print]').forEach(button => button.addEventListener('click', () => window.print()));
// Local-only parody controls; no accounts, newsletter signup or external tracking.
const articles = [
 ['boxing-day-quiz.html','FT Weekend Quiz: Aristotle, Harry Potter and a Greek drink'],
 ['christmas-quiz.html','FT Weekend Quiz: Fleetwood Mac, Gordon Brown and a Belgian invention'],
 ['december-17-quiz.html','FT Weekend Quiz: Willy Russell, Guillermo del Toro and an Australian island'],
 ['december-15-quiz.html','FT Weekend Quiz: Mother Teresa, Shrek and a tightrope walk'],
 ['december-21-quiz.html','FT Weekend Quiz: Aladdin, Take That and an Ethiopian church'],
 ['december-24-quiz.html','FT Weekend Quiz: David Bowie, Monty Python and a Glastonbury factory'],
 ['boxing-day-answers.html','FT Weekend Quiz solutions — Boxing Day'],
 ['christmas-answers.html','FT Weekend Quiz solutions — Christmas Day'],
 ['december-17-answers.html','FT Weekend Quiz solutions — 17 December'],
 ['december-15-answers.html','FT Weekend Quiz solutions — 15 December'],
 ['december-21-answers.html','FT Weekend Quiz solutions — 21 December'],
 ['december-24-answers.html','FT Weekend Quiz solutions — 24 December']
];
function getLocal(key){try{return localStorage.getItem(key)==='true'}catch(_){return false}}
function setLocal(key,value){try{localStorage.setItem(key,String(value))}catch(_){}}
document.querySelectorAll('[data-follow]').forEach(button=>{
 const key='fraternal-times:follow:'+button.dataset.follow;
 function render(){const saved=getLocal(key);button.setAttribute('aria-pressed',String(saved));button.textContent=saved?'✓ Added to myFT':'+ Add to myFT'}
 render();button.addEventListener('click',()=>{setLocal(key,!getLocal(key));document.querySelectorAll('[data-follow]').forEach(b=>{if(b.dataset.follow===button.dataset.follow){const v=getLocal(key);b.setAttribute('aria-pressed',String(v));b.textContent=v?'✓ Added to myFT':'+ Add to myFT'}})});
});
function renderSaved(){const box=document.querySelector('.saved-section');if(!box)return;const saved=articles.filter(([url])=>getLocal('fraternal-times:'+url.replace('.html','')));box.hidden=!saved.length;box.querySelector('ul').replaceChildren(...saved.map(([url,title])=>{const li=document.createElement('li');const a=document.createElement('a');a.href=url;a.textContent=title;li.append(a);return li}));}
renderSaved();document.querySelectorAll('[data-save]').forEach(b=>b.addEventListener('click',renderSaved));
const sticky=document.querySelector('.sticky-header'), header=document.querySelector('header'), article=document.querySelector('.prose'), ring=document.querySelector('.progress-ring');
function onScroll(){if(sticky&&header){const show=header.getBoundingClientRect().bottom<0;sticky.classList.toggle('visible',show);sticky.inert=!show}if(article&&ring){const a=article.getBoundingClientRect();const progress=Math.max(0,Math.min(1,(window.innerHeight*.4-a.top)/Math.max(1,a.height)));ring.style.setProperty('--progress',`${progress*360}deg`);ring.classList.toggle('finished',progress>=.99);ring.setAttribute('aria-label',`Reading progress: ${Math.round(progress*100)}%`)}}
window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);onScroll();
const panel=document.querySelector('.search-panel'), input=document.querySelector('#site-search'), results=document.querySelector('#search-results');
function showSearch(){panel.hidden=false;input.focus();updateResults()}
function updateResults(){const q=input.value.trim().toLowerCase();results.replaceChildren(...articles.filter(([url,title])=>(title+' '+url).toLowerCase().includes(q)).map(([url,title])=>{const li=document.createElement('li');const a=document.createElement('a');a.href=url;a.textContent=title;li.append(a);return li}));}
document.querySelectorAll('[data-search]').forEach(b=>b.addEventListener('click',showSearch));document.querySelector('[data-search-close]')?.addEventListener('click',()=>panel.hidden=true);input?.addEventListener('input',updateResults);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel)panel.hidden=true});
// Standard links, no native share sheet, clipboard permissions or modal prompts.
const shareInfo = document.querySelector('#share-info');
const publicPage = /^https?:$/.test(location.protocol);
function showShareInfo(message, includeLink = false) {
  if (!shareInfo) return;
  shareInfo.hidden = false;
  shareInfo.replaceChildren();
  const description = document.createElement('p');
  description.textContent = message;
  shareInfo.append(description);
  if (includeLink) {
    const field = document.createElement('input');
    field.type = 'text'; field.readOnly = true;
    field.value = location.href;
    field.setAttribute('aria-label', 'Article link');
    shareInfo.append(field);
    field.focus(); field.select();
  } else {
    shareInfo.scrollIntoView({block:'nearest'});
  }
}
const shareURL = new URL(location.href);
shareURL.hash = '';
const encodedURL = encodeURIComponent(shareURL.href);
const destinations = {
  x: 'https://twitter.com/intent/tweet?url=' + encodedURL + '&text=' + encodeURIComponent(document.title),
  facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + encodedURL,
  linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodedURL
};
document.querySelectorAll('[data-social]').forEach(link => {
  if (publicPage) {
    link.href = destinations[link.dataset.social];
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  } else {
    link.addEventListener('click', event => {
      event.preventDefault();
      showShareInfo('Social sharing is available on the published website. This local file cannot be shared publicly.');
    });
  }
});
document.querySelectorAll('[data-reuse]').forEach(button => {
  button.addEventListener('click', () => showShareInfo('Copy the article link to share or reuse it.', true));
});
