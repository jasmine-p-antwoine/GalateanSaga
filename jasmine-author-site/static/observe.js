(()=>{
 const endpoint=document.currentScript.dataset.endpoint;
 if(!endpoint||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return;
 if(endpoint.startsWith('https:')&&!['thegalateansaga.com','www.thegalateansaga.com'].includes(location.hostname))return;
 function log(kind,item){
  fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,body:JSON.stringify({kind,item})}).catch(()=>{});
 }
 document.addEventListener('journey-chosen',e=>log('journey',e.detail));
 const chosen=new URLSearchParams(location.search).get('journey');
 if(location.pathname==='/music/res-publica-galatea/'&&['complete','heart','warrior','dream'].includes(chosen))log('journey',chosen);
 const route=location.pathname.split('/')[1];
 log('page',location.pathname.startsWith('/music/res-publica-galatea/')?'Album':({'':'Home',portfolio:'Books',books:'Books',music:'Music','december-chronicles':'December Chronicles',posts:'Blog',about:'About',lore:'Lore',travel:'AI Policy',social:'Social',contact:'Contact'})[route]||'Other');
 let host=document.referrer?new URL(document.referrer).hostname:'';
 if(!host||host!==location.hostname&&!/^(www\.)?thegalateansaga\.com$/.test(host)){
 const sites={'facebook.com':'Facebook','instagram.com':'Instagram','t.co':'X','x.com':'X','bsky.app':'Bluesky','substack.com':'Substack','tiktok.com':'TikTok','google.com':'Google','youtube.com':'YouTube'};
 log('source',!host?'Direct / unknown':sites[Object.keys(sites).find(k=>host===k||host.endsWith('.'+k))]||'Other');
 }
 document.addEventListener('click',e=>{if(e.target.closest('a[href^="https://galateandispatch.substack.com/subscribe"]')) log('newsletter','Dispatch')},true);
 document.addEventListener('galatea-saved',e=>{
 const file=new URL(e.detail).pathname.split('/').pop();
 if(/^\d\d\.mp3$/.test(file))log('mp3',file.slice(0,2));
 else if(file.endsWith('.pdf'))log('pdf',file.includes('Illustrated')?'Illustrated booklet':'Lyric book');
 });
 const a=document.querySelector('#deck audio');
 if(!a)return;
 let active='',heard=0,prev=null,qualified=false;
 function reset(){heard=0;prev=null;qualified=false;active=''}
 a.addEventListener('loadstart',reset);
 a.addEventListener('playing',()=>{
 const n=a.currentSrc.match(/\/(\d\d)\.mp3$/)?.[1];
 if(!n)return;
 if(active!==n){reset();active=n;log('start',n)}
 prev=a.currentTime;
 });
 function tick(){
 if(!active||a.seeking||prev===null)return;
 const dt=a.currentTime-prev;prev=a.currentTime;
 if(dt>0&&dt<2)heard+=dt;
 if(!qualified&&heard>=30){qualified=true;log('listen',active)}
 }
 a.addEventListener('timeupdate',tick);
 for(const event of ['pause','seeking','waiting'])a.addEventListener(event,()=>prev=null);
 a.addEventListener('ended',()=>{if(active&&heard>=a.duration*.9)log('finish',active);reset()},true);
})();
