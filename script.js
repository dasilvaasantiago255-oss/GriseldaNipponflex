const TEL="5493764175952",NOM="Griselda",$=id=>document.getElementById(id);
const wa=t=>"https://wa.me/"+TEL+"?text="+encodeURIComponent(t);
const IMG={
 "brazalete": "assets/brazalete.jpg",
 "purificador": "assets/purificador.jpg",
 "jarra": "assets/jarra.jpg",
 "plantillas": "assets/plantillas.jpg",
 "squeeze": "assets/squeeze.jpg",
 "racing": "assets/racing.jpg",
 "boca": "assets/boca.jpg",
 "colchon": "assets/colchon.jpg",
 "almohada": "assets/almohada.jpg",
 "combo": "assets/combo.jpg",
 "kit": "assets/kit.jpg"
};
const productos=[{"cat": "Descanso", "nombre": "Colchón Innovation FIR", "corto": "Densidad progresiva avanzada.", "imgs": ["colchon"], "desc": "Colchón de la línea Nipponflex con densidad progresiva avanzada, pensado para un descanso cómodo todas las noches.", "bloques": [["Características", ["Densidad progresiva avanzada", "Sistema de 6 capas", "Tecnologías: Ion Balls, FIR Power, Super Nanes y MFP", "Incluye controles remotos", "Garantía de 10 años (según el Kit Biohacking 7x24)"]], ["Conocé sus beneficios", ["Soporte progresivo y adaptación al cuerpo", "Materiales premium y duraderos", "Comodidad para tu descanso diario"]], ["Otros modelos de colchones", ["American FIR: materiales de distintas densidades y tecnología FIR.", "Evolution FIR G-Z: densidad progresiva G-Z, con distintos niveles de soporte.", "Quantum FIR G-Z: materiales especiales y tecnologías FIR.", "Star Prime FIR: tecnología de automasaje y materiales pensados para la comodidad."]]]}, {"cat": "Descanso", "nombre": "Almohada HiveDream", "corto": "Diseño alveolar tipo panal.", "imgs": ["almohada"], "desc": "Almohada con superficie alveolar tipo panal y funda blanca, pensada para acompañar tu descanso.", "bloques": [["Características", ["Superficie alveolar tipo panal", "Incluye funda blanca", "Parte del Combo Salud Biohacking Individual"]], ["Conocé sus beneficios", ["Comodidad para dormir", "Diseño pensado para el descanso"]], ["Otros modelos de almohadas", ["Eco Pillow FIR: materiales y tecnología FIR en su estructura.", "Sleep Cool FIR: comodidad y sensación agradable durante el descanso.", "Viscoflex FIR: material viscoelástico y tecnología FIR."]]]}, {"cat": "Bienestar", "nombre": "Brazalete FIR Íon", "corto": "Tecnología FIR e Ion Balls.", "imgs": ["brazalete", "racing", "boca"], "vars": ["Negro", "Celeste y blanco", "Azul y amarillo"], "desc": "Accesorio portátil para llevar en tus actividades cotidianas. Cuenta con diferentes diseños y presentaciones.", "bloques": [["Características", ["Incorpora tecnología FIR e Ion Balls", "Tecnología japonesa", "Diferentes diseños y colores", "Liviano, para usar todos los días"]], ["Conocé sus beneficios", ["Más energía", "Mejor descanso", "Promueve el rendimiento", "Bienestar en tu día a día"]]]}, {"cat": "Bienestar", "nombre": "Plantillas Insole Power", "corto": "Comodidad al caminar.", "imgs": ["plantillas"], "desc": "Plantillas para colocar dentro del calzado y caminar con más comodidad.", "bloques": [["Características", ["Se colocan dentro del calzado", "Diseño perforado", "Línea e-Energy by Nipponflex"]], ["Conocé sus beneficios", ["Comodidad al caminar", "Uso cotidiano"]]]}, {"cat": "Hidratación", "nombre": "Purificador Alcaline Max", "corto": "12 litros para tu hogar.", "imgs": ["purificador"], "desc": "Sistema de purificación de agua de la línea e-Energy, pensado para el uso diario en el hogar.", "bloques": [["Características", ["Capacidad: 12 litros (5 L superior + 7 L filtrada)", "Refil con duración de hasta 2.000 litros o 9 meses", "Con Ion Balls", "Imán de neodimio de 3.400 Gauss"]], ["Conocé sus beneficios", ["Agua más limpia y cristalina, con retención de partículas", "Mejor sabor y olor, con reducción de cloro", "Más seguridad en tu agua, con eficiencia bacteriológica", "Agua mineralizada, enriquecida con minerales naturales"]]]}, {"cat": "Hidratación", "nombre": "Jarra Alcaline Max", "corto": "3 litros, filtro de 5 capas.", "imgs": ["jarra"], "desc": "Una forma práctica de filtrar y tener agua lista en la heladera: hidrata, equilibra y renueva.", "bloques": [["Características", ["Capacidad: 3 litros", "Refil de 5 capas: cuarzo, carbón activado con nanopartículas de plata coloidal, carbón activado, esferas Alcaline y minerales", "Duración: hasta 1.000 litros o 9 meses", "10 Ion Balls", "Imán de neodimio de 3.400 Gauss"]], ["Conocé sus beneficios", ["Agua más limpia y cristalina, con retención de partículas", "Mejor sabor y olor, con reducción de cloro", "Más seguridad en tu agua, con eficiencia bacteriológica", "Agua mineralizada, enriquecida con minerales naturales"]]]}, {"cat": "Hidratación", "nombre": "Squeeze Alcaline", "corto": "500 ml para llevar.", "imgs": ["squeeze"], "desc": "Botella portátil de la línea e-Energy para llevar tu agua y acompañar tus actividades diarias.", "bloques": [["Características", ["Capacidad: 500 ml", "Con mineralizador"]], ["Conocé sus beneficios", ["Agua mineralizada siempre con vos"]]]}, {"cat": "Más productos", "nombre": "Otros productos", "corto": "Combos, kits y toda la línea.", "imgs": ["combo", "kit"], "vars": ["Combo Salud Biohacking Individual", "Kit Biohacking 7x24"], "desc": "Combos y kits que reúnen varios productos de la línea Nipponflex y e-Energy. Deslizá la foto para verlos.", "bloques": [["Combo Salud Biohacking Individual", ["Almohada HiveDream", "Plantillas", "Brazalete FIR ION", "Alcaline Max Squeeze"]], ["Kit Biohacking 7x24", ["Colchón Innovation FIR con densidad progresiva avanzada", "Alcaline Max Squeeze", "Ion Balls Vibro Massage Relax System", "FIR Bracelet Ion+", "Plantilla Insole", "Kit Bienestar: 4 energías, 1 propósito"]], ["Más accesorios y ropa deportiva", ["Double FIR Power: brazalete de la línea e-Energy con tecnología FIR.", "Slippers FIR: calzado cómodo de uso cotidiano.", "Sleep Mask FIR: máscara para dormir.", "Band FIR: accesorio portátil de la línea FIR.", "Corsario, Bermuda y Legging Sport FIR"]]]}];
const CATS=["Descanso","Bienestar","Hidratación","Más productos"];
const car=new Map();let filtro="Todos";
let tt;function av(m){const t=$("ts");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2300)}
const cam=(o,d)=>{o.textContent=Math.max(1,Math.min(99,(+o.textContent)+d))};
document.querySelectorAll("[data-wa]").forEach(a=>a.href=wa("Hola "+NOM+", quiero información y coordinar una prueba gratuita de Nipponflex."));
const h=new Date().getHours();$("sal").textContent=(h<6||h>=20?"Buenas noches":h<12?"Buenos días":"Buenas tardes")+" · bienvenido/a";
$("ch").innerHTML=["Todos",...CATS].map(c=>'<button class="chip" type="button" data-f="'+c+'" aria-pressed="'+(c==="Todos")+'">'+c+'</button>').join("");
$("fi").innerHTML='<option>Quiero conocer toda la línea</option>'+productos.map(p=>"<option>"+p.nombre+"</option>").join("");
function render(){
 const q=$("bs").value.trim().toLowerCase();let n=0;
 $("gr").innerHTML=productos.map((p,i)=>{
  if(filtro!=="Todos"&&p.cat!==filtro)return "";
  if(q&&!(p.nombre+" "+p.corto+" "+p.desc).toLowerCase().includes(q))return "";n++;
  return '<article class="card"><button class="det" data-i="'+i+'" type="button"><div class="ft"><img src="'+IMG[p.imgs[0]]+'" alt="'+p.nombre+'"></div><div class="cu"><small>'+p.cat+'</small><h4>'+p.nombre+'</h4><p>'+p.corto+'</p><span class="v">Ver fotos y detalles →</span></div></button><div class="ac" data-i="'+i+'"><div class="q"><button type="button" class="m" aria-label="Menos">−</button><output>1</output><button type="button" class="p2" aria-label="Más">+</button></div><button class="btn ad" type="button">Agregar</button></div></article>'}).join("");
 $("sn").hidden=n>0;
}
render();
$("ch").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;filtro=b.dataset.f;[...$("ch").children].forEach(x=>x.setAttribute("aria-pressed",x===b));render()});
$("bs").addEventListener("input",render);
$("gr").addEventListener("click",e=>{
 const d=e.target.closest(".det");if(d)return abrir(productos[d.dataset.i]);
 const a=e.target.closest(".ac");if(!a)return;const o=a.querySelector("output");
 if(e.target.closest(".p2"))cam(o,1);else if(e.target.closest(".m"))cam(o,-1);else if(e.target.closest(".ad")){agregar(productos[a.dataset.i].nombre,+o.textContent);o.textContent=1}
});
function agregar(n,q){car.set(n,Math.min(99,(car.get(n)||0)+q));av("✓ "+q+" × "+n+" en tu pedido");act()}
function msg(){const nm=$("nm").value.trim();let m="Hola "+NOM+(nm?", soy "+nm:"")+". Quiero información, precio y una prueba gratuita de:\n";car.forEach((q,n)=>m+="• "+q+" x "+n+"\n");return m+"\n¿Podemos coordinar? Gracias."}
function act(){
 const t=[...car.values()].reduce((a,b)=>a+b,0),k=[...car.keys()];
 $("cn").textContent=t;$("br").hidden=t===0;document.body.classList.toggle("cp",t>0);
 $("bt").textContent=t+(t===1?" unidad":" unidades")+" en tu pedido";
 $("pl").innerHTML=t?k.map((n,i)=>'<div class="it"><span class="n">'+n+'</span><div class="q" data-i="'+i+'"><button type="button" class="m" aria-label="Menos">−</button><output>'+car.get(n)+'</output><button type="button" class="p2" aria-label="Más">+</button></div><button class="z" type="button" data-q="'+i+'" aria-label="Quitar '+n+'">×</button></div>').join(""):'<p class="nota">Todavía no agregaste productos. Cerrá esta ventana y elegí los que quieras.</p>';
 const u=t?wa(msg()):"#";$("en").href=u;$("bw").href=u;$("en").style.opacity=t?1:.4;$("en").style.pointerEvents=t?"auto":"none";
}
$("pl").addEventListener("click",e=>{const k=[...car.keys()],z=e.target.closest("[data-q]"),c=e.target.closest(".q");
 if(z)car.delete(k[z.dataset.q]);else if(c){const n=k[c.dataset.i],v=car.get(n)+(e.target.closest(".p2")?1:-1);if(v<1)car.delete(n);else car.set(n,Math.min(99,v))}act()});
