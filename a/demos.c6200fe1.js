'use strict';
const $=s=>document.querySelector(s);
const icons={
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
 play:'<path d="M6 4.8a1.2 1.2 0 0 1 1.85-1l12 7.2a1.18 1.18 0 0 1 0 2l-12 7.2a1.2 1.2 0 0 1-1.85-1Z" fill="currentColor" stroke-width="1.2"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 car:'<path d="m4 10 2-5h12l2 5m-16 0h16q2 0 2 3v5H2v-5q0-3 2-3Zm0 8v2h2v-2m12 0v2h2v-2M5.5 14h2m9 0h2"/>',
 plane:'<path d="M21 3c-1.2-1.2-3.5-.1-4.5.9L12 8.4l-8-2-2 2 6.5 3.6-3.4 4-2.4-.3L1.5 17 5 19l2 3.5 1.3-1.2L8 19l4-3.4 3.6 6.5 2-2-2-8 4.5-4.5c1-1 2.1-3.4.9-4.6Z"/>',
 hat:'<path d="M3 16v-2a9 9 0 0 1 6-8m6 0a9 9 0 0 1 6 8v2M1.5 16h21v3.5h-21zM10 11 9 4h6l-1 7"/>',
 chev:'<path d="m6 9 6 6 6-6"/>',
 reset:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12m9-5-9 5-9-5"/>',
 moto:'<circle cx="5" cy="16.5" r="3.5"/><circle cx="19" cy="16.5" r="3.5"/><path d="M5 16.5 9 10h6l4 6.5M9 10 7 8H4m11 2-1.5-4H17m-8 10h5l2-6"/>',
 truck:'<path d="m2 13 3-1 4-5h7l5 5 1 4h-3M2 13v3h2m5 0h6"/><circle cx="6.5" cy="16.5" r="2.6"/><circle cx="17" cy="16.5" r="2.6"/>',
 turbo:'<path d="M21 4h-9a8 8 0 1 0 8 8V9h1z"/><circle cx="12" cy="12" r="3"/>',
 bolt:'<path d="m12 2.5 8 4.7v9.6l-8 4.7-8-4.7V7.2z"/><circle cx="12" cy="12" r="3.4"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>',
 cursor:'<path d="m10 10 4 12 2.3-5.7L22 14zM3 3l3 3m4-5v4M1 10h4m-2 7 3-3m8-8 3-3"/>',
 map:'<circle cx="5" cy="5" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M7.5 5H17a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h9.5"/>',
 tool:'<path d="M19 3a6 6 0 0 0-8 7L3 18a2.2 2.2 0 1 0 3 3l8-8a6 6 0 0 0 7-8l-4 4-2-2z"/>',
 check:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m7.5 12 3 3 6-6"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
 phone:'<rect x="5" y="1.7" width="14" height="20.6" rx="3"/><path d="M10 18.5h4"/>',
 screen:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-5 0h10"/>',
 box:'<path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12m9-5-9 5-9-5m4.5-2.5 9 5"/>',
 mail:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m2 6 10 7 10-7"/>',
 file:'<path d="M5 2h10l5 5v15H5zm9 0v6h6M9 12h7m-7 4h6"/>',
 time:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
 done:'<path d="M5 12.5 10 17 20 7"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>'
};

