'use strict'
const shots=[["Prikazi/01-pred-kucom.webp","Pred kućom",0,9.1,-24.86,7.23,-10,80],["Prikazi/02-ulaz.webp","Ulaz",1,7.7,-12.52,8.46,-9.6,79],["Prikazi/03-garaza.webp","Garaža",1,5.93,-7.59,2.4,-10.65,92],["Prikazi/04-predsoblje.webp","Predsoblje",1,9.03,-9.54,9.09,-4.21,83],["Prikazi/05-tus-i-wc.webp","Tuš i WC",1,8.24,-8.04,6.83,-7.82,102],["Prikazi/06-soba-u-prizemlju.webp","Soba u prizemlju",1,10.08,-8.48,12.5,-9.6,93],["Prikazi/07-soba-u-prizemlju.webp","Soba u prizemlju",1,11.4,-9.6,11.8,-13.6,79],["Prikazi/08-hodnik.webp","Hodnik",1,9.03,-6.68,8.63,-1.3,91],["Prikazi/09-kuhinja.webp","Kuhinja",1,9.24,-3.6,4.29,-1.77,84],["Prikazi/10-ostava.webp","Ostava",1,4.12,-4.03,3.54,-5.67,96],["Prikazi/11-kuhinja.webp","Kuhinja",1,5.12,-2.36,4.23,0,79],["Prikazi/12-blagovaonica.webp","Blagovaonica",1,6.64,-1.14,11.3,-2.83,84],["Prikazi/13-dnevni-boravak.webp","Dnevni boravak",1,9.52,-1.02,11.71,-5.22,86],["Prikazi/14-dnevni-boravak.webp","Dnevni boravak",1,10.9,-4.65,8.65,-0.5,88],["Prikazi/15-stubiste.webp","Stubište",1,9.92,-4.38,6.18,-5.05,80],["Prikazi/16-stubiste.webp","Stubište",1,5.05,-5.67,8.4,-5.67,85],["Prikazi/17-hodnik-na-katu.webp","Hodnik na katu",2,7.99,-4.6,9.36,-6.62,91],["Prikazi/18-djecja-soba-1.webp","Dječja soba 1",2,9.29,-7.42,9.55,-10.54,88],["Prikazi/19-garderoba.webp","Garderoba",2,11.68,-8.04,12.17,-10.41,93],["Prikazi/20-djecja-soba-2.webp","Dječja soba 2",2,10.29,-5.27,12.72,-5.29,91],["Prikazi/21-garderoba.webp","Garderoba",2,11.53,-2.61,12.55,-1.23,93],["Prikazi/22-roditeljska-soba.webp","Roditeljska soba",2,9.56,-4.02,8.94,-0.51,86],["Prikazi/23-roditeljska-soba.webp","Roditeljska soba",2,8.14,-0.65,10.19,-2.15,86],["Prikazi/24-roditeljska-soba.webp","Roditeljska soba",2,8.88,-1.09,8.83,6.7,79],["Prikazi/25-garderoba.webp","Garderoba",2,6.91,-3.62,5.92,-1.67,91],["Prikazi/26-kupaonica.webp","Kupaonica",2,5.2,-7.18,6.68,-9.6,86],["Prikazi/27-kupaonica.webp","Kupaonica",2,5.02,-8.8,7.38,-8.24,91],["Prikazi/28-kupaonica.webp","Kupaonica",2,6.34,-8.69,5.34,-10.65,88],["Prikazi/29-veseraj.webp","Vešeraj",2,4.31,-8.86,2.44,-9.22,96],["Prikazi/30-veseraj.webp","Vešeraj",2,2.41,-8.36,3.6,-9.92,90],["Prikazi/31-stubiste.webp","Stubište",2,8.55,-5.64,5.1,-5.7,86],["Prikazi/32-stubiste.webp","Stubište",1,5.03,-4.47,9.25,-4.62,85],["Prikazi/33-blagovaonica.webp","Blagovaonica",1,8.46,-4.58,8.35,1.52,81],["Prikazi/34-terasa.webp","Terasa",3,9.66,0.68,3.5,1.77,82],["Prikazi/35-ljetna-kuhinja.webp","Ljetna kuhinja",3,6.2,1.65,3.12,1.52,90],["Prikazi/36-terasa.webp","Terasa",3,8.1,1.66,8.4,12,84],["Prikazi/37-nadstresnica.webp","Nadstrešnica",3,16.4,6.3,8,2,82],["Prikazi/38-terasa.webp","Terasa",3,15.13,8.27,8.07,1.34,79],["Prikazi/39-igraliste.webp","Igralište",3,15.9,11.8,8.3,1,86],["Prikazi/40-vrt.webp","Vrt",3,2,9,8,0,87],["Prikazi/41-vocnjak.webp","Voćnjak",3,8.6,15.2,3.12,18.3,81],["Prikazi/42-povrtnjak.webp","Povrtnjak",3,15.6,15,10.9,22,88],["Prikazi/43-pogled-iz-vrta.webp","Pogled iz vrta",3,12.95,23.1,7.94,8,82]]
const stops=[[[2,50,59,"Uđi u kuću"],[3,31,57],[38,88,68,"Iza kuće"]],[[4,52,61],[3,12,65]],[[4,88,64,"Prema hodniku"],[1,29,53,"Pred kuću"]],[[5,23,61],[6,86,62],[8,50,57,"Dnevni prostor"]],[[4,66,74,"Izlaz u predsoblje"],[6,83,56,"Soba preko puta"]],[[7,84,38,"Pogled na ulicu"],[4,14,69]],[[6,24,71,"Natrag u sobu"],[8,76,71,"Prema dnevnom boravku"]],[[9,37,71],[13,87,56,"Kutak uz kamin"],[34,54,49],[15,11,69]],[[10,31,63],[11,64,46,"Pogled kroz prozor"],[12,77,76],[15,9,66]],[[9,48,74,"Natrag u kuhinju"],[11,81,39,"Prozor kuhinje"]],[[12,76,68,"Prema blagovaonici"],[35,45,43,"Pogledaj roštilj"],[9,15,66]],[[13,69,55,"Kutak uz kamin"],[34,7,63],[14,45,74,"Pogled prema stolu"]],[[14,69,65,"Pogled prema vrtu"],[15,88,49],[12,16,65]],[[15,12,68],[9,21,50],[34,49,59]],[[16,56,60,"Popni se"],[9,87,64]],[[17,46,67,"Na kat"],[18,46,43],[26,20,50]],[[18,57,58],[20,12,61],[22,92,54],[26,42,76]],[[19,87,48,"Garderoba"],[17,23,73],[20,49,73,"Bočna dječja soba"]],[[18,88,70,"Dječja soba 1"],[20,49,75,"Dječja soba 2"]],[[21,14,58,"Garderoba"],[17,48,77],[22,86,50]],[[20,29,71,"Dječja soba 2"],[22,71,74]],[[23,34,73,"Drugi pogled"],[24,56,44,"Pogled na vrt"],[25,12,57]],[[24,10,57,"Pogled kroz prozor"],[25,76,46],[17,89,61]],[[23,27,73,"Natrag u sobu"],[25,69,74],[36,54,44,"U vrt"]],[[22,14,43],[26,52,74,"Prema kupaonici"]],[[27,24,59,"Umivaonici"],[28,76,67,"Kada"],[29,48,79]],[[26,82,63,"Tuš"],[28,58,77,"Kada"],[29,31,56]],[[27,14,65,"Umivaonici"],[29,87,66]],[[30,28,67,"Perilica i sušilica"],[26,74,75]],[[31,23,59,"Povratak niz stube"],[29,70,72]],[[32,55,67,"Na podest"],[26,8,66,"Kupaonica"]],[[33,51,59,"Siđi u prizemlje"],[13,38,40]],[[34,52,56,"Izađi na terasu"],[9,11,61],[13,87,66]],[[35,40,61],[36,80,68,"Pogled prema vrtu"],[33,12,59]],[[34,40,74,"Natrag na terasu"],[36,87,65],[11,12,49,"Pogled iz kuhinje"]],[[37,85,66,"Uz kuću"],[39,60,58],[42,72,48],[41,19,53]],[[38,39,69,"Pogled na terasu"],[35,70,53],[39,88,63]],[[34,40,60],[35,70,58],[39,86,72],[40,14,69,"Druga strana"]],[[40,23,65,"Druga strana vrta"],[38,52,58],[41,83,72]],[[41,14,71],[34,52,61],[35,78,59]],[[42,71,68],[43,26,70]],[[43,63,69],[41,22,57]],[[1,16,65,"Pred kuću"],[39,48,60],[38,49,40],[42,83,71]]]
const choices={"facade":["Obloga garaže",[[1,15.7,62]],[["","Prirodni kamen","#dfc8a9"],["drvo","Drvene letvice","#a26a38"],["zid","Bijela žbuka","#f6f2eb"]]],"floor":["Pod u predsoblju",[[4,57,79]],[["","Prirodni hrast","#bd8958"],["parket","Riblja kost","#805639"],["kamen","Svijetli kamen","#e4d6bd"]]],"sofa":["Presvlaka kauča",[[8,72,65],[12,39,62],[13,53,79],[14,78,68]],[["","Prirodni lan","#eddfc9"],["maslina","Maslinasta","#717248"],["plava","Petrolej plava","#225067"]]],"kitchen":["Kuhinjske fronte",[[9,38,47]],[["","Slonovača","#f1e7d4"],["kadulja","Kadulja","#98a38e"],["orah","Orah","#815234"]]],"tile":["Kupaonske pločice",[[26,33,38],[27,14,54],[28,32,49]],[["","Vapnenac","#d4c2a8"],["grafit","Grafit","#565656"],["teraco","Teraco","#e8ddcb"]]]}
const zones=['Prilaz','Prizemlje','Kat','Vrt']
const $=id=>document.getElementById(id)
const num=n=>String(n).padStart(2,'0')
const icons={
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 cube:'<path d="M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10"/>',
 full:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
 small:'<path d="M10 4v6H4m16 0h-6V4M4 14h6v6m4 0v-6h6"/>',
 left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
 play:'<path fill="currentColor" d="M6 4v16l14-8Z"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>',check:'<path d="m5 13 4 4L19 7"/>',
 up:'<path stroke-width="2.6" d="m5 15 7-7 7 7"/>',
 palette:'<path d="M4 19V5a1 1 0 0 1 1-1h5v14a3 3 0 0 1-6 0M10 10l5-5 4 4-9 10M6 21h15v-6h-7"/><circle cx="7" cy="17.5" r=".6"/>',
 eye:'<path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>'
}
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>'
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const button=(txt,fn,par)=>{const b=document.createElement('button');b.textContent=txt;b.onclick=fn;par.append(b);return b}
const house='M0 -13.15H6.65V-11.65H13.7V0H2.42V-6.13H0Z'
const loft='M.95 -11.48H13.7V0H2.42V-6.13H.95Z'
const walls=['','M6.5 -13.15V-10.37M6.5 -9.43V-6.2H8.47V-7.75M8.47 -8.57V-8.92H6.5M9.65 -11.65V-9.25M9.65 -8.35V-7.17H13.7M2.42 -3.94H3.5M4.41 -3.94H7.89M4.41 -3.94V-6.2M5.5 -5.08H7.89','M2.42 -6.13H7.85M5.3 -6.13V-3.91H8.8M9.91 -3.91H11.23V0M7.42 0V-2.85M7.42 -3.7V-3.91M2.42 -3.91H5.3M4.5 -6.13V-8.39M4.5 -9.32V-11.48M7.7 -11.48V-7.54M7.7 -6.75V-6.13M7.7 -7.46H8.8M9.75 -7.46H13.7M10.26 -7.46V-5.77M10.26 -4.8V-3.91M11.5 -11.48V-9.01M11.5 -8.1V-7.46M11.23 -2.91H11.39M12.23 -2.91H13.7M5.5 -5.08H7.89']
function plan(frame,map,off=false){
 const [,name,lev,x,y,tx,ty,angle]=frame
 const outer=lev===0||lev===3
 const view=['-7 -3 32 32','-1.6 -1.65 16.9 16.9','-1.6 -2.65 16.9 16.9','-9 -32.5 36 36'][lev]
 const rot=Math.atan2(ty-y,tx-x)*180/Math.PI
 const rad=(outer?5.8:2.85), r=angle*Math.PI/360, dx=rad*Math.cos(r),dy=rad*Math.sin(r)
 const sw=outer?.39:.18
 const stairs=Array.from({length:8},(_,j)=>'M'+(5.58+.29*j)+' -6.15V-3.99').join('')
 let land=''
 if(outer){
 land='<path d="M-1 -22L18.8 -19.65V27.78L-1 31.95Z" fill="#b9c9a0" fill-opacity=".29" stroke="#bfd3bc" stroke-width=".34"/><path d="M-7 -25L25 -21" stroke="#eeecdc" stroke-opacity=".33" stroke-width="4.7"/><path d="M3.3 -13.1V-21M8.2 -11.56V-21" stroke="#f3e8cd" stroke-width="1.5" opacity=".58"/><rect x="2.42" y="0" width="11.28" height="3.05" fill="#efcf98"/><rect x="4.1" y="5.6" width="8" height="5.6" rx=".7" fill="#d2a270"/><path d="M15.9 -18V13L12.95 20V28" stroke="#ded5be" stroke-width=".72" opacity=".65"/>'
 ;[[3,15],[3.6,20.5],[3.7,25],[7,18]].forEach(([u,v])=>land+='<circle cx="'+u+'" cy="'+v+'" r="1.52" fill="#9dbb87" stroke="#b6ce9e" stroke-width=".18"/>')
 for(let j=0;j<6;j++) land+='<rect x="'+(8.7+(j%3)*2.1)+'" y="'+(19+Math.floor(j/3)*4.1)+'" width="1.3" height="3.1" fill="#c1d494"/>'
 }else land='<path d="'+stairs+'" stroke="#909a92" stroke-width=".1"/>'
 let shape='<path d="'+(lev===2?loft:house)+'" fill="#f3f1e7" fill-opacity="'+(outer?.9:.16)+'" stroke="#f3f1e7" stroke-width="'+sw*1.35+'"/>'
 if(!outer) shape+='<path d="'+walls[lev]+'" stroke="#ecebe4" stroke-width="'+sw+'"/>'
 map.dataset.view=view;let marker='<g transform="translate('+x+' '+y+') rotate('+rot+')"><path d="M0 0L'+dx+' '+dy+' A'+rad+' '+rad+' 0 0 0 '+dx+' '+(-dy)+' Z" fill="#ffb258" opacity=".65"/><path d="M0 0H'+rad+'" stroke="#ffb258" stroke-width="'+sw+'"/><circle r="'+sw*2.85+'" fill="#ff8238" stroke="white" stroke-width="'+sw*1.18+'"/></g>'
 map.innerHTML='<svg viewBox="'+view+'" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1 -1)" fill="none" stroke-linejoin="round" stroke-linecap="round">'+land+shape+(off?'':marker)+'</g></svg>'
}