$("nm").addEventListener("input",act);$("va2").addEventListener("click",()=>{car.clear();act()});
const fc=$("fc"),pe=$("pe");let cur;
["ap","vp"].forEach(i=>$(i).addEventListener("click",()=>pe.showModal()));
$("x1").addEventListener("click",()=>fc.close());$("x2").addEventListener("click",()=>pe.close());
[fc,pe].forEach(x=>x.addEventListener("click",e=>{if(e.target===x)x.close()}));
function abrir(p){
 cur=p;$("fq").textContent=1;
 $("ff").innerHTML=p.imgs.map((k,i)=>'<div class="ft"><img src="'+IMG[k]+'" alt="'+p.nombre+(p.vars?" - "+p.vars[i]:"")+'"></div>').join("");$("ff").scrollLeft=0;
 $("fv").textContent=p.vars?"Modelos: "+p.vars.join(" · ")+" — deslizá la foto":"";
 $("fn2").textContent=p.nombre;$("fd").textContent=p.desc;
 $("fb").innerHTML=p.bloques.map(b=>"<h5>"+b[0]+"</h5><ul>"+b[1].map(x=>"<li>"+x+"</li>").join("")+"</ul>").join("");
 $("fw").href=wa("Hola "+NOM+", quiero información, el precio y una prueba gratuita de: "+p.nombre);
 fc.showModal();fc.scrollTop=0;
}
$("fp").addEventListener("click",()=>cam($("fq"),1));$("fm1").addEventListener("click",()=>cam($("fq"),-1));
$("fa").addEventListener("click",()=>{agregar(cur.nombre,+$("fq").textContent);fc.close()});
const NEED={"Descanso":"Para dormir mejor","Bienestar":"Para tu bienestar de todos los días","Hidratación":"Para tomar mejor agua","Más productos":"Para empezar con todo"};
$("nd").addEventListener("click",e=>{const b=e.target.closest(".need");if(!b)return;[...$("nd").children].forEach(x=>x.setAttribute("aria-pressed",x===b));const c=b.dataset.c;
 $("nr").innerHTML='<p class="rt">'+NEED[c]+', te recomendamos:</p><div class="gr">'+productos.map((p,i)=>p.cat===c?'<article class="card"><div class="ft"><img src="'+IMG[p.imgs[0]]+'" alt="'+p.nombre+'"></div><div class="cu"><h4>'+p.nombre+'</h4><p>'+p.corto+'</p></div><div class="ac"><button class="btn o s" data-v="'+i+'" type="button">Detalles</button><button class="btn s" data-a="'+i+'" type="button">Agregar</button></div></article>':"").join("")+'</div>'});
