(()=>{'use strict';
const feed=document.getElementById('news-feed');
if(!feed)return;
const category=document.getElementById('news-category'), period=document.getElementById('news-period');
const count=document.getElementById('news-count'), empty=document.getElementById('news-empty');
const cards=Array.from(feed.querySelectorAll('li[data-news]'), el=>({el,day:el.querySelector('time')?.dateTime || '',category:el.dataset.news}));
cards.sort((a,b)=>a.day<b.day?1:a.day>b.day?-1:0).forEach(({el})=>feed.append(el));
const dayFormat=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'});
const ParisDay=()=>{const p=Object.fromEntries(dayFormat.formatToParts(new Date()).map(x=>[x.type,x.value]));return Date.UTC(Number(p.year),Number(p.month)-1,Number(p.day));};
const en=document.documentElement.lang==='en';
function render(){
 const today=ParisDay(),days=Number(period.value);
 let n=0;
 for(const card of cards){
   const age=(today-Date.parse(card.day+'T00:00:00Z'))/86400000;
   const show=age>=0&&age<days&&(category.value==='all'||category.value===card.category);
   card.el.hidden=!show;
   if(show)n++;
 }
 count.textContent=en?n+(n===1?' release':' releases'):n+(n===1?' nouveauté':' nouveautés');
 empty.hidden=n!==0;
}
category.closest('.news-filters').hidden=false;
category.addEventListener('change',render);
period.addEventListener('change',render);
window.addEventListener('pageshow',render);
render();
})();
