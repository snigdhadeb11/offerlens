const $=id=>document.getElementById(id)
const keys=['fixed','variable','rent','travel','other','joining','move']
const titles=['Fixed cash','Target variable pay','Rent','Commute','Other costs','Joining bonus','Moving costs']
const sections={0:'Annual pay',2:'Monthly costs',5:'One-time amounts'}
const blank=()=>Object.fromEntries(['name',...keys].map(k=>[k,k==='name'?'':0]))
const number=n=>n.toLocaleString('en-IN')
const rupees=n=>(n<0?'−':'')+'₹'+number(Math.abs(n))
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const storage='offerlens-v1'
let offers=structuredClone(samples),year='first',example=true
function setYear(y){
 year=y
 document.querySelectorAll('[data-year]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.year===y)))
 update()
}
function reset(data,pct=100){
 offers=data;$('bonus').value=pct;draw();setYear('first')
}
function draw(){
 $('fields').style.setProperty('--n',offers.length)
 function line(label,key){
 return '<div class="line"><span>'+label+'</span>'+offers.map((o,i)=>{
 const letter=String.fromCharCode(65+i)
 const props='data-index="'+i+'" data-field="'+key+'" aria-label="Offer '+letter+' '+label+'"'
 if(key==='name')return '<input class="name" '+props+' maxlength="30" value="'+escapeText(o.name)+'" placeholder="Offer '+letter+'">'
 return '<div class="field"><b>₹</b><input '+props+' inputmode="numeric" autocomplete="off" value="'+(o[key]?number(o[key]):'')+'" placeholder="0"></div>'
 }).join('')+'</div>'
 }
 $('fields').innerHTML=line('City or company','name')+keys.map((k,i)=>(sections[i]?'<div class="group">'+sections[i]+'</div>':'')+line(titles[i],k)).join('')
 $('extra').textContent=offers.length===2?'＋ Add third offer':'Remove third offer'
}
function names(){
 const labels=offers.map((o,i)=>o.name.trim()||'Offer '+String.fromCharCode(65+i))
 return labels.map((s,i)=>labels.filter(t=>t===s).length>1?s+' ('+String.fromCharCode(65+i)+')':s)
}
function breakdown(values){
 return [['Fixed pay / year','fixed'],['Variable target / year','variable'],['Target annual cash','target'],['Variable received / year','paid'],['Monthly rent','rent'],['Monthly commute','travel'],['Other monthly costs','other'],['Total costs / month','cost'],['Joining bonus','joining'],['Moving costs','move'],['First-year balance','first'],['Following annual balance','later']].map(([label,k])=>[label,...values.map(x=>x[k])])
}
function update(){
 const pct=+$('bonus').value
 $('percent').textContent=pct+'%'
 $('mode').textContent=example?'Example figures in rupees · Edit any amount':'All amounts in rupees · Blank fields count as zero'
 const {values,order,gap,monthly}=compare(offers,pct,year)
 const [winner,next]=order
 const labels=names().map(escapeText),top=labels[winner.i],second=labels[next.i]
 const ready=offers.every(x=>x.fixed+x.variable>0)
 const period=year==='first'?'in year one':'each following year'
 const tied=order.filter(x=>x[year]===winner[year]).map(x=>labels[x.i]).join(' and ')
 $('answer').innerHTML=!ready?'<h2>Add your pay</h2><p>Enter fixed or variable pay for each offer to compare.</p>':gap?'<strong>'+top+' leads by</strong><h2>'+rupees(gap)+'</h2><p>'+period+' compared with '+second+'.'+(winner[year]<0?' Both balances are negative.':'')+'</p>':'<strong>'+tied+'</strong><h2>Equal balance</h2><p>'+period+'</p>'
 const max=Math.max(...values.map(x=>Math.abs(x[year])),1)
 $('bars').innerHTML=values.map((x,i)=>'<div class="bar"><div class="row"><span>'+labels[i]+'</span><strong>'+rupees(x[year])+'</strong></div><div class="track"><div style="--shade:'+(x[year]<0?'#ff939a':['#c5a2ff','#ffbf8b','#7cd7bd'][i])+';--w:'+100*Math.abs(x[year])/max+'%"></div></div></div>').join('')+(values.some(x=>x[year]<0)?'<small style="color:white">Red bars show the size of a shortfall.</small>':'')
 $('breakEven').textContent=!ready?'Enter pay for every offer to see the break-even amount.':!gap?'The leading balances are equal. Compare commute time, role scope and growth opportunities.':names()[next.i]+' would need '+rupees(gap)+' more annual fixed cash'+(monthly<=next.cost?' or about '+rupees(monthly)+' less in monthly costs':'')+' to match '+names()[winner.i]+'.'
 $('summary').innerHTML='<thead><tr><th scope="col">At '+pct+'% variable payout</th>'+labels.map(s=>'<th scope="col">'+s+'</th>').join('')+'</tr></thead><tbody>'+breakdown(values).map(([l,...v],i)=>'<tr class="'+(i>=10?'total':'')+'"><th scope="row">'+l+'</th>'+v.map(n=>'<td>'+rupees(n)+'</td>').join('')+'</tr>').join('')+'</tbody>'
}
function edited(){example=false;$('notice').textContent='';update()}
$('fields').oninput=e=>{
 const el=e.target,{index,field}=el.dataset
 if(field==='name')offers[index].name=el.value
 else{
 const raw=el.value.replace(/[₹,\s]/g,'')
 if(!/^\d{0,9}$/.test(raw)){
 el.value=offers[index][field]||''
 $('notice').textContent='Use whole rupee amounts between 0 and 99,99,99,999.'
 return
 }
 offers[index][field]=Number(raw)
 }
 edited()
}
$('fields').addEventListener('focusin',e=>{if(e.target.dataset.field!=='name')e.target.value=e.target.value.replaceAll(',','')})
$('fields').addEventListener('focusout',e=>{if(e.target.dataset.field!=='name')e.target.value=+e.target.value?number(+e.target.value):''})
$('bonus').oninput=()=>{update();$('notice').textContent=''}
document.querySelectorAll('[data-year]').forEach(b=>b.onclick=()=>setYear(b.dataset.year))
$('extra').onclick=()=>{
 if(offers.length===2)offers.push(blank())
 else if(confirm('Remove the third offer from this comparison?'))offers.pop()
 else return
 draw();edited()
}
$('example').onclick=()=>{
 if(!example&&!confirm('Replace the current inputs with the example?'))return
 example=true;reset(structuredClone(samples));$('notice').textContent='Example loaded. Saved figures stay unchanged until you save or clear.'
}
$('clear').onclick=()=>{
 if(!confirm('Clear your inputs and any comparison saved on this device?'))return
 example=false;reset([blank(),blank()])
 try{localStorage.removeItem(storage);$('notice').textContent='Inputs and local snapshot cleared.'}catch{$('notice').textContent='Inputs cleared. Browser storage was unavailable.'}
}
$('keep').onclick=()=>{
 try{localStorage.setItem(storage,JSON.stringify({offers,pct:+$('bonus').value,year}));$('notice').textContent='Saved on this browser. Save again after edits. Clear removes saved data.'}
 catch{$('notice').textContent='Storage unavailable. Download a CSV to keep the comparison.'}
}
$('print').onclick=()=>window.print()
$('how').onclick=()=>{$('method').open=true;$('method').scrollIntoView({behavior:'smooth'});$('method').querySelector('summary').focus({preventScroll:true})}
$('export').onclick=()=>{
 const pct=+$('bonus').value
 const rows=[['OfferLens · INR',...names()],['Variable payout (%)',...offers.map(()=>pct)],...breakdown(compare(offers,pct,year).values),['Before tax and payroll deductions']]
 const csv=rows.map(row=>row.map(v=>typeof v==='number'?v:'"'+(/^[\s]*[=+@-]/.test(v)?"'":'')+v.replaceAll('"','""')+'"').join(',')).join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download='OfferLens.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
draw();update()
try{
 const data=JSON.parse(localStorage.getItem(storage))
 if(data&&[2,3].includes(data.offers.length)&&data.offers.every(o=>typeof o.name==='string'&&keys.every(k=>Number.isInteger(o[k])&&o[k]>=0&&o[k]<1e9))){
 example=false;reset(data.offers,data.pct);setYear(data.year==='later'?'later':'first');$('notice').textContent='Restored your local snapshot. Save again after editing.'
 }
}catch{}
