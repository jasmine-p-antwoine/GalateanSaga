(() => {
 const el = id => document.getElementById(id);
 const dialog = el('gift');
 if (!dialog?.showModal) return;
 let seen = false;
 const key = 'dispatch.invited';
 try { seen = sessionStorage.getItem(key) === 'yes'; } catch {}
 function openGift(link) {
   el('oneSong').hidden = !link;
   el('allSongs').hidden = !!link;
   el('gift-title').textContent = link ? link.dataset.title : 'Download complete album';
   if (link) {
     el('saveFile').href = link.href;
     el('saveFile').download = link.download;
   }
   dialog.showModal();
   seen = true;
   try { sessionStorage.setItem(key,'yes'); } catch {}
 }
 document.querySelectorAll('.save-song').forEach(link => link.onclick = e => {
   if (seen || e.ctrlKey || e.metaKey || e.shiftKey) return;
   e.preventDefault();
   openGift(link);
 });
 el('saveFile').onclick = () => dialog.close();
 if (el('bundle')) {
   el('bundle').hidden = false;
   el('bundle').onclick = () => openGift(null);
 }
})();
const previewGift = document.querySelector('.preview-only form');
if (previewGift) previewGift.onsubmit = async e => {
 e.preventDefault();
 const button = previewGift.querySelector('button');
 const status = previewGift.querySelector('[role=status]');
 button.disabled = true;
 try {
   const chunks = [];
   let offset = 0, size;
   do {
     status.textContent = 'Preparing album… ' + (size ? Math.floor(100*offset/size) : 0) + '%';
     const response = await fetch(previewGift.action, {
       method:'POST', body:new URLSearchParams(new FormData(previewGift)),
       headers:{Range:'bytes='+offset+'-'}
     });
     if(response.status !== 206) throw Error();
     size = Number(response.headers.get('Content-Range').split('/')[1]);
     const chunk = await response.blob();
     if(!size || !chunk.size || chunk.size+offset>size) throw Error();
     chunks.push(chunk);
     offset += chunk.size;
   } while(offset < size);
   const save = document.createElement('a');
   const archive = new Blob(chunks,{type:'application/zip'});
   const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',await archive.arrayBuffer())); if(Array.from(digest,x=>x.toString(16).padStart(2,'0')).join('') !== previewGift.dataset.checksum) throw Error();
   save.href = URL.createObjectURL(archive);
   save.download = 'Res-Publica-Galatea.zip';
   save.textContent = 'Save ZIP';
   status.replaceChildren(save);
   save.click();
   setTimeout(()=>{URL.revokeObjectURL(save.href);save.remove()},120000);
 } catch {
   status.textContent = 'Download interrupted. Please try again.';
 } finally {button.disabled = false;}
};

document.addEventListener('click', async event => {
 const link = event.target.closest('.gs a[download]');
 if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || link.origin===location.origin) return;
 event.preventDefault();
 const status=document.getElementById('downloadResult');
 if(link.id==='saveFile') document.querySelector('.gs .record').after(status); else link.after(status);
 status.textContent='Preparing download…';
 try {
   const result=await fetch(link.href, {credentials:'omit'});
   if (!result.ok || !/^(application\/pdf|audio\/mpeg|application\/octet-stream)/i.test(result.headers.get('Content-Type')||'')) throw Error();
   const a=document.createElement('a');
   a.download=link.download || link.pathname.split('/').pop();
   a.href=URL.createObjectURL(await result.blob());
   a.click();
   document.dispatchEvent(new CustomEvent('galatea-saved',{detail:link.href}));
   setTimeout(()=>URL.revokeObjectURL(a.href),60000);
   status.textContent='';
 } catch {
   const fallback=document.createElement('a');
   fallback.textContent='Open file in a new tab to save it';
   fallback.href=link.href;
   fallback.target='_blank';
   fallback.rel='noopener';
   status.replaceChildren(fallback);
 }
});
