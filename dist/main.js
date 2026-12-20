const one=(query,root=document)=>root.querySelector(query);
const all=(query,root=document)=>[...root.querySelectorAll(query)];
const button=one('#burger'),menu=one('#menu');
function setMenu(active){
  button.setAttribute('aria-expanded',String(active));
  button.setAttribute('aria-label',active?'Zamknij menu':'Otwórz menu');
  menu.classList.toggle('open',active);
}
button.onclick=event=>{
 const open=!menu.classList.contains('open');
 setMenu(open);
 if(open&&event.detail===0) one('a',menu).focus();
};
document.addEventListener('click',e=>{if(!button.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);button.focus()}
});
document.addEventListener('focusin',e=>{
 if(!menu.contains(e.target)&&!button.contains(e.target))setMenu(false);
});
const navLinks=all('#menu a');
function markSections(){
 let selected;
 for(const a of navLinks)if(one(a.hash).getBoundingClientRect().top<innerHeight*.36)selected=a;
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)selected=navLinks.at(-1);
 navLinks.forEach(a=>a===selected?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
window.addEventListener('scroll',markSections,{passive:true});markSections();
function showHours(){
 const days=all('.hours [data-day]');
 const day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(new Intl.DateTimeFormat('en-US',{timeZone:'Europe/Warsaw',weekday:'short'}).format(new Date()));
 const current=days[day-1];
 days.forEach(row=>row.classList.toggle('today',row===current));
 one('#hours-now').textContent=current?'Dziś: '+one('dd',current).textContent:'W poniedziałek: '+one('dd',days[0]).textContent;
}
showHours();setInterval(showHours,60000);

const search=one('#search'),groups=all('.group');
const normal=value=>value.trim().toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l');
let expanded;
const synonyms=[
 ['prenatalne','prenatalnych','prenatalny','prenatalnego','fmf','nipt','nifty','polowkowe'],
 ['brzucha','brzusznej','brzuch'],['piersi','piers','sutka'],['echo','echokardiografia'],
 ['wkladka','wkladki','spirala','spirali'],['recept','recepta','recepty','e-recepta'],
 ['ginekolog','ginekologia','lekarz','ginekologa','wizyta','lekarska'],
 ['fizjoterapia','fizjoterapeuta','fizjoterapeutka','fizjoterapeutyczna'],
 ['endokrynolog','endokrynologia','endokrynologa','endokrynologiczna'],
 ['pediatria','pediatry','pediatra','pediatryczna','dziecko'],
 ['hsg','droznosc','jajowody'],['ciaza','ciazy','ciaze','ciazowa'],['tarczyca','tarczycy'],['cytologia','cytologie','cytologii']
];
function filterPrices(){
 const term=normal(search.value);
 if(term&&!expanded)expanded=groups.map(group=>group.open);
 const words=term.split(/\s+/).map(word=>synonyms.find(set=>set.includes(word))||[word]);
 let count=0;
 groups.forEach((group,i)=>{
  const category=normal(one('summary span',group).firstChild.textContent);
  const entries=all('.entry',group);
  entries.forEach(entry=>{
   const name=normal(one('dt',entry).firstChild.textContent);
   const value=normal(entry.textContent)+' '+(i===1?'':category)+(i===0?' konsultacje':'')+
    (i===0&&name.includes('konsultacja lekarska')?' wizyta ginekologiczna prowadzenie ciazy':'')+
    (name.includes('radiologa')?' radiologia anetta oszwa':'')+
    (i===1&&name.includes('echokardiografia')?' usg serca':'');
   entry.hidden=Boolean(term)&&!words.every(options=>options.some(w=>value.includes(w)));
   if(!entry.hidden)count++;
  });
  group.hidden=entries.every(item=>item.hidden);
  if(term)group.open=!group.hidden;else if(expanded)group.open=expanded[i];
 });
 if(!term)expanded=undefined;
 one('#found').textContent=term?'Liczba wyników: '+count:'';
 one('#empty').hidden=count!==0;
}
search.addEventListener('input',filterPrices);
one('#clear').onclick=()=>{search.value='';filterPrices();search.focus()};
all('[data-first]').forEach(a=>a.onclick=()=>{search.value='';filterPrices();groups.forEach((g,i)=>g.open=i===0)});
function showSpecialty(){
 const value=one('#specialty').value;
 all('.person').forEach(p=>p.hidden=value!=='all'&&!p.dataset.field.includes(value));
}
one('#specialty').onchange=showSpecialty;
window.addEventListener('pageshow',()=>{showSpecialty();filterPrices()});
const photos=[[21,'Wejście do gabinetu'],[22,'Recepcja i poczekalnia'],[24,'Poczekalnia'],[6,'Gabinet ginekologiczny'],[4,'Stanowisko do badań USG'],[9,'Gabinet z aparatem USG'],[10,'Gabinet konsultacyjny'],[11,'Miejsce konsultacji'],[5,'Biurko w gabinecie'],[12,'Przejście do części zabiegowej'],[13,'Gabinet zabiegowy'],[17,'Wyposażenie gabinetu'],[23,'Miejsce oczekiwania na wizytę']];
const dialog=one('#gallery'),photo=one('img',dialog);
let idx=0;
function display(index){
 idx=(index+photos.length)%photos.length;
 const [key,caption]=photos[idx];
 photo.src='assets/gabinet-'+key+'.webp';
 photo.alt=caption+' w FEMMED';
 one('#caption').textContent=caption;
 one('#count').textContent=(idx+1)+' / '+photos.length;
}
all('[data-open-gallery]').forEach((trigger,i)=>trigger.onclick=()=>{display(i?3:0);dialog.showModal()});
one('.close',dialog).onclick=()=>dialog.close();
one('.next',dialog).onclick=()=>display(idx+1);
one('.prev',dialog).onclick=()=>display(idx-1);
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')display(idx-1);if(e.key==='ArrowRight')display(idx+1)});
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
let touchStart;
photo.addEventListener('touchstart',e=>{touchStart=e.changedTouches[0].clientX},{passive:true});
photo.addEventListener('touchend',e=>{const diff=touchStart-e.changedTouches[0].clientX;if(Math.abs(diff)>50)display(idx+Math.sign(diff))},{passive:true});
