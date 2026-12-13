(()=>{'use strict';
const sections=[
{title:'FBA Wallpapers',links:[
['All collections','fba-wallpapers.en.html'],
{title:'Formula 1',links:[{title:'2026 season',links:[['All drivers','fba-wallpapers-f1.en.html'],['Formula 1 cars','fba-f1-monoplaces-2026.en.html'],['Circuits','fba-f1-circuits-2026.en.html'],['Teams','fba-f1-ecuries-2026.en.html']]}]},
{title:'MotoGP',links:[{title:'2026 season',links:[['Riders','fba-motogp-2026.en.html#pilotes'],['Race bikes','fba-motogp-2026.en.html#motos'],['Teams','fba-motogp-2026.en.html#equipes'],['Circuits','fba-motogp-2026.en.html#circuits']]}]},
{title:'Cycling',links:[{title:'Tour de France — 2026',links:[['All 21 stages','fba-tour-de-france-2026.en.html#etapes'],['Riders','fba-tour-de-france-2026.en.html#coureurs'],['Teams','fba-tour-de-france-2026.en.html#equipes'],['Behind the scenes','fba-tour-de-france-2026.en.html#coulisses']]}]},
{title:'Aviation',links:[['Fighter aircraft',null],['Civil aircraft',null],['Helicopters',null]]},
{title:'Emergency services',links:[['Firefighters',null],['Emergency vehicles',null],['Rescue helicopters',null]]},
{title:'Cars',links:[['Sports cars',null],['Iconic cars',null]]},
{title:'Trains',links:[['High-speed trains',null],['Locomotives',null]]}]},
{title:'Free downloads',links:[['All free wallpapers','fba-gratuit.en.html'],['2026 Advent calendar','fba-avent-2026.en.html'],{title:'FBA Stars',links:[['All 50 personalities','fba-stars.en.html'],['Tate McRae — Biography','fba-stars-tate-mcrae.en.html'],['Sabrina Carpenter — Biography','fba-stars-sabrina-carpenter.en.html'],['Jenna Ortega — Biography','fba-stars-jenna-ortega.en.html'],['Emma Myers — Biography','fba-stars-emma-myers.en.html']]}]},
{title:'Projects and new formats',links:[['FBA Games','fba-games.en.html'],['FBA Quiz','fba-quiz.en.html'],['FBA Animals','fba-animals.en.html'],['FBA Club','fba-club.en.html']]},
{title:'Explore FBA',links:[['Professions','metiers.en.html'],['Studio','fba-studio.en.html'],['Emergency services','fba-secours.en.html'],['Law enforcement','fba-force-ordre.en.html'],['Construction','fba-btp.en.html'],['Defence','fba-defense.en.html'],['Unusual professions','metiers-insolites.en.html'],['Photo and video features','fba-reportage.en.html'],['Productions','fba-productions.en.html']]}
];
const header=document.querySelector('header');if(!header)return;
const button=document.createElement('button');button.type='button';button.className='fba-nav-button';button.setAttribute('aria-label','Open the menu');button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','fbaNavDrawer');button.innerHTML='<i></i><i></i><i></i>';
const anchor=header.querySelector('.top')||header;anchor.append(button);
const overlay=document.createElement('div');overlay.className='fba-nav-overlay';overlay.hidden=true;
const drawer=document.createElement('aside');drawer.id='fbaNavDrawer';drawer.className='fba-nav-drawer';drawer.setAttribute('aria-label','FBA navigation');drawer.setAttribute('role','dialog');drawer.setAttribute('aria-modal','true');drawer.hidden=true;drawer.inert=true;
const top=document.createElement('div');top.className='fba-nav-top';
const title=document.createElement('p');title.className='fba-nav-title';title.textContent='Explore FBA';top.append(title);
const close=document.createElement('button');close.type='button';close.className='fba-nav-close';close.setAttribute('aria-label','Close the menu');close.textContent='×';top.append(close);drawer.append(top);
const label=document.createElement('label');label.htmlFor='fbaNavSearch';label.textContent='Find a section';drawer.append(label);
const search=document.createElement('input');search.id='fbaNavSearch';search.type='search';search.placeholder='Collections, drivers, games…';drawer.append(search);
const root=document.createElement('div');drawer.append(root);
function addLink(parent,text,url){if(!url){const p=document.createElement('p');p.className='fba-nav-pending';p.textContent=text;parent.append(p);return;}const a=document.createElement('a');a.href=url;a.textContent=text;if(new URL(a.href).pathname===location.pathname&&!a.hash)a.setAttribute('aria-current','page');parent.append(a);}
addLink(root,'Home','en.html');addLink(root,'What’s new','fba-nouveautes.en.html');addLink(root,'Free wallpapers','fba-gratuit.en.html');addLink(root,'Explore all sections','en.html#univers');
function addGroup(parent,group,nested=false){const details=document.createElement('details');if(nested)details.className='fba-nav-subgroup';const summary=document.createElement('summary');summary.textContent=group.title;details.append(summary);for(const entry of group.links){if(Array.isArray(entry))addLink(details,entry[0],entry[1]);else addGroup(details,entry,true);}parent.append(details);}
for(const section of sections)addGroup(root,section);
addLink(root,'About','en.html#vision');addLink(root,'Contact','en.html#contact');
const empty=document.createElement('p');empty.className='fba-nav-empty';empty.textContent='No sections found.';empty.hidden=true;drawer.append(empty);
document.body.append(overlay,drawer);
let returnFocus=null;
function openMenu(open){if(open)returnFocus=document.activeElement;drawer.hidden=!open;drawer.inert=!open;overlay.hidden=!open;button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Close the menu':'Open the menu');document.body.classList.toggle('fba-nav-open',open);if(open)close.focus();else if(returnFocus&&returnFocus.isConnected)returnFocus.focus();}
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
const style=document.createElement('style');style.textContent='.fba-consent{position:fixed;bottom:16px;left:16px;right:16px;max-width:520px;z-index:10000;background:#151518;color:#fff;border:1px solid #666;border-radius:12px;padding:18px;font:15px/1.5 system-ui;box-shadow:0 4px 24px #0008}.fba-consent button,.fba-consent-settings{font:inherit;cursor:pointer;background:#242428;color:#fff;border:1px solid #888;border-radius:6px;padding:9px 14px}.fba-consent a{color:#ff9999}.fba-consent-actions{display:flex;gap:10px;flex-wrap:wrap}.fba-consent-settings{display:block;margin:12px auto}.fba-consent[hidden]{display:none}';document.head.append(style);
const panel=document.createElement('section');panel.className='fba-consent';panel.setAttribute('aria-label','Privacy preferences');panel.innerHTML='<strong>Visitor statistics</strong><p>FBA uses Umami Cloud to measure visits, clicks and downloads only if you opt in. <a href="confidentialite.html">Learn more</a>.</p><div class="fba-consent-actions"><button type="button" data-choice="yes">Accept</button><button type="button" data-choice="no">Decline</button></div>';panel.hidden=choice!==null;document.body.append(panel);
const settings=document.createElement('button');settings.type='button';settings.className='fba-consent-settings';settings.textContent='Privacy preferences';settings.onclick=()=>{panel.hidden=false;panel.querySelector('button').focus();};(document.querySelector('footer')||document.body).append(settings);
panel.addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(!b)return;const previous=choice;choice=b.dataset.choice;try{localStorage.setItem(key,JSON.stringify({value:choice,at:Date.now()}));}catch{}panel.hidden=true;if(choice==='yes')start();else if(previous==='yes'&&loaded){location.reload();}});
document.addEventListener('click',e=>{if(choice!=='yes'||typeof window.umami?.track!=='function')return;const el=e.target.closest('a,button');if(!el||el.closest('.fba-consent')||el===settings)return;if(el.id==='demo-toggle')return;if(el.matches('[data-day]')){if(!el.disabled&&document.getElementById('demo-toggle')?.getAttribute('aria-pressed')!=='true')window.umami.track('avent-ouverture',{jour:Number(el.dataset.day)});return;}if(el.hasAttribute('download')){window.umami.track('telechargement',{fichier:(el.getAttribute('href')||'').split('/').pop().split('?')[0]});return;}if(el.tagName==='A'){const href=el.getAttribute('href')||'';if(/^(mailto:|tel:)/i.test(href))return;try{const u=new URL(href,location.href);window.umami.track('clic-lien',{destination:u.origin===location.origin?u.pathname:u.hostname});}catch{}}},true);
start();
})();

/* FBA — mode public sans commerce. Les anciennes pages sont conservées en sauvegarde. */
(()=>{'use strict';
const free=/\/(?:fba-gratuit|fba-avent-2026)(?:\.en)?\.html$/.test(location.pathname);
const commercialPath=/(?:^|\/)(?:boutique|panier|commande|paiement|editions-limitees)\.html(?:[?#]|$)/i;
const commercialLabel=/^(?:acheter|ajouter au panier|voir le panier|ouvrir le panier|mon panier|retour à la boutique|découvrir la boutique|boutique|passer commande|payer|buy|add to cart|view cart|open cart|checkout|shop)(?:\b|$)/i;
function blocked(el){const href=el.getAttribute('href')||'',label=(el.textContent||'').trim().replace(/^←\s*/,'');return commercialPath.test(href)||/payhip\.com/i.test(href)||commercialLabel.test(label)||el.matches('[data-fba-add],[data-fba-cart-open]')||(!free&&(el.hasAttribute('download')||/^(?:télécharger|download)(?:\s|$)/i.test(label)));}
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
