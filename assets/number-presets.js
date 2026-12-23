/* Native numeric presets plus exact custom entry. The original number input
   remains the single source of truth for existing calculations and validation. */
(()=>{
let restoring=false;const state=new Map(),fx={GBP:1,USD:1.2793,AUD:1.9669,EUR:1.1950,CAD:1.8357,NZD:2.3757,CHF:1.1053,SGD:1.6638},symbols={GBP:'£',USD:'US$',AUD:'A$',EUR:'€',CAD:'C$',NZD:'NZ$',CHF:'CHF ',SGD:'S$'},range=(a,b,step=1)=>Array.from({length:Math.floor((b-a)/step)+1},(_,i)=>Number((a+i*step).toFixed(2)));
const uniq=a=>[...new Set(a)].sort((x,y)=>x-y);
const smallGroup=range(0,20).concat([25,30,40,50,75,100]);
const people=range(0,30).concat([35,40,45,50,60,70,75,80,90,100,125,150,200,250,300,400,500,750,1000]);
const sessionMoney=uniq(range(0,30,.5).concat(range(35,100,5),[125,150,200,250]));
const rewards=uniq(range(0,15,.5).concat(range(16,30,1),[35,40,45,50,60,75,100]));
const courseMoney=uniq(range(0,100,5).concat([12.5,17.5,22.5,27.5,37.5,62.5,87.5],range(110,300,10),[350,400,450,500,750,1000]));
const weeklyMoney=uniq(range(0,100,5).concat(range(125,500,25),range(550,2000,50),[2500,3000,4000,5000]));
const dailyMoney=uniq(range(0,100,5).concat([12.5,17.5,22.5,27.5,37.5,52.5],range(110,400,10),[450,500,600,750,1000]));
const hourWeek=uniq(range(0,12,.25).concat(range(13,40),range(42,60,2),[65,70,75,80]));
const hourDay=range(0,16,.25);
function presets(el){
 const id=el.id,d=el.dataset.dayKey;
 if(d)return ['hours','admin'].includes(d)?hourDay:d==='follow'?people:dailyMoney;
 if(['inc-min','inc-max','inc-t1','inc-t2','cap','typical','committed','extra'].includes(id))return smallGroup;
 if(id==='inc-length')return range(15,300,15);
 if(id==='weeks')return range(1,52);
 if(['inc-per','inc-b1','inc-b2','inc-b3'].includes(id))return rewards;
 if(['inc-fee','inc-base','payg'].includes(id)||id.startsWith('fee-'))return sessionMoney;
 if(['course','sale','retention-tool-spend'].includes(id))return courseMoney;
 if(['weekly-tool-hours','weekly-tool-admin','earnings-tool-court','earnings-tool-other'].includes(id))return hourWeek;
 if(['weekly-tool-earned','weekly-tool-received','earnings-tool-gross','earnings-tool-cost'].includes(id))return weeklyMoney;
 return people;
}
function isMoney(el){const id=el.id;return ['earned','received'].includes(el.dataset.dayKey)||['inc-fee','inc-base','inc-per','inc-b1','inc-b2','inc-b3','payg','course','sale','retention-tool-spend','weekly-tool-earned','weekly-tool-received','earnings-tool-gross','earnings-tool-cost'].includes(id)||id.startsWith('fee-')}
function currencyFor(el){const scope=el.closest('.tool')||el.closest('form');return scope?.querySelector('select[id$="currency"]')||null}
function converted(base,code){if(code==='GBP')return base;const n=base*(fx[code]||1);const step=n>=1000?25:n>=200?5:n>=5?1:n>=1?.5:.1;return Number((Math.round(n/step)*step).toFixed(2))}
function display(v,code){return (symbols[code]||code+' ')+Number(v).toLocaleString('en-GB',{maximumFractionDigits:2})}
function validValues(el){const min=el.min===''?-Infinity:Number(el.min),max=el.max===''?Infinity:Number(el.max),step=el.step&&el.step!=='any'?Number(el.step):null,base=Number.isFinite(min)?min:0;return presets(el).filter(n=>n>=min&&n<=max&&(!step||Math.abs((n-base)/step-Math.round((n-base)/step))<1e-7))}
function build(s,code){
 const {sel,el}=s;sel.replaceChildren(new Option('Select a figure',''),new Option('Enter own figure','custom'));
 const used=new Set();for(const base of validValues(el)){const v=s.money?converted(base,code):base;if(el.max!==''&&v>Number(el.max)||el.min!==''&&v<Number(el.min)||used.has(v))continue;used.add(v);const o=new Option(s.money?display(v,code):String(v),String(v));o.dataset.base=String(base);sel.add(o)}
 s.code=code;
 if(s.money){el.setAttribute('aria-label','Custom figure: '+s.text+' ('+code+')');el.placeholder='Enter exact '+code+' amount';sel.setAttribute('aria-label',s.text+' ('+code+')')}
}
function enhance(){
 for(const el of document.querySelectorAll('input[type=number][id]')){
   if(state.has(el))continue;
   const label=[...document.querySelectorAll('label[for]')].find(l=>l.htmlFor===el.id);
   if(!label)continue;
   const text=label.textContent.trim(),sel=document.createElement('select');
   sel.id='preset-'+el.id;sel.className='numeric-preset';sel.setAttribute('aria-label',text);
   el.before(sel);el.classList.add('numeric-backing');el.setAttribute('aria-label','Custom figure: '+text);
   label.htmlFor=sel.id;
   const money=isMoney(el),currency=money?currencyFor(el):null;
   const s={el,sel,label,text,manual:false,last:null,money,currency,base:null,code:currency?.value||'GBP'};state.set(el,s);build(s,s.code);
   if(money&&currency){const parent=currency.closest('.field')||currency.parentElement;if(parent&&!parent.querySelector('.preset-currency-note')){const note=document.createElement('p');note.className='preset-currency-note';note.textContent='Illustrative price suggestions using 22 Dec 2026 reference rates; enter your actual local figures. Changing currency updates selected suggestions; custom figures stay as entered.';parent.append(note)}}
   sel.addEventListener('change',()=>{
     if(restoring)return;
     if(sel.value==='custom'){s.manual=true;s.base=null;el.hidden=false;el.focus();s.last=el.value;return}
     s.manual=false;s.base=sel.value===''?null:Number(sel.selectedOptions[0]?.dataset.base);el.value=sel.value;s.last=el.value;el.hidden=true;
     el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));sync();
   });
   el.addEventListener('input',()=>{if(!restoring&&s.manual)s.last=el.value;});
   el.addEventListener('change',()=>{if(!restoring&&s.manual)s.last=el.value;});
 }
 sync();
}
function reprice(currency){
 if(restoring)return;
 const code=currency.value,changes=[];
 for(const [el,s] of state){if(!s.money||s.currency!==currency||s.code===code)continue;
   const wasCustom=s.manual,old=el.value,base=s.base;
   build(s,code);
   if(wasCustom){s.manual=true;s.base=null;s.sel.value='custom';s.last=old;el.hidden=false;continue}
   if(old!==''&&base!==null&&Number.isFinite(base)){
      const amount=converted(base,code),match=[...s.sel.options].find(o=>o.value!==''&&o.value!=='custom'&&Number(o.value)===amount);
      if(match){el.value=String(amount);s.sel.value=match.value;s.base=base;s.last=el.value;s.manual=false;changes.push(el)}
      else{s.manual=true;s.base=null;s.sel.value='custom';s.last=old}
   }else{s.sel.value='';s.base=null;s.last=el.value}
 }
 for(const el of changes){el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))}
 sync();
}
function sync(){
 if(restoring)return;
 for(const [el,s] of state){
   if(!el.isConnected){state.delete(el);continue}
   const ro=el.readOnly||el.disabled;
   s.sel.hidden=ro;if(s.sel.disabled!==ro)s.sel.disabled=ro;
   if(ro){el.hidden=false;s.last=el.value;continue}
   if(s.last!==el.value||!s.manual){
     const match=el.value!==''?[...s.sel.options].find(o=>o.value!==''&&o.value!=='custom'&&Number(o.value)===Number(el.value)):null;
     if(el.value===''){if(s.last!==el.value||!s.manual){s.sel.value='';s.manual=false;s.base=null}}
     else if(match){s.sel.value=match.value;s.manual=false;if(s.base===null||s.last!==el.value)s.base=Number(match.dataset.base)}
     else{s.sel.value='custom';s.manual=true;s.base=null}
     s.last=el.value;
   }
   el.hidden=!s.manual;
   if(s.manual)s.sel.value='custom';
 }
}
let scheduled=false;function schedule(){if(scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;enhance()})}
enhance();
const previousCapture=window.rnCaptureState,previousRestore=window.rnRestoreState;
if(previousCapture&&previousRestore){
 window.rnCaptureState=()=>({core:previousCapture(),numericPresets:[...state.values()].map(s=>({id:s.el.id,value:s.el.value,manual:s.manual,base:s.base,code:s.code}))});
 window.rnRestoreState=snapshot=>{
   if(!snapshot?.numericPresets){previousRestore(snapshot);return}
   restoring=true;
   try{
     previousRestore(snapshot.core);
     for(const r of snapshot.numericPresets){const el=document.getElementById(r.id),s=state.get(el);if(!s)continue;
       build(s,s.currency?.value||r.code||'GBP');el.value=r.value;s.last=r.value;s.manual=!!r.manual;s.base=r.base;
       const match=[...s.sel.options].find(o=>o.value!==''&&o.value!=='custom'&&Number(o.value)===Number(r.value));
       if(s.manual){s.sel.value='custom'}else if(r.value===''){s.sel.value=''}else if(match){s.sel.value=match.value}else{s.manual=true;s.base=null;s.sel.value='custom'}
     }
   }finally{restoring=false}
   sync();
 };
}
document.addEventListener('change',e=>{if(e.target.matches?.('select[id$=currency]'))reprice(e.target)});for(const event of ['input','change','click','reset'])document.addEventListener(event,schedule);
new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['readonly','disabled']});
})();
