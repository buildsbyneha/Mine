const $=s=>document.querySelector(s), app=$('#app');
const next=(i,t)=>`<a class="btn" href="#${i}">${t}</a>`;
const note=(t,label,cls='chip')=>`<button class="${cls}" data-note="${t.replace(/"/g,'&quot;')}">${label}</button>`;
const flips=a=>a.map((t,i)=>`<button class="flip"><span>${['🌹','✦','🦋','☾','♡','✿'][i%6]}<small>Open</small></span><span>${t}</span></button>`).join('');
const paper=(a,sign)=>`<article class="paper">${a.map(p=>`<p>${p}</p>`).join('')}${sign?`<p class="sign">${sign}</p>`:''}</article>`;
const P=[
()=>`<h1>Hiii DUDU
... ❤️</h1><p>I have something to tell you. Something that comes straight from my heart.</p>
<div class="env"><div class="flap"></div><div class="inside">Before you decide anything, I just want you to know that these words are coming from the most honest part of my heart. <br> The song which is i dedicate to you.</div><button class="btn" id="open">Open This, Please</button></div>
<div class="after">${next(1,'Take This Little Journey With Me →')}</div>`,
()=>`<h1>I’m Sorry. More Than Words Can Ever Explain.</h1>${paper(['Dear '+C.his+',',...C.apology],C.her)}`,
()=>`<h1>If I Could Relive A Thousand Moments, I’d Still Choose Our Little Moments.</h1>

<video src="love-story/images/vid-new.mp4" controls playsinline preload="metadata" style="display:block;width:100%;height:1080px;object-fit:contain;background:#000;border:8px solid #fffaf7"></video><ol class="line">${C.memories.map((m,i)=>`<li><figure style="--r:${i%2?2:-2}deg"><div class="photo">Add ${m[2]}<img src="${m[2]}" alt="" onerror="this.remove()"></div></figure><div><h2>${m[0]}</h2><p>${m[1]}</p></div></li>`).join('')}</ol>`,
()=>`<h1>Things I Never Want You To Forget</h1><div class="grid">${flips(C.cards)}</div>`,
()=>`<h1>I Don’t Just Want To Say I’ve Changed. I Want My Actions To Show It.</h1>
<div class="steps">${C.changes.map(c=>`<section><h2>${c[0]}</h2><p>${c[1]}</p></section>`).join('')}</div>
<h2>Promises I Want To Keep</h2><div class="grid">${C.promises.map(p=>`<div class="card">${p}</div>`).join('')}</div>
<p><em>Real change takes time and steady effort. I don’t expect you to take my word for it.</em></p>`,
()=>`<h1>100 Little Reasons I Love You</h1><p>Tap any number.</p><div class="nums">${Array.from({length:100},(_,i)=>note(`${i+1}. Because ${(C.reasons[i]||'[write reason '+(i+1)+']').replace(/^./,c=>c.toLowerCase())}`,i+1,'num')).join('')}</div>`,
()=>`<h1>If You Could See Yourself Through My Eyes</h1><blockquote>Maybe I haven’t always made you feel this way, but I hope you never doubt that you are someone incredibly special.</blockquote>
<div class="grid">${C.eyes.map(e=>`<div class="card"><h2>${e[0]}</h2><p>${e[1]}</p></div>`).join('')}</div>`,
()=>`<h1>If I Could Tell You Just One Thing...</h1>${paper(['My '+C.his+',',...C.letter],'Always, '+C.her)}${note(C.secretLetter,'✉ One more envelope','btn')}`,
()=>`<div class="moon"></div><h1>I Know I Can’t Change Our Past... But Can I Still Hope For A Beautiful Tomorrow With You?</h1><div class="heart">♥</div>
<p>I am not asking you to forget the things that hurt you. I am not asking you to trust my words immediately.</p>
<p>I just want the opportunity to show you, through my actions, that I can learn, grow and love you better.</p>
<p>I don’t want a perfect relationship. I want an honest one. One where we listen, understand, respect and choose each other with care.</p>
<p>If your heart ever finds little spacefor another beginning, I would love to write a better chapter with you.</p>
<p>I know i have so many flaws but I am willing to work on them for you.</p>
<p>So, with all the love in my heart...DUDU kya firse tum mujhe apni bubu banana chahoge...tumhari bubu ne seh li saza ab kya tum use khush krna chahogeee...</p><h2>Will you let me love you again, the right way this time?</h2>
<div><button class="btn choice" data-c="talk">❤️ I’d Like To Talk</button> <button class="btn choice" data-c="time">🤍 I Need Some Time. (Few days only)</button></div>
<div id="answer" aria-live="polite"></div><p>Touch a star 🌹</p><div class="stars">${C.stars.map((s,i)=>note(s,'✦','star')).join('')}</div>`,
()=>`<div class="heart">♥</div><h1>Thank you for taking the time to read my heart.</h1>${next(0,'Read it again')}`
];
function render(){
 let n=Math.min(Math.max(parseInt(location.hash.slice(1))||0,0),9);
 document.body.className='p'+n;
 app.innerHTML=P[n]()+(n>0&&n<9?`<div class="pager">${next(n-1,'← Back')}${next(n+1,'Next chapter →')}</div><p id="end">${C.bottom}</p>`:'');
 $('#bar i').style.width=(n/9*100)+'%';
 $('#menu').innerHTML=C.titles.map((t,i)=>`<a href="#${i}" ${i==n?'aria-current="page"':''}>${t}</a>`).join('');
 $('#menu').hidden=true;$('#menuBtn').setAttribute('aria-expanded',false);scrollTo(0,0);
 const e=$('#end'); if(e)new IntersectionObserver(([x])=>x.isIntersecting&&e.classList.add('show')).observe(e);
}
addEventListener('hashchange',render);
document.addEventListener('click',e=>{
 const b=e.target.closest('button'); if(!b)return;
 if(b.id=='open'){$('.env').classList.add('opened');$('.after').classList.add('show')}
 if(b.classList.contains('flip'))b.classList.toggle('on');
 if(b.dataset.note)pop(b.dataset.note);
 if(b.id=='secret')pop(C.hidden);
 if(b.closest('#pop'))$('#pop').close();
 if(b.id=='menuBtn'){const m=$('#menu');m.hidden=!m.hidden;b.setAttribute('aria-expanded',!m.hidden)}
 if(b.dataset.c){const t=b.dataset.c=='talk',msg=t?'I’d like to talk.':'I need some time.';
  $('#answer').innerHTML=`<p class="card">${C[b.dataset.c]}</p>`+(C.whatsapp?`<a class="btn" target="_blank" href="https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}">Send “${msg}” on WhatsApp</a>`:'<p>If you want me to know, send me a message whenever you’re ready.</p>')+' '+next(9,'Finish')}
 if(b.id=='music')toggle(b);
});
function pop(t){$('#pop p').textContent=t;$('#pop').showModal()}
let audio=new Audio(C.music),ctx,timer,on=false;audio.loop=true;
function chime(){let i=0;ctx=ctx||new AudioContext();ctx.resume();
 const f=[261.6,329.6,392,493.9,440,349.2,392,329.6];
 timer=setInterval(()=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.frequency.value=f[i++%8];g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+1.8);o.connect(g).connect(ctx.destination);o.start();o.stop(t+1.8)},650)}
function toggle(b){on=!on;b.textContent=on?'❚❚ Pause music':'♪ Play music';b.setAttribute('aria-pressed',on);
 if(on)audio.play().catch(()=>{if(on){clearInterval(timer);chime()}});else{audio.pause();clearInterval(timer)}}
let g=0;setInterval(()=>{const a=document.querySelectorAll('.gallery img');if(a.length){g=(g+1)%a.length;a.forEach((x,i)=>x.style.opacity=i==g?1:0)}},3500);
for(let i=0;i<22;i++){const s=document.createElement('i');s.textContent=['♥','✦','❀','·'][i%4];s.style.cssText=`left:${Math.random()*100}%;animation-duration:${12+Math.random()*16}s;animation-delay:-${Math.random()*20}s;font-size:${9+Math.random()*12}px`;$('#sky').append(s)}
render();