function icon(name){return '<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round">'+icons[name]+'</svg>'}
document.querySelectorAll('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i));
const cases=[
 {title:'Auto repair',symbol:'car',problem:'A repair is waiting on a phone call.',situation:'The car is on the lift. The customer is in a meeting. I’d let them choose repairs from their phone and send that decision straight to the shop. Try it as the customer.',impact:'I’d track the time from estimate to decision and the number of calls per job.'},
 {title:'Aviation',symbol:'plane',problem:'Two records. Two serial numbers.',situation:'A shop is planning an avionics upgrade. The equipment list and the work order disagree. I’d flag the mismatch before it spreads to the quote and parts request. Try reviewing the records.',impact:'I’d count how often staff retype equipment details and how many corrections reach a quote.'},
 {title:'Construction',symbol:'hat',problem:'The job changed. The quote didn’t.',situation:'A customer wants a longer drain trench while the excavator is on site. I’d show the added cost up front and keep the crew on the original plan until the customer decides. Try a change order.',impact:'I’d compare approved changes with the final invoice to find work that went unbilled.'}
];
const transfers=[
 ['At a restaurant','A banquet grows from 40 guests to 52. I’d let the host confirm the new count once and update the kitchen prep list, seating plan, and draft bill together.'],
 ['In an accounting office','The quantity on a supplier invoice doesn’t match the delivery slip. I’d put the two entries side by side and hold the invoice for review before payment.'],
 ['At a design studio','A client asks for another round of changes. I’d show the fee and new delivery date together, then update the schedule and billing draft once the client agrees.']
];
const cash=n=>'$'+n.toLocaleString('en-US');
let current=0;
const defaults=[()=>({choices:[true,false],saved:false}),()=>({open:false,choice:'',saved:false}),()=>({length:20,phase:'draft'})];
const state=defaults.map(f=>f());
const station=$('#station');
function line(ic,name,value){return '<div class="line"><span class="stamp">'+icon(ic)+'</span><div><b>'+name+'</b><span>'+value+'</span></div></div>'}
function head(ic,name,meta){return '<div class="panelhead">'+icon(ic)+'<strong>'+name+'</strong><small>'+meta+'</small></div>'}
function card(ic,name,meta,body,cls=''){return '<article class="panel '+cls+'">'+head(ic,name,meta)+'<div class="inside">'+body+'</div></article>'}
function out(name,number,status,active,lines){return card('screen',name,number,'<div class="status"><span class="badge '+(active?'good':'')+'">'+icon(active?'done':'time')+status+'</span></div>'+lines,'result')}
function action(id,txt,style='primary',off=false){return '<button type="button" class="button '+style+'" data-do="'+id+'" '+(off?'disabled':'')+'>'+txt+'</button>'}
function sum(name,amount){return '<div class="sum"><span>'+name+'</span><strong>'+cash(amount)+'</strong></div>'}
function note(s){return '<div class="note">'+s+'</div>'}
function receipt(title,copy,button){return '<div class="receipt"><div class="seal">'+icon('done')+'</div><h3>'+title+'</h3><p>'+copy+'</p>'+button+'</div>'}
const services=[['Front brake service','Pads and rotors, including labor',425,'Front pads and two rotors','brake service'],['Cabin air filter','Filter and installation',48,'Cabin air filter','filter change']];
function auto(){
 const s=state[0], chose=services.filter((_,i)=>s.choices[i]),later=services.filter((_,i)=>!s.choices[i]),total=chose.reduce((sum,v)=>sum+v[2],0);
 const show=chose.length>0;
 let body;
 if(!s.saved){
  body='<h3>Choose your repairs</h3>'+note('Select the work you want done today.')+services.map((a,i)=>'<label class="choice"><input type="checkbox" data-repair="'+i+'" '+(s.choices[i]?'checked':'')+'><span><b>'+a[0]+'</b><small>'+a[1]+'</small></span><b>'+cash(a[2])+'</b></label>').join('')+sum('Your total',total)+action('approve',show?'Approve '+cash(total):'Defer both repairs');
 }else{
  body=receipt(show?cash(total)+' approved':'Both repairs deferred',show?'Your decision is on the shop’s work order. '+(later.length?'The deferred item stays off today’s bill.':'Both items are on today’s work order.'):'The shop can see your decision. No work has been authorized.',action('edit','Change decision','plain'));
 }
 const job=s.saved?(show?chose.map(a=>a[0]).join(' + ')+' · '+cash(total):'No repairs approved · $0'):'Bay 2 is on hold for customer approval.';
 const parts=s.saved?(show?chose.map(a=>a[3]).join(' + '):'No parts to pull.'):'Nothing released to the technician.';
 const follow=s.saved?(later.length?'Ask about the '+later.map(a=>a[4]).join(' and ')+' on the next call.':'All items approved. Prepare a pickup update.'):'Waiting for the customer to choose.';
 return card('phone','Customer view','Estimate 1048',body)+out('Shop view','Bay 2',s.saved?(show?'Work authorized':'Work deferred'):'Waiting on customer',s.saved,line('tool','Work order',job)+line('box','Parts to pull',parts)+line('mail','Customer follow-up',follow));
}
function aviation(){
 const s=state[1];const verified=s.saved&&s.choice==='use';
 let body='<h3>Which record is current?</h3>'+note('Navigation display · Model AX-6')+'<div class="record"><span>Equipment list</span><b>SN 47<span>2</span>8</b></div><div class="record"><span>Work order</span><b>SN 47<span>8</span>2</b></div>';
 if(s.saved){body=receipt(verified?'Record confirmed':'Review requested',verified?'The equipment tag confirms SN 4728. The draft uses that number and keeps the mismatch in the review history.':'The discrepancy is assigned to a technician. The serial number stays blank until someone checks it.',action('edit','Review again','plain'));}
 else if(!s.open){body+=action('tag','Check the equipment tag');}
 else{body+='<div class="tag"><small>Equipment tag</small><b>AX-6 &nbsp; SN 4728</b></div>'+action('confirm','Use verified serial number')+action('hold','Request another check','quiet');}
 const details=verified?'AX-6 · SN 4728, confirmed against the tag.':'AX-6 · Serial number held for review.';
 return card('file','Record review','Project 26',body)+out('Retrofit planner','Draft',verified?'Match confirmed':s.saved?'Technician review pending':'Serial number mismatch',verified,line('file','Draft quote',details)+line('box','Parts request',verified?'SN 4728 carried over. Ready for staff review.':'The conflicting field stays blank.')+line('check','Review history',verified?'SN 4782 flagged on the original work order.':s.saved?'A technician needs to verify the installed unit.':'Equipment list and work order disagree.'));
}
function field(){
 const s=state[2], feet=s.length, cost=feet*32, approved=s.phase==='yes',pending=s.phase==='pending',done=approved||s.phase==='no';
 let body;
 if(done)body=receipt(approved?'Change approved':'Original scope kept',approved?'The extra '+feet+' ft is on the crew sheet and draft invoice.':'The crew stays with the original 80 ft. The proposed charge is left off the invoice.',action('edit','Try another change','plain'));
 else if(pending)body='<h3>Review the extra work</h3>'+note('Add '+feet+' ft of trench at $32 per foot.')+sum('Additional cost',cost)+sum('New project total',2560+cost)+action('accept','Approve change')+action('decline','Keep original scope','plain');
 else body='<h3>Extend the trench</h3>'+note('Original quote · 80 ft at $32 per foot')+'<div class="counter"><button data-do="less" aria-label="Remove five feet" '+(feet<=5?'disabled':'')+'>'+icon('minus')+'</button><b>+ '+feet+' ft</b><button data-do="more" aria-label="Add five feet" '+(feet>=60?'disabled':'')+'>'+icon('plus')+'</button></div>'+sum('Proposed change',cost)+action('review','Preview customer approval');
 return card(pending?'phone':'file',pending?'Customer view':'Change order','Site 12',body)+out('Job record','Drainage',approved?'Change approved':done?'Change declined':pending?'Awaiting approval':'Original scope',done,line('hat','Crew instructions','Excavate '+(approved?80+feet:80)+' ft of trench.'+(done?'':' Hold all extra work.'))+line('file','Draft invoice',approved?'$2,560 + '+cash(cost)+' = '+cash(2560+cost):'$2,560 · Original quote only')+line('check','Change log',approved?'Customer approved the extra '+feet+' ft.':done?'Customer declined the extra '+feet+' ft.':pending?'Customer is reviewing '+cash(cost)+' in extra work.':'No approved changes.'));
}
function render(announce='',focus=''){
 station.innerHTML=[auto,aviation,field][current]();
 if(announce)$('#notice').textContent=announce;
 if(focus){const target=station.querySelector(focus);if(target)target.focus({preventScroll:true})}
}
function animatePaper(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!Element.prototype.animate)return;
 const p=$('#paper');p.replaceChildren();
 for(let i=0;i<32;i++){
  const e=document.createElement('b');p.appendChild(e);
  const n=Math.random(),k=Math.random(),dir=i%2?1:-1;
  e.style.cssText='top:'+(20+n*50)+'%;left:'+(55+30*k)+'%;width:'+(1+5*k)+'%;background:'+['#2640e4','#e5ebfe','#1832a9','#3c63f8','#cbdbff'][i%5];
  e.animate([{transform:'rotateX(75deg) scale(0)',opacity:0},{opacity:.9,offset:.32},{transform:'translate3d('+(110*k+10)+'px,'+(-n*240-40)+'px,0) rotateX('+(dir*260)+'deg) rotateZ('+(dir*k*400)+'deg) scale(.6)',opacity:0}],{duration:550+n*430,delay:40*i%190,easing:'cubic-bezier(.17,.57,.32,1)'}).onfinish=()=>e.remove();
 }
}
function choose(n,via='init'){
 const changed=current!==n; current=n;const c=cases[n];
 document.querySelectorAll('.switches button').forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
 document.querySelectorAll('.art').forEach((im,i)=>{im.setAttribute('aria-hidden',String(n!==i));im.classList.toggle('current',i===n)});
 $('#problem').textContent=c.problem;$('#situation').textContent=c.situation;$('#impact').textContent=c.impact;
 $('#otherIndustry').textContent=transfers[n][0];$('#otherIdea').textContent=transfers[n][1];
 if(changed&&via==='hero')animatePaper();
 render(via==='init'?'':c.title+' demo selected. '+c.problem);
}
document.addEventListener('click',e=>{
 const c=e.target.closest('[data-case]');if(c){choose(+c.dataset.case,'hero');return}
 if(!e.composedPath().includes($('#menu')) && $('#nav').classList.contains('open'))toggleMenu(false)
});
$('#reset').onclick=()=>{state[current]=defaults[current]();render('Demo reset.')};
station.onchange=e=>{
 if(!e.target.matches('[data-repair]'))return;
 const i=+e.target.dataset.repair;state[0].choices[i]=e.target.checked;
 render('Selected total '+cash(services.reduce((v,a,j)=>v+(state[0].choices[j]?a[2]:0),0)), '[data-repair="'+i+'"]')
};
station.onclick=e=>{
 const b=e.target.closest('button[data-do]');if(!b)return;
 const a=b.dataset.do,s=state[current];
 if(a==='approve')s.saved=true;
 if(a==='edit'){if(current===2)s.phase='draft';else s.saved=false}
 if(a==='tag')s.open=true;
 if(a==='confirm'||a==='hold'){s.choice=a==='confirm'?'use':'hold';s.saved=true}
 if(a==='less'||a==='more')s.length=Math.max(5,Math.min(60,s.length+(a==='less'?-5:5)));
 if(a==='review')s.phase='pending';if(a==='accept')s.phase='yes';if(a==='decline')s.phase='no';
 const control=a==='less'||a==='more';
 render('',control?'[data-do="'+a+'"]:not(:disabled)':'input,button:not(:disabled)');
 if(!station.contains(document.activeElement))station.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
 $('#notice').textContent=control?'Proposed change '+s.length+' feet. '+cash(s.length*32):station.querySelector('.result').innerText;
};
function toggleMenu(on){$('#menu').setAttribute('aria-expanded',on);$('#nav').classList.toggle('open',on);$('#menu').innerHTML=icon(on?'close':'menu')}
$('#menu').onclick=()=>toggleMenu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){toggleMenu(false);$('#menu').focus()}});
let start;
$('#scene').addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
$('#scene').addEventListener('touchend',e=>{if(!start)return;let dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;if(Math.abs(dx)>45&&Math.abs(dx)>2*Math.abs(dy))choose((current+(dx<0?1:2))%3,'hero');start=null},{passive:true});
choose(0);
window.ewIcon=icon;