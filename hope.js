// Shared by the three websites. Forms and the bot both write to one inbox, which ChurchConnect reads.
const HOPE=(()=>{
 const KEY='hope-inbox-1',C=CHURCH,esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const mem=()=>{try{const t=window.parent;return t.__hopeInbox||(t.__hopeInbox=[])}catch{return window.__hopeInbox||(window.__hopeInbox=[])}};
 const list=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v:[]}catch{return mem()}};
 const put=l=>{try{localStorage.setItem(KEY,JSON.stringify(l))}catch{const m=mem();m.length=0;m.push(...l)}};
 const add=x=>{const l=list();l.unshift({id:'w'+Date.now()+Math.floor(Math.random()*99),done:false,...x});put(l.slice(0,200))};
 const go=p=>{try{if(parent!==window&&parent.hopeShow)return parent.hopeShow(p)}catch{return parent.postMessage({hopeGo:p},'*')}location.href=p+'.html'};
 // The store basket. It stays in this browser until the order is placed.
 const BK='hope-basket-1',tmp=()=>{try{return parent.__hopeBasket||(parent.__hopeBasket=[])}catch{return window.__hopeBasket||(window.__hopeBasket=[])}};
 const basket=()=>{let v;try{v=JSON.parse(localStorage.getItem(BK)||'[]')}catch{v=tmp().slice()}return (Array.isArray(v)?v:[]).filter(l=>l&&l.q>0&&C.store.some(p=>p.id==l.id))};
 const setBasket=b=>{try{localStorage.setItem(BK,JSON.stringify(b))}catch{const m=tmp();m.length=0;m.push(...b)}};
 const badge=()=>{const n=basket().reduce((t,l)=>t+l.q,0);document.querySelectorAll('[data-basket]').forEach(e=>{e.hidden=!n;e.textContent='Basket, '+n})};
 return {list,put,add,go,esc,KEY,basket,setBasket,badge};
})();
// Inner pages follow the home page the visitor came from: Sunrise, or the formal look.
{const p=location.pathname.split('/').pop().replace('.html','');try{if(['sunrise','window','cloth','formal'].includes(p))sessionStorage.setItem('hope-look',p);const l=sessionStorage.getItem('hope-look'),inner=document.querySelector('link[href="site.css"]');
 if(inner&&l&&l!='sunrise'){document.querySelector('.logo').href=l+'.html';if(l=='formal'){document.documentElement.classList.add('formal');const f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Marcellus&family=Mulish:wght@400..800&display=swap';document.head.append(f)}}}catch{}}
if(document.body?.dataset.site!==undefined){(()=>{
 const C=CHURCH,{esc}=HOPE,$=(s,r=document)=>r.querySelector(s);
 const SUN=['17 January','24 January','31 January'],inp=(n,l,x='')=>`<label>${l}<input name="${n}" ${x}></label>`,sel=(n,l,a)=>`<label>${l}<select name="${n}">${a.map(x=>`<option>${x}</option>`).join('')}</select></label>`,rad=(n,l,a)=>`<fieldset><legend>${l}</legend><div class="hp-opts">${a.map((x,i)=>`<label><input type="radio" name="${n}" value="${x}" ${i?'':'checked'}>${x}</label>`).join('')}</div></fieldset>`,ok='<label class="hp-check"><input type="checkbox" name="ok"><span>The church may keep these details to contact me</span></label>';
 const FORMS={
  visit:['Plan your visit','Tell us you are coming and someone will meet you at the door.',inp('name','Your name','autocomplete="off"')+inp('phone','Cellphone number','inputmode="tel" autocomplete="off"')+sel('when','Which Sunday?',SUN)+sel('text','Who is coming?',['Just me','Two of us','A family with children','A bigger group'])+ok,'Tell the church I am coming'],
  prayer:['Ask for prayer','You do not have to give your name.','<label>What would you like prayer for?<textarea name="text" rows="4"></textarea></label>'+rad('who','Who may read it?',['Only the pastor','Prayer team'])+inp('name','Your name (optional)','autocomplete="off"'),'Send my prayer request'],
  give:['Give','This is a demo, so no money moves. The real site hands over to the church’s payment provider here.',rad('fund','What is it for?',['Tithe','Offering','Building fund','Missions'])+inp('amount','Amount in rand','inputmode="decimal" autocomplete="off"')+inp('name','Your name','autocomplete="off"')+inp('phone','Cellphone number, so it shows in your giving history','inputmode="tel" placeholder="082 000 0110" autocomplete="off"'),'Give (demo, no payment)'],
  event:['I will be there','It helps the kitchen and the ushers to know.',sel('when','Which event?',C.events.filter(e=>!e.buy).map(e=>e.n+', '+SITE.date(e.d)))+inp('name','Your name','autocomplete="off"')+inp('phone','Cellphone number','inputmode="tel" autocomplete="off"')+sel('text','How many of you?',['1 person','2 people','3 people','4 people','5 or more']),'Count me in'],
  contact:['Write to us','Someone from the office will call you back.',inp('name','Your name','autocomplete="off"')+inp('phone','Cellphone number','inputmode="tel" autocomplete="off"')+'<label>Your message<textarea name="text" rows="4"></textarea></label>'+ok,'Send my message'],
  care:['Ask for prayer with anointing, or a visit','Two people will come, or the elders will pray with you at church. Please keep seeing your doctor as well.',inp('name','Who needs it?','autocomplete="off"')+inp('phone','Cellphone number','inputmode="tel" autocomplete="off"')+rad('who','What would help?',['Anointing and prayer at church','A visit at home','A visit in hospital'])+'<label>Anything we should know? (optional)<textarea name="text" rows="3"></textarea></label>'+ok,'Ask the elders'],
  serve:['Serve with us','Tell us what you enjoy. A leader will call you.',inp('name','Your name','autocomplete="off"')+inp('phone','Cellphone number','inputmode="tel" autocomplete="off"')+sel('text','Where would you like to help?',[...C.depts.map(d=>d.n),'Choirs and praise','Ushers','Prayer team','Sound and media','I am not sure yet'])+ok,'Offer to help']};
 const d=document.createElement('dialog');d.className='hp-dialog';d.setAttribute('aria-labelledby','hp-t');document.body.append(d);let kind,from;
 const open=(k,v)=>{if(!FORMS[k])return;kind=k;from=document.activeElement;const f=FORMS[k];d.innerHTML=`<form novalidate><h2 id="hp-t">${f[0]}</h2><p style="margin:0">${f[1]}</p>${f[2]}<p class="hp-err" role="alert"></p><div class="hp-row"><button class="hp-btn">${f[3]}</button><button type="button" class="hp-btn alt" data-x>Close</button></div><p class="hp-note">Please use made-up details in this demo.</p></form>`;if(v){const o=$('[name=when]',d);if(o)o.value=v}d.showModal();$('input,textarea,select',d).focus()};
 const done={visit:'We will look out for you.',prayer:'Your request has been received.',give:'Thank you. It is now in the church’s giving records.',serve:'Thank you for offering.',event:'We are looking forward to seeing you.',contact:'Your message has reached the office.',care:'The elders will phone you.'};
 d.addEventListener('submit',e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),err=t=>$('.hp-err',d).textContent=t,n=(v.name||'').trim(),ph=(v.phone||'').replace(/\D/g,'');
  if(kind=='prayer'){if(!v.text.trim())return err('Write a few words first.')}else{if(!n)return err('Enter your name.');if(ph.length<9)return err('Enter the full cellphone number.')}
  if(kind=='contact'&&!v.text.trim())return err('Write a few words first.');
  if(['visit','serve','contact','care'].includes(kind)&&!v.ok)return err('Tick the box so the church may contact you.');
  let a;if(kind=='give'){a=Math.round(Number(String(v.amount).replace(/[R\s,]/gi,''))*100)/100;if(!(a>0&&a<1e7))return err('Enter an amount, for example 200.')}
  HOPE.add({type:kind,name:n,phone:(v.phone||'').trim(),text:(v.text||'').trim().slice(0,600),when:v.when||'',who:v.who||'',fund:v.fund||'',amount:a||0,via:'Website form'});
  d.innerHTML=`<div class="hp-done"><h2 id="hp-t" tabindex="-1">${n?'Thank you, '+esc(n.split(' ')[0]):'Thank you'}</h2><p>${done[kind]}</p><p>For the demo, you can now see it arrive on the secretary’s side.</p><div class="hp-row"><button class="hp-btn" data-go="crm">Open ChurchConnect</button><button class="hp-btn alt" data-x>Back to the website</button></div></div>`;$('#hp-t',d).focus()});
 d.addEventListener('close',()=>from?.focus?.());
 HOPE.form=open;
 document.addEventListener('click',e=>{const t=e.target.closest('[data-form],[data-go],[data-x],[data-chat],[data-menu]');if(!t)return;if(t.dataset.x!==undefined)return d.close();if(t.dataset.form){e.preventDefault();return open(t.dataset.form,t.dataset.v)}if(t.dataset.go){e.preventDefault();if(d.open)d.close();return HOPE.go(t.dataset.go)}if(t.dataset.chat!==undefined)return HOPE.chat?.(t.dataset.chat);if(t.dataset.menu!==undefined){const o=document.body.classList.toggle('menu');t.setAttribute('aria-expanded',o)}});
 document.addEventListener('click',e=>{if(e.target.closest('nav a')){document.body.classList.remove('menu');$('[data-menu]')?.setAttribute('aria-expanded','false')}});
 // Page parts filled from church.js, so facts live in one place.
 document.querySelectorAll('[data-c]').forEach(e=>e.textContent=e.dataset.c.split('.').reduce((o,k)=>o[k],C));
 document.querySelectorAll('[data-events]').forEach(e=>e.innerHTML=C.events.slice(0,5).map(x=>`<li><b>${SITE.date(x.d)}</b><span>${esc(x.n)}<small>${esc(x.t)}, ${esc(x.w)}</small></span></li>`).join(''));
 HOPE.badge();
})()}
