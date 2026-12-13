'use strict';
const base='./rangement.html';
const route=new URLSearchParams(location.search);
if(route.has('niveau')){
  const requested=Number(route.get('niveau'));
  if(Number.isInteger(requested)&&requested>=0)location.replace(base+'?niveau='+Math.min(5,requested));
}
const saveRoot='fba-atelier-navigateur-';
const labels=['Tutoriel','Petite chambre','Garage','Appartement','Atelier mécanique','Épicerie'];
try{
  const profiles=JSON.parse(localStorage.getItem(saveRoot+'profiles-v1')||'null');
  const profile=profiles?.entries?.find(p=>p.id===profiles.active);
  const scope=saveRoot+'profile:'+(profile?.id||'main')+':';
  const last=JSON.parse(localStorage.getItem(scope+'last-level')||'0');
  const i=Number.isInteger(last)?Math.max(0,Math.min(last,5)):0;
  const started=localStorage.getItem(scope+'last-level')!==null;
  const link=document.querySelector('#start');
  link.href=base+'?niveau='+i;
  document.querySelector('#archives').href=base+'?niveau='+i+'&sauvegardes=1';
  if(started){
    link.textContent='Continuer';
    document.querySelector('#save-hint').textContent=(profile?.name||'Partie principale')+' · '+labels[i]+' · Sauvegarde sur ce navigateur';
  }
}catch{}
document.querySelector('[data-open-help]').addEventListener('click',()=>document.querySelector('#help-box').showModal());
