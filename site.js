{
const T='To be added';
// Drawn stand-ins, used only until real photos exist.
const hands=()=>{let s='';const c=['#ff9bd2','#c3b1ff','#8fb0ff','#7fe3d4','#ffe08a'];
 for(let i=0;i<15;i++){let d='';for(let x=0;x<=800;x+=16){const a=(150-i*8)*Math.sin(Math.PI*x/800)**2;d+=(x?'L':'M')+x+' '+(250+a*Math.sin(x/62+i*.33)).toFixed(1)}
 s+=`<path d="${d}" fill="none" stroke="${c[i%5]}" stroke-width="${i%5==0?4:2}" opacity="${1-i*.045}"/>`}
 return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Drawing of coloured sound waves"><rect width="800" height="500" fill="#0b0a14"/>${s}</svg>`};
const monster=()=>`<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Drawing of a friendly round monster waving"><rect width="800" height="500" fill="#2b1650"/><circle cx="400" cy="300" r="290" fill="#3a2069"/>
<path d="M215 380C150 350 130 290 150 235" stroke="#ff8cc6" stroke-width="46" stroke-linecap="round" fill="none"/><path d="M585 390c45 5 70 40 68 85" stroke="#d968a3" stroke-width="46" stroke-linecap="round" fill="none"/>
<path d="M300 130C280 90 285 60 305 40c12 30 30 50 55 66zM500 130c20-40 15-70-5-90-12 30-30 50-55 66z" fill="#ffe08a"/>
<path d="M200 520V300C200 180 290 95 400 95s200 85 200 205v220z" fill="#ff8cc6"/><path d="M600 520V300C600 190 525 108 430 97c80 40 110 120 110 210v213z" fill="#d968a3"/>
<circle cx="345" cy="245" r="50" fill="#fff"/><circle cx="460" cy="245" r="50" fill="#fff"/><circle cx="355" cy="252" r="23" fill="#1a0d33"/><circle cx="450" cy="252" r="23" fill="#1a0d33"/><circle cx="363" cy="243" r="7" fill="#fff"/><circle cx="458" cy="243" r="7" fill="#fff"/>
<path d="M315 335h175c-8 60-45 85-88 85s-80-28-87-85z" fill="#1a0d33"/><path d="M345 335h30l-15 26zM430 335h30l-15 26z" fill="#fff"/></svg>`;

const works=[
{id:'fields-of-hope',t:'Fields of Hope',type:'Interactive light installation',cat:'light',year:'2025–26',at:'',img:'hope-1',alt:'Paper dandelion lights glowing purple, teal, red and yellow against a dark ceiling',
 lead:'Eighteen glowing dandelions that wake up when people walk underneath. The more people there are, the brighter it gets.',
 text:['We wanted to make hope something you could stand under. So we hung eighteen dandelions from the ceiling and taught each one to notice who is nearby. One person gets a soft, steady pulse. A crowd gets a field in full colour.','It was built by hand, from the first sketch to the last wire, then tuned in the room until it felt less like a machine and more like something alive.','The placard beside it ends with a question: what becomes possible when we recognize the impact of simply showing up?'],
 facts:[['Shown at',T],['Scale','18 dandelions, hung from a mesh ceiling'],['How it responds','Distance sensors notice people and drive the colour of the lights'],['Space and power needed',T],['Concept, design and build','Abhijith Giridhar']],
 shots:[['hope-2','The full field, seen from below'],['hope-3','Visitors gathering underneath'],['hope-4','The placard']]},
{id:'living-traditions',t:'Living Traditions',type:'Walk-in photobooth',cat:'booth',year:'2025–26',at:'Thaala Utsav',img:'trad-1',alt:'Visitors queueing beside a deep red booth printed with a gold mandala',
 lead:'A photobooth dressed as a ritual. Answer a few playful questions, find your dance form, and leave with a portrait of yourself in its mask.',
 text:['We wanted people to meet these dance forms the way you meet a new friend: by finding out you have something in common. The booth matches each visitor with The Spirit, The Duty, The Hero or The Guardian, and a mascot comes out to say hello.','Inside there is a large screen with a camera on top, soft light, and a printer that counts down while your portrait slides out. Two easels outside explain everything before you step in.','The best part was the queue. It formed by itself, and the people in it started explaining the game to each other.'],
 facts:[['Shown at','Thaala Utsav, “Find Your Dance” exhibit'],['What visitors take home','A printed portrait'],['What it includes','Booth, velvet curtains, screen, camera, lighting, printer and two easels'],['Space and power needed',T],['Design and build','Overnight Studios']],
 shots:[['trad-2','Inside the booth'],['trad-3','A visitor taking the quiz'],['trad-4','Meeting Somana Kunitha'],['trad-5','The printed keepsake'],['trad-6','Instructions outside the booth'],['trad-7','The queue that formed by itself']]},
{id:'where-in-goa',t:'Where in Goa?',type:'Walk-in visual mystery',cat:'play',year:'2026',at:'Serendipity Arts Festival, Goa',img:'goa-1',ink:1,alt:'Line drawing of children, a palm tree and a magnifying glass around the words Where in Goa',
 lead:'A mystery you walk into. The walls, the floor and the drawings are all clues, and a case takes five to ten minutes to crack.',
 text:['Think of a hidden-picture book, except the whole room is the page. Pick a case, hunt for clues that connect across the space, and solve it.','A festival crowd will not wait for a scheduled session. So we wrote ourselves a brief: a child should be able to walk up, get the idea fast, finish something that matters in a few minutes, and leave. Then the room resets for the next detective.','Each case is set somewhere real. The Vanishing Bebinca happens in Fontainhas, Panjim. The Missing Songbook has a guitarist, a beach shack in Anjuna and a songbook that has wandered off.'],
 facts:[['Shown at','Serendipity Arts Festival, Goa, Children’s Programme'],['Ages','6 and up'],['Time per visitor','5 to 10 minutes, no booking'],['Space needed',T],['Design','Overnight Studios with Games for Ed']],
 shots:[['goa-2','Two of the case files']],note:'Photos of the finished build will join the drawings here.'},
{id:'attada-angala',t:'Attada Angala',type:'Curated play corner',cat:'play',year:'2026',at:'BLR Hubba, Bengaluru',img:'play-1',alt:'Hands around a wooden table laid with cards and animal pieces from the game GAEA',cap:'GAEA during a playtest. Photos from the festival to be added.',
 lead:'Not one game but a table of them. Children walked up, picked what looked fun and started playing, with their grown-ups crowding round.',
 text:['Attada Angala (ಆಟದ ಅಂಗಳ) was part of the Makkala Hubba line-up at BLR Hubba 2026.','Visitors could build an ecosystem, road-trip across India, run a dosa counter, plan a metro line or stage a play, all within a few steps of each other.','On the table: GAEA, Prayana, 99 Variety, Mundina Nildhana and Shared Stories.'],
 facts:[['Shown at','BLR Hubba 2026, Makkala Hubba'],['Ages','6 and up'],['What it includes','Five original tabletop games'],['Space needed',T],['Curation and games','Overnight Studios']],
 shots:[['play-2','The board from Prayana'],['play-3','Characters from Shared Stories']]},
{id:'playbook-orchestra',t:'Playbook Orchestra',type:'Gesture music installation',cat:'light',year:'2025–26',at:'Playbook 2026',svg:hands,cap:'Illustration. Video and photos to be added.',
 lead:'Wave your hands and make music. There is no instrument to learn and nothing to touch.',
 text:['A camera follows your hands and turns where they are, and how they move, into pitch. Move to play octaves, shift your hands to bend the note.','People work it out within a few seconds, mostly by flapping at it, and then start trying to play an actual tune.'],
 facts:[['Shown at','Playbook 2026'],['How it responds','A camera tracks hand movement and turns it into sound'],['Contact','Touch-free'],['Space and power needed',T],['Made by','Abhijith Giridhar']],shots:[]},
{id:'monster-buddies',t:'Monster Buddies',type:'Quiz photobooth',cat:'booth',year:'2025–26',at:'',svg:monster,cap:'Illustration. Photos to be added.',
 lead:'A photobooth where a quiz matches you with a friendly monster, then prints the two of you together.',
 text:['Answer a few silly questions and the booth works out which monster is yours. These are the friendly kind, not the ones under the bed.','It runs on the same quiz-and-print system as Living Traditions, with monsters where the dance forms were. Building it once meant we could dress it up for a completely different crowd.'],
 facts:[['Shown at',T],['What visitors take home','A printed portrait'],['Space and power needed',T],['Design and build','Overnight Studios']],shots:[]}];

const $=i=>document.getElementById(i);
const pic=(w,s='')=>w.svg?w.svg():`<img src="img/${w.img}${s}.webp" alt="${w.alt}"${w.ink?' class="ink"':''}>`;
const val=v=>v===T?`<span class="todo">${T}</span>`:v;

// Artwork grid (home)
const draw=c=>{$('grid').innerHTML=works.filter(w=>c==='all'||w.cat===c).map(w=>`<a class="card" href="#${w.id}"><div class="pic">${pic(w,'-s')}</div><h2>${w.t}</h2><p>${w.type}, <span class="yr">${w.year}</span></p>${w.at?`<p>${w.at}</p>`:''}</a>`).join('');
 document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c))};
