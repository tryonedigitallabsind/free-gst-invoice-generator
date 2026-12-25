var STATES=[["01","Jammu and Kashmir"],["02","Himachal Pradesh"],["03","Punjab"],["04","Chandigarh"],["05","Uttarakhand"],["06","Haryana"],["07","Delhi"],["08","Rajasthan"],["09","Uttar Pradesh"],["10","Bihar"],["11","Sikkim"],["12","Arunachal Pradesh"],["13","Nagaland"],["14","Manipur"],["15","Mizoram"],["16","Tripura"],["17","Meghalaya"],["18","Assam"],["19","West Bengal"],["20","Jharkhand"],["21","Odisha"],["22","Chhattisgarh"],["23","Madhya Pradesh"],["24","Gujarat"],["26","Dadra and Nagar Haveli and Daman and Diu"],["27","Maharashtra"],["29","Karnataka"],["30","Goa"],["31","Lakshadweep"],["32","Kerala"],["33","Tamil Nadu"],["34","Puducherry"],["35","Andaman and Nicobar Islands"],["36","Telangana"],["37","Andhra Pradesh"],["38","Ladakh"]];
var $=function(i){return document.getElementById(i)};
function opts(sel,def){sel.innerHTML=STATES.map(function(s){return '<option value="'+s[0]+'"'+(s[0]===def?' selected':'')+'>'+s[1]+' ('+s[0]+')</option>'}).join('')}
opts($('sState'),'19');opts($('bState'),'19');
$('invDate').value=new Date().toISOString().slice(0,10);
var items=[{d:'',h:'',q:1,r:0,disc:0,g:18}];
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function inr(n){return n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})}
function save(name,text,type){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:type}));a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},1000)}
function drawItems(){var h='';items.forEach(function(it,i){h+='<div class="card" style="margin-top:10px;padding:10px"><label>Item / service</label><input data-i="'+i+'" aria-label="Item / service" data-k="d" value="'+esc(it.d)+'"><div class="row"><div><label>HSN / SAC</label><input data-i="'+i+'" aria-label="HSN / SAC" data-k="h" value="'+esc(it.h)+'"></div><div><label>Qty</label><input type="number" min="0" step="any" data-i="'+i+'" aria-label="Qty" data-k="q" value="'+it.q+'"></div><div><label>Rate (Rs, before GST)</label><input type="number" min="0" step="any" data-i="'+i+'" aria-label="Rate" data-k="r" value="'+it.r+'"></div><div><label>GST %</label><select aria-label="GST %" data-i="'+i+'" data-k="g">'+Core.RATES.concat(Core.OLD_RATES).map(function(g){return '<option value="'+g+'"'+(g==it.g?' selected':'')+'>'+g+(Core.OLD_RATES.indexOf(g)>-1?' (old)':'')+'</option>'}).join('')+'</select></div><div><label>Discount %</label><input type="number" min="0" max="100" step="any" aria-label="Discount %" data-i="'+i+'" data-k="disc" value="'+(it.disc||0)+'"></div></div>'+(items.length>1?'<div class="acts"><button class="alt" type="button" data-del="'+i+'">Remove item</button></div>':'')+'</div>'});$('items').innerHTML=h}
$('items').addEventListener('input',function(e){var i=e.target.dataset.i,k=e.target.dataset.k;if(i==null)return;items[i][k]=(k==='d'||k==='h')?e.target.value:parseFloat(e.target.value)||0;render()});
$('items').addEventListener('change',function(e){var i=e.target.dataset.i,k=e.target.dataset.k;if(i==null)return;items[i][k]=(k==='d'||k==='h')?e.target.value:parseFloat(e.target.value)||0;render()});
$('items').addEventListener('click',function(e){var d=e.target.dataset.del;if(d!=null){items.splice(+d,1);drawItems();render()}});
$('addItem').onclick=function(){items.push({d:'',h:'',q:1,r:0,disc:0,g:18});drawItems();render()};
function render(){
 var intra=$('sState').value===$('bState').value,T=Core.totals(items),second=Core.UT.indexOf($('bState').value)>-1?'UTGST':'SGST',rows='<tr style="background:var(--bg)"><th align="left" style="padding:6px">#</th><th align="left" style="padding:6px">Item</th><th style="padding:6px">HSN/SAC</th><th align="right" style="padding:6px">Qty</th><th align="right" style="padding:6px">Rate</th><th align="right" style="padding:6px">GST%</th><th align="right" style="padding:6px">Amount</th></tr>';
 items.forEach(function(it,i){var a=Core.line(it).amount;rows+='<tr style="border-bottom:1px solid var(--line)"><td style="padding:6px">'+(i+1)+'</td><td style="padding:6px">'+esc(it.d)+'</td><td align="center" style="padding:6px">'+esc(it.h)+'</td><td align="right" style="padding:6px">'+it.q+'</td><td align="right" style="padding:6px">'+inr(it.r)+'</td><td align="right" style="padding:6px">'+it.g+'</td><td align="right" style="padding:6px">'+inr(a)+'</td></tr>'});
 $('pTable').innerHTML=rows;
 var t='<div class="kv"><span>Taxable value</span><span>Rs '+inr(T.sub)+'</span></div>';
 if(intra)t+='<div class="kv"><span>CGST</span><span>Rs '+inr(T.first)+'</span></div><div class="kv"><span>'+second+'</span><span>Rs '+inr(T.second)+'</span></div>';else t+='<div class="kv"><span>IGST</span><span>Rs '+inr(T.tax)+'</span></div>';
 if(Math.abs(T.roundOff)>0.004)t+='<div class="kv"><span>Round off</span><span>Rs '+inr(T.roundOff)+'</span></div>';
 t+='<div class="kv" style="font-weight:800;font-size:16px"><span>Total</span><span>Rs '+inr(T.total)+'</span></div>';
 $('pTotals').innerHTML=t;$('pWords').textContent='Indian Rupees '+Core.words(T.total)+' only';
 $('gstWarn').textContent=['sGst','bGst'].filter(function(i){return $(i).value&&!Core.validGstin($(i).value)}).map(function(i){return (i==='sGst'?'Your':'Customer')+' GSTIN does not pass the format and check-digit test.'}).join(' ');
 $('pSName').textContent=$('sName').value||'Your business name';$('pSAddr').textContent=$('sAddr').value;
 $('pSMeta').textContent=[($('sGst').value?'GSTIN: '+$('sGst').value.toUpperCase():''),$('sPhone').value,$('sMail').value].filter(Boolean).join(' | ');
 $('pNo').textContent='Invoice no: '+$('invNo').value;$('pDate').textContent='Date: '+$('invDate').value.split('-').reverse().join('/');
 $('pBName').textContent=$('bName').value||'Customer name';$('pBAddr').textContent=$('bAddr').value;
 $('pBMeta').textContent=$('bGst').value?'GSTIN: '+$('bGst').value.toUpperCase():'';
 var bs=STATES.filter(function(s){return s[0]===$('bState').value})[0];$('pSupply').textContent='Place of supply: '+bs[1]+' ('+bs[0]+')'+(intra?' | Intra-state: CGST + '+second:' | Inter-state: IGST');
 $('pNotes').textContent=$('notes').value;$('pTerms').textContent=$('terms').value;
 try{localStorage.setItem('gstinv',JSON.stringify({n:$('sName').value,g:$('sGst').value,s:$('sState').value,a:$('sAddr').value,p:$('sPhone').value,m:$('sMail').value,nt:$('notes').value,tm:$('terms').value}))}catch(e){}
}
try{var sv=JSON.parse(localStorage.getItem('gstinv')||'null');if(sv){$('sName').value=sv.n||'';$('sGst').value=sv.g||'';$('sState').value=sv.s||'19';$('bState').value=sv.s||'19';$('sAddr').value=sv.a||'';$('sPhone').value=sv.p||'';$('sMail').value=sv.m||'';$('notes').value=sv.nt||'';if(sv.tm)$('terms').value=sv.tm}}catch(e){}
['sName','sGst','sState','sAddr','sPhone','sMail','bName','bGst','bState','bAddr','invNo','invDate','notes','terms'].forEach(function(i){$(i).addEventListener('input',render);$(i).addEventListener('change',render)});
$('printBtn').onclick=function(){window.print()};
$('resetBtn').onclick=function(){try{localStorage.removeItem('gstinv')}catch(e){}location.reload()};
var FIELDS=['sName','sGst','sState','sAddr','sPhone','sMail','bName','bGst','bState','bAddr','invNo','invDate','notes','terms'];
$('csvBtn').onclick=function(){save(($('invNo').value||'invoice').replace(/[^\w-]+/g,'-')+'.csv',Core.csv(items),'text/csv')};
$('saveBtn').onclick=function(){var f={};FIELDS.forEach(function(i){f[i]=$(i).value});save(($('invNo').value||'invoice').replace(/[^\w-]+/g,'-')+'.json',JSON.stringify({app:'tryone-gst-invoice',fields:f,items:items},null,2),'application/json')};
$('openFile').onchange=function(e){var file=e.target.files[0];if(!file)return;var r=new FileReader();r.onload=function(){try{var x=JSON.parse(r.result);if(x.app!=='tryone-gst-invoice'||!Array.isArray(x.items)||!x.items.length||x.items.length>500)throw 0;
 items=x.items.map(function(it){return{d:String(it.d||''),h:String(it.h||''),q:+it.q||0,r:+it.r||0,disc:+it.disc||0,g:Core.RATES.concat(Core.OLD_RATES).indexOf(+it.g)>-1?+it.g:18}});
 FIELDS.forEach(function(i){if(typeof x.fields[i]==='string')$(i).value=x.fields[i]});drawItems();render();$('fileErr').textContent=''}catch(err){$('fileErr').textContent='This is not a saved invoice from this tool.'}};r.readAsText(file);e.target.value=''};
drawItems();render();
