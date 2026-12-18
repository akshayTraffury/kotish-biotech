(function(){
"use strict";
// Source: Kotish Biotech catalogue, packaging and contact pages.
// The pack is the order unit. Formulation strengths are only used when explicitly documented.
const phone = '919870567519', email = 'info@kotishbiotech.com'
const address='B51/5, Somdutt Chamber 1, Bhikaji Cama Palace, New Delhi 110066'
const lines=['Kotish Biotech','Ayutics Derma']
const rows=[
['pearl-d3-forte-tablet','Pearl D3 Forte Tablets','k3','Tablets','10 × 1 × 10 tablets','Calcium citrate maleate, methylcobalamin, vitamin D3, vitamin K2-7, magnesium and zinc.'],
['lcl-max-tablets','LCL Max Tablets','k4','Tablets','1 × 10 tablets','L-arginine, calcium citrate maleate and L-lysine.'],
['enzycute-10-tablet','Enzycute 10 Tablets','k5','Tablets','1 × 10 tablets','Ubidecarenone, lycopene, L-arginine, fatty acid and DHA.'],
['hylo-knee-tablets','Hylo Knee Tablets','k6','Tablets','1 × 14 tablets','Hyaluronic acid, Boswellia serrata extract, rosehip extract and devil’s claw.'],
['hyloget-sachet','HyloGet Sachet','k7','Sachets','10 × 10 g','Black pepper extract, Boswellia, collagen peptide, curcumin and sodium hyaluronate. Sugar free.'],
['lac-max-solution','Lac Max Solution','k8','Oral solution','150 ml','Lactulose solution.'],
['pri-nt-tablets','Pri-NT Tablets','k9','Tablets','10 × 10 tablets','Pregabalin and nortriptyline.','75 mg + 10 mg'],
['hylo-knee-injection','Hylo Knee Injection','k10','Injection','4 ml prefilled syringe','Sodium hyaluronate in a sterile, single-use prefilled syringe. For administration by a healthcare professional.','1.5% w/v'],
['pantoget-40','Pantoget 40 Tablets','k11','Tablets','10 × 10 tablets','Pantoprazole gastro-resistant tablets IP.','40 mg'],
['pantoget-dsr-capsules','Pantoget-DSR Capsules','k15','Capsules','10 × 10 capsules','Gastro-resistant pantoprazole and prolonged-release domperidone.'],
['pregyam-75-capsules','Pregyam-75 Capsules','k12','Capsules','10 × 10 capsules','Pregabalin capsules IP.'],
['raavit-it-capsules','Raavit-IT Capsules','k13','Capsules','10 × 10 capsules','Enteric-coated rabeprazole and sustained-release itopride.','20 mg + 150 mg'],
['teltish-40-am-tablets','Teltish 40-AM Tablets','k14','Tablets','10 × 15 tablets','Telmisartan and amlodipine tablets IP.'],
['trulain-tablets','TRULAIN Tablets','k21','Tablets','1 × 10 tablets','Trypsin, bromelain and rutoside trihydrate.','96 mg + 180 mg + 200 mg'],
['hysofine-eye-drops','HysoFine Eye Drops','k18','Drops','10 ml','Sodium hyaluronate eye drops.'],
['nerivah-lc-tablets','Nerviha-LC Tablets','k17','Tablets','10 × 1 × 10 tablets','L-carnitine L-tartrate, L-arginine, vitamin E, cyanocobalamin and magnesium.'],
['deeha-d3','Deeha-D3','k20','Oral solution','4 × 5 ml','Mango-flavoured cholecalciferol (vitamin D3) oral solution.','60,000 IU'],
['deeha-d3-drops','Deeha-D3 Drops','k19','Drops','15 ml','Cholecalciferol (vitamin D3) drops.','800 IU'],
['censiflora','Censiflora','k16','Oral suspension','5 ml vial','Bacillus clausii spores suspension. For oral use only.','2 billion spores / 5 ml'],
['ligargen-forte','Ligargen Forte','k22','Tablets','Forte tablets','L-arginine, type I collagen peptides, sodium hyaluronate, chondroitin sulfate and vitamin C.'],
['mgcom-d-tablets','MgCom-D Tablets','k23','Tablets','10 × 1 × 10 tablets','Magnesium glycine complex and vitamin D3.'],
['instarub-hand-sanitizer','INSTARUB Hand Sanitizer','derma3','Hand care','100 ml','Waterless hand sanitiser in a travel-size bottle.'],
['v-inti-wash','V Inti Wash','derma4','Personal care','100 ml','Feminine intimate hygiene wash from Ayutics Derma.','pH 3.5'],
['p-inti-wash','P Inti Wash','derma5','Personal care','100 ml','Intimate wash for men from Ayutics Derma.'],
['parafine-for-ultra-dry-skin','ParaFine','derma7','Skin care','60 g','White soft paraffin and liquid paraffin cream for ultra dry skin.'],
['ayuglow-facewash','AyuGlow Facewash','derma6','Skin care','Face wash gel','AyuGlow face wash gel with niacinamide.'],
['nurisha-powder','Nurisha Powder','derma8','Nutrition','200 g','Powdered health drink with DHA.'],
['clorish-mouthwash','Clorish Mouthwash','clorish','Oral care','150 ml','Chlorhexidine gluconate mouthwash IP.']
]
const products=rows.map(([slug,name,art,type,pack,description,strength],i)=>({slug,name,art,type,pack,description,strength,line:lines[+(i>=21)],id:i,display:strength?strength+' · '+pack:pack}))
const wa=(s='Hello Kotish Biotech, I have a product enquiry.')=>'https://wa.me/'+phone+'?text='+encodeURIComponent(s)
const paths=['kotish-biotech','ayutics-derma']
const shapes={
 arrow:'M5 19 19 5M5 5h14v14',down:'M12 3v18m-7-7 7 7 7-7',plus:'M4 12h16M12 4v16',close:'M5 5l14 14M19 5 5 19',minus:'M4 12h16',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 phone:'M8 3H5a2 2 0 0 0-2 2c0 9 7 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a16 16 0 0 1-6-6l2-2Z',
 mail:'M3 5h18v14H3zM3 5l9 8 9-8',
 wa:'M3 21l1.4-4.9A9.3 9.3 0 1 1 8 20Z M9 7l1.4 3-1.1 1a8 8 0 0 0 3.7 3.6l1.2-1.2 3 1.4q0 2.8-2.8 2.3A11 11 0 0 1 7 9.5Q6.5 7 9 7Z',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 shield:'M12 2 4 5v7q1 7 8 10 7-3 8-10V5z M8 12l3 3 5-6',
 heart:'M21.5 9C22 2 14 1 12 6 9 1 2 2 2.5 9 3 14 12 21 12 21S21 15 21.5 9M5.5 11H9l1.7-3.2L13 15l2-4h3',
 dna:'M2 15C8 10 14 20 22 10M3 19C9 13 16 24 22 14M2 9C9 1 15 12 21 5M2 5C9-2 14 8 21 1M5 4v3m4-3v4m4-3v4m4-3v3M5 14v3m4-3v4m4-3v4m4-3v3',
 pill:'M4 12 12 4a5.7 5.7 0 0 1 8 8l-8 8a5.7 5.7 0 0 1-8-8ZM8 8l8 8',
 sun:'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 drop:'M12 2C10 6 4.5 11 4.5 14.5a7.5 7.5 0 1 0 15 0C19.5 11 14 6 12 2ZM8 14q0 3 3 4',
 people:'M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-2a6 6 0 0 1 6-5h4a6 6 0 0 1 6 5v2M18 4a4 4 0 0 1 0 7M21 15q2 1 2 5',
 steth:'M6 3H3v5a5 5 0 0 0 10 0V3h-3M8 13v2a5 5 0 0 0 10 0v-2M21 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 copy:'M8 8h13v13H8ZM16 5V3H3v13h2',
 bag:'M4 7h16l1 14H3ZM8 9V6a4 4 0 1 1 8 0v3',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 play:'M7 4l13 8-13 8Z',pause:'M7 5h3v14H7zM14 5h3v14h-3z',check:'m4 12 5 5L20 6'
}
const icon=(s)=>'<svg class="icon '+s+'" viewBox="0 0 24 24" aria-hidden="true" fill="'+(['play','pause'].includes(s)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[s]+'"/></svg>'
const brandIcon='<svg viewBox="0 0 28 36" class="mark" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M4 0h20q4 0 4 4v28q0 4-4 4H4q-4 0-4-4V4q0-4 4-4Z'+[8,18,28].map(y=>[8.5,19.5].map(x=>'M'+(x-3.8)+' '+y+'a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0-7.6 0').join('')).join('')+'"/><path stroke="currentColor" stroke-width="1.45" d="'+[8,18,28].map(y=>[8.5,19.5].map(x=>'M'+(x-3)+' '+(y+3)+'l6-6').join('')).join('')+'"/></svg>'
const brand=brandIcon+'<span>Kotish Biotech</span>'
function studio(p,loading='lazy'){
 const a=p.art
 const cut=['derma3','derma4','derma5','derma6','derma8','clorish','k9','k15','k21'].includes(a)
 return '<span class="studio '+a+'"><span class="shadowcase"><span class="pack '+(cut?'cut':'')+'"><img src="assets/products/'+a+'.jpg" alt="'+p.name+' packaging" loading="'+loading+'"></span></span></span>'
}
const orderLink=(p,label='Request order')=>'<button class="btn" data-order="'+p.id+'">'+label+' '+icon('arrow')+'</button>'
function card(p,eager=false){return '<article class="card"><button type="button" class="selectpack" aria-label="Order '+p.name+'" data-order="'+p.id+'">'+studio(p,eager?'eager':'lazy')+'<span class="add">'+icon('plus')+'</span></button><div class="cardinfo"><div><a class="productlink" href="'+p.slug+'/">'+p.name+'</a><p>'+p.display+'</p></div><button data-order="'+p.id+'" class="mini">Order</button></div></article>'}


const P=products,I=icon;
const $=(s,root=document)=>root.querySelector(s),all=(s,root=document)=>[...root.querySelectorAll(s)]
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
function pageURL(url){
 const result=new URL(url,document.baseURI)
 if(result.protocol==='file:'&&result.pathname.endsWith('/'))result.pathname+='index.html'
 return result
}
if(location.protocol==='file:'){
 const localize=root=>root.querySelectorAll('a[href]').forEach(a=>{if(a.protocol==='file:')a.href=pageURL(a.href).href})
 localize(document)
 new MutationObserver(entries=>{for(const change of entries)if(change.addedNodes.length)localize(change.target)}).observe(document.body,{subtree:true,childList:true})
}
const query=new URLSearchParams(location.search),page=document.body.dataset.page
const menu=$('#menu'),order=$('#order'),review=$('#review'),film=$('#film'),zoom=$('#zoom')
const closeButton=`<button type="button" class="round closebtn" data-dismiss aria-label="Close">${I('close')}</button>`
const show=d=>{if(!d.open)d.showModal(); d.scrollTop=0}
$('.burger').onclick=e=>{show(menu); e.currentTarget.setAttribute('aria-expanded','true')}
menu.onclose=()=>$('.burger').setAttribute('aria-expanded','false')
$('.skip').onclick=e=>{e.preventDefault();$('#main').tabIndex=-1;$('#main').focus()}
for(const d of all('dialog'))d.addEventListener('click',e=>{
 if(e.target.closest('[data-dismiss]'))return d.close()
 if(e.target!==d)return
 const b=d.getBoundingClientRect()
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()
})
$('#quick').onsubmit=e=>{e.preventDefault(); location.assign(pageURL('shop/?q='+encodeURIComponent(e.target.querySelector('input').value.trim()),document.baseURI))}
const features=all('[data-feature]')
const featureLinks=['about/','kotish-biotech/','ayutics-derma/']
function highlight(i){features.forEach((e,n)=>e.setAttribute('aria-pressed',n===i))}
features.forEach((b,i)=>{
 b.onpointerenter=e=>{if(e.pointerType==='mouse')highlight(i)}
 b.onfocus=()=>highlight(i)
 b.onclick=()=>location.assign(pageURL(featureLinks[i]))
})
if(features.length)$('.rotor').onmouseleave=()=>highlight(1)
all('[data-tab]').forEach((button,i)=>button.onclick=()=>{
 all('[data-tab]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 all('.questionlist').forEach((list,j)=>{list.hidden=i!==j;if(i===j&&!$('details[open]',list))$('details',list).open=true})
})
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'')
if($('.shop')){
 let range=+$('.shop').dataset.line
 const search=$('#search'),type=$('#category'),reset=$('#reset')
 search.value=query.get('q')||''
 type.value=query.get('type')||''
 if(type.selectedIndex<0)type.selectedIndex=0
 function render(update=true){
  const term=norm(search.value)
  for(const opt of Array.from(type.options))opt.hidden=Boolean(opt.value)&&range>=0&&!P.some(p=>p.line===lines[range]&&p.type===opt.value)
  if(type.selectedOptions[0]?.hidden)type.value=''
  const items=P.filter(p=>(range===-1||p.line===lines[range])&&(!type.value||type.value===p.type)&&(!term||norm([p.name,p.slug,p.type,p.description,p.line,p.display,p.id===24?'ultra dry skin':''].join(' ')).includes(term)))
  $('#listing').innerHTML=items.length?`<div class="grid">${items.map((p,i)=>card(p,i<3)).join('')}</div>`:'<div class="empty"><h3>No matching products</h3><p>Try a different name or product type.</p><button class="outline" data-clear>Clear filters</button></div>'
  $('#count').textContent=items.length+' product'+(items.length===1?'':'s')
  reset.hidden=!term&&!type.value&&range<0
  all('[data-line-id]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.lineId===range))
  if(page!=='place-your-order'){
    $('.shop h1').textContent=lines[range]||'Our Products'
    if(update){
     const url=new URL((paths[range]||'shop')+'/',document.baseURI)
     if(search.value.trim())url.searchParams.set('q',search.value.trim())
     if(type.value)url.searchParams.set('type',type.value)
     if(location.protocol!=='file:')history.replaceState(null,'',url)
     document.title=(lines[range]||'Shop all products')+' | Kotish Biotech'
     $('.subhead p').textContent=range===1?'Personal care, skin care and nutrition from Ayutics Derma.':range===0?'Explore medicines and supplements by name, ingredient or form.':'Search by product or ingredient. Select a pack to request an order.'
    }
  }
 }
 all('[data-line-id]').forEach(b=>b.onclick=()=>{range=+b.dataset.lineId;type.value='';render()})
 search.oninput=()=>render();type.onchange=()=>render()
 reset.onclick=()=>{range=-1;type.value='';search.value='';render();search.focus()}
 $('#listing').onclick=e=>{if(e.target.closest('[data-clear]'))reset.click()}
 render(false)
}
const phoneOK=v=>/^\+?[\d\s().-]+$/.test(v)&&/^[1-9]\d{7,14}$/.test(v.replace(/\D/g,'').replace(/^0/,''))
function valid(form){
 for(const inp of all('input,textarea',form)){
  let msg=''
  if(inp.required&&!inp.value.trim())msg='Please complete this field.'
  else if(inp.type==='tel'&&!phoneOK(inp.value.trim()))msg='Enter a valid phone number with 8 to 15 digits.'
  else if(inp.type==='email'&&inp.value&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value.trim()))msg='Enter your full email address.'
  else if(inp.type==='file'&&inp.files.length&&(!/\.(docx?|pdf)$/i.test(inp.files[0].name)||inp.files[0].size>5*1024*1024))msg='Select a PDF, DOC or DOCX up to 5 MB.'
  inp.setCustomValidity(msg)
 }
 return form.reportValidity()
}
document.addEventListener('input',e=>e.target.setCustomValidity?.(''))
function values(form){return Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,typeof v==='string'?v.trim():v]))}
function preview(kind,subject,message,file){
 const job=kind==='job',hasFile=job&&file?.size>0
 const canShare=hasFile&&navigator.canShare?.({files:[file]})
 const mail='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message)
 review.innerHTML=`<div class="panel review"><div class="paneltop"><h2>Review your ${job?'application':kind==='order'?'order request':'enquiry'}</h2>${closeButton}</div>
 <pre>${esc(message)}</pre>
 <p>${job?`Send your CV to ${email}. ${hasFile?`Attach <b>${esc(file.name)}</b> in your email app before sending. An email link can’t attach it automatically.`:'Attach your CV in your email app before sending.'}`:`Choose where to send this to Kotish. Tap Send in the app to finish. ${kind==='order'?'Kotish will confirm availability, prescription requirements and pricing.':''}`}</p>
 <div class="actions">
 ${job?'':`<a class="btn" href="${esc(wa(message))}" rel="noopener noreferrer" target="_blank">${I('wa')} Continue to WhatsApp</a>`}
 <a class="${job?'btn':'outline'}" href="${esc(mail)}">${I('mail')} Open email</a>
 ${canShare?'<button class="outline" id="sharecv">Share with CV</button>':''}</div>
 <button class="copymsg">${I('copy')} Copy message</button><br><button class="edit" data-dismiss>Edit details</button><p class="note" role="status"></p></div>`
 const status=$('[role=status]',review)
 $('.copymsg',review).onclick=async()=>{try{await navigator.clipboard.writeText(message); status.textContent='Message copied.'}catch{let r=document.createRange();r.selectNodeContents($('pre',review));let s=getSelection();s.removeAllRanges();s.addRange(r);status.textContent='Message selected. Use Copy on your device.'}}
 if(canShare)$('#sharecv').onclick=async()=>{try{await navigator.share({title:subject,text:message+'\nRecipient: '+email,files:[file]})}catch(e){if(e.name!=='AbortError')status.textContent='Open your email app and attach your CV manually.'}}
 show(review)
}
const person=d=>`Name: ${d.name}
Phone: ${d.phone}
Email: ${d.email}
City: ${d.city}`
const contact=$('.contactform')
if(contact){
 const job=contact.dataset.kind==='job'
 if(!job){
  if(query.get('topic')==='quote')contact.elements.topic.value='Request a quote'
  if(P.some(p=>p.slug===query.get('product')))contact.elements.product.value=query.get('product')
 }
 contact.onsubmit=e=>{
  e.preventDefault();if(!valid(contact))return
  const d=values(contact),name=P.find(p=>p.slug===d.product)?.name
  if(job)preview('job','Career application — '+d.name,`Hello Kotish Biotech,

I would like to apply for ${d.role||'a suitable role'} at Kotish Biotech.
${person(d)}${d.years?'\nYears of experience: '+d.years:''}

${d.message}`.trim(),d.cv)
  else preview('contact',d.topic+' — '+d.name,`Hello Kotish Biotech,

${d.topic}${name?' — '+name:''}
${d.message}

${person(d)}
Preferred reply: ${d.reply}`)
 }
}
function orderRow(id){
 const p=P[id]
 return `<div class="orderrow">
 <div class="thumb">${studio(p,'eager')}</div>
 <div class="formgrid">
 <label class="span">Product<select class="prod">${P.map(o=>`<option value="${o.id}" ${o.id===id?'selected':''}>${o.name}</option>`).join('')}</select></label>
 <label>Strength / pack<select class="variant">${variants(p)}</select></label>
 <label>Quantity (packs)<span class="quantity"><button type="button" data-step="-1" aria-label="Decrease quantity">${I('minus')}</button><input type="number" inputmode="numeric" aria-label="Quantity of packs" min="1" max="999" step="1" required value="1"><button type="button" data-step="1" aria-label="Increase quantity">${I('plus')}</button></span></label>
 <label class="span other" hidden>Strength or size on your prescription or pack<input maxlength="80" placeholder="Enter the exact label, including mg, ml or IU"></label>
 <div class="span fields"><a href="${p.slug}/" class="linktext see">Product details</a><button class="remove linktext" type="button">Remove</button></div></div></div>`
}
function variants(p){return `<option>${p.display}</option><option>Confirm with Kotish</option><option value="specify">Specify label details…</option>`}
function openOrder(id){
 order.innerHTML=`<form method="dialog" class="panel" id="basket">
 <div class="paneltop"><h2>Request an order</h2>${closeButton}</div><p>Check the pack and quantity for each item.</p>
 <div class="orderrows">${orderRow(id)}</div>
 <button class="addrow" type="button">${I('plus')} Add another product</button>
 <h3>Your contact details</h3>
 <div class="formgrid"><label>Full name *<input name="name" autocomplete="name" maxlength="80" required placeholder="Your name"></label>
 <label>Mobile number *<input name="phone" type="tel" autocomplete="tel" maxlength="20" required placeholder="+91"></label>
 <label>Email address *<input name="email" type="email" autocomplete="email" required maxlength="100" placeholder="you@example.com"></label>
 <label>City *<input name="city" maxlength="70" autocomplete="address-level2" required placeholder="Your city"></label>
 <label class="span">Order note (optional)<input name="note" maxlength="200" placeholder="Delivery area or preferred callback time"></label></div>
 <div class="orderfoot"><p class="note">Use the strength on your prescription. Please leave out medical history. Kotish will confirm your request.</p><button class="btn">Review request ${I('arrow')}</button></div></form>`
 const rows=$('.orderrows')
 const update=()=>{all('.remove',rows).forEach(b=>b.hidden=rows.children.length===1);$('.addrow',order).hidden=rows.children.length>=P.length;all('.quantity').forEach(group=>{const n=Number($('input',group).value);$('button:first-child',group).disabled=n<=1;$('button:last-child',group).disabled=n>=999})}
 $('.addrow',order).onclick=()=>{
  const ids=all('.prod',rows).map(s=>+s.value)
  let next=P.find(o=>!ids.includes(o.id))
  if(!next)return
  rows.insertAdjacentHTML('beforeend',orderRow(next.id));update();$('.prod',rows.lastElementChild).focus()
 }
 rows.oninput=update
 rows.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.classList.contains('remove'))b.closest('.orderrow').remove()
  else if(b.dataset.step){const q=$('input',b.parentElement);q.value=Math.max(1,Math.min(999,(Math.floor(+q.value)||1)+Number(b.dataset.step)));q.setCustomValidity('')}
  update()
 }
 rows.onchange=e=>{
  const s=e.target,r=s.closest('.orderrow')
  if(s.classList.contains('prod')){
   const p=P[+s.value]
   $('.thumb',r).innerHTML=studio(p,'eager');$('.see',r).href=pageURL(p.slug+'/').href
   $('.variant',r).innerHTML=variants(p);$('.other input',r).value=''
  }
  const other=$('.other',r);other.hidden=$('.variant',r).value!=='specify';$('input',other).required=!other.hidden
 }
 $('#basket').onsubmit=e=>{
  e.preventDefault();if(!valid(e.target))return
  const d=values(e.target)
  const lines=all('.orderrow',rows).map((r,i)=>{
   let v=$('.variant',r).value
   if(v==='specify')v=$('.other input',r).value.trim()+' (please verify)'
   const count=$('.quantity input',r).value
   return `${i+1}. ${P[+$('.prod',r).value].name} — ${v} — ${count} pack${count==='1'?'':'s'}`
  }).join('\n')
  preview('order','Order enquiry — '+d.name,`Hello Kotish Biotech,

Please confirm the price and availability of the following items.

${lines}

${person(d)}${d.note?'\nOrder note: '+d.note:''}`)
 }
 update();show(order)
}
document.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-order],[data-zoom],[data-film]')
 if(!trigger)return
 if(trigger.hasAttribute('data-order'))openOrder(+trigger.dataset.order)
 if(trigger.hasAttribute('data-zoom')){zoom.innerHTML=closeButton+studio(P[+trigger.dataset.zoom],'eager');show(zoom)}
 if(trigger.hasAttribute('data-film'))playStory(+trigger.dataset.film)
})
if(page==='place-your-order')openOrder(0)
const slides=[
 ['physician','Our approach to care','Since 2018, Kotish Biotech has worked to make healthcare more affordable and accessible.'],
 ['lab','Quality assurance','Our quality assurance team checks products against quality standards and international guidelines.'],
 ['doctor','Two product ranges','Explore 21 Kotish Biotech products and 7 Ayutics Derma products, from medicines to personal care.']
]
let active=0
function changeStory(dir){
 active=(active+dir+slides.length)%slides.length
 const [img,title]=slides[active]
 const el=$('.watch')
 el.dataset.film=active
 $('.caption',el).textContent=title
 $('img',el).src='assets/'+img+'.png';$('img',el).alt=title
 el.classList.toggle('green',active===2)
 for(const [cls,offset] of [['.before',2],['.after',1]]){
  let item=$(cls)
  const src=slides[(active+offset)%slides.length][0]
  item.style.backgroundImage='url(assets/'+src+'.png)'
  item.style.backgroundColor='#b5bd8c'
 }
}
if($('.watch')){
 $('.before').onclick=()=>changeStory(-1);$('.after').onclick=()=>changeStory(1)
 let touchX
 $('.carousel').addEventListener('touchstart',e=>touchX=e.touches[0].clientX,{passive:true})
 $('.carousel').addEventListener('touchend',e=>{const delta=e.changedTouches[0].clientX-touchX;if(Math.abs(delta)>55)changeStory(delta<0?1:-1)},{passive:true})
 changeStory(0)
}
function playStory(first){
 let cursor=first,playing=true,time=0,last=performance.now(),tick
 const paint=()=>{
  const [name,heading,description]=slides[cursor]
  film.innerHTML=`${closeButton}<div class="movie ${name==='doctor'?'green':''}"><img src="assets/${name}.png" alt=""><span class="brand">${brand}</span><div class="scene"><h2>${heading}</h2><p>${description}</p><div class="controls"><button data-prev aria-label="Previous chapter">${I('left')}</button><button data-play aria-label="${playing?'Pause':'Play'}">${I(playing?'pause':'play')}</button><button data-next aria-label="Next chapter">${I('right')}</button><progress aria-label="Story progress" max="18" value="${cursor*6}"></progress></div></div></div>`
  $('[data-play]',film).onclick=()=>{if(time>=6){cursor=0;time=0}playing=!playing;paint();$('[data-play]',film).focus()}
  $('[data-prev]',film).onclick=()=>{cursor=(cursor+2)%3;time=0;paint();$('[data-prev]',film).focus()}
  $('[data-next]',film).onclick=()=>{cursor=(cursor+1)%3;time=0;paint();$('[data-next]',film).focus()}
 }
 paint();show(film)
 tick=setInterval(()=>{let now=performance.now();if(playing){
  time+=(now-last)/1000
  if(time>=6){if(cursor===2){playing=false;time=6}else{cursor++;time=0}paint()}
  $('progress',film).value=cursor*6+time
 }last=now},100)
 film.onclose=()=>{clearInterval(tick);film.innerHTML=''}
}


})();