document.querySelector('.filters').addEventListener('click',e=>{const b=e.target.closest('button');if(b)draw(b.dataset.c)});
draw('all');

// Logos on the home page. To add one: put the file in img/logos and add a line here.
// [file, name, width in pixels, 'white' to turn a dark logo white]
$('logos').innerHTML=[
['serendipity.png','Serendipity Arts Festival',150,'white'],
['blr-hubba.svg','BLR Hubba',230,'white'],
['pcpa.png','Prestige Centre for Performing Arts',230,''],
['bic.png','Bangalore International Centre',217,'white']
].map(([f,n,w,c])=>`<li><img src="img/logos/${f}" alt="${n}" width="${w}" class="${c}"></li>`).join('');

// Exhibitions
$('shows').innerHTML=[
['where-in-goa','Serendipity Arts Festival','Children’s Programme, Goa','2026'],
['attada-angala','BLR Hubba','Makkala Hubba, Freedom Park, Bengaluru','January 2026'],
['playbook-orchestra','Playbook 2026','','2026'],
['living-traditions','Thaala Utsav','“Find Your Dance” exhibit','2025–26']
].map(([id,v,p,d])=>{const w=works.find(w=>w.id===id);return `<a class="show" href="#${id}"><div class="pic">${pic(w,'-s')}</div><div><h2>${v}</h2><p>${w.t}</p>${p?`<p>${p}</p>`:''}</div><p class="when">${d}</p></a>`}).join('');

