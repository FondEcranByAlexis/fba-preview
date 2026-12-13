'use strict';
(()=>{
 const button=document.querySelector('[data-sound]');
 const audio=new Audio('./ambiance.ogg');
 const musicKey='fba-atelier-navigateur-musique-v1';
 audio.loop=true;audio.preload='none';audio.volume=.42;
 let enabled=false;
 try{enabled=localStorage.getItem(musicKey)==='true';}catch{}
 function sync(){
   const playing=!audio.paused;
   button.textContent=playing?'Couper la musique':enabled?'Reprendre la musique':'Activer la musique';
   button.setAttribute('aria-pressed',String(playing));
 }
 for(const evt of ['playing','pause','error'])audio.addEventListener(evt,sync);
 button.addEventListener('click',async ()=>{
   if(!audio.paused){audio.pause();enabled=false;}
   else{try{await audio.play();enabled=true;}catch{enabled=false;}}
   try{localStorage.setItem(musicKey,String(enabled));}catch{}
   sync();
 });
 if(enabled)audio.play().catch(sync);
 sync();
 const credits=document.querySelector('#credits-box');
 document.querySelectorAll('[data-open-credits]').forEach(b=>b.addEventListener('click',()=>credits.showModal()));
})();
