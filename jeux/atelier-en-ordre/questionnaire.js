'use strict';
const form=document.querySelector('#survey');
const status=document.querySelector('#status');
const fallback=document.querySelector('#fallback');
const fallbackText=document.querySelector('#fallback-text');
const destination='fondecrandbyalexis@outlook.fr';
const subject='Avis sur la démo Atelier en ordre';
function surveyMessage(data){
  const rating=(data.get('rating')||'').trim();
  const topic=(data.get('topic')||'').trim();
  const idea=(data.get('idea')||'').trim().slice(0,700);
  if(!rating&&!topic&&!idea)return '';
  return ['Bonjour FBA Games,','Voici mon retour sur la démo d’Atelier en ordre.',
    rating&&'Note : '+rating,topic&&'Priorité : '+topic,idea&&'Idée ou remarque : '+idea].filter(Boolean).join('\r\n\r\n');
}
function draftLink(message){
  const encode=s=>encodeURIComponent(typeof s.toWellFormed==="function"?s.toWellFormed():Array.from(s,c=>c.length===1&&c.charCodeAt(0)>=0xD800&&c.charCodeAt(0)<=0xDFFF?"�":c).join(""));
  return 'mailto:'+destination+'?subject='+encode(subject)+'&body='+encode(message);
}
function getMessage(){
  const m=surveyMessage(new FormData(form));
  fallback.hidden=true;
  if(!m)status.textContent='Donne une note, choisis un sujet ou écris une idée avant de continuer.';
  return m;
}
function showCopy(m){
  fallbackText.value='À : '+destination+'\nObjet : '+subject+'\n\n'+m;
  fallback.hidden=false;
}
form.addEventListener('submit',e=>{
  e.preventDefault();
  const m=getMessage();if(!m)return;
  showCopy(m);
  const link=draftLink(m);
  if(link.length>1900){
    status.textContent='Ton message est prêt à copier. Colle-le dans ton application de messagerie.';
    fallbackText.focus();fallbackText.select();return;
  }
  status.textContent='Envoie le brouillon depuis ta messagerie. Si elle ne s’ouvre pas, copie le message ci-dessous.';
  window.location.href=link;
});
document.querySelector('#copy').addEventListener('click',async ()=>{
  const m=getMessage();if(!m)return;
  showCopy(m);
  try{
    await navigator.clipboard.writeText(fallbackText.value);
    status.textContent='Message copié. Colle-le dans ta messagerie pour l’envoyer.';
  }catch{
    fallbackText.focus();fallbackText.select();
    status.textContent='Copie le texte sélectionné avec Ctrl+C.';
  }
});
form.querySelector('[type=submit]').disabled=false;
document.querySelector('#copy').disabled=false;
