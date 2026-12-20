import {readFileSync,writeFileSync} from 'node:fs';
const {prices,faq,priceNote,payments,usgNote,receptionNote} = JSON.parse(readFileSync('content.json'));
const icons={
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7.5 3v4M16.5 3v4M3 10h18m-13 5h.15m3.85 0h.15m3.85 0h.15M8 18h.15m3.85 0h.15"/>',
  phone:'<path d="M7.5 3l2 4.7a1.6 1.6 0 0 1-.45 1.82L7.4 11a15.8 15.8 0 0 0 5.8 5.8l1.56-1.85a1.6 1.6 0 0 1 1.8-.43L21 16.6a1.6 1.6 0 0 1 .85 1.83l-.44 1.85A2.4 2.4 0 0 1 19 22C10.5 21.5 2.6 13.65 2 5.1a2.4 2.4 0 0 1 1.72-2.47l1.86-.46A1.6 1.6 0 0 1 7.5 3Z"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  clock:'<circle cx="12" cy="12" r="9.3"/><path d="M12 6.3v6l4 2.3"/>',
  gallery:'<rect x="3" y="4" width="18" height="16" rx="2.4"/><circle cx="8" cy="9" r="1.6"/><path d="m3 17 3.7-3.8a1.6 1.6 0 0 1 2.2 0l2.3 2.3 4.6-4.8a1.7 1.7 0 0 1 2.3 0l2.9 3.1"/>',
  doc:'<rect x="5" y="4" width="14" height="18" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1" fill="var(--bronze)"/><path d="M9 11h6m-6 4h6"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
  zl:'<path stroke="none" fill="currentColor" d="M9.7 1h4.6v7.15l6.15-3.56 2.3 4.04L16.55 12l6.2 3.52-2.32 4L14.3 16v7H9.7v-7l-6.06 3.52-2.4-4L7.4 12 1.24 8.6l2.4-4L9.7 8.15z"/>',
};
const icon=k=>`<svg class="i i-${k}" viewBox="0 0 24 24" aria-hidden="true">${icons[k]}</svg>`;
const ext='target="_blank" rel="noopener noreferrer"';
const calendar='https://www.znanylekarz.pl/placowki/femmed-poloznictwo-ginekologia-i-endokrynologia-praktyka-lekarska?saasonly=true#highlight-calendar';
const map='https://www.google.com/maps/dir/?api=1&amp;destination=FEMMED%2C+Grobla+%C5%9Awi%C4%99tego+Jerzego+5%2C+82-300+Elbl%C4%85g';
const tel='tel:+48552210025',cell='tel:+48696083222';
const booking=(small=false)=>`<a class="primary${small?' compact':''}" href="${calendar}" ${ext} aria-label="Umów wizytę w serwisie ZnanyLekarz (nowa karta)">${small?icon('calendar')+'Umów wizytę':icon('zl')+'Umów się przez ZnanyLekarz'}</a>`;
const brand=`<a class="brand" href="#start" aria-label="FEMMED – strona główna"><img src="assets/znak.png" width="48" height="52" alt=""><img src="assets/femmed.png" width="126" height="22" alt="FEMMED"></a>`;
const gallery=(label)=>`<button type="button" class="gallery-button" data-open-gallery>${icon('gallery')}${label}</button>`;
const people=[
 ['dariusz','lek. Dariusz Zaryjewski','Ginekologia i położnictwo','Badania prenatalne, echokardiografia płodu, diagnostyka niepłodności i zabiegi małoinwazyjne.','dariusz-zaryjewski',259946],
 ['joanna','lek. Joanna Bilkiewicz-Zaryjewska','Ginekologia, położnictwo i endokrynologia','Prowadzenie ciąży, badania prenatalne, diagnostyka chorób tarczycy, USG i biopsja tarczycy.','joanna-bilkiewicz-zaryjewska',281304],
 ['lukasz','lek. Łukasz Bielawski','Ginekologia i położnictwo','Konsultacje ginekologiczne i położnicze oraz techniki wspomaganego rozrodu.','lukasz-bielawski',1075157],
 ['milena','lek. Milena Kowalewska-Dulińska','Ginekologia i położnictwo','W trakcie specjalizacji z położnictwa i ginekologii. Konsultacje i diagnostyka USG.','milena-kowalewska-dulinska',1220803],
 ['anetta','lek. Anetta Oszwa','Radiologia i diagnostyka obrazowa','USG piersi, jamy brzusznej i tarczycy. Zapisy wyłącznie telefoniczne.'],
 ['kamila','lek. Kamila Balcerowicz','Pediatria i neonatologia','Konsultacje dla dzieci i noworodków. Diagnostyka USG, w tym USG płuc.','kamila-balcerowicz',1188281],
 ['natalia','mgr Natalia Majchrzak','Fizjoterapia','Fizjoterapia uroginekologiczna i ogólna. Zapisy telefonicznie lub w recepcji.']
];
const hours=[['Poniedziałek','09:00–18:00'],['Wtorek','09:00–16:30'],['Środa','09:00–17:00'],['Czwartek','09:00–18:00'],['Piątek','09:00–14:00']];
const categories=[
 ['Konsultacje','Wizyty lekarskie i fizjoterapia'],
 ['USG i badania prenatalne','Badania w ciąży, USG piersi, tarczycy i jamy brzusznej'],
 ['Diagnostyka i zabiegi','Cytologia, kolposkopia, biopsje i Sono-HSG'],
 ['Antykoncepcja','Wkładki i implanty'],
 ['Dokumentacja badań','Nagranie badania na płytę'],
 ['W recepcji bez rejestracji','Recepty, zaświadczenia i odpisy']
];
const cleans=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const html=`<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive">
<meta name="theme-color" content="#faf6f2">
<meta name="description" content="FEMMED w Elblągu. Ginekologia i położnictwo, endokrynologia, badania prenatalne i USG. Sprawdź ceny, znajdź specjalistę i umów wizytę online lub telefonicznie.">
<title>FEMMED – Ginekologia i położnictwo w Elblągu</title>
<link rel="icon" href="assets/znak.png">
<link rel="preload" href="assets/gabinet-21.webp" as="image">
<link rel="preload" href="assets/playfair.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/dm.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/fonts.css">
<link rel="stylesheet" href="style.css">
<script defer src="main.js"></script>
</head>
<body id="start">
<a class="skip" href="#tresc">Przejdź do treści</a>
<header>
 <div class="wrap top">
  ${brand}
  <nav id="menu" aria-label="Menu główne">
    <a href="#uslugi">Usługi i cennik</a><a href="#zespol">Zespół</a><a href="#gabinet">Gabinet</a><a href="#pytania">Przed wizytą</a><a href="#kontakt">Kontakt</a>
  </nav>
  ${booking(true)}
  <button type="button" id="burger" aria-label="Otwórz menu" aria-expanded="false" aria-controls="menu">${icon('menu')}${icon('close')}</button>
 </div>
</header>
<main id="tresc">
 <section class="hero" aria-labelledby="title">
   <div class="hero-copy">
     <p class="overline">Praktyka lekarska FEMMED</p>
     <h1 id="title">Ginekologia<br>i położnictwo<br><em>w Elblągu</em></h1>
     <p class="intro">Prowadzimy ciąże, wykonujemy badania prenatalne i&nbsp;USG. U&nbsp;nas umówisz też konsultację endokrynologiczną.</p>
     <div class="hero-actions">${booking()}<a class="call" href="${tel}" aria-label="Zadzwoń do rejestracji, 55 22 10 025">${icon('phone')}55 22 10 025</a></div>
   </div>
   <div class="hero-photo">
     <img src="assets/gabinet-21.webp" width="1600" height="1066" fetchpriority="high" alt="Wejście i recepcja gabinetu FEMMED w Elblągu">
     ${gallery('Zobacz gabinet')}
   </div>
 </section>
 <section class="quick" aria-label="Najważniejsze informacje">
  <div class="wrap essentials">
   <a href="${map}" ${ext}>${icon('pin')}<span><strong>Adres gabinetu</strong><span>ul. Grobla Świętego Jerzego 5, lok.&nbsp;U1</span><span class="under">Wyznacz trasę</span></span></a>
   <a href="#godziny">${icon('clock')}<span><strong>Godziny przyjęć</strong><span id="hours-now">Od poniedziałku do piątku</span><span class="under">Sprawdź cały tydzień</span></span></a>
   <a href="#cennik" data-first>${icon('doc')}<span><strong>Pierwsza wizyta</strong><span>Konsultacja lekarska od 270 zł</span><span class="under">Zobacz cennik</span></span></a>
  </div>
 </section>
 <section class="wrap split section" id="uslugi">
  <div class="aside">
   <h2 id="cennik">Usługi i cennik</h2>
   <p>Przyjmujemy prywatnie. Badania i zabiegi wykonywane podczas wizyty mogą być dodatkowo płatne.</p>
   <label class="finder">${icon('search')}<input id="search" type="search" placeholder="Szukaj, np. USG lub cytologia" autocomplete="off" aria-label="Wyszukaj usługę w cenniku"></label>
   <p id="found" role="status" aria-live="polite"></p>
   <p class="fine">${payments}</p>
  </div>
  <div class="prices">
   ${prices.map(({items},i)=>`<details class="group" id="cena-${i}"><summary><span>${categories[i][0]}<small>${categories[i][1]}</small></span></summary>
     ${i===1?'<p class="hint">'+usgNote+'</p>':i===5?'<p class="hint">'+receptionNote+'</p>':''}
     <dl>${items.map(({name,price,note,url})=>`<div class="entry"><dt>${cleans(name)}${note?'<small>'+cleans(note)+'</small>':''}${url?`<a class="text-link" href="${url}" ${ext} aria-label="Więcej informacji – ${cleans(name)}">Więcej informacji</a>`:''}</dt><dd>${price}</dd></div>`).join('')}</dl>
   </details>`).join('')}
   <div id="empty" hidden>Nie znaleźliśmy takiej usługi. <button type="button" class="text-link" id="clear">Wyczyść wyszukiwanie</button> lub zadzwoń do rejestracji pod numer <a class="text-link" href="${tel}">55 22 10 025</a>.</div>
   <p class="fine">${priceNote}</p>
  </div>
 </section>
 <section class="staff section" id="zespol">
  <div class="wrap">
    <div class="staff-heading"><h2>Nasz zespół</h2><label for="specialty"><span>Specjalizacja</span><span class="select"><select id="specialty" aria-label="Specjalizacja"><option value="all">Wszystkie specjalizacje</option><option value="ginekologia">Ginekologia i położnictwo</option><option value="endokrynologia">Endokrynologia</option><option value="radiologia">Radiologia</option><option value="pediatria">Pediatria i neonatologia</option><option value="fizjoterapia">Fizjoterapia</option></select></span></label></div>
    <div class="roster">${people.map(([img,name,field,bio,slug,id])=>`
     <article class="person" data-field="${field.toLowerCase()}">
       <img src="assets/${img}.webp" alt="" width="110" height="131" loading="lazy">
       <div><h3>${name}</h3><p>${field}</p>
       ${slug?`<a class="text-link" href="https://www.znanylekarz.pl/profil/${slug}#address-id=${id}&amp;highlight-calendar" ${ext} aria-label="Umów wizytę przez ZnanyLekarz – ${name}">${icon('calendar')}Umów wizytę online</a>`:`<a class="text-link" href="${tel}" aria-label="Zadzwoń do rejestracji – ${name}">${icon('phone')}Umów telefonicznie</a>`}
       <details class="bio"><summary>Zakres opieki</summary><p>${bio}</p></details>
       </div>
     </article>`).join('')}
    </div>
    <p class="roster-info">Nie widzisz wolnego terminu? Zadzwoń do rejestracji pod numer <a href="${tel}" class="text-link">55 22 10 025</a> lub <a href="${cell}" class="text-link">696 083 222</a>.</p>
  </div>
 </section>
 <section id="gabinet" class="wrap clinic section">
  <div class="room-photo"><img src="assets/gabinet-6.webp" width="1350" height="900" alt="Gabinet konsultacyjny i aparat USG w FEMMED" loading="lazy">${gallery('Galeria zdjęć')}</div>
  <div>
   <h2>Gabinet FEMMED</h2>
   <p>W centrum Elbląga przyjmujemy pacjentki na konsultacje ginekologiczne, prowadzimy ciąże i wykonujemy badania USG, także w technologii 3D i 4D.</p>
   <p>Badania prenatalne w I trymestrze wykonują lek. Dariusz Zaryjewski i lek. Joanna Bilkiewicz-Zaryjewska. Oboje mają certyfikaty Fetal Medicine Foundation.</p>
   <p>Gabinet ma akredytację Polskiego Towarzystwa Ultrasonograficznego w zakresie echokardiografii płodu.</p>
   <a href="${calendar.split('?')[0]}#facility-opinion-stats" class="text-link" ${ext}>Opinie w serwisie ZnanyLekarz</a>
  </div>
 </section>
 <section class="wrap split section faq" id="pytania">
  <div class="aside"><h2>Przed wizytą</h2>
   <p>Na USG u radiologa zapisz się telefonicznie. Fizjoterapię umówisz przez telefon lub w recepcji.</p><a href="${tel}" class="call">${icon('phone')}55 22 10 025</a>
  </div>
  <div class="answers">
   ${[faq[0],faq[1],{q:'Jak przygotować się do USG u radiologa?',a:'Przygotowanie zależy od rodzaju badania. Na USG piersi zabierz wcześniejsze wyniki USG i mammografii. Przed USG jamy brzusznej sprawdź, jak przygotować się do badania.',url:'https://femmed.com.pl/przygotowanie-usg-radiolog/'},...faq.slice(2,10)].map(({q,a,url},i)=>`<details><summary>${q}</summary><p>${a.replace('na ZnanymLekarzu',`<a class="text-link" href="${calendar}" ${ext}>w serwisie ZnanyLekarz</a>`).replace('w cenniku','<a class="text-link" href="#cennik" data-first>w cenniku</a>').replace('55 22 10 025',`<a href="${tel}" class="text-link">55 22 10 025</a>`).replace('696 083 222',`<a href="${cell}" class="text-link">696 083 222</a>`)} ${url?`<a class="text-link" href="${url}" ${ext}>${i===2?'Przygotowanie do USG':'Więcej informacji'}</a>`:''}</p></details>`).join('')}
  </div>
 </section>
 <section id="kontakt" class="contact section">
  <div class="wrap contact-inner">
   <div><h2>Kontakt</h2>
    <address>FEMMED<br>ul. Grobla Świętego Jerzego 5, lokal&nbsp;U1<br>82-300 Elbląg</address>
    <a class="text-link" href="${map}" ${ext}>${icon('pin')}Wyznacz trasę</a>
   </div>
   <div><h3>Rejestracja</h3><div class="numbers"><a href="${tel}">${icon('phone')}55 22 10 025</a><a href="${cell}">${icon('phone')}696 083 222</a><a href="mailto:info@femmed.com.pl">${icon('mail')}info@femmed.com.pl</a></div>
   ${booking()}</div>
   <div id="godziny"><h3>Godziny przyjęć</h3><dl class="hours">${hours.map(([d,h],i)=>`<div data-day="${i+1}"><dt>${d}</dt><dd>${h}</dd></div>`).join('')}<div><dt>Sobota i niedziela</dt><dd>Nieczynne</dd></div></dl></div>
  </div>
 </section>
</main>
<footer><div class="wrap"><span>© 2026 FEMMED · Elbląg</span><div><a href="https://femmed.com.pl/aktualnosci/" ${ext}>Aktualności</a><a href="https://www.facebook.com/femmed.elblag" ${ext}>Facebook</a><a href="#start">Wróć na górę</a></div></div></footer>
<dialog id="gallery" aria-label="Galeria gabinetu"><div class="viewer">
 <button type="button" aria-label="Zamknij galerię" class="close">${icon('close')}</button>
 <img alt="">
 <div class="controls"><button type="button" aria-label="Poprzednie zdjęcie" class="prev">${icon('prev')}</button>
 <div aria-live="polite"><p id="caption"></p><span id="count"></span></div><button type="button" aria-label="Następne zdjęcie" class="next">${icon('next')}</button></div>
</div></dialog>
</body>
</html>`;
writeFileSync('dist/index.html',html);
