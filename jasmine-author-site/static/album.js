(() => {
 const byId = id => document.getElementById(id);
 const audio = document.querySelector('#deck audio');
 const all = [...document.querySelectorAll('.cut .listen')];
 const status = byId('statusLP');
 let links = all;
 let current = -1;
 const routes = [...document.querySelectorAll('#journeys [data-route]')];
 function choose(route, writeURL=true) {
   if (!route) return;
   const picks = route.dataset.queue?.split(' ').map(n=>all[Number(n)-1]) || all;
   if (!picks.length || picks.some(x=>!x)) return;
   const same = current>=0 && links===picks;
   if (!same) {
     links[current]?.removeAttribute('aria-current');
     current=-1;
     links=picks;
     all.forEach(link=>link.closest('.cut').hidden=!links.includes(link));
     links.forEach(link=>byId('queue').append(link.closest('.cut')));
     select(0,false);
   }
   routes.forEach(b=>b.setAttribute('aria-pressed',String(b===route)));
   byId('queueTitle').textContent=route.firstChild.textContent;
   byId('playRoute').textContent='▶ Play '+route.firstChild.textContent;
   if(writeURL){
     const u=new URL(location.href);
     if(route.dataset.route==='complete')u.searchParams.delete('journey');
     else u.searchParams.set('journey',route.dataset.route);
     u.hash='journeys';
     history.replaceState(null,'',u);
     document.dispatchEvent(new CustomEvent('journey-chosen',{detail:route.dataset.route}));
   }
 }
 function select(i, play=true) {
   if (!links[i]) return;
   if (i !== current || audio.error) {
     links[current]?.removeAttribute('aria-current');
     current = i;
     audio.src = links[i].href;
     links[i].setAttribute('aria-current','true');
     byId('track').textContent = links[i].textContent;
     byId('back').disabled = i === 0;
     byId('forward').disabled = i === links.length-1;
   }
   status.textContent = '';
   if (play) audio.play().catch(e => {
     if (current===i && e.name!=='AbortError')
       status.textContent = audio.error ? 'Track unavailable. Try another track.' : 'Press play to continue.';
   });
 }
 audio.onended = () => select(current+1);
 audio.onerror = () => status.textContent = 'Track unavailable. Try another track.';
 audio.onwaiting = () => status.textContent = 'Loading…';
 audio.onplaying = () => status.textContent = '';
 byId('back').onclick = () => select(current-1);
 byId('forward').onclick = () => select(current+1);
 function start(){select(0);audio.currentTime=0;byId('deck').scrollIntoView({block:'nearest'});}
 byId('startLP').onclick=()=>{if(routes.length && links!==all) choose(routes[0]);start();};
 all.forEach(link => link.onclick = event => {
   const i=links.indexOf(link);
   if (event.ctrlKey || event.metaKey || event.shiftKey) return;
   event.preventDefault();
   if (i === current && !audio.paused) audio.pause();
   else select(i);
 });
 if(routes.length){
   const initial=new URLSearchParams(location.search).get('journey');
   byId('journeys').hidden=false;
   choose(routes.find(b=>b.dataset.route===initial)||routes[0],false);
   routes.forEach(b=>b.onclick=()=>{if(b.getAttribute('aria-pressed')!=='true')choose(b)});
   byId('playRoute').onclick=start;
   if(location.hash==='#journeys')byId('journeys').scrollIntoView();
 }else select(0,false);
 byId('startLP').hidden = byId('deck').hidden = false;
})();