// Project pages
const project=w=>{const i=works.indexOf(w),n=works.length,p=works[(i+n-1)%n],q=works[(i+1)%n];
$('project').innerHTML=`<div class="wrap"><a class="back" href="#artworks">← All artworks</a><h1 tabindex="-1">${w.t}</h1><p class="lead">${w.lead}</p>
<figure class="hero">${pic(w)}${w.cap?`<figcaption>${w.cap}</figcaption>`:''}</figure>
<div class="two"><div><h2>About the work</h2>${w.text.map(t=>`<p>${t}</p>`).join('')}${w.note?`<p class="note">${w.note}</p>`:''}</div>
<div><dl>${[['Type',w.type],['Year',w.year],...w.facts].map(([a,b])=>`<div><dt>${a}</dt><dd>${val(b)}</dd></div>`).join('')}</dl><a class="btn" href="#contact" data-work="${w.t}">Bring this to your space</a></div></div>
${w.shots.length?`<div class="shots${w.shots.length<3?' wide':''}">${w.shots.map(([f,c])=>`<figure><img src="img/${f}.webp" alt="${c}" loading="lazy"><figcaption>${c}</figcaption></figure>`).join('')}</div>`:''}
<div class="pager"><a href="#${p.id}">← ${p.t}</a><a href="#${q.id}">${q.t} →</a></div></div>`};

// Navigation: every page has its own link
const names={artworks:'Interactive installations',exhibitions:'Exhibitions',curators:'For curators',about:'About',contact:'Contact'};
const go=first=>{const h=location.hash.slice(1),w=works.find(w=>w.id===h),v=w?'project':names[h]?h:'artworks';
 if(h==='main')return;
 if(w)project(w);
 document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v||e.id===v));
 document.querySelectorAll('nav a').forEach(a=>{a.getAttribute('href')==='#'+(w?'artworks':v)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 document.title=(w?w.t:names[v])+' | Overnight Studios';
 if(first!==true){scrollTo(0,0);document.querySelector('.view.on h1')?.focus({preventScroll:true})}};
addEventListener('hashchange',go);
document.addEventListener('click',e=>{const a=e.target.closest('[data-work]');if(a)$('f-work').value=a.dataset.work});
$('f-work').insertAdjacentHTML('beforeend',works.map(w=>`<option>${w.t}</option>`).join(''));
go(true);

// Enquiry: prepares an email, sends nothing itself
$('enquiry').addEventListener('submit',e=>{e.preventDefault();const g=i=>$(i).value.trim();
 const body=[['Name',g('f-name')],['Organisation',g('f-org')],['Email',g('f-email')],['Interested in',g('f-work')],['Venue and dates',g('f-when')]].filter(x=>x[1]).map(x=>x.join(': ')).join('\n')+'\n\n'+g('f-msg');
 $('msg').textContent=body;$('send').href='mailto:hello@overnight.studio?subject='+encodeURIComponent('Installation enquiry: '+(g('f-org')||g('f-name')))+'&body='+encodeURIComponent(body);
 $('ready').hidden=false;$('ready').focus()});
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('msg').textContent);$('copy').textContent='Copied'}catch{$('copy').textContent='Select the text above to copy it'}});
}