let selected={}
try{selected=JSON.parse(localStorage.getItem('kuca-setnja-29')||'{}')||{}}catch{}
const group=n=>Object.keys(choices).find(k=>choices[k][1].some(p=>p[0]===n))
const render=(n,raw=false,original=false)=>{
 const base=shots[n-1][0],key=group(n),v=choices[key]?.[2][selected[key]]?.[0]
 if(raw)return base.replace('Prikazi','SketchUp')
 return !original&&v?'Varijante/'+num(n)+'-'+v+'.webp':base
}
let pos=0,request=1,token=0,layer=0,cad=false,playing=false,timer,hideTimer,hint=true
const layers=$('pictures').querySelectorAll('img'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function auto(){
 clearTimeout(timer)
 if(playing&&!document.hidden)timer=setTimeout(()=>show(request+1),6300)
}
function playback(on){
 playing=on
 $('play').innerHTML='<i>'+icon(on?'pause':'play')+'</i>'
 $('play').title=on?'Zaustavi šetnju':'Pokreni šetnju'
 $('play').setAttribute('aria-label',$('play').title)
 auto()
}
function step(n,x=50,y=51){
 playback(false)
 show(n,'walk',x,y)
}
function makePoint(x,y,label,action,gold=false,intro=false){
 const el=button('',action,$('points'))
 el.className='spot'+(gold?' swatch':'')+(intro?' intro':'')+(x<19?' west':x>80?' east':'')
 el.style.left=x+'%';el.style.top=y+'%'
 el.innerHTML='<i>'+icon(gold?'palette':'up')+'</i><span>'+label+'</span>'
 el.setAttribute('aria-label',label)
}
function points(){
 clearTimeout(hideTimer)
 const spot=$('points')
 spot.replaceChildren()
 const intro=hint&&pos===1
 stops[pos-1].forEach(([to,x,y,name],i)=>{
  makePoint(x,y,name||shots[to-1][1],()=>step(to,x,y),false,intro&&i===0)
 })
 const key=group(pos)
 if(key&&!cad){
  const [name,places]=choices[key], [,x,y]=places.find(a=>a[0]===pos)
  makePoint(x,y,name,options,true,intro)
 }
 if(intro){hint=false;hideTimer=setTimeout(()=>spot.querySelectorAll('.intro').forEach(e=>e.classList.remove('intro')),5000)}
}
function preload(src){const im=new Image(); im.src=src}
async function show(n,kind='walk',x=50,y=51,base=false){
 clearTimeout(timer)
 n=((n-1+shots.length)%shots.length)+1
 request=n
 const id=++token,old=layers[layer],pic=layers[1-layer],source=render(n,cad,base)
 $('status').hidden=true
 pic.getAnimations().forEach(a=>a.cancel())
 pic.style.opacity=0
 pic.src=source
 try{await pic.decode()}catch(err){
 if(id!==token)return
 $('status').textContent='Slika se nije otvorila. Provjeri je li mapa šetnje raspakirana.'
 $('status').hidden=false
 playback(false);return
 }
 if(id!==token)return
 const duration=!pos||reduced||kind==='instant'?0:kind==='walk'?820:310
 old.getAnimations().forEach(a=>a.cancel())
 old.style.zIndex=0;old.style.opacity=pos?1:0
 pic.style.zIndex=1;pic.style.opacity=1
 if(duration){
 const opts={duration,easing:'cubic-bezier(.21,.7,.25,1)'}
 const walk=kind==='walk'
 if(walk){
 old.style.transformOrigin=x+'% '+y+'%'
 old.animate([{transform:'scale(1)'},{transform:'scale(1.09)'}],opts)
 }
 pic.style.transformOrigin='center'
 pic.animate([{opacity:0,transform:walk?'scale(1.035)':'none'},{opacity:1,transform:'none'}],opts)
 }
 const moved=n!==pos
 layer=1-layer;pos=n
 const frame=shots[n-1]
 $('wash').style.backgroundImage='url("'+source+'")'
 pic.alt=frame[1]+(cad?' · SketchUp':'')
 old.alt=''
 if(moved){
 $('room').textContent=frame[1]
 $('count').textContent=num(n)+' / '+shots.length
 $('floor').textContent=zones[frame[2]]
 $('progress').style.width=n/shots.length*100+'%'
 if(duration)$('heading').animate([{opacity:.25,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:500})
 plan(frame,$('map'))
 try{history.replaceState(null,'','#'+num(pos))}catch{}
 }
 if(moved||kind==='cad'||kind==='walk')points()
 $('cad').setAttribute('aria-pressed',String(cad))
 $('cad').querySelector('span').textContent=cad?'Prikaz':'SketchUp'
 if(moved){
 preload(render(n%43+1,cad));preload(render(n===1?43:n-1,cad))
 }
 auto()
}
function options(){
 playback(false)
 const key=group(pos)
 if(!key||cad)return
 const [title,places,colors]=choices[key]
 const [,x,y]=places.find(p=>p[0]===pos)
 const d=$('materials')
 d.classList.toggle('above',y>53)
 d.classList.toggle('left',x>50)
 $('materialname').textContent=title
 const panel=$('samples')
 panel.replaceChildren()
 const update=()=>{
  Array.from(panel.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===(selected[key]||0))))
  $('compare').disabled=!selected[key]
 }
 colors.forEach(([file,label,color],i)=>{
  const b=button('',()=>{
   selected[key]=i
   try{localStorage.setItem('kuca-setnja-29',JSON.stringify(selected))}catch{}
   update();show(pos,'material')
  },panel)
  b.innerHTML='<b style="--color:'+color+'"><i>'+icon('check')+'</i></b>'+label
  if(file)preload('Varijante/'+num(pos)+'-'+file+'.webp')
 })
 update()
 d.showModal()
}
let comparing=false
function original(){if(!comparing){comparing=true;show(pos,'instant',50,50,true)}}
function restore(){if(comparing){comparing=false;show(pos,'instant')}}
const hold=$('compare')
hold.onpointerdown=e=>{if(hold.disabled)return;hold.setPointerCapture(e.pointerId);original()}
hold.onpointerup=hold.onpointercancel=hold.onlostpointercapture=restore
hold.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();original()}}
hold.onkeyup=hold.onblur=restore
$('materials').onclose=restore
$('apply').onclick=()=>$('materials').close()
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close()
 d.addEventListener('click',e=>{
 if(e.target!==d)return
 const b=d.getBoundingClientRect()
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()
 })
})
function tabs(root,names,key,fn){
 const host=$(root)
 host.replaceChildren()
 names.forEach((s,i)=>{
 const b=button(s,()=>fn(i),host)
 b.setAttribute('aria-pressed',String(i===key))
 })
}
function catalog(filter=0){
 playback(false)
 const d=$('catalog'),host=$('tiles')
 tabs('filters',['Sve',...zones,'Materijali'],filter,catalog)
 host.replaceChildren()
 for(let n=1;n<=shots.length;n++){
  const item=shots[n-1]
  if(filter===5?!group(n):filter&&item[2]!==filter-1)continue
  const b=button('',()=>{d.close();cad=false;step(n)},host)
  b.innerHTML='<img loading="lazy" decoding="async" alt="" src="'+item[0].replace('Prikazi','Minijature')+'"><em>'+num(n)+'</em>'+item[1]+(group(n)?'<i>'+icon('palette')+'</i>':'')
  if(n===pos)b.classList.add('selected')
 }
 if(!d.open)d.showModal()
 host.scrollTop=0
 host.querySelector('.selected')?.scrollIntoView({block:'nearest'})
}
function atlas(lev=shots[pos-1][2]){
 playback(false)
 const d=$('atlas'),root=$('plan'),list=$('places'),now=shots[pos-1],on=now[2]===lev
 tabs('zones',zones,lev,atlas)
 plan(on?now:shots.find(s=>s[2]===lev),root,!on)
 const [xmin,ymin,size]=root.dataset.view.split(' ').map(Number)
 list.replaceChildren()
 if(!d.open)d.showModal()
 const coords=[]
 for(let n=1;n<=shots.length;n++){
 const [,title,f,x,y]=shots[n-1]
 if(f!==lev)continue
 let action=()=>{d.close();step(n)}
 const b=button('',action,list)
 b.innerHTML='<small>'+num(n)+'</small>'+title
 const dot=button(num(n),action,root)
 dot.title=title
 dot.setAttribute('aria-label',num(n)+' '+title)
 const w=root.clientWidth,r=dot.offsetWidth*.53
 let u=(x-xmin)/size*w,v=(-y-ymin)/size*w
 let xx=u,yy=v
 for(let j=0;j<90;j++){
 const t=j*.93,rr=Math.sqrt(j)*r*.51
 xx=Math.min(w-r,Math.max(r,u+Math.cos(t)*rr))
 yy=Math.min(w-r,Math.max(r,v+Math.sin(t)*rr))
 if(coords.every(([a,b])=>Math.hypot(a-xx,b-yy)>=2*r))break
 }
 coords.push([xx,yy])
 dot.style.left=100*xx/w+'%';dot.style.top=100*yy/w+'%'
 if(n===pos){b.classList.add('selected');dot.classList.add('selected')}
 b.onmouseenter=()=>dot.style.background='#efba69'
 b.onmouseleave=()=>dot.style.background=''
 }
 list.scrollTop=0
 list.querySelector('.selected')?.scrollIntoView({block:'nearest'})
}
function compareCAD(){
 playback(false);cad=!cad
 show(pos,'cad')
}
function full(){
 if(document.fullscreenElement)document.exitFullscreen()
 else document.documentElement.requestFullscreen().catch(()=>$('full').hidden=true)
}
$('full').hidden=!document.fullscreenEnabled
document.onfullscreenchange=()=>$('full').innerHTML='<i>'+icon(document.fullscreenElement?'small':'full')+'</i>'
$('map').onclick=()=>atlas()
$('grid').onclick=()=>catalog()
$('cad').onclick=compareCAD
$('full').onclick=full
$('prev').onclick=()=>step(request-1,24)
$('next').onclick=()=>step(request+1,76)
$('play').onclick=()=>playback(!playing)
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!pos||document.querySelector('dialog[open]'))return
 switch(e.key.toLowerCase()){
 case 'arrowright':case 'pagedown':step(request+1,72);break
 case 'arrowleft':case 'pageup':step(request-1,28);break
 case 'home':step(1);break
 case 'end':step(shots.length);break
 case ' ':playback(!playing);break
 case 's':compareCAD();break
 case 'm':atlas();break
 case 'g':catalog();break
 case 'v':options();break
 case 'f':if(document.fullscreenEnabled)full();break
 default:return
 }
 e.preventDefault()
})
let start
$('viewer').addEventListener('pointerdown',e=>{if(!e.target.closest('button')&&e.button===0)start=[e.clientX,e.clientY]})
$('viewer').addEventListener('pointercancel',()=>start=null)
$('viewer').addEventListener('pointerup',e=>{
 if(!start)return
 const dx=e.clientX-start[0],dy=e.clientY-start[1]
 start=null
 if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3)step(request+(dx>0?-1:1))
 else if(playing)playback(false)
})
document.addEventListener('visibilitychange',auto)
show(Math.max(1,Math.min(shots.length,parseInt(location.hash.slice(1),10)||1)),'instant')