$("nr").addEventListener("click",e=>{const v=e.target.closest("[data-v]"),a=e.target.closest("[data-a]");if(v)abrir(productos[v.dataset.v]);if(a)agregar(productos[a.dataset.a].nombre,1)});
function fe(){const n=$("fn").value.trim(),m=$("fm").value.trim();$("fe").href=wa("Hola "+NOM+(n?", soy "+n:"")+". Me interesa: "+$("fi").value+"."+(m?"\n"+m:""))}
["fn","fi","fm"].forEach(i=>$(i).addEventListener("input",fe));fe();
$("cp").addEventListener("click",async()=>{try{await navigator.clipboard.writeText("3764175952");av("Número copiado: 3764 175952")}catch(e){av("Número: 3764 175952")}});
$("sh").addEventListener("click",async()=>{const d={title:"Nipponflex · Griselda Esquivel",text:"Conocé los productos Nipponflex de descanso y bienestar",url:location.href};try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(location.href);av("Enlace copiado")}}catch(e){}});
document.querySelectorAll("[data-n]").forEach(el=>{const n=+el.dataset.n,o=new IntersectionObserver(es=>{if(es[0].isIntersecting){o.disconnect();const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1500);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}});o.observe(el)});
if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll(".rv").forEach((el,i)=>{el.style.transitionDelay=(i%4)*90+"ms";io.observe(el)})}else document.querySelectorAll(".rv").forEach(el=>el.classList.add("on"));
(function(){const c=$("polvo"),x=c.getContext("2d");if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;let W,H,P=[];
function ini(){W=c.width=innerWidth;H=c.height=innerHeight;P=Array.from({length:Math.round(W*H/16000)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.5,v:.12+Math.random()*.3,o:Math.random()*6.28}))}
function f(t){x.clearRect(0,0,W,H);P.forEach(p=>{p.y-=p.v;p.x+=Math.sin(t/2500+p.o)*.18;if(p.y<-4){p.y=H+4;p.x=Math.random()*W}const a=.25+.35*Math.sin(t/900+p.o);x.fillStyle="rgba(201,169,106,"+Math.max(.08,a)+")";x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()});requestAnimationFrame(f)}
addEventListener("resize",ini);ini();requestAnimationFrame(f)})();
const PAL=["dormir mejor","sentirte con energía","cuidar tu bienestar","tomar mejor agua","vivir con más equilibrio"];let pi=0;const re=$("rota");
setInterval(()=>{re.style.opacity=0;re.style.transform="translateY(6px)";setTimeout(()=>{pi=(pi+1)%PAL.length;re.textContent=PAL[pi];re.style.opacity=1;re.style.transform="none"},400)},3000);
setTimeout(()=>{const l=$("load");if(l)l.remove()},3400);
act();
