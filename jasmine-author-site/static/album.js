(() => {
 const byId = id => document.getElementById(id);
 const audio = document.querySelector('#deck audio');
 const links = [...document.querySelectorAll('.cut .listen')];
 const status = byId('statusLP');
 let current = -1;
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
 byId('startLP').onclick = () => {select(0);audio.currentTime=0;byId('deck').scrollIntoView({block:'nearest'});};
 links.forEach((link,i) => link.onclick = event => {
   if (event.ctrlKey || event.metaKey || event.shiftKey) return;
   event.preventDefault();
   if (i === current && !audio.paused) audio.pause();
   else select(i);
 });
 select(0,false);
 byId('startLP').hidden = byId('deck').hidden = false;
})();
