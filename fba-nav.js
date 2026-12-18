(()=>{'use strict';
const sections=[
{title:'FBA Wallpapers',links:[
['Toutes les collections','fba-wallpapers.html'],
{title:'Formule 1',links:[{title:'Saison 2026',links:[['Tous les pilotes','fba-wallpapers-f1.html'],['Monoplaces','fba-f1-monoplaces-2026.html'],['Circuits','fba-f1-circuits-2026.html'],['Écuries','fba-f1-ecuries-2026.html']]}]},
{title:'MotoGP',links:[{title:'Saison 2026',links:[['Pilotes','fba-motogp-2026.html#pilotes'],['Motos de course','fba-motogp-2026.html#motos'],['Équipes','fba-motogp-2026.html#equipes'],['Circuits','fba-motogp-2026.html#circuits']]}]},
{title:'Cyclisme',links:[{title:'Tour de France — 2026',links:[['Les 21 étapes','fba-tour-de-france-2026.html#etapes'],['Coureurs','fba-tour-de-france-2026.html#coureurs'],['Équipes','fba-tour-de-france-2026.html#equipes'],['Coulisses du cyclisme','fba-tour-de-france-2026.html#coulisses']]}]},
{title:'Aviation',links:[['Avions de chasse',null],['Avions civils',null],['Hélicoptères',null]]},
{title:'Secours et interventions',links:[['Pompiers',null],['Véhicules de secours',null],['Hélicoptères de secours',null]]},
{title:'Automobile',links:[['Voitures de sport',null],['Voitures de légende',null]]},
{title:'Trains',links:[['Trains à grande vitesse',null],['Locomotives',null]]}]},
{title:'Téléchargements gratuits',links:[['Tous les fonds gratuits','fba-gratuit.html'],['Calendrier de l’Avent 2026','fba-avent-2026.html'],{title:'FBA Stars',links:[['Les 50 personnalités','fba-stars.html'],['Tate McRae — Biographie','fba-stars-tate-mcrae.html'],['Sabrina Carpenter — Biographie','fba-stars-sabrina-carpenter.html'],['Jenna Ortega — Biographie','fba-stars-jenna-ortega.html'],['Emma Myers — Biographie','fba-stars-emma-myers.html']]}]},
{title:'Projets et nouveaux formats',links:[['FBA Games','fba-games.html'],['FBA Quiz','fba-quiz.html'],['FBA Animals','fba-animals.html'],['FBA Club (projet futur)','fba-club.html']]},
{title:'Nos univers',links:[['Métiers','metiers.html'],['Studio','fba-studio.html'],['Secours','fba-secours.html'],['Forces de l’ordre','fba-force-ordre.html'],['BTP','fba-btp.html'],['Défense','fba-defense.html'],['Métiers insolites','metiers-insolites.html'],['Reportage','fba-reportage.html'],['Productions','fba-productions.html']]}
];
const header=document.querySelector('header');if(!header)return;
const button=document.createElement('button');button.type='button';button.className='fba-nav-button';button.setAttribute('aria-label','Ouvrir le menu');button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','fbaNavDrawer');button.innerHTML='<i></i><i></i><i></i>';
const anchor=header.querySelector('.top')||header;anchor.append(button);
const overlay=document.createElement('div');overlay.className='fba-nav-overlay';overlay.hidden=true;
const drawer=document.createElement('aside');drawer.id='fbaNavDrawer';drawer.className='fba-nav-drawer';drawer.setAttribute('aria-label','Navigation FBA');drawer.setAttribute('role','dialog');drawer.setAttribute('aria-modal','true');drawer.hidden=true;drawer.inert=true;
const top=document.createElement('div');top.className='fba-nav-top';
const title=document.createElement('p');title.className='fba-nav-title';title.textContent='Explorer FBA';top.append(title);
const close=document.createElement('button');close.type='button';close.className='fba-nav-close';close.setAttribute('aria-label','Fermer le menu');close.textContent='×';top.append(close);drawer.append(top);
const label=document.createElement('label');label.htmlFor='fbaNavSearch';label.textContent='Rechercher une rubrique';drawer.append(label);
const search=document.createElement('input');search.id='fbaNavSearch';search.type='search';search.placeholder='Collections, pilotes, jeux…';drawer.append(search);
const root=document.createElement('div');drawer.append(root);
function addLink(parent,text,url){if(!url){const p=document.createElement('p');p.className='fba-nav-pending';p.textContent=text;parent.append(p);return;}const a=document.createElement('a');a.href=url;a.textContent=text;if(new URL(a.href).pathname===location.pathname&&!a.hash)a.setAttribute('aria-current','page');parent.append(a);}
addLink(root,'Accueil','index.html');addLink(root,'Nouveautés','fba-nouveautes.html');addLink(root,'Fonds d’écran gratuits','fba-gratuit.html');addLink(root,'Tous nos univers','index.html#univers');
function addGroup(parent,group,nested=false){const details=document.createElement('details');if(nested)details.className='fba-nav-subgroup';const summary=document.createElement('summary');summary.textContent=group.title;details.append(summary);for(const entry of group.links){if(Array.isArray(entry))addLink(details,entry[0],entry[1]);else addGroup(details,entry,true);}parent.append(details);}
for(const section of sections)addGroup(root,section);
addLink(root,'À propos','index.html#apropos');addLink(root,'Contact','index.html#contact');
const empty=document.createElement('p');empty.className='fba-nav-empty';empty.textContent='Aucune rubrique trouvée.';empty.hidden=true;drawer.append(empty);
document.body.append(overlay,drawer);
let returnFocus=null;
function openMenu(open){if(open)returnFocus=document.activeElement;drawer.hidden=!open;drawer.inert=!open;overlay.hidden=!open;button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');document.body.classList.toggle('fba-nav-open',open);if(open)close.focus();else if(returnFocus&&returnFocus.isConnected)returnFocus.focus();}
button.addEventListener('click',()=>openMenu(drawer.hidden));overlay.addEventListener('click',()=>openMenu(false));close.addEventListener('click',()=>openMenu(false));
drawer.addEventListener('click',e=>{if(e.target.closest('a'))openMenu(false);});
document.addEventListener('keydown',e=>{if(drawer.hidden)return;if(e.key==='Escape'){openMenu(false);return;}if(e.key!=='Tab')return;const visible=[...drawer.querySelectorAll('button,input,summary,a[href]')].filter(el=>el.getClientRects().length);const i=visible.indexOf(document.activeElement);if(e.shiftKey&&i===0){e.preventDefault();visible[visible.length-1].focus();}else if(!e.shiftKey&&i===visible.length-1){e.preventDefault();visible[0].focus();}});
const normalize=s=>s.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function filterGroup(group,q,inherited=false){const own=inherited||normalize(group.querySelector(':scope > summary').textContent).includes(q);let found=false;for(const child of group.children){if(child.tagName==='SUMMARY')continue;if(child.tagName==='DETAILS'){if(filterGroup(child,q,own))found=true;}else{const match=!q||own||normalize(child.textContent).includes(q);child.hidden=!match;if(match)found=true;}}group.hidden=!!q&&!own&&!found;if(q&&!group.hidden)group.open=true;return !group.hidden;}search.addEventListener('input',()=>{const q=normalize(search.value.trim());let count=0;for(const el of root.children){if(el.tagName==='DETAILS'){if(filterGroup(el,q))count++;}else{el.hidden=!!q&&!normalize(el.textContent).includes(q);if(!el.hidden)count++;}}empty.hidden=count!==0;});
})();

/* FBA audience: opt-in, no external script before consent. */
(()=>{'use strict';
const key='fba_audience_consent_v1';let choice=null;try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&Date.now()-saved.at<15552000000)choice=saved.value;}catch{}
let loaded=false;function start(){if(loaded||choice!=='yes')return;loaded=true;const s=document.createElement('script');s.src='https://cloud.umami.is/script.js';s.defer=true;s.dataset.websiteId='588a8b34-2f92-4ca2-be70-4db02439fd7c';document.head.append(s);}
const style=document.createElement('style');style.textContent='.fba-consent{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:min(36rem,calc(100% - 2rem));max-height:calc(100% - 2rem);max-height:calc(100dvh - 2rem);overflow:auto;box-sizing:border-box;z-index:10000;background:#151518;color:#fff;border:1px solid #87878e;border-radius:20px;padding:clamp(18px,4vw,32px);font:16px/1.5 system-ui;box-shadow:0 12px 48px #000b}.fba-consent h2{color:#fff;font:700 clamp(1.35rem,4vw,1.8rem)/1.2 system-ui;margin:0 0 .7em}.fba-consent p{margin:0 0 1.2em;color:#eeeeef}.fba-consent button,.fba-consent-settings{font:inherit;cursor:pointer;background:#242428;color:#fff;border:1px solid #888;border-radius:9px;padding:10px 12px}.fba-consent a{color:#ffb1b1;text-decoration:underline}.fba-consent-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.fba-consent-actions button{min-height:48px;width:100%;font-weight:650}.fba-consent-actions button:hover{background:#38383d}.fba-consent button:focus-visible,.fba-consent a:focus-visible{outline:2px solid #ffb1b1;outline-offset:3px}.fba-consent .fba-consent-close{display:block;margin:10px auto 0;background:transparent;border-color:transparent;text-decoration:underline}.fba-consent-settings{display:block;margin:12px auto}.fba-consent[hidden]{display:none}';document.head.append(style);
const panel=document.createElement('section');panel.className='fba-consent';panel.setAttribute('aria-labelledby','fba-consent-title');panel.innerHTML='<h2 id="fba-consent-title">Statistiques de visite</h2><p>FBA souhaite mesurer les visites, clics et téléchargements avec Umami Cloud. Ce suivi est facultatif. <a href="confidentialite.html">En savoir plus</a>.</p><div class="fba-consent-actions"><button type="button" data-choice="yes">Accepter</button><button type="button" data-choice="no">Refuser</button></div><button type="button" class="fba-consent-close" data-fba-dismiss>Fermer</button>';panel.hidden=choice!==null;document.body.append(panel);
const settings=document.createElement('button');settings.type='button';settings.className='fba-consent-settings';settings.textContent='Préférences de confidentialité';let returnToSettings=false;function hidePanel(){panel.hidden=true;if(returnToSettings)settings.focus();returnToSettings=false;}settings.onclick=()=>{returnToSettings=true;panel.hidden=false;panel.querySelector('button').focus();};panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();hidePanel();}});(document.querySelector('footer')||document.body).append(settings);
panel.addEventListener('click',e=>{if(e.target.closest('[data-fba-dismiss]')){hidePanel();return;}const b=e.target.closest('[data-choice]');if(!b)return;const previous=choice;choice=b.dataset.choice;try{localStorage.setItem(key,JSON.stringify({value:choice,at:Date.now()}));}catch{}hidePanel();if(choice==='yes')start();else if(previous==='yes'&&loaded){location.reload();}});
document.addEventListener('click',e=>{if(choice!=='yes'||typeof window.umami?.track!=='function')return;const el=e.target.closest('a,button');if(!el||el.closest('.fba-consent')||el===settings)return;if(el.id==='demo-toggle')return;if(el.matches('[data-day]')){if(!el.disabled&&document.getElementById('demo-toggle')?.getAttribute('aria-pressed')!=='true')window.umami.track('avent-ouverture',{jour:Number(el.dataset.day)});return;}if(el.hasAttribute('download')){window.umami.track('telechargement',{fichier:(el.getAttribute('href')||'').split('/').pop().split('?')[0]});return;}if(el.tagName==='A'){const href=el.getAttribute('href')||'';if(/^(mailto:|tel:)/i.test(href))return;try{const u=new URL(href,location.href);window.umami.track('clic-lien',{destination:u.origin===location.origin?u.pathname:u.hostname});}catch{}}},true);
start();
})();

