import {readFileSync,writeFileSync} from 'node:fs';
const {prices,faq,priceNote,priceWarning,payments,account} = JSON.parse(readFileSync('content.json'));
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
 ['dariusz','lek. Dariusz Zaryjewski','Specjalista położnictwa i ginekologii','Absolwent Wojskowej Akademii Medycznej w Łodzi (1992). Specjalizację z położnictwa i ginekologii uzyskał w 1997 i 2002 roku. Pracował w oddziałach położniczo-ginekologicznych w Elblągu i Olsztynie; obecnie pracuje w Szpitalu Miejskim im. Jana Pawła II w Elblągu. Szczególne zainteresowania: ultrasonografia położniczo-ginekologiczna, echokardiografia płodu, niepłodność oraz małoinwazyjne zabiegi ginekologiczne, w tym histeroskopia i laparoskopia. Posiada certyfikat FMF do badań prenatalnych I trymestru.','dariusz-zaryjewski',259946,'ginekologia'],
 ['joanna','lek. Joanna Bilkiewicz-Zaryjewska','Specjalistka położnictwa i ginekologii oraz endokrynologii','Absolwentka Akademii Medycznej w Gdańsku (2003). Doświadczenie zdobywała w oddziałach położniczych w Elblągu i Olsztynie, łącząc pracę szpitalną z lecznictwem otwartym. Tytuł specjalistki położnictwa i ginekologii uzyskała w 2012 roku, a endokrynologii w 2017 roku. Zainteresowania zawodowe obejmują patologię ciąży, ginekologię dziewczęcą, endokrynologię, andrologię i ultrasonografię. Wykonuje USG oraz biopsję cienkoigłową tarczycy. Posiada certyfikat FMF do badań prenatalnych I trymestru.','joanna-bilkiewicz-zaryjewska',281304,'ginekologia endokrynologia'],
 ['lukasz','lek. Łukasz Bielawski','Specjalista położnictwa i ginekologii','Absolwent Uniwersytetu Medycznego w Białymstoku. Specjalizację odbywał w szpitalu wojewódzkim w Elblągu. Pracuje w oddziale ginekologii i położnictwa w Malborku. Zajmuje się również technikami wspomaganego rozrodu, w tym inseminacją i in vitro, w klinice INVICTA w Gdańsku.','lukasz-bielawski',1075157,'ginekologia'],
 ['milena','lek. Milena Kowalewska-Dulińska','Lekarz w trakcie specjalizacji z położnictwa i ginekologii','Absolwentka Gdańskiego Uniwersytetu Medycznego. Od 2022 roku zdobywa doświadczenie w oddziałach ginekologiczno-położniczych, rozwijając kompetencje w diagnostyce USG i opiece nad pacjentkami.','milena-kowalewska-dulinska',1220803,'ginekologia'],
 ['anetta','lek. Anetta Oszwa','Specjalistka radiologii i diagnostyki obrazowej','Absolwentka Akademii Medycznej w Gdańsku; dyplom lekarski uzyskała w 2003 roku. Od początku pracy zawodowej jest związana z Elblągiem. Pracowała w Szpitalu Miejskim i Wojewódzkim Szpitalu Zespolonym w Elblągu oraz w placówkach Luxmed i Voxel. Ma doświadczenie w ocenie badań MRI, TK i klasycznej radiologii, a także w wykonywaniu USG. W FEMMED wykonuje USG jamy brzusznej, piersi i tarczycy.','','','radiologia'],
 ['kamila','lek. Kamila Balcerowicz','Specjalistka pediatrii i neonatologii','Absolwentka Uniwersytetu Medycznego w Gdańsku. Tytuł specjalistki pediatrii uzyskała w 2019 roku, a neonatologii w 2022 roku. Do 2019 roku pracowała na Oddziale Pediatrycznym, a od 2020 roku pracuje na Oddziale Noworodka, Patologii i Intensywnej Terapii Noworodka w Elblągu. Uczestniczy w konferencjach pediatrycznych i neonatologicznych oraz szkoleniach z USG w pediatrii i neonatologii. W latach 2020–2023 była lekarką elbląskiego domowego hospicjum dla dzieci. W praktyce wykorzystuje USG do doprecyzowania diagnozy i przebiegu leczenia.','kamila-balcerowicz',1188281,'pediatria'],
 ['natalia','mgr Natalia Majchrzak','Specjalistka fizjoterapii','Absolwentka Wydziału Fizjoterapii Olsztyńskiej Szkoły Wyższej im. J. Rusieckiego; dyplom uzyskała w 2013 roku. Jest zawodowo związana z Elblągiem. Świadczy usługi fizjoterapii w pełnym zakresie, ze szczególnym uwzględnieniem fizjoterapii uroginekologicznej. Ukończyła liczne kursy i szkolenia oraz stale podnosi kwalifikacje.','','','fizjoterapia']
];
const news=[
 ['04.08.2026','Nowy lekarz w naszym zespole – dr Kowalewska-Dulińska Milena – lekarz w trakcie specjalizacji z położnictwa i ginekologii.','Z radością informujemy o kolejnym wzmocnieniu zespołu naszej placówki! Do FEMMED dołącza lek. Milena Kowalewska-Dulińska.','szczegoly-uslug.html#milena','assets/milena.webp','Portret lek. Mileny Kowalewskiej-Dulińskiej'],
 ['28.04.2026','Test nieinwazyjny oceniający DNA płodu NIFTY PRO. Oraz inne testy NIPT','Nowoczesne badanie prenatalne wykonywane z próbki krwi ciężarnej już od 10. tygodnia ciąży.','szczegoly-uslug.html#nifty-pro','assets/gabinet-21.webp','Wnętrze FEMMED'],
 ['16.03.2026','Nowość w naszej ofercie diagnostycznej – biopsja endometrium z oceną markerów immunohistochemicznych','Nowe badanie markerów CD56 i CD138 jako uzupełnienie diagnostyki niepłodności i niepowodzeń implantacji.','szczegoly-uslug.html#biopsja-endometrium','assets/gabinet-6.webp','Gabinet konsultacyjny FEMMED'],
 ['24.11.2025','USG ukierunkowane na diagnostykę endometriozy głębokiej – badanie eksperckie w naszym gabinecie','Eksperckie badanie USG wykonywane według międzynarodowych standardów IDEA i ESGE.','szczegoly-uslug.html#usg-endometrioza','assets/gabinet-10.webp','Gabinet FEMMED']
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
const countLabel=count=>count===1?'1 pozycja':count>=2&&count<=4?`${count} usługi`:`${count} usług`;
const linkedName=({name,url,linkLabel,links})=>{
 let output=cleans(name);
 const targets=links??(url?[{label:linkLabel??name,url}]:[]);
 for(const {label,url:target} of targets){
  const visible=cleans(label);
  output=output.replace(visible,`<a class="text-link price-link" href="${target}" ${ext}>${visible}</a>`);
 }
 return output;
};
const serviceDetails=[
 {id:'fizjoterapia',title:'Fizjoterapia w FEMMED',postId:14,body:`<p>W gronie specjalistów FEMMED witamy Panią mgr Natalię Majchrzak, specjalistkę fizjoterapii. Rejestracja tylko telefoniczna lub osobista w recepcji FEMMED.</p><p>Pani Natalia świadczy usługi z zakresu fizjoterapii w pełnym zakresie. Do szczególnych obszarów zainteresowań zalicza fizjoterapię uroginekologiczną.</p><p>Fizjoterapia uroginekologiczna pomaga w zaburzeniach funkcji miednicy mniejszej u kobiet i mężczyzn. Wspiera m.in. przy problemach z oddawaniem moczu i kału, bólach miesiączkowych, po operacjach oraz w okresie ciąży i połogu.</p><p>W pracy stosowane są techniki manualne, ćwiczenia funkcjonalne, biofeedback i elektrostymulacja.</p>`},
 {id:'e-konsultacja',title:'E-konsultacja w dziedzinie endokrynologii i ginekologii',postId:85,body:`<p>Usługa e-konsultacji jest przeznaczona dla pacjentów, którym tę formę kontaktu poleci telefonicznie lekarz FEMMED lub zaproponuje ją podczas wizyty w gabinecie.</p><p>W takiej sytuacji należy w wiadomości e-mail dołączyć aktualne wyniki badań, opisać samopoczucie i jego zmiany oraz przekazać pytania do lekarza.</p>`},
 {id:'konsultacja-pediatryczna',title:'Konsultacja pediatryczna lub neonatologiczna',postId:16,body:`<p>W FEMMED przyjmuje dr Kamila Balcerowicz – pediatra i neonatolog.</p><p>Pani Doktor jest absolwentką Uniwersytetu Medycznego w Gdańsku i specjalistką pediatrii oraz neonatologii. Pracuje na Oddziale Noworodka, Patologii i Intensywnej Terapii Noworodka Wojewódzkiego Szpitala Zespolonego w Elblągu.</p><p>W praktyce wykorzystuje badanie USG w diagnostyce i prowadzeniu leczenia najmłodszych pacjentów.</p>`},
 {id:'usg-endometrioza',title:'USG ukierunkowane na diagnostykę endometriozy głębokiej',postId:29,body:`<p>W FEMMED wykonujemy eksperckie USG w kierunku endometriozy głębokiej, zgodnie ze standardami IETA/IDEA i ESGE. Badanie obejmuje szczegółową ocenę struktur miednicy mniejszej, które mogą być zajęte przez endometriozę.</p><h2>Jakie struktury oceniamy?</h2><ul><li>jajniki i torbiele endometrialne,</li><li>ruchomość narządów, macicę i więzadła krzyżowo-maciczne,</li><li>przegrodę odbytniczo-pochwową i jelito,</li><li>ścianę pęcherza moczowego i moczowody.</li></ul><h2>Przygotowanie do badania</h2><p>Dzień wcześniej zalecana jest dieta lekkostrawna. Warto zadbać o wypróżnienie przed badaniem. Pęcherz powinien być miernie wypełniony. Szczegółowe zalecenia dotyczące leków odgazowujących należy ustalić z lekarzem.</p><h2>Przebieg badania</h2><p>Badanie obejmuje wywiad, USG transwaginalne według protokołu, dokumentację i omówienie wyników. Może powodować krótkotrwały dyskomfort.</p>`},
 {id:'usg-prenatalne-fmf',title:'USG 11 tyg. – 13+6 dni według standardu FMF',postId:105,body:`<p>W gabinecie FEMMED istnieje możliwość wykonania badań prenatalnych zgodnie ze standardem FMF London (Fetal Medicine Foundation).</p><p>Ocena ryzyka chorób genetycznych powinna być dokonywana łącznie z analizą testu biochemicznego i badania ultrasonograficznego. Badania przesiewowe w I trymestrze wykonują lek. Dariusz Zaryjewski i lek. Joanna Bilkiewicz-Zaryjewska.</p>`},
 {id:'usg-radiolog',title:'Przygotowanie do USG jamy brzusznej, piersi i tarczycy',postId:27,body:`<h2>USG jamy brzusznej</h2><p>Na badanie należy przyjść na czczo; ostatni lekki posiłek należy spożyć najpóźniej 4 godziny przed badaniem. Osoby ze skłonnością do wzdęć powinny skonsultować przygotowanie z lekarzem. Pęcherz powinien być wypełniony. Należy zabrać wyniki poprzednich badań.</p><h2>USG piersi</h2><p>Badanie nie wymaga przygotowania i można je wykonać w dowolnej fazie cyklu, o ile lekarz kierujący nie zalecił inaczej. Warto przynieść wcześniejsze wyniki USG i mammografii.</p><h2>USG tarczycy</h2><p>Badanie nie wymaga przygotowania. W miarę możliwości należy przynieść wcześniejsze wyniki USG lub badań scyntygraficznych oraz wyniki badań hormonów tarczycy i TSH.</p>`},
 {id:'nifty-pro',title:'Test nieinwazyjny oceniający DNA płodu NIFTY PRO',postId:20,body:`<p>Test NIFTY PRO to nieinwazyjne badanie prenatalne wykonywane z próbki krwi ciężarnej. Może być wykonane od 10. tygodnia ciąży i ma charakter przesiewowy, a nie diagnostyczny.</p><h2>Zakres badania</h2><p>Test ocenia ryzyko wybranych nieprawidłowości genetycznych, w tym trisomii 21, 18 i 13, innych trisomii, zaburzeń liczby chromosomów płci oraz wybranych mikrodelecji i mikroduplikacji.</p><h2>Jak wygląda badanie?</h2><p>Pobierana jest próbka krwi żylnej. Test nie wymaga bycia na czczo i może być wykonywany w ciąży pojedynczej lub bliźniaczej. Wynik należy omawiać z lekarzem i interpretować łącznie z USG.</p><p>Dostępne są również badania NIFTY Rh oraz CF &amp; SMA Carrier. Zakres badania i kwalifikację ustala się podczas konsultacji.</p>`},
 {id:'kolposkopia',title:'Kolposkopia',body:`<p>Kolposkopia umożliwia dokładną ocenę szyjki macicy, pochwy i sromu w powiększeniu. W FEMMED wykonywana jest kolposkopem optycznym z torem wizyjnym, co pozwala archiwizować obraz badania.</p><h2>Jak przebiega badanie?</h2><ol><li>Ocena szyjki macicy i wydzieliny po założeniu wziernika.</li><li>Ocena powierzchni nabłonka po przemyciu solą fizjologiczną.</li><li>Ocena naczyń przy użyciu filtra zielonego.</li><li>Ocena nabłonka po zastosowaniu kwasu octowego lub mlekowego.</li><li>Próba Schillera z użyciem płynu Lugola.</li></ol><h2>Wskazania</h2><p>Do podstawowych wskazań należą nieprawidłowe wyniki cytologii, klinicznie widoczne zmiany szyjki macicy, dodatni wynik badania HPV, niewyjaśnione krwawienia oraz kontrola po leczeniu zmian szyjki, pochwy lub sromu.</p><p>Badanie kosztuje 180 zł i jest wykonywane w trakcie wizyty ginekologicznej.</p>`},
 {id:'sono-hsg',title:'Sono-HSG – ocena drożności jajowodów i jamy macicy',body:`<p>Sono-HSG (SHSG) ocenia drożność jajowodów i jamę macicy przy użyciu USG, bez promieniowania rentgenowskiego. Badanie jest porównywalne pod względem skuteczności z tradycyjnym HSG, a jednocześnie mniej inwazyjne.</p><p>Do badania używa się kontrastu niejodowego; w wielu przypadkach wystarcza sól fizjologiczna. Można również zastosować piankę Exem Foam. Badanie wykonuje się miękkim, silikonowym cewnikiem.</p><h2>Przygotowanie do badania</h2><p>Wskazana jest wcześniejsza wizyta kwalifikacyjna. Pacjentka ze skierowaniem od innego lekarza powinna mieć aktualny wynik cytologii i posiewu z szyjki macicy. Badanie wykonuje się po miesiączce, nie później niż w 12. dniu cyklu. Dokładne przygotowanie potwierdza lekarz podczas kwalifikacji.</p><h2>Przebieg</h2><p>Badanie trwa zwykle do 30 minut. Cena może różnić się zależnie od rodzaju zastosowanego kontrastu.</p>`},
 {id:'biopsja-endometrium',title:'Biopsja endometrium z oceną markerów immunohistochemicznych',postId:12,body:`<p>Badanie obejmuje biopsję endometrium z oceną markerów immunohistochemicznych CD56 i CD138. Może stanowić uzupełnienie diagnostyki niepłodności, nawracających poronień i niepowodzeń implantacji.</p><h2>Ocena markerów</h2><p><strong>CD138</strong> jest markerem komórek plazmatycznych; jego obecność pozwala rozpoznać przewlekłe zapalenie endometrium.</p><p><strong>CD56</strong> jest markerem komórek NK obecnych w endometrium.</p><p>Badanie wykonywane jest w znieczuleniu miejscowym, optymalnie w II fazie cyklu. Przed zabiegiem należy wykluczyć ciążę. Cena zależy od zakresu oznaczanych markerów IHC.</p>`},
 {id:'implanon',title:'IMPLANON – implant antykoncepcyjny',postId:97,body:`<p>Implant zawiera powoli uwalniający się progestagen i jest wszczepiany pod skórę w górnej części ramienia ręki niedominującej. Czas działania implantu wynosi 3 lata. Wszczepienie jest zabiegiem chirurgicznym; implant można usunąć w dowolnym momencie.</p><p>Implant można założyć w dowolnym dniu cyklu miesiączkowego po uprzednim wykluczeniu ciąży. Szczegółowe informacje o produkcie znajdują się w <a href="https://femmed.com.pl/wp-content/uploads/2026/10/Ulotka-14979-2025-08-08-23741_B-2025-10-04.pdf" target="_blank" rel="noopener noreferrer">ulotce IMPLANON</a>.</p>`},
 {id:'e-recepta',title:'E-recepta – przedłużenie leku',postId:91,body:`<p>Pacjenci chcący przedłużyć lek stosowany na zlecenie lekarza FEMMED mogą dokonać przedpłaty na konto. E-receptę, zgodnie z dyspozycją złożoną telefonicznie lub mailowo w recepcji, pacjent otrzymuje systemowo.</p><p>Kod dostępowy do recepty wysyłany jest SMS-em przez rządową platformę na numer telefonu pacjenta. Aktualne zasady i kwalifikację należy potwierdzić w recepcji.</p>`},
 {id:'usg-3d4d',title:'USG 3D/4D',body:`<p>FEMMED wykonuje badania USG w technologii 3D i 4D. Samodzielne badanie kosztuje 350 zł. W trakcie innego badania pobierana jest cena badania podstawowego i dopłata 170 zł.</p><p>Badania USG są wydawane wraz z opisem, wnioskami i dokumentacją zdjęciową.</p>`},
 {id:'milena',title:'Nowy lekarz w naszym zespole – lek. Milena Kowalewska-Dulińska',postId:18,body:`<p>Lek. Milena Kowalewska-Dulińska jest lekarzem w trakcie specjalizacji z położnictwa i ginekologii oraz absolwentką Gdańskiego Uniwersytetu Medycznego.</p><p>Od 2022 roku zdobywa doświadczenie zawodowe na oddziałach ginekologiczno-położniczych, rozwijając kompetencje w diagnostyce ultrasonograficznej i opiece nad pacjentkami.</p>`},
 {id:'endokrynologia',title:'Endokrynologia',body:`<p>W FEMMED prowadzimy konsultacje endokrynologiczne, w tym diagnostykę chorób tarczycy. Podczas konsultacji endokrynologicznej można wykonać USG tarczycy. W gabinecie wykonywana jest również biopsja cienkoigłowa zmian tarczycy pod kontrolą USG.</p><p>Na wizytę można umówić się przez rejestrację FEMMED.</p>`}
];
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
    <a href="#uslugi">Usługi i cennik</a><a href="#zespol">Zespół</a><a href="#gabinet">Gabinet</a><a href="#aktualnosci">Aktualności</a><a href="#pytania">Przed wizytą</a><a href="#kontakt">Kontakt</a>
  </nav>
  ${booking(true)}
  <button type="button" id="burger" aria-label="Otwórz menu" aria-expanded="false" aria-controls="menu">${icon('menu')}${icon('close')}</button>
 </div>
</header>
<main id="tresc">
 <section class="hero" aria-labelledby="title">
   <div class="hero-copy">
     <p class="overline">FEMMED · ELBLĄG</p>
     <h1 id="title">Praktyka lekarska<br><em>w Elblągu</em></h1>
     <p class="intro">Nasz ośrodek zajmuje się kompleksową opieką nad kobietą w każdym okresie jej życia, a także opieką nad kobietą ciężarną i jej nienarodzonym dzieckiem. Zespół tworzą również specjaliści endokrynologii, radiologii, pediatrii i neonatologii oraz fizjoterapii.</p>
     <div class="hero-actions">${booking()}<a class="call" href="${tel}" aria-label="Zadzwoń do rejestracji, 55 22 10 025">${icon('phone')}55 22 10 025</a></div>
   </div>
   <div class="hero-photo">
     <img src="assets/gabinet-21.webp" width="1600" height="1066" fetchpriority="high" alt="Wejście i recepcja gabinetu FEMMED w Elblągu">
     <span id="practice-status" class="practice-status" role="status">Sprawdzam godziny przyjęć</span>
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
   <p>Pełny wykaz konsultacji, badań i zabiegów FEMMED. Kliknij podlinkowaną nazwę usługi, aby poznać jej szczegóły lub otworzyć materiały dla pacjentek.</p>
   <p>Przyjmujemy prywatnie. Badania i zabiegi wykonywane podczas wizyty mogą być dodatkowo płatne.</p>
   <p class="price-alert"><strong>Ważna informacja.</strong> ${priceWarning}</p>
   <label class="finder">${icon('search')}<input id="search" type="search" placeholder="Szukaj, np. USG lub cytologia" autocomplete="off" aria-label="Wyszukaj usługę w cenniku"></label>
   <p id="found" role="status" aria-live="polite"></p>
  </div>
  <div class="prices">
   ${prices.map(({items},i)=>`<details class="group" id="cena-${i}"><summary><span>${categories[i][0]}<small>${categories[i][1]} · ${countLabel(items.length)}</small></span></summary>
     <dl>${items.map(item=>`<div class="entry"><dt>${linkedName(item)}${item.note?'<small>'+cleans(item.note)+'</small>':''}</dt><dd>${item.price}</dd></div>`).join('')}</dl>
   </details>`).join('')}
   <div id="empty" hidden>Nie znaleźliśmy takiej usługi. <button type="button" class="text-link" id="clear">Wyczyść wyszukiwanie</button> lub zadzwoń do rejestracji pod numer <a class="text-link" href="${tel}">55 22 10 025</a>.</div>
   <p class="fine">${priceNote}</p>
   <section class="payment-panel" aria-labelledby="payment-title">
    <h3 id="payment-title">Informacje o płatnościach</h3>
    <p>${payments}</p>
    <h4>Dane do przelewu</h4>
    <p class="account-name">${account.name}</p>
    <dl class="bank-details"><div><dt>Numer rachunku krajowego (NRB)</dt><dd>${account.nrb}</dd></div><div><dt>Numer międzynarodowy (IBAN)</dt><dd>${account.iban}</dd></div><div><dt>BIC / SWIFT</dt><dd>${account.swift}</dd></div></dl>
    <p class="account-note">${account.note}</p>
   </section>
  </div>
 </section>
 <section class="staff section" id="zespol">
  <div class="wrap">
    <div class="staff-heading"><h2>Nasz zespół</h2><label for="specialty"><span>Specjalizacja</span><span class="select"><select id="specialty" aria-label="Specjalizacja"><option value="all">Wszystkie specjalizacje</option><option value="ginekologia">Ginekologia i położnictwo</option><option value="endokrynologia">Endokrynologia</option><option value="radiologia">Radiologia</option><option value="pediatria">Pediatria i neonatologia</option><option value="fizjoterapia">Fizjoterapia</option></select></span></label></div>
    <div class="roster">${people.map(([img,name,field,bio,slug,id,filter])=>`
     <article class="person" data-field="${filter||field.toLowerCase()}">
       <img src="assets/${img}.webp" alt="" width="110" height="131" loading="lazy">
       <div><h3>${name}</h3><p>${field}</p>
       ${slug?`<a class="text-link" href="https://www.znanylekarz.pl/profil/${slug}#address-id=${id}&amp;highlight-calendar" ${ext} aria-label="Umów wizytę przez ZnanyLekarz – ${name}">${icon('calendar')}Umów wizytę online</a>`:`<a class="text-link" href="${tel}" aria-label="Zadzwoń do rejestracji – ${name}">${icon('phone')}Umów telefonicznie</a>`}
       <details class="bio"><summary>Doświadczenie i zakres pracy</summary><p>${bio}</p></details>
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
   <p>Diagnostykę ultrasonograficzną prowadzimy na wysokiej klasy aparatach VOLUSON firmy GE. Wykonują ją specjaliści posiadający certyfikaty Fetal Medicine Foundation.</p>
   <p>Traktujemy diagnostykę prenatalną jako troskę o zdrowie matki i dziecka. Oferujemy również badania USG w technologii 3D i 4D. Badania przesiewowe w I trymestrze wykonują lek. Dariusz Zaryjewski i lek. Joanna Bilkiewicz-Zaryjewska, którzy posiadają certyfikaty FMF.</p>
   <a href="${calendar.split('?')[0]}#facility-opinion-stats" class="text-link" ${ext}>Opinie w serwisie ZnanyLekarz</a>
  </div>
 </section>
 <section class="wrap section news" id="aktualnosci">
  <div class="news-heading"><div><p class="overline">Co nowego w FEMMED</p><h2>Aktualności</h2></div><a class="text-link" href="#aktualnosci">Najnowsze wpisy ${icon('next')}</a></div>
  <div class="news-grid">${news.map(([date,title,excerpt,url,image,alt])=>`<article class="news-card"><div class="news-copy"><p class="news-date">${date}</p><h3><a href="${url}" ${ext}>${cleans(title)}</a></h3><p>${cleans(excerpt)}</p><a class="text-link" href="${url}" ${ext}>Czytaj wpis ${icon('next')}</a></div><img class="news-thumb" src="${image}" alt="${cleans(alt)}" loading="lazy" width="120" height="132"></article>`).join('')}</div>
 </section>
 <section class="wrap split section faq" id="pytania">
  <div class="aside"><h2>Przed wizytą</h2>
   <p>Na USG u radiologa zapisz się telefonicznie. Fizjoterapię umówisz przez telefon lub w recepcji.</p><a href="${tel}" class="call">${icon('phone')}55 22 10 025</a>
  </div>
  <div class="answers">
   ${[faq[0],faq[1],{q:'Jak przygotować się do USG u radiologa?',a:'Przygotowanie zależy od rodzaju badania. Na USG piersi zabierz wcześniejsze wyniki USG i mammografii. Przed USG jamy brzusznej sprawdź, jak przygotować się do badania.',url:'szczegoly-uslug.html#usg-radiolog'},...faq.slice(2,10)].map(({q,a,url},i)=>`<details><summary>${q}</summary><p>${a.replace('na ZnanymLekarzu',`<a class="text-link" href="${calendar}" ${ext}>w serwisie ZnanyLekarz</a>`).replace('w cenniku','<a class="text-link" href="#cennik" data-first>w cenniku</a>').replace('55 22 10 025',`<a href="${tel}" class="text-link">55 22 10 025</a>`).replace('696 083 222',`<a href="${cell}" class="text-link">696 083 222</a>`)} ${url?`<a class="text-link" href="${url}" ${ext}>${i===2?'Przygotowanie do USG':'Więcej informacji'}</a>`:''}</p></details>`).join('')}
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
<footer><div class="wrap"><span>© 2026 FEMMED · Elbląg</span><div><a href="#aktualnosci">Aktualności</a><a href="https://www.facebook.com/femmed.elblag" ${ext}>Facebook</a><a href="#start">Wróć na górę</a></div></div></footer>
<dialog id="gallery" aria-label="Galeria gabinetu"><div class="viewer">
 <button type="button" aria-label="Zamknij galerię" class="close">${icon('close')}</button>
 <img alt="">
 <div class="controls"><button type="button" aria-label="Poprzednie zdjęcie" class="prev">${icon('prev')}</button>
 <div aria-live="polite"><p id="caption"></p><span id="count"></span></div><button type="button" aria-label="Następne zdjęcie" class="next">${icon('next')}</button></div>
</div></dialog>
</body>
</html>`;
writeFileSync('dist/index.html',html);
const localServiceTargets={
 '/fizjoterapia-femmed/':'#fizjoterapia',
 '/e-konsultacja-w-dziedzinie-endokrynologii-i-ginekologii/':'#e-konsultacja',
 '/kamila-balcerowicz/':'#konsultacja-pediatryczna',
 '/usg-endometrioza-gleboka/':'#usg-endometrioza',
 '/badania-prenatalne/':'#usg-prenatalne-fmf',
 '/przygotowanie-usg-radiolog/':'#usg-radiolog',
 '/nifty-pro/':'#nifty-pro',
 '/kolposkopia/':'#kolposkopia',
 '/sono-hsg/':'#sono-hsg',
 '/biopsja-endometrium/':'#biopsja-endometrium',
 '/implanon-implant-antykoncepcyjny/':'#implanon',
 '/e-recepta/':'#e-recepta',
 '/milena-kowalewska-dulinska/':'#milena'
};
const rewriteLocalLinks=body=>body.replace(/href=(['"])https?:\/\/femmed\.com\.pl([^'"]*)\1/g,(match,quote,path)=>{
 const pathname=path.split(/[?#]/)[0];
 const target=localServiceTargets[pathname];
 return target?`href=${quote}szczegoly-uslug.html${target}${quote}`:match;
});
const detailBodies=await Promise.all(serviceDetails.map(async item=>{
 if(!item.postId)return item.body;
 try{
  const response=await fetch(`https://femmed.com.pl/wp-json/wp/v2/posts/${item.postId}?_fields=id,content`,{signal:AbortSignal.timeout(5000)});
  if(response.ok){const post=await response.json();if(post.content?.rendered)return rewriteLocalLinks(post.content.rendered);}
 }catch{}
 return item.body;
}));
const detailHtml=`<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><meta name="theme-color" content="#faf6f2"><title>Szczegóły usług – FEMMED</title><link rel="icon" href="assets/znak.png"><link rel="stylesheet" href="assets/fonts.css"><link rel="stylesheet" href="style.css"></head>
<body id="start"><a class="skip" href="#tresc">Przejdź do treści</a><header><div class="wrap top"><a class="brand" href="index.html#start" aria-label="FEMMED – strona główna"><img src="assets/znak.png" width="48" height="52" alt=""><img src="assets/femmed.png" width="126" height="22" alt="FEMMED"></a><nav aria-label="Menu główne"><a href="index.html#uslugi">Cennik</a><a href="index.html#zespol">Zespół</a><a href="index.html#kontakt">Kontakt</a></nav><a class="primary compact" href="${calendar}" ${ext}>${icon('calendar')}Umów wizytę</a></div></header>
<main id="tresc"><section class="detail-hero"><div class="wrap"><p class="overline">FEMMED · ELBLĄG</p><h1>Szczegóły usług</h1><p>Informacje o konsultacjach, badaniach i zabiegach. <a class="text-link" href="index.html#uslugi">Wróć do cennika</a>.</p></div></section><div class="wrap detail-layout"><nav class="detail-index" aria-label="Szczegóły usług">${serviceDetails.map(item=>`<a href="#${item.id}">${cleans(item.title)}</a>`).join('')}</nav><div class="detail-articles">${serviceDetails.map((item,index)=>`<article class="service-detail" id="${item.id}"><p class="overline">${index<6?'Usługi i diagnostyka':'Informacje dla pacjentek'}</p><h2>${cleans(item.title)}</h2><div class="detail-copy">${detailBodies[index]}</div><a class="text-link detail-back" href="index.html#uslugi">Wróć do cennika</a></article>`).join('')}</div></div></main><footer><div class="wrap"><span>© 2026 FEMMED · Elbląg</span><div><a href="index.html#aktualnosci">Aktualności</a><a href="index.html#kontakt">Kontakt</a><a href="#start">Wróć na górę</a></div></div></footer></body></html>`;
writeFileSync('dist/szczegoly-uslug.html',detailHtml);