/* FBA — mode public sans commerce. Les anciennes pages sont conservées en sauvegarde. */
(()=>{'use strict';
const free=/\/(?:fba-gratuit|fba-avent-2026|fba-nouveautes(?:-[a-z0-9]+(?:-[a-z0-9]+)*)?)(?:\.en)?\.html$/.test(location.pathname);
const commercialPath=/(?:^|\/)(?:boutique|panier|commande|paiement|editions-limitees)\.html(?:[?#]|$)/i;
const commercialLabel=/^(?:acheter|ajouter au panier|voir le panier|ouvrir le panier|mon panier|retour à la boutique|découvrir la boutique|boutique|passer commande|payer)(?:\b|$)/i;
function blocked(el){const href=el.getAttribute('href')||'',label=(el.textContent||'').trim().replace(/^←\s*/,'');return commercialPath.test(href)||/payhip\.com/i.test(href)||commercialLabel.test(label)||el.matches('[data-fba-add],[data-fba-cart-open]')||(!free&&(el.hasAttribute('download')||/^télécharger(?:\s|$)/i.test(label)));}
const style=document.createElement('style');style.textContent='[data-fba-add],[data-fba-cart-open],.fba-cart-drawer,.fba-cart-overlay,.fba-cart-panel,.fba-cart-button,.fba-cart-toggle,.fba-add-to-cart,.product-price,.fba-cart-price{display:none!important}';document.head.append(style);
function clean(){document.querySelectorAll('a[href],button,[role="button"],[download]').forEach(el=>{if(blocked(el)){el.hidden=true;el.style.setProperty('display','none','important');}});
const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=walk.nextNode()){if(n.parentElement.closest('script,style,textarea,code'))continue;let t=n.nodeValue;t=t.replace(/La boutique est actuellement\s+en préparation\./gi,'').replace(/Les prix, l'achat et les téléchargements HD ne sont pas activés\./gi,'Ces visuels sont proposés en consultation uniquement.').replace(/Les achats seront activés après validation des créations et du paiement sécurisé\./gi,'').replace(/La vente et le téléchargement HD ne sont pas ouverts\./gi,'').replace(/Aucun achat, paiement ni téléchargement HD n'est activé sur cette fiche\./gi,'Ces visuels sont proposés en consultation uniquement.').replace(/ et produits commerciaux seront ajoutés après vérification\./gi,' seront ajoutés après vérification.').replace(/Chaque création peut être ajoutée au panier FBA à 1,99 €\./gi,'').replace(/Le panier fonctionne en démonstration uniquement[^.]*\./gi,'').replace(/sans panier, sans paiement et sans inscription/gi,'sans inscription').replace(/sans inscription ni paiement/gi,'sans inscription');if(t!==n.nodeValue)n.nodeValue=t;}}
document.addEventListener('click',e=>{const el=e.target.closest('a,button,[role="button"]');if(el&&blocked(el)){e.preventDefault();e.stopImmediatePropagation();}},true);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',clean,{once:true});else clean();
})();

/* Identité publique officielle : conserver les chemins techniques et les classes CSS. */
(()=>{'use strict';
function official(){
 const clean=t=>t.replace(/\bFICHE PREVIEW DISPONIBLE\b/gi,'DÉCOUVRIR LES CRÉATIONS').replace(/\bFiche Preview en cours d['’]enrichissement\b/gi,'Collection FBA en cours d’enrichissement').replace(/\bPrésentation Preview\b/gi,'Présentation FBA').replace(/\bFBA Preview\b/gi,'FBA').replace(/\bversion Preview\b/gi,'site officiel').replace(/\bPreview\b/gi,'Aperçu');
 document.title=clean(document.title);
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.parentElement.closest('script,style,code,textarea'))continue;const t=clean(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t;}
 for(const el of document.querySelectorAll('[title],[aria-label],[alt],meta[name="description"]'))for(const attr of ['title','aria-label','alt','content'])if(el.hasAttribute(attr)){const v=el.getAttribute(attr);if(!/https?:|fba-preview\//i.test(v))el.setAttribute(attr,clean(v));}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',official,{once:true});else official();
})();

/* Language choice on pages using the shared French menu. */
(()=>{const t=document.createElement("script");t.src=new URL("fba-language.js?v=20261213-nouveautes",document.currentScript.src).href;document.head.append(t)})();
