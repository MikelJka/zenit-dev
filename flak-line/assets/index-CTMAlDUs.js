(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const hf="modulepreload",df=function(i){return"/zenit-dev/flak-line/"+i},Lc={},ff=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),o=r?.nonce||r?.getAttribute("nonce");s=Promise.allSettled(e.map(l=>{if(l=df(l),l in Lc)return;Lc[l]=!0;const c=l.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${u}`))return;const h=document.createElement("link");if(h.rel=c?"stylesheet":hf,c||(h.as="script"),h.crossOrigin="",h.href=l,o&&h.setAttribute("nonce",o),document.head.appendChild(h),c)return new Promise((d,f)=>{h.addEventListener("load",d),h.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${l}`)))})}))}function a(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return s.then(r=>{for(const o of r||[])o.status==="rejected"&&a(o.reason);return t().catch(a)})};class qn{s;constructor(t){this.s=t>>>0||2654435769}sig(){let t=this.s=this.s+1831565813>>>0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}entre(t,e){return t+(e-t)*this.sig()}entero(t,e){return Math.floor(this.entre(t,e+1))}elige(t){return t[Math.floor(this.sig()*t.length)]}}function sh(i=new Date){return i.getFullYear()*1e4+(i.getMonth()+1)*100+i.getDate()}function Rr(i=new Date){const t=Date.UTC(2026,11,19),e=Date.UTC(i.getFullYear(),i.getMonth(),i.getDate());return Math.floor((e-t)/864e5)+1}const Ol=10,pf=.03,mf=.3;function gf(i){return 1+Math.min(mf,Math.max(0,i-Ol)*pf)}function ah(i,t){const e=new qn(i*31+t*7919),n=Math.min(t,Ol);return{bombardero:3+2*n+e.entero(0,n),caza:n>=2?n-1+e.entero(0,2):e.entero(0,1),picado:n>=2?Math.floor(n/2)+e.entero(0,1):0}}function rh(i,t){let e=0;for(let n=1;n<=t;n++)e+=ah(i,n).bombardero;return e}function vf(i,t,e=0,n){const s=new qn(i*131+t*104729+17),a=n??ah(i,t),r=Math.min(t,Ol),o=gf(t),l=(5+r*1.6)/o,c=s.entre(-160,160),u=s.entre(120,240),h=[],d=(f,p,x,g)=>{for(let m=0;m<p;m++){const b=Math.floor(m/3),w=m%3,_=s.entre(0,l)*.6+b/Math.max(1,Math.ceil(p/3))*l*.4,T=c+s.entre(-u,u),y=w===0?0:(w===1?-1:1)*34,v=w===0?0:-30;h.push({t:_,tipo:f,x:T+y,y:s.entre(x,g),z:-1050+v+s.entre(-60,60),vel:s.entre(.92,1.08)*o,objetivo:s.entero(0,2),fase:s.entre(0,6.28)})}};return d("bombardero",a.bombardero+e,170,250),d("caza",a.caza+Math.floor(e/4),90,140),d("picado",a.picado,280,330),h.sort((f,p)=>f.t-p.t)}const Fl={radar:{nombre:"Radar",texto:"Heavy flak fires 80% faster",icono:"📡"},canon:{nombre:"Bigger gun",texto:"Flak bursts 50% wider and 80% deadlier",icono:"💥"},globos:{nombre:"Barrage balloons",texto:"Cables over every ship: low planes crash, bombs scatter",icono:"🎈"},cadencia:{nombre:"Fast feed",texto:"Tracer guns fire 50% faster",icono:"🔥"},bateria:{nombre:"Extra battery",texto:"One more gun on the quay",icono:"➕"},reparar:{nombre:"Repair crews",texto:"Ships recover 60 hull and fires go out",icono:"🔧"},doble:{nombre:"Twin mounts",texto:"Every tracer gun fires two streams",icono:"🎇"},espoleta:{nombre:"Proximity fuze",texto:"Heavy shells burst next to any plane they pass",icono:"🎯"},salva:{nombre:"Triple salvo",texto:"Heavy flak fires three shells at once",icono:"🎆"}},_f=["doble","espoleta","salva"],oh=["radar","canon","cadencia"];function xf(i,t,e,n,s=1/0,a=!1){const r=new qn(i*7+t*65537+3),o=u=>e.filter(h=>h===u).length,l=Object.keys(Fl).filter(u=>!(_f.includes(u)&&(!a||e.includes(u)))&&!(u==="globos"&&e.includes("globos"))&&!(u==="bateria"&&n>=4)&&!(oh.includes(u)&&o(u)>=s)),c=[];for(;c.length<3&&l.length;)c.push(l.splice(Math.floor(r.sig()*l.length),1)[0]);return c}const Wt=(i,t,e)=>({bombardero:i,caza:t,picado:e}),Pi=[{id:"taranto",semilla:19401111,luz:4,avionesReales:21,sobreviven:[0,1],sinReflectores:!0,bengalas:5,barcos:["Caio Duilio","Littorio","Conte di Cavour"],siluetas:["cavour","littorio","cavour"],oleadas:[Wt(4,0,3),Wt(6,0,4),Wt(7,0,6),Wt(8,0,7),Wt(9,0,8),Wt(10,0,9)]},{id:"pearl",semilla:19411207,luz:1,avionesReales:353,barcos:["Nevada","Arizona","West Virginia"],siluetas:["acorazado","acorazado","acorazado"],oleadas:[Wt(5,3,2),Wt(6,3,3),Wt(8,4,4),Wt(8,5,6),Wt(10,5,6),Wt(12,6,7)]},{id:"forcez",semilla:19411210,luz:3,avionesReales:88,sobreviven:[2],bloom:0,altaMar:!0,barcos:["Repulse","Prince of Wales","Express"],siluetas:["renown","kgv","destructor"],oleadas:[Wt(8,0,2),Wt(10,0,3),Wt(12,0,4),Wt(14,0,4),Wt(16,0,5),Wt(18,0,6)]},{id:"darwin",semilla:19420219,luz:3,avionesReales:188,barcos:["Neptuna","Peary","Zealandia"],siluetas:["mercante","cuatro","mercante"],oleadas:[Wt(6,2,2),Wt(8,3,4),Wt(9,4,5),Wt(10,4,5),Wt(9,3,6),Wt(17,0,0)]},{id:"pedestal",semilla:19420815,luz:0,avionesReales:0,sobreviven:[0,1,2],altaMar:!0,barcos:["Penn","Ohio","Bramham"],siluetas:["destructor","petrolero","destructor"],oleadas:[Wt(6,2,3),Wt(8,2,4),Wt(8,3,5),Wt(9,3,6),Wt(11,4,7),Wt(13,5,8)]},{id:"bari",semilla:19431202,luz:4,avionesReales:105,barcos:["John L. Motley","John Harvey","Joseph Wheeler"],siluetas:["liberty","liberty","liberty"],oleadas:[Wt(8,0,1),Wt(10,0,2),Wt(13,0,2),Wt(15,0,2),Wt(19,0,2)]},{id:"yamato",semilla:19450407,luz:2,avionesReales:386,sobreviven:[2],bloom:0,altaMar:!0,barcos:["Yahagi","Yamato","Yukikaze"],siluetas:["crucero","yamato","destructor"],oleadas:[Wt(5,3,3),Wt(5,3,5),Wt(7,4,5),Wt(8,4,6),Wt(9,5,7),Wt(11,5,8)]},{id:"laffey",semilla:19450416,luz:2,avionesReales:50,kamikaze:!0,sobreviven:[1],bloom:0,altaMar:!0,barcos:["LCS-51","Laffey","LCS-116"],siluetas:["lcs","destructor","lcs"],oleadas:[Wt(3,3,6),Wt(3,5,8),Wt(5,5,11),Wt(5,6,13),Wt(6,6,14),Wt(6,6,18)]}];function Kn(i){return Pi.find(t=>t.id===i)??null}function Mf(i,t){const e=t!=null&&Number.isInteger(t)&&t>=0&&t<=4?t:i.luz;return{semilla:i.semilla,luz:e}}function Sf(i,t){return i.oleadas[Math.max(0,Math.min(i.oleadas.length,t)-1)]}const lh="flak.batallas";function bf(i){try{const t=JSON.parse(i?.getItem(lh)||"{}"),e={};for(const n of Pi){const s=t?.[n.id];s&&typeof s=="object"&&(e[n.id]={mejor:Math.max(0,+s.mejor||0),ganada:s.ganada===!0,partidas:Math.max(0,+s.partidas||0)})}return e}catch{return{}}}function yf(i,t,e,n){const s=i[t]??{mejor:0,ganada:!1,partidas:0},a=e>s.mejor&&e>0;return{progreso:{...i,[t]:{mejor:Math.max(s.mejor,e),ganada:s.ganada||n,partidas:s.partidas+1}},record:a}}function Ef(i,t){try{return i?.setItem(lh,JSON.stringify(t)),!!i}catch{return!1}}const Ft=1/60,Ws=9.8,Af=5,Ro=7,Tf=3,Dc={normal:{radar:.65,canonR:1.4,canonD:1.5,cadencia:1.35,reparar:45},arsenal:{radar:.55,canonR:1.5,canonD:1.8,cadencia:1.5,reparar:60}},Ic={porOleada:.5,batalla:1};function ch(i,t=!1){return Math.floor((Math.min(i,10)-1)*(t?Ic.batalla:Ic.porOleada))}const Is={n:6,hueco:2.2,dura:5,cadencia:2,pesada:.5},xa={bomba:.25,restos:.5,cargado:1},wf=9,Rf=2.6,Cf=40,Pf={bombardero:13,caza:8,picado:9},Lf={bombardero:7,caza:2,picado:4},Df={bombardero:72,caza:112,picado:82},If={bombardero:100,caza:60,picado:80},In={x:0,y:34,z:165},Hi=820,ki=520,Nc=1100;class Co{rng;opc;t=0;tick=0;oleada=0;tOleada=0;puntos=0;derribos=0;escapados=0;estado="jugando";victoria=!1;aviones=[];balas=[];granadas=[];bombas=[];barcos;baterias;ofertas=[];mejoras=[];eventos=[];rayo=null;periodoPesada=1.5;radioPesada=34;danoPesada=4;cargaPesada=.5;bat;racha=0;tRacha=-99;frenesiHasta=-1;rachaMax=0;cola=[];sigId=1;constructor(t){const e={oleada:1,masivo:0,dios:!1,oleadas:Af,guion:!1,baterias:2,sinBombas:!1,ultimo:-1,hundeEn:0,ayuda:0,batalla:"",arsenal:!1};this.opc={...e,...Object.fromEntries(Object.entries(t).filter(([,n])=>n!==void 0))},this.rng=new qn(t.semilla),this.barcos=[{nombre:"Halcyon",x:-36,z:6,rumbo:-.32,largo:64,ancho:10,vida:100,hundido:!1,tHundido:0,globo:!1,fuegos:0},{nombre:"Meridian",x:2,z:-34,rumbo:.12,largo:92,ancho:14,vida:100,hundido:!1,tHundido:0,globo:!1,fuegos:0},{nombre:"Corvid",x:38,z:12,rumbo:.4,largo:58,ancho:9,vida:100,hundido:!1,tHundido:0,globo:!1,fuegos:0}],this.baterias=[{x:-22,y:5,z:70,cadencia:11,carga:0},{x:22,y:5,z:70,cadencia:11,carga:.05}],this.opc.baterias===1&&(this.baterias=[{x:0,y:5,z:70,cadencia:11,carga:0}]),this.bat=Kn(this.opc.batalla),this.bat&&(this.bat.barcos.forEach((n,s)=>{this.barcos[s].nombre=n}),t.oleadas===void 0&&(this.opc.oleadas=this.bat.oleadas.length)),this.empiezaOleada(this.opc.oleada)}get vivos(){return this.barcos.filter(t=>!t.hundido).length}empiezaOleada(t){this.oleada=t,this.tOleada=0,this.estado="jugando";const e=(t===this.opc.oleada?this.opc.masivo:0)+(this.opc.arsenal?ch(t,!!this.bat):0);this.cola=this.opc.guion?[]:vf(this.opc.semilla,t,e,this.bat?Sf(this.bat,t):void 0),this.eventos.push({k:"oleada",n:t})}encola(t){for(const e of t)this.cola.push({...e,t:this.tOleada+e.t});this.cola.sort((e,n)=>e.t-n.t)}get pendientes(){return this.cola.length+this.aviones.filter(t=>t.estado==="vuela"||t.estado==="picando").length}elegirMejora(t){if(this.estado!=="mejora")return;const e=this.ofertas[t]??this.ofertas[0];this.aplicaMejora(e),this.ofertas=[],this.empiezaOleada(this.oleada+1)}get frenesi(){return this.t<this.frenesiHasta}nivel(t){return this.mejoras.filter(e=>e===t).length}aplicaMejora(t){this.mejoras.push(t),this.eventos.push({k:"mejora",id:t});const e=this.opc.arsenal?Dc.arsenal:Dc.normal;switch(t){case"radar":this.periodoPesada*=e.radar;break;case"canon":this.radioPesada*=e.canonR,this.danoPesada*=e.canonD;break;case"globos":for(const n of this.barcos)n.globo=!0;break;case"cadencia":for(const n of this.baterias)n.cadencia*=e.cadencia;break;case"bateria":{const s=[{x:-60,z:58},{x:60,z:58}][this.baterias.length-2];s&&this.baterias.push({x:s.x,y:5,z:s.z,cadencia:11*(this.opc.arsenal?e.cadencia**this.nivel("cadencia"):1),carga:0});break}case"reparar":for(const n of this.barcos)n.hundido||(n.vida=Math.min(100,n.vida+e.reparar),this.opc.arsenal&&(n.fuegos=0));break}}paso(){if(this.t+=Ft,this.tick++,this.estado==="fin"){this.mueveRestos();return}for(this.estado==="jugando"&&(this.tOleada+=Ft);this.cola.length&&this.cola[0].t<=this.tOleada;)this.lanza(this.cola.shift());this.disparaLigera(),this.disparaPesada(),this.mueveAviones(),this.mueveBalas(),this.mueveGranadas(),this.mueveBombas(),this.mueveRestos(),this.opc.ultimo>=0&&this.hundeLosOtros(),this.compruebaFin()}hundeLosOtros(){let t=0;for(const[e,n]of this.barcos.entries())e!==this.opc.ultimo&&(!n.hundido&&this.t>=this.opc.hundeEn+t*Rf&&(n.vida=0,n.hundido=!0,n.tHundido=this.t,n.fuegos=4,this.eventos.push({k:"hundido",barco:e})),t++)}lanza(t){const e=this.opc.ultimo>=0?this.opc.ultimo:this.objetivoVivo(t.objetivo),n=this.barcos[e],s={x:t.x,y:t.y,z:t.z},a=Df[t.tipo]*t.vel,r=n.x-s.x,o=n.z-s.z,l=Math.hypot(r,o),c=Lf[t.tipo];this.aviones.push({id:this.sigId++,tipo:t.tipo,p:s,v:{x:r/l*a,y:0,z:o/l*a},vida:c,vidaMax:c,estado:"vuela",objetivo:e,bombas:this.opc.sinBombas&&t.tipo!=="caza"?0:t.tipo==="bombardero"&&this.opc.ultimo<0?3:1,tSuelta:0,fase:t.fase,giro:0,humo:0})}objetivoVivo(t){if(!this.barcos[t].hundido)return t;const e=this.barcos.findIndex(n=>!n.hundido);return e<0?t:e}puntoDeMira(t,e,n=!0){const s=this.rayo;if(!s)return null;let a=null,r=1/0;for(const o of this.aviones){if(o.estado==="cae"||o.estado==="fuera")continue;const l=o.p.x-s.o.x,c=o.p.y-s.o.y,u=o.p.z-s.o.z,h=l*s.d.x+c*s.d.y+u*s.d.z;if(h<30)continue;const d=l-s.d.x*h,f=c-s.d.y*h,p=u-s.d.z*h,x=Math.hypot(d,f,p),g=30+h*.06;if(x>=g)continue;const m=x/g+(this.opc.ayuda>0&&!(o.tipo!=="caza"&&o.bombas>0)?xa.cargado*this.opc.ayuda:0);m<r&&(r=m,a=o)}return a?Uc(e??this.baterias[0],a,t,n):{x:s.o.x+s.d.x*700,y:s.o.y+s.d.y*700,z:s.o.z+s.d.z*700}}disparaLigera(){const t=this.puntoDeMira(Hi);if(!t)return;const e=this.frenesi?Is.cadencia:1,n=this.opc.arsenal&&this.mejoras.includes("doble")?2:1;this.baterias.forEach((s,a)=>{for(s.carga+=Ft*s.cadencia*e;s.carga>=1;){s.carga-=1;const r=t.x-s.x,o=t.y-s.y,l=t.z-s.z,c=Math.hypot(r,o,l),u=.012;for(let h=0;h<n;h++){const d={x:(r/c+this.rng.entre(-u,u))*Hi,y:(o/c+this.rng.entre(-u,u))*Hi,z:(l/c+this.rng.entre(-u,u))*Hi};this.balas.push({p:{x:s.x+h*1.6,y:s.y+2,z:s.z},v:d,t:0,bateria:a})}this.eventos.push({k:"disparo",b:a})}})}disparaPesada(){if(this.cargaPesada+=Ft/(this.periodoPesada*(this.frenesi?Is.pesada:1)),this.cargaPesada<1)return;const t=this.baterias[this.tick%this.baterias.length],e=this.opc.arsenal?this.puntoDeMira(ki,t,!1):this.puntoDeMira(ki);if(!e){this.cargaPesada=1;return}this.cargaPesada=0;const n=e.x-t.x,s=e.y-t.y,a=e.z-t.z;if(Math.hypot(n,s,a)>Nc)return;const o=this.opc.arsenal&&this.mejoras.includes("salva"),l=this.radioPesada*1.1;for(const[c,u]of o?[[0,0],[-l,-l*.4],[l,-l*.4]]:[[0,0]]){const h={x:e.x+c,y:e.y+u,z:e.z},d=h.x-t.x,f=h.y-t.y,p=h.z-t.z,x=Math.hypot(d,f,p);this.granadas.push({p:{x:t.x,y:t.y+3,z:t.z},v:{x:d/x*ki,y:f/x*ki,z:p/x*ki},t:x/ki,fin:h})}this.eventos.push({k:"pesada",b:this.tick%this.baterias.length})}mueveAviones(){for(const t of this.aviones){if(t.estado==="cae"||t.estado==="fuera")continue;const e=this.barcos[t.objetivo];if(t.fase+=Ft,t.tipo==="caza"){const n=Math.hypot(e.x-t.p.x,e.z-t.p.z);t.v.x+=Math.cos(t.fase*1.3)*18*Ft,t.bombas>0&&n<420&&(t.v.y=Math.max(-40,(35-t.p.y)*.6)),t.bombas>0&&n<50&&(t.bombas=0,this.daBarco(t.objetivo,7),this.eventos.push({k:"ametralla",p:{x:e.x,y:4,z:e.z},barco:t.objetivo})),t.bombas===0&&(t.v.y=Math.min(45,t.v.y+30*Ft))}else if(t.tipo==="picado"){const n=Math.hypot(e.x-t.p.x,e.z-t.p.z);if(t.estado==="vuela"&&t.bombas>0&&n<t.p.y*.75&&(t.estado="picando"),t.estado==="picando"){const s=e.x-t.p.x,a=6-t.p.y,r=e.z-t.p.z,o=Math.hypot(s,a,r),l=135;if(t.v.x+=(s/o*l-t.v.x)*3*Ft,t.v.y+=(a/o*l-t.v.y)*3*Ft,t.v.z+=(r/o*l-t.v.z)*3*Ft,this.bat?.kamikaze){if(t.p.y<7){const c=this.barcoEn(t.p.x,t.p.z,5);c>=0&&this.daBarco(c,Cf*(1-xa.bomba*this.opc.ayuda)),this.eventos.push({k:"choque",p:{x:t.p.x,y:0,z:t.p.z},barco:c,tipo:t.tipo}),t.estado="fuera";continue}}else t.p.y<95&&(this.bombas.push({p:{...t.p},v:{...t.v},objetivo:t.objetivo}),this.eventos.push({k:"suelta",p:{...t.p}}),t.bombas=0,t.estado="vuela")}else t.bombas===0&&(t.v.y=Math.min(60,t.v.y+70*Ft))}else if(t.bombas>0){const n=Math.hypot(t.v.x,t.v.z),s=Math.sqrt(2*t.p.y/Ws),a=Math.hypot(e.x-t.p.x,e.z-t.p.z);if(t.tSuelta-=Ft,a<=n*s+25*(t.bombas-2)&&t.tSuelta<=0){const r=e.globo?22:12,o={x:t.v.x+this.rng.entre(-r,r)/s,y:0,z:t.v.z+this.rng.entre(-r,r)/s};this.bombas.push({p:{x:t.p.x,y:t.p.y-3,z:t.p.z},v:o,objetivo:t.objetivo}),this.eventos.push({k:"suelta",p:{...t.p}}),t.bombas--,t.tSuelta=.32}}if(t.p.x+=t.v.x*Ft,t.p.y+=t.v.y*Ft,t.p.z+=t.v.z*Ft,t.p.y<120)for(const[n,s]of this.barcos.entries())!s.globo||s.hundido||Math.abs(t.p.x-s.x)<5&&Math.abs(t.p.z-s.z)<5&&(this.derriba(t),this.eventos.push({k:"tocado",p:{...t.p},avion:t.id}));(t.p.z>In.z+160||Math.abs(t.p.x)>1600||t.p.y>900)&&(t.estado="fuera",this.escapados++)}}derriba(t){t.estado!=="cae"&&(t.estado="cae",t.vida=0,t.giro=(this.rng.sig()<.5?-1:1)*this.rng.entre(.6,2.2),this.derribos++,this.puntos+=If[t.tipo],this.eventos.push({k:"derribo",p:{...t.p},avion:t.id,tipo:t.tipo}),this.opc.arsenal&&(this.frenesi||(this.racha=this.t-this.tRacha<=Is.hueco?this.racha+1:1,this.tRacha=this.t,this.rachaMax=Math.max(this.rachaMax,this.racha),this.racha>=Is.n&&(this.frenesiHasta=this.t+Is.dura,this.puntos+=50*this.racha,this.eventos.push({k:"racha",n:this.racha}),this.racha=0))))}hiere(t,e,n){t.estado==="cae"||t.estado==="fuera"||(t.vida-=e,t.humo=Math.max(t.humo,1-t.vida/t.vidaMax),t.vida<=0?this.derriba(t):this.eventos.push({k:"tocado",p:n,avion:t.id}))}mueveBalas(){const t=[];for(const e of this.balas){const n=e.p.x,s=e.p.y,a=e.p.z;e.v.y-=Ws*Ft,e.p.x+=e.v.x*Ft,e.p.y+=e.v.y*Ft,e.p.z+=e.v.z*Ft,e.t+=Ft;let r=!1;for(const o of this.aviones)if(!(o.estado==="cae"||o.estado==="fuera")&&Nf(o.p,n,s,a,e.p.x,e.p.y,e.p.z)<Pf[o.tipo]){this.hiere(o,1,{...e.p}),r=!0;break}!r&&e.t<Nc/Hi&&e.p.y>0&&t.push(e)}this.balas=t}mueveGranadas(){const t=[];for(const e of this.granadas){e.p.x+=e.v.x*Ft,e.p.y+=e.v.y*Ft,e.p.z+=e.v.z*Ft,e.t-=Ft;const n=this.radioPesada,s=this.opc.arsenal&&this.mejoras.includes("espoleta")&&e.t>0&&this.aviones.some(a=>(a.estado==="vuela"||a.estado==="picando")&&Math.hypot(a.p.x-e.p.x,a.p.y-e.p.y,a.p.z-e.p.z)<n*.55);if(e.t>0&&!s){t.push(e);continue}this.eventos.push({k:"estallido",p:{...e.p},r:n});for(const a of this.aviones){if(a.estado==="cae"||a.estado==="fuera")continue;const r=Math.hypot(a.p.x-e.p.x,a.p.y-e.p.y,a.p.z-e.p.z);r<n&&this.hiere(a,this.danoPesada*(1-r/n)+1,{...a.p})}}this.granadas=t}mueveBombas(){const t=[];for(const e of this.bombas){if(e.v.y-=Ws*Ft,e.p.x+=e.v.x*Ft,e.p.y+=e.v.y*Ft,e.p.z+=e.v.z*Ft,e.p.y>0){t.push(e);continue}const n=this.barcoEn(e.p.x,e.p.z,2);n>=0?(this.daBarco(n,34*(1-xa.bomba*this.opc.ayuda)),this.eventos.push({k:"impacto",p:{x:e.p.x,y:3,z:e.p.z},barco:n})):this.eventos.push({k:"agua",p:{x:e.p.x,y:0,z:e.p.z}})}this.bombas=t}mueveRestos(){for(const t of this.aviones)if(t.estado==="cae"&&(t.v.y-=Ws*1.4*Ft,t.v.x*=1-.15*Ft,t.v.z*=1-.15*Ft,t.p.x+=t.v.x*Ft,t.p.y+=t.v.y*Ft,t.p.z+=t.v.z*Ft,t.fase+=Ft,t.p.y<=0)){const e=this.barcoEn(t.p.x,t.p.z,4);e>=0&&this.daBarco(e,22*(1-xa.restos*this.opc.ayuda)),this.eventos.push({k:"choque",p:{x:t.p.x,y:0,z:t.p.z},barco:e,tipo:t.tipo}),t.estado="fuera"}this.aviones=this.aviones.filter(t=>t.estado!=="fuera")}barcoEn(t,e,n){for(const[s,a]of this.barcos.entries()){if(a.hundido)continue;const r=t-a.x,o=e-a.z,l=Math.cos(a.rumbo),c=Math.sin(a.rumbo),u=r*c+o*l,h=r*l-o*c;if(Math.abs(u)<a.largo/2+n&&Math.abs(h)<a.ancho/2+n)return s}return-1}daBarco(t,e){const n=this.barcos[t];if(!n.hundido){if(this.opc.arsenal&&e>=20&&(this.racha=0),t===this.opc.ultimo){if(this.t<this.opc.hundeEn)return;e*=.2}n.vida-=this.opc.dios?e*.15:e,n.fuegos=Math.min(4,n.fuegos+1),this.opc.dios&&(n.vida=Math.max(n.vida,20)),t===this.opc.ultimo&&(n.vida=Math.max(n.vida,wf)),n.vida<=0&&(n.vida=0,n.hundido=!0,n.tHundido=this.t,this.eventos.push({k:"hundido",barco:t}))}}compruebaFin(){if(!(this.estado!=="jugando"||this.opc.guion)){if(this.vivos===0){this.estado="fin",this.victoria=!1,this.eventos.push({k:"fin",victoria:!1});return}if(!(this.cola.length||this.aviones.some(t=>t.estado!=="cae")||this.bombas.length)){if(this.puntos+=250*this.vivos,this.opc.oleadas>0&&this.oleada>=this.opc.oleadas){this.estado="fin",this.victoria=!0,this.eventos.push({k:"fin",victoria:!0});return}this.estado="mejora",this.ofertas=xf(this.opc.semilla,this.oleada,this.mejoras,this.baterias.length,this.opc.oleadas>0?1/0:Tf,this.opc.arsenal)}}}pilotoAutomatico(){let t=null,e=-1/0;for(const l of this.aviones){if(l.estado==="cae"||l.estado==="fuera"||l.p.z<-720)continue;const c=l.p.z+(l.estado==="picando"?600:0)+(l.tipo==="bombardero"&&(l.bombas>0||this.opc.sinBombas)?150:0)+l.id*37%90;c>e&&(e=c,t=l)}if(!t)return null;const n=Uc(this.baterias[0],t,Hi),s=n.x-In.x,a=n.y-In.y,r=n.z-In.z,o=Math.hypot(s,a,r);return{o:{...In},d:{x:s/o,y:a/o,z:r/o}}}}function Uc(i,t,e,n=!0){let s=Math.hypot(t.p.x-i.x,t.p.y-i.y,t.p.z-i.z)/e,a=t.p;for(let r=0;r<3;r++)a={x:t.p.x+t.v.x*s,y:t.p.y+t.v.y*s+(n?.5*Ws*s*s:0),z:t.p.z+t.v.z*s},s=Math.hypot(a.x-i.x,a.y-i.y,a.z-i.z)/e;return a}function Nf(i,t,e,n,s,a,r){const o=s-t,l=a-e,c=r-n,u=o*o+l*l+c*c;let h=u>0?((i.x-t)*o+(i.y-e)*l+(i.z-n)*c)/u:0;return h=Math.max(0,Math.min(1,h)),Math.hypot(i.x-(t+o*h),i.y-(e+l*h),i.z-(n+c*h))}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zl="187",Uf=0,Oc=1,Of=2,tr=1,uh=2,Xs=3,Ii=0,an=1,Sn=2,Li=0,ps=1,Ni=2,Fc=3,zc=4,Ff=5,rs=100,zf=101,Bf=102,Gf=103,Hf=104,kf=200,Vf=201,Wf=202,Xf=203,hh=204,dh=205,qf=206,Yf=207,$f=208,Jf=209,Zf=210,Kf=211,jf=212,Qf=213,tp=214,Po=0,Lo=1,Do=2,ea=3,Io=4,No=5,Uo=6,Oo=7,fh=0,ep=1,np=2,$n=0,Bl=1,Gl=2,Hl=3,Cr=4,kl=5,Vl=6,Wl=7,ph=300,vs=301,na=302,Br=303,Gr=304,Fo=1e3,Yn=1001,zo=1002,Ve=1003,ip=1004,Ma=1005,un=1006,Hr=1007,ci=1008,gn=1009,mh=1010,gh=1011,ia=1012,Xl=1013,On=1014,wn=1015,rn=1016,ql=1017,Yl=1018,_s=1020,vh=35902,_h=35899,xh=1021,Mh=1022,Un=1023,di=1026,ui=1027,$l=1028,Jl=1029,Ui=1030,Zl=1031,Kl=1033,er=33776,nr=33777,ir=33778,sr=33779,Bo=35840,Go=35841,Ho=35842,ko=35843,Vo=36196,Wo=37492,Xo=37496,qo=37488,Yo=37489,pr=37490,$o=37491,Jo=37808,Zo=37809,Ko=37810,jo=37811,Qo=37812,tl=37813,el=37814,nl=37815,il=37816,sl=37817,al=37818,rl=37819,ol=37820,ll=37821,cl=36492,ul=36494,hl=36495,dl=36283,fl=36284,mr=36285,pl=36286,sp=3200,ml=0,ap=1,Nn="",pn="srgb",gr="srgb-linear",vr="linear",fe="srgb",kr=7680,rp=519,op=512,lp=513,cp=514,Sh=515,up=516,hp=517,bh=518,yh=519,Eh=35044,Di=35048,Bc="300 es",Rn=2e3,sa=2001;function dp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fp(){const i=_r("canvas");return i.style.display="block",i}const Gc={};function xr(...i){const t="THREE."+i.shift();console.log(t,...i)}function Ah(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=Ah(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=Ah(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ar(...i){const t=i.join(" ");t in Gc||(Gc[t]=!0,Xt(...i))}function pp(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const mp={[Po]:Po,[Do]:Uo,[Io]:Io,[ea]:No,[Lo]:Lo,[Uo]:Do,[Oo]:Oo,[No]:ea};class Fi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vr=Math.PI/180,gl=180/Math.PI;function mi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function gp(i,t){return(i%t+t)%t}function Wr(i,t,e){return(1-e)*i+e*t}function vp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Th(i,t){if(t.constructor===Float32Array)return i;const e=Pr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wh(i,t){if(t.constructor===Float32Array)return i;const e=Pr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}class at{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=a[r+0],f=a[r+1],p=a[r+2],x=a[r+3];if(h!==x||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){const b=Math.acos(g),w=Math.sin(b);m=Math.sin(m*b)/w,o=Math.sin(o*b)/w,l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+x*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+x*o;const b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=a[r],d=a[r+1],f=a[r+2],p=a[r+3];return t[e]=o*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-o*f,t[e+2]=c*p+u*f+o*d-l*h,t[e+3]=u*p-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(a/2),d=l(n/2),f=l(s/2),p=l(a/2);switch(r){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-n*c,this._z=a*u+r*c+n*l-s*o,this._w=r*u-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),u=2*(o*e-a*s),h=2*(a*n-r*e);return this.x=e+l*c+r*h-o*u,this.y=n+l*u+o*c-a*h,this.z=s+l*h+a*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xr.copy(this).projectOnVector(t),this.sub(Xr)}reflect(t){return this.sub(Xr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xr=new F,Hc=new gi;class $t{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=a,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],b=s[1],w=s[4],_=s[7],T=s[2],y=s[5],v=s[8];return a[0]=r*x+o*b+l*T,a[3]=r*g+o*w+l*y,a[6]=r*m+o*_+l*v,a[1]=c*x+u*b+h*T,a[4]=c*g+u*w+h*y,a[7]=c*m+u*_+h*v,a[2]=d*x+f*b+p*T,a[5]=d*g+f*w+p*y,a[8]=d*m+f*_+p*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-n*a*u+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*r-o*c,d=o*l-u*a,f=c*a-r*l,p=e*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*r)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*a-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qr.makeScale(t,e)),this}rotate(t){return ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qr.makeRotation(-t)),this}translate(t,e){return ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qr=new $t,kc=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){const i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===fe&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===fe&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:t,whitePoint:n,transfer:vr,toXYZ:kc,fromXYZ:Vc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:kc,fromXYZ:Vc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}const re=_p();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Vi;class xp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vi===void 0&&(Vi=_r("canvas")),Vi.width=t.width,Vi.height=t.height;const s=Vi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_r("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Jn(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Mp=0;class jl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Yr(s[r].image)):a.push(Yr(s[r]))}else a=Yr(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Yr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}let Sp=0;const $r=new F;class je extends Fi{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=Yn,s=Yn,a=un,r=ci,o=Un,l=gn,c=je.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=mi(),this.name="",this.source=new jl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($r).x}get height(){return this.source.getSize($r).y}get depth(){return this.source.getSize($r).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fo:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fo:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=ph;je.DEFAULT_ANISOTROPY=1;class Ee{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,_=(f+1)/2,T=(m+1)/2,y=(u+d)/4,v=(h+x)/4,E=(p+g)/4;return w>_&&w>T?w<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(w),s=y/n,a=v/n):_>T?_<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),n=y/s,a=E/s):T<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),n=v/a,s=E/a),this.set(n,s,a,e),this}let b=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(h-x)/b,this.z=(d-u)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bp extends Fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new je({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new jl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends bp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Rh extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yp extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class me{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,a,r,o,l,c,u,h,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,u,h,d,f,p,x,g)}set(t,e,n,s,a,r,o,l,c,u,h,d,f,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),a=1/Wi.setFromMatrixColumn(t,1).length(),r=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const d=r*u,f=r*h,p=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d+x*o,e[4]=p*o-f,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d-x*o,e[4]=-r*h,e[8]=p+f*o,e[1]=f+p*o,e[5]=r*u,e[9]=x-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*u,f=r*h,p=o*u,x=o*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,p=o*l,x=o*c;e[0]=l*u,e[4]=x-d*h,e[8]=p*h+f,e[1]=h,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-x*h}else if(t.order==="XZY"){const d=r*l,f=r*c,p=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=r*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=o*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Ap)}lookAt(t,e,n){const s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ei.crossVectors(n,dn),ei.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ei.crossVectors(n,dn)),ei.normalize(),Sa.crossVectors(dn,ei),s[0]=ei.x,s[4]=Sa.x,s[8]=dn.x,s[1]=ei.y,s[5]=Sa.y,s[9]=dn.y,s[2]=ei.z,s[6]=Sa.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],b=n[3],w=n[7],_=n[11],T=n[15],y=s[0],v=s[4],E=s[8],N=s[12],C=s[1],D=s[5],B=s[9],W=s[13],A=s[2],P=s[6],I=s[10],U=s[14],Y=s[3],G=s[7],J=s[11],nt=s[15];return a[0]=r*y+o*C+l*A+c*Y,a[4]=r*v+o*D+l*P+c*G,a[8]=r*E+o*B+l*I+c*J,a[12]=r*N+o*W+l*U+c*nt,a[1]=u*y+h*C+d*A+f*Y,a[5]=u*v+h*D+d*P+f*G,a[9]=u*E+h*B+d*I+f*J,a[13]=u*N+h*W+d*U+f*nt,a[2]=p*y+x*C+g*A+m*Y,a[6]=p*v+x*D+g*P+m*G,a[10]=p*E+x*B+g*I+m*J,a[14]=p*N+x*W+g*U+m*nt,a[3]=b*y+w*C+_*A+T*Y,a[7]=b*v+w*D+_*P+T*G,a[11]=b*E+w*B+_*I+T*J,a[15]=b*N+w*W+_*U+T*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],b=l*f-c*d,w=o*f-c*h,_=o*d-l*h,T=r*f-c*u,y=r*d-l*u,v=r*h-o*u;return e*(x*b-g*w+m*_)-n*(p*b-g*T+m*y)+s*(p*w-x*T+m*v)-a*(p*_-x*y+g*v)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(r*u-o*c)-n*(a*u-o*l)+s*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],b=e*o-n*r,w=e*l-s*r,_=e*c-a*r,T=n*l-s*o,y=n*c-a*o,v=s*c-a*l,E=u*x-h*p,N=u*g-d*p,C=u*m-f*p,D=h*g-d*x,B=h*m-f*x,W=d*m-f*g,A=b*W-w*B+_*D+T*C-y*N+v*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return t[0]=(o*W-l*B+c*D)*P,t[1]=(s*B-n*W-a*D)*P,t[2]=(x*v-g*y+m*T)*P,t[3]=(d*y-h*v-f*T)*P,t[4]=(l*C-r*W-c*N)*P,t[5]=(e*W-s*C+a*N)*P,t[6]=(g*_-p*v-m*w)*P,t[7]=(u*v-d*_+f*w)*P,t[8]=(r*B-o*C+c*E)*P,t[9]=(n*C-e*B-a*E)*P,t[10]=(p*y-x*_+m*b)*P,t[11]=(h*_-u*y-f*b)*P,t[12]=(o*N-r*D-l*E)*P,t[13]=(e*D-n*N+s*E)*P,t[14]=(x*w-p*T-g*b)*P,t[15]=(u*T-h*w+d*b)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,u=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,u=r+r,h=o+o,d=a*c,f=a*u,p=a*h,x=r*u,g=r*h,m=o*h,b=l*c,w=l*u,_=l*h,T=n.x,y=n.y,v=n.z;return s[0]=(1-(x+m))*T,s[1]=(f+_)*T,s[2]=(p-w)*T,s[3]=0,s[4]=(f-_)*y,s[5]=(1-(d+m))*y,s[6]=(g+b)*y,s[7]=0,s[8]=(p+w)*v,s[9]=(g-b)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=Wi.set(s[0],s[1],s[2]).length();const o=Wi.set(s[4],s[5],s[6]).length(),l=Wi.set(s[8],s[9],s[10]).length();a<0&&(r=-r),En.copy(this);const c=1/r,u=1/o,h=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=h,En.elements[9]*=h,En.elements[10]*=h,e.setFromRotationMatrix(En),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=Rn,l=!1){const c=this.elements,u=2*a/(e-t),h=2*a/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let p,x;if(l)p=a/(r-a),x=r*a/(r-a);else if(o===Rn)p=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===sa)p=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Rn,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let p,x;if(l)p=1/(r-a),x=r/(r-a);else if(o===Rn)p=-2/(r-a),x=-(r+a)/(r-a);else if(o===sa)p=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Wi=new F,En=new me,Ep=new F(0,0,0),Ap=new F(1,1,1),ei=new F,Sa=new F,dn=new F,Wc=new me,Xc=new gi;class fi{constructor(t=0,e=0,n=0,s=fi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fi.DEFAULT_ORDER="XYZ";class Ch{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tp=0;const qc=new F,Xi=new gi,Bn=new me,ba=new F,Ns=new F,wp=new F,Rp=new gi,Yc=new F(1,0,0),$c=new F(0,1,0),Jc=new F(0,0,1),Zc={type:"added"},Cp={type:"removed"},qi={type:"childadded",child:null},Jr={type:"childremoved",child:null};class Ne extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new F,e=new fi,n=new gi,s=new F(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new $t}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(Yc,t)}rotateY(t){return this.rotateOnAxis($c,t)}rotateZ(t){return this.rotateOnAxis(Jc,t)}translateOnAxis(t,e){return qc.copy(t).applyQuaternion(this.quaternion),this.position.add(qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yc,t)}translateY(t){return this.translateOnAxis($c,t)}translateZ(t){return this.translateOnAxis(Jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ba.copy(t):ba.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Ns,ba,this.up):Bn.lookAt(ba,Ns,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zc),qi.child=t,this.dispatchEvent(qi),qi.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zc),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ne.DEFAULT_UP=new F(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class hn extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pp={type:"move"};class Zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Kr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=gp(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Kr(r,a,t+1/3),this.g=Kr(r,a,t),this.b=Kr(r,a,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(a){a!==void 0&&parseFloat(a)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){const n=Ph[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return re.workingToColorSpace(Je.copy(this),t),Math.round(ne(Je.r*255,0,255))*65536+Math.round(ne(Je.g*255,0,255))*256+Math.round(ne(Je.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Je.copy(this),e);const n=Je.r,s=Je.g,a=Je.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case n:l=(s-a)/h+(s<a?6:0);break;case s:l=(a-n)/h+2;break;case a:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=pn){re.workingToColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,s=Je.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(ya);const n=Wr(ni.h,ya.h,e),s=Wr(ni.s,ya.s,e),a=Wr(ni.l,ya.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Dt;Dt.NAMES=Ph;class Ql{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new Ql(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Lp extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const An=new F,Gn=new F,jr=new F,Hn=new F,Yi=new F,$i=new F,Kc=new F,Qr=new F,to=new F,eo=new F,no=new Ee,io=new Ee,so=new Ee;class bn{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){An.subVectors(s,e),Gn.subVectors(n,e),jr.subVectors(t,e);const r=An.dot(An),o=An.dot(Gn),l=An.dot(jr),c=Gn.dot(Gn),u=Gn.dot(jr),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,p=(r*u-o*l)*d;return a.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Hn.x),l.addScaledVector(r,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(t,e),io.fromBufferAttribute(t,n),so.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(no,a.x),r.addScaledVector(io,a.y),r.addScaledVector(so,a.z),r}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),Gn.subVectors(t,e),An.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),An.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return bn.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;Yi.subVectors(s,n),$i.subVectors(a,n),Qr.subVectors(t,n);const l=Yi.dot(Qr),c=$i.dot(Qr);if(l<=0&&c<=0)return e.copy(n);to.subVectors(t,s);const u=Yi.dot(to),h=$i.dot(to);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),e.copy(n).addScaledVector(Yi,r);eo.subVectors(t,a);const f=Yi.dot(eo),p=$i.dot(eo);if(p>=0&&f<=p)return e.copy(a);const x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector($i,o);const g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Kc.subVectors(a,s),o=(h-u)/(h-u+(f-p)),e.copy(s).addScaledVector(Kc,o);const m=1/(g+x+d);return r=x*m,o=d*m,e.copy(n).addScaledVector(Yi,r).addScaledVector($i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class zi{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Tn):Tn.fromBufferAttribute(a,r),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),Aa.subVectors(this.max,Us),Ji.subVectors(t.a,Us),Zi.subVectors(t.b,Us),Ki.subVectors(t.c,Us),ii.subVectors(Zi,Ji),si.subVectors(Ki,Zi),Si.subVectors(Ji,Ki);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Si.z,Si.y,ii.z,0,-ii.x,si.z,0,-si.x,Si.z,0,-Si.x,-ii.y,ii.x,0,-si.y,si.x,0,-Si.y,Si.x,0];return!ao(e,Ji,Zi,Ki,Aa)||(e=[1,0,0,0,1,0,0,0,1],!ao(e,Ji,Zi,Ki,Aa))?!1:(Ta.crossVectors(ii,si),e=[Ta.x,Ta.y,Ta.z],ao(e,Ji,Zi,Ki,Aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const kn=[new F,new F,new F,new F,new F,new F,new F,new F],Tn=new F,Ea=new zi,Ji=new F,Zi=new F,Ki=new F,ii=new F,si=new F,Si=new F,Us=new F,Aa=new F,Ta=new F,bi=new F;function ao(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){bi.fromArray(i,a);const o=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),l=t.dot(bi),c=e.dot(bi),u=n.dot(bi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Ie=new F,wa=new at;let Dp=0;class Qe extends Fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?Pr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Th(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):wh(t,this.array)}}class Lh extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Dh extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Ip=new zi,Os=new F,ro=new F;class da{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ip.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);const e=Os.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(ro)),this.expandByPoint(Os.copy(t.center).sub(ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Np=0;const _n=new me,oo=new Ne,ji=new F,fn=new zi,Fs=new zi,Ge=new F;class Xe extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dp(t)?Dh:Lh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new $t().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return oo.lookAt(t),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];fn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new da);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(fn.min,Fs.min),fn.expandByPoint(Ge),Ge.addVectors(fn.max,Fs.max),fn.expandByPoint(Ge)):(fn.expandByPoint(Fs.min),fn.expandByPoint(Fs.max))}fn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)Ge.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ge.fromBufferAttribute(o,c),l&&(ji.fromBufferAttribute(t,c),Ge.add(ji)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new F,l[N]=new F;const u=new F,h=new F,d=new F,f=new at,p=new at,x=new at,g=new F,m=new F;function b(N,C,D){c[N]=c[C]=c[D]=1,u.fromBufferAttribute(n,N),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,D),f.fromBufferAttribute(a,N),p.fromBufferAttribute(a,C),x.fromBufferAttribute(a,D),h.sub(u),d.sub(u),p.sub(f),x.sub(f);const B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(B),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(B),o[N].add(g),o[C].add(g),o[D].add(g),l[N].add(m),l[C].add(m),l[D].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let N=0,C=w.length;N<C;++N){const D=w[N],B=D.start,W=D.count;for(let A=B,P=B+W;A<P;A+=3)b(t.getX(A+0),t.getX(A+1),t.getX(A+2))}const _=new F,T=new F,y=new F,v=new F;function E(N){y.fromBufferAttribute(s,N),v.copy(y);const C=o[N];_.copy(C),_.sub(y.multiplyScalar(y.dot(C))).normalize(),T.crossVectors(v,C);const B=T.dot(l[N])<0?-1:1;r.setXYZW(N,_.x,_.y,_.z,B)}for(let N=0,C=n.count;N<C;++N)c[N]&&E(N);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new F,a=new F,r=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),u.subVectors(r,a),h.subVectors(s,a),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,a),h.subVectors(s,a),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new Qe(d,u,h)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const a=t.morphAttributes;for(const c in a){const u=[],h=a[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Up{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Eh,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=jc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=jc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function jc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=mi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const en=new F;class Mr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Pr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Mr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Th(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):wh(t,this.data.array)}}const lo=new F,Op=new F,Fp=new $t;class oi{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=lo.subVectors(n,e).cross(Op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(lo),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Fp.getNormalMatrix(t),s=this.coplanarPoint(lo).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let zp=0;class Rs extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=ps,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=dh,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class vl extends Rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Qi;const zs=new F,ts=new F,es=new F,ns=new at,Bs=new at,Ih=new me,Ra=new F,Gs=new F,Ca=new F,Qc=new at,co=new at,tu=new at;class eu extends Ne{constructor(t=new vl){if(super(),this.isSprite=!0,this.type="Sprite",Qi===void 0){Qi=new Xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Up(e,5);Qi.setIndex([0,1,2,0,2,3]),Qi.setAttribute("position",new Mr(n,3,0,!1)),Qi.setAttribute("uv",new Mr(n,2,3,!1))}this.geometry=Qi,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),Ih.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-es.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;Pa(Ra.set(-.5,-.5,0),es,r,ts,s,a),Pa(Gs.set(.5,-.5,0),es,r,ts,s,a),Pa(Ca.set(.5,.5,0),es,r,ts,s,a),Qc.set(0,0),co.set(1,0),tu.set(1,1);let o=t.ray.intersectTriangle(Ra,Gs,Ca,!1,zs);if(o===null&&(Pa(Gs.set(-.5,.5,0),es,r,ts,s,a),co.set(0,1),o=t.ray.intersectTriangle(Ra,Ca,Gs,!1,zs),o===null))return;const l=t.ray.origin.distanceTo(zs);l<t.near||l>t.far||e.push({distance:l,point:zs.clone(),uv:bn.getInterpolation(zs,Ra,Gs,Ca,Qc,co,tu,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Pa(i,t,e,n,s,a){ns.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Bs.x=a*ns.x-s*ns.y,Bs.y=s*ns.x+a*ns.y):Bs.copy(ns),i.copy(t),i.x+=Bs.x,i.y+=Bs.y,i.applyMatrix4(Ih)}const Vn=new F,uo=new F,La=new F,Da=new F;class Bp{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uo.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),Da.copy(this.origin).sub(uo);const a=t.distanceTo(e)*.5,r=-this.direction.dot(La),o=Da.dot(this.direction),l=-Da.dot(La),c=Da.lengthSq(),u=Math.abs(1-r*r);let h,d,f,p;if(u>0)if(h=r*l-o,d=r*o-l,p=a*u,h>=0)if(d>=-p)if(d<=p){const x=1/u;h*=x,d*=x,f=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d=-a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-r*a+o)),d=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(h=Math.max(0,-(r*a+o)),d=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+d*(d+2*l)+c);else d=r>0?-a:a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(uo).addScaledVector(La,d),f}intersectSphere(t,e){if(t.radius<0)return null;Vn.subVectors(t.center,this.origin);const n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(a=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(a=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-r.x,d=t.y-r.y,f=t.z-r.z,p=e.x-r.x,x=e.y-r.y,g=e.z-r.z,m=n.x-r.x,b=n.y-r.y,w=n.z-r.z,_=Math.abs(l),T=Math.abs(c),y=Math.abs(u);let v,E,N,C,D,B,W,A,P,I,U,Y;if(_>=T&&_>=y?(N=l,B=h,P=p,Y=m,l>=0?(v=c,E=u,C=d,D=f,W=x,A=g,I=b,U=w):(v=u,E=c,C=f,D=d,W=g,A=x,I=w,U=b)):T>=y?(N=c,B=d,P=x,Y=b,c>=0?(v=u,E=l,C=f,D=h,W=g,A=p,I=w,U=m):(v=l,E=u,C=h,D=f,W=p,A=g,I=m,U=w)):(N=u,B=f,P=g,Y=w,u>=0?(v=l,E=c,C=h,D=d,W=p,A=x,I=m,U=b):(v=c,E=l,C=d,D=h,W=x,A=p,I=b,U=m)),N===0)return null;const G=v/N,J=E/N,nt=1/N,At=C-G*B,Ot=D-J*B,Z=W-G*P,xt=A-J*P,wt=I-G*Y,Bt=U-J*Y,St=wt*xt-Bt*Z,Gt=At*Bt-Ot*wt,Me=Z*Ot-xt*At;if(s){if(St<0||Gt<0||Me<0)return null}else if((St<0||Gt<0||Me<0)&&(St>0||Gt>0||Me>0))return null;const kt=St+Gt+Me;if(kt===0)return null;const jt=nt*(St*B+Gt*P+Me*Y);return(kt>0?jt<0:jt>0)?null:this.at(jt/kt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xs extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const nu=new me,yi=new Bp,Ia=new da,iu=new F,Na=new F,Ua=new F,Oa=new F,ho=new F,Fa=new F,su=new F,za=new F;class we extends Ne{constructor(t=new Xe,e=new xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){Fa.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],h=a[l];u!==0&&(ho.fromBufferAttribute(h,t),r?Fa.addScaledVector(ho,u):Fa.addScaledVector(ho.sub(e),u))}e.add(Fa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(a),yi.copy(t.ray).recast(t.near),!(Ia.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Ia,iu)===null||yi.origin.distanceToSquared(iu)>(t.far-t.near)**2))&&(nu.copy(a).invert(),yi.copy(t.ray).applyMatrix4(nu),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=r[g.materialIndex],b=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,T=w;_<T;_+=3){const y=o.getX(_),v=o.getX(_+1),E=o.getX(_+2);s=Ba(this,m,t,n,c,u,h,y,v,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const b=o.getX(g),w=o.getX(g+1),_=o.getX(g+2);s=Ba(this,r,t,n,c,u,h,b,w,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=r[g.materialIndex],b=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,T=w;_<T;_+=3){const y=_,v=_+1,E=_+2;s=Ba(this,m,t,n,c,u,h,y,v,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const b=g,w=g+1,_=g+2;s=Ba(this,r,t,n,c,u,h,b,w,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Gp(i,t,e,n,s,a,r,o){let l;if(t.side===an?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Ii,o),l===null)return null;za.copy(o),za.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(za);return c<e.near||c>e.far?null:{distance:c,point:za.clone(),object:i}}function Ba(i,t,e,n,s,a,r,o,l,c){i.getVertexPosition(o,Na),i.getVertexPosition(l,Ua),i.getVertexPosition(c,Oa);const u=Gp(i,t,e,n,Na,Ua,Oa,su);if(u){const h=new F;bn.getBarycoord(su,Na,Ua,Oa,h),s&&(u.uv=bn.getInterpolatedAttribute(s,o,l,c,h,new at)),a&&(u.uv1=bn.getInterpolatedAttribute(a,o,l,c,h,new at)),r&&(u.normal=bn.getInterpolatedAttribute(r,o,l,c,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new F,materialIndex:0};bn.getNormal(Na,Ua,Oa,d.normal),u.face=d,u.barycoord=h}return u}class Nh extends je{constructor(t=null,e=1,n=1,s,a,r,o,l,c=Ve,u=Ve,h,d){super(null,r,o,l,c,u,s,a,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Js extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const is=new me,au=new me,Ga=[],ru=new zi,Hp=new me,Hs=new we,ks=new da;class ls extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),ru.copy(t.boundingBox).applyMatrix4(is),this.boundingBox.union(ru)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new da),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),ks.copy(t.boundingSphere).applyMatrix4(is),this.boundingSphere.union(ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),t.ray.intersectsSphere(ks)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,is),au.multiplyMatrices(n,is),Hs.matrixWorld=au,Hs.raycast(t,Ga);for(let r=0,o=Ga.length;r<o;r++){const l=Ga[r];l.instanceId=a,l.object=this,e.push(l)}Ga.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nh(new Float32Array(s*this.count),s,this.count,$l,wn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ei=new da,kp=new at(.5,.5),Ha=new F;class aa{constructor(t=new oi,e=new oi,n=new oi,s=new oi,a=new oi,r=new oi){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],h=a[5],d=a[6],f=a[7],p=a[8],x=a[9],g=a[10],m=a[11],b=a[12],w=a[13],_=a[14],T=a[15];if(s[0].setComponents(c-r,f-u,m-p,T-b).normalize(),s[1].setComponents(c+r,f+u,m+p,T+b).normalize(),s[2].setComponents(c+o,f+h,m+x,T+w).normalize(),s[3].setComponents(c-o,f-h,m-x,T-w).normalize(),n)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,f-d,m-g,T-_).normalize();else if(s[4].setComponents(c-l,f-d,m-g,T-_).normalize(),e===Rn)s[5].setComponents(c+l,f+d,m+g,T+_).normalize();else if(e===sa)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);const e=kp.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ha.x=s.normal.x>0?t.max.x:t.min.x,Ha.y=s.normal.y>0?t.max.y:t.min.y,Ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ou=new me;class tc{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const a=e[s];ou.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new aa),n[s].setFromProjectionMatrix(ou,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new aa),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new tc().copy(this)}}class Uh extends je{constructor(t=[],e=vs,n,s,a,r,o,l,c,u){super(t,e,n,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ec extends je{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ms extends je{constructor(t,e,n=On,s,a,r,o=Ve,l=Ve,c,u=di,h=1){if(u!==di&&u!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,a,r,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Oh extends Ms{constructor(t,e=On,n=vs,s,a,r=Ve,o=Ve,l,c=di){const u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,a,r,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Fh extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class sn extends Xe{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,r,a,0),p("z","y","x",1,-1,n,e,-t,r,a,1),p("x","z","y",1,1,t,n,e,s,r,2),p("x","z","y",1,-1,t,n,-e,s,r,3),p("x","y","z",1,-1,t,e,n,s,a,4),p("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(h,2));function p(x,g,m,b,w,_,T,y,v,E,N){const C=_/v,D=T/E,B=_/2,W=T/2,A=y/2,P=v+1,I=E+1;let U=0,Y=0;const G=new F;for(let J=0;J<I;J++){const nt=J*D-W;for(let At=0;At<P;At++){const Ot=At*C-B;G[x]=Ot*b,G[g]=nt*w,G[m]=A,c.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[m]=y>0?1:-1,u.push(G.x,G.y,G.z),h.push(At/v),h.push(1-J/E),U+=1}}for(let J=0;J<E;J++)for(let nt=0;nt<v;nt++){const At=d+nt+P*J,Ot=d+nt+P*(J+1),Z=d+(nt+1)+P*(J+1),xt=d+(nt+1)+P*J;l.push(At,Ot,xt),l.push(Ot,Z,xt),Y+=6}o.addGroup(f,Y,N),f+=Y,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class nc extends Xe{constructor(t=1,e=1,n=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:a},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));const r=[],o=[],l=[],c=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,p=n*2+a,x=s+1,g=new F,m=new F;for(let b=0;b<=p;b++){let w=0,_=0,T=0,y=0;if(b<=n){const N=b/n,C=N*Math.PI/2;_=-u-t*Math.cos(C),T=t*Math.sin(C),y=-t*Math.cos(C),w=N*h}else if(b<=n+a){const N=(b-n)/a;_=-u+N*e,T=t,y=0,w=h+N*d}else{const N=(b-n-a)/n,C=N*Math.PI/2;_=u+t*Math.sin(C),T=t*Math.cos(C),y=t*Math.sin(C),w=h+d+N*h}const v=Math.max(0,Math.min(1,w/f));let E=0;b===0?E=.5/s:b===p&&(E=-.5/s);for(let N=0;N<=s;N++){const C=N/s,D=C*Math.PI*2,B=Math.sin(D),W=Math.cos(D);m.x=-T*W,m.y=_,m.z=T*B,o.push(m.x,m.y,m.z),g.set(-T*W,y,T*B),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+E,v)}if(b>0){const N=(b-1)*x;for(let C=0;C<s;C++){const D=N+C,B=N+C+1,W=b*x+C,A=b*x+C+1;r.push(D,B,W),r.push(B,A,W)}}}this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ic extends Xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new F,u=new at;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[d]/t+1)/2,u.y=(r[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ic(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class jn extends Xe{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const u=[],h=[],d=[],f=[];let p=0;const x=[],g=n/2;let m=0;b(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function b(){const _=new F,T=new F;let y=0;const v=(e-t)/n;for(let E=0;E<=a;E++){const N=[],C=E/a,D=C*(e-t)+t;for(let B=0;B<=s;B++){const W=B/s,A=W*l+o,P=Math.sin(A),I=Math.cos(A);T.x=D*P,T.y=-C*n+g,T.z=D*I,h.push(T.x,T.y,T.z),_.set(P,v,I).normalize(),d.push(_.x,_.y,_.z),f.push(W,1-C),N.push(p++)}x.push(N)}for(let E=0;E<s;E++)for(let N=0;N<a;N++){const C=x[N][E],D=x[N+1][E],B=x[N+1][E+1],W=x[N][E+1];(t>0||N!==0)&&(u.push(C,D,W),y+=3),(e>0||N!==a-1)&&(u.push(D,B,W),y+=3)}c.addGroup(m,y,0),m+=y}function w(_){const T=p,y=new at,v=new F;let E=0;const N=_===!0?t:e,C=_===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),p++;const D=p;for(let B=0;B<=s;B++){const A=B/s*l+o,P=Math.cos(A),I=Math.sin(A);v.x=N*I,v.y=g*C,v.z=N*P,h.push(v.x,v.y,v.z),d.push(0,C,0),y.x=P*.5+.5,y.y=I*.5*C+.5,f.push(y.x,y.y),p++}for(let B=0;B<s;B++){const W=T+B,A=D+B;_===!0?u.push(A,A+1,W):u.push(A+1,A,W),E+=3}c.addGroup(m,E,_===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sc extends jn{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new sc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);const u=n[s],d=n[s+1]-u,f=(r-u)/d;return(s+f)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=e||(r.isVector2?new at:new F);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,s=[],a=[],r=[],o=new F,l=new me;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new F)}a[0]=new F,r[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ne(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,p))}r[f].crossVectors(s[f],a[f])}if(e===!0){let f=Math.acos(ne(a[0].dot(a[t]),-1,1));f/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let p=1;p<=t;p++)a[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),r[p].crossVectors(s[p],a[p])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class ac extends Fn{constructor(t=0,e=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){const n=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Vp extends ac{constructor(t,e,n,s,a,r){super(t,e,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function rc(){let i=0,t=0,e=0,n=0;function s(a,r,o,l){i=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,h){let d=(r-a)/c-(o-a)/(c+u)+(o-r)/u,f=(o-r)/u-(l-r)/(u+h)+(l-o)/h;d*=u,f*=u,s(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return i+t*a+e*r+n*o}}}const lu=new F,cu=new F,fo=new rc,po=new rc,mo=new rc;class Wp extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){const n=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(cu.subVectors(s[0],s[1]).add(s[0]),c=cu);const h=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(lu.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=lu),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),fo.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,g),po.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,g),mo.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(fo.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),po.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),mo.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(fo.calc(l),po.calc(l),mo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function uu(i,t,e,n,s){const a=(n-t)*.5,r=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+a+r)*l+(-3*e+3*n-2*a-r)*o+a*i+e}function Xp(i,t){const e=1-i;return e*e*t}function qp(i,t){return 2*(1-i)*i*t}function Yp(i,t){return i*i*t}function Zs(i,t,e,n){return Xp(i,t)+qp(i,e)+Yp(i,n)}function $p(i,t){const e=1-i;return e*e*e*t}function Jp(i,t){const e=1-i;return 3*e*e*i*t}function Zp(i,t){return 3*(1-i)*i*i*t}function Kp(i,t){return i*i*i*t}function Ks(i,t,e,n,s){return $p(i,t)+Jp(i,e)+Zp(i,n)+Kp(i,s)}class zh extends Fn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Ks(t,s.x,a.x,r.x,o.x),Ks(t,s.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jp extends Fn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Ks(t,s.x,a.x,r.x,o.x),Ks(t,s.y,a.y,r.y,o.y),Ks(t,s.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bh extends Fn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qp extends Fn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gh extends Fn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(Zs(t,s.x,a.x,r.x),Zs(t,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tm extends Fn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(Zs(t,s.x,a.x,r.x),Zs(t,s.y,a.y,r.y),Zs(t,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hh extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(uu(o,l.x,c.x,u.x,h.x),uu(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var _l=Object.freeze({__proto__:null,ArcCurve:Vp,CatmullRomCurve3:Wp,CubicBezierCurve:zh,CubicBezierCurve3:jp,EllipseCurve:ac,LineCurve:Bh,LineCurve3:Qp,QuadraticBezierCurve:Gh,QuadraticBezierCurve3:tm,SplineCurve:Hh});class em extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _l[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=n){const r=s[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new _l[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class hu extends em{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Bh(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const a=new Gh(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,a,r){const o=new zh(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Hh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,a,r),this}absarc(t,e,n,s,a,r){return this.absellipse(t,e,n,n,s,a,r),this}ellipse(t,e,n,s,a,r,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,a,r,o,l),this}absellipse(t,e,n,s,a,r,o,l){const c=new ac(t,e,n,s,a,r,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class oc extends hu{constructor(t){super(t),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new hu().fromJSON(s))}return this}}function nm(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let a=kh(i,0,s,e,!0);const r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(n&&(a=om(i,t,a,e)),i.length>80*e){o=i[0],l=i[1];let u=o,h=l;for(let d=e;d<s;d+=e){const f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ra(a,r,e,o,l,c,0),r}function kh(i,t,e,n,s){let a;if(s===_m(i,t,e,n)>0)for(let r=t;r<e;r+=n)a=du(r/n|0,i[r],i[r+1],a);else for(let r=e-n;r>=t;r-=n)a=du(r/n|0,i[r],i[r+1],a);return a&&Ss(a,a.next)&&(la(a),a=a.next),a}function Oi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ss(e,e.next)||Ae(e.prev,e,e.next)===0)){if(la(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ra(i,t,e,n,s,a,r){if(!i)return;!r&&a&&dm(i,n,s,a);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(a?sm(i,n,s,a):im(i)){t.push(l.i,i.i,c.i),la(i),i=c.next,o=c.next;continue}if(i=c,i===o){r?r===1?(i=am(Oi(i),t),ra(i,t,e,n,s,a,2)):r===2&&rm(i,t,e,n,s,a):ra(Oi(i),t,e,n,s,a,1);break}}}function im(i){const t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;const s=t.x,a=e.x,r=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,a,r),h=Math.min(o,l,c),d=Math.max(s,a,r),f=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&qs(s,o,a,l,r,c,p.x,p.y)&&Ae(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sm(i,t,e,n){const s=i.prev,a=i,r=i.next;if(Ae(s,a,r)>=0)return!1;const o=s.x,l=a.x,c=r.x,u=s.y,h=a.y,d=r.y,f=Math.min(o,l,c),p=Math.min(u,h,d),x=Math.max(o,l,c),g=Math.max(u,h,d),m=xl(f,p,t,e,n),b=xl(x,g,t,e,n);let w=i.prevZ,_=i.nextZ;for(;w&&w.z>=m&&_&&_.z<=b;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==r&&qs(o,u,l,h,c,d,w.x,w.y)&&Ae(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==r&&qs(o,u,l,h,c,d,_.x,_.y)&&Ae(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==r&&qs(o,u,l,h,c,d,w.x,w.y)&&Ae(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==r&&qs(o,u,l,h,c,d,_.x,_.y)&&Ae(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function am(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ss(n,s)&&Wh(n,e,e.next,s)&&oa(n,s)&&oa(s,n)&&(t.push(n.i,e.i,s.i),la(e),la(e.next),e=i=s),e=e.next}while(e!==i);return Oi(e)}function rm(i,t,e,n,s,a){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&mm(r,o)){let l=Xh(r,o);r=Oi(r,r.next),l=Oi(l,l.next),ra(r,t,e,n,s,a,0),ra(l,t,e,n,s,a,0);return}o=o.next}r=r.next}while(r!==i)}function om(i,t,e,n){const s=[];for(let a=0,r=t.length;a<r;a++){const o=t[a]*n,l=a<r-1?t[a+1]*n:i.length,c=kh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(pm(c))}s.sort(lm);for(let a=0;a<s.length;a++)e=cm(s[a],e);return e}function lm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function cm(i,t){const e=um(i,t);if(!e)return t;const n=Xh(e,i);return Oi(n,n.next),Oi(e,e.next)}function um(i,t){let e=t;const n=i.x,s=i.y;let a=-1/0,r;if(Ss(i,e))return e;do{if(Ss(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>a&&(a=h,r=e.x<e.next.x?e:e.next,h===n))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,c=r.y;let u=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Vh(s<c?n:a,s,l,c,s<c?a:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);oa(e,i)&&(h<u||h===u&&(e.x>r.x||e.x===r.x&&hm(r,e)))&&(r=e,u=h)}e=e.next}while(e!==o);return r}function hm(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function dm(i,t,e,n){let s=i;do s.z===0&&(s.z=xl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fm(s)}function fm(i){let t,e=1;do{let n=i,s;i=null;let a=null;for(t=0;n;){t++;let r=n,o=0;for(let c=0;c<e&&(o++,r=r.nextZ,!!r);c++);let l=e;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:i=s,s.prevZ=a,a=s;n=r}a.nextZ=null,e*=2}while(t>1);return i}function xl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vh(i,t,e,n,s,a,r,o){return(s-r)*(t-o)>=(i-r)*(a-o)&&(i-r)*(n-o)>=(e-r)*(t-o)&&(e-r)*(a-o)>=(s-r)*(n-o)}function qs(i,t,e,n,s,a,r,o){return!(i===r&&t===o)&&Vh(i,t,e,n,s,a,r,o)}function mm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gm(i,t)&&(oa(i,t)&&oa(t,i)&&vm(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||Ss(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ss(i,t){return i.x===t.x&&i.y===t.y}function Wh(i,t,e,n){const s=Va(Ae(i,t,e)),a=Va(Ae(i,t,n)),r=Va(Ae(e,n,i)),o=Va(Ae(e,n,t));return!!(s!==a&&r!==o||s===0&&ka(i,e,t)||a===0&&ka(i,n,t)||r===0&&ka(e,i,n)||o===0&&ka(e,t,n))}function ka(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Va(i){return i>0?1:i<0?-1:0}function gm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function oa(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function vm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,a=(i.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&s<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xh(i,t){const e=Ml(i.i,i.x,i.y),n=Ml(t.i,t.x,t.y),s=i.next,a=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,a.next=n,n.prev=a,n}function du(i,t,e,n){const s=Ml(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function la(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ml(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _m(i,t,e,n){let s=0;for(let a=t,r=e-n;a<e;a+=n)s+=(i[r]-i[a])*(i[a+1]+i[r+1]),r=a;return s}class xm{static triangulate(t,e,n=2){return nm(t,e,n)}}class cs{static area(t){const e=t.length;let n=0;for(let s=e-1,a=0;a<e;s=a++)n+=t[s].x*t[a].y-t[a].x*t[s].y;return n*.5}static isClockWise(t){return cs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],a=[];fu(t),pu(n,t);let r=t.length;e.forEach(fu);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,pu(n,e[l]);const o=xm.triangulate(n,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function fu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class bs extends Xe{constructor(t=new oc([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],a=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];r(c)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(a,2)),this.computeVertexNormals();function r(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Mm;let w,_=!1,T,y,v,E;if(m){w=m.getSpacedPoints(u),_=!0,d=!1;const et=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,et),y=new F,v=new F,E=new F}d||(g=0,f=0,p=0,x=0);const N=o.extractPoints(c);let C=N.shape;const D=N.holes;if(!cs.isClockWise(C)){C=C.reverse();for(let et=0,ht=D.length;et<ht;et++){const lt=D[et];cs.isClockWise(lt)&&(D[et]=lt.reverse())}}function W(et){const lt=10000000000000001e-36;let Tt=et[0];for(let _t=1;_t<=et.length;_t++){const Yt=_t%et.length,Nt=et[Yt],ee=Nt.x-Tt.x,ie=Nt.y-Tt.y,ue=ee*ee+ie*ie,z=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Tt.x),Math.abs(Tt.y)),Le=lt*z*z;if(ue<=Le){et.splice(Yt,1),_t--;continue}Tt=Nt}}W(C),D.forEach(W);const A=D.length,P=C;for(let et=0;et<A;et++){const ht=D[et];C=C.concat(ht)}function I(et,ht,lt){return ht||ce("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ht,lt)}const U=C.length;function Y(et,ht,lt){let Tt,_t,Yt;const Nt=et.x-ht.x,ee=et.y-ht.y,ie=lt.x-et.x,ue=lt.y-et.y,z=Nt*Nt+ee*ee,Le=Nt*ue-ee*ie;if(Math.abs(Le)>Number.EPSILON){const Qt=Math.sqrt(z),ge=Math.sqrt(ie*ie+ue*ue),mt=ht.x-ee/Qt,Re=ht.y+Nt/Qt,Ht=lt.x-ue/ge,Vt=lt.y+ie/ge,R=((Ht-mt)*ue-(Vt-Re)*ie)/(Nt*ue-ee*ie);Tt=mt+Nt*R-et.x,_t=Re+ee*R-et.y;const M=Tt*Tt+_t*_t;if(M<=2)return new at(Tt,_t);Yt=Math.sqrt(M/2)}else{let Qt=!1;Nt>Number.EPSILON?ie>Number.EPSILON&&(Qt=!0):Nt<-Number.EPSILON?ie<-Number.EPSILON&&(Qt=!0):Math.sign(ee)===Math.sign(ue)&&(Qt=!0),Qt?(Tt=-ee,_t=Nt,Yt=Math.sqrt(z)):(Tt=Nt,_t=ee,Yt=Math.sqrt(z/2))}return new at(Tt/Yt,_t/Yt)}const G=[];for(let et=0,ht=P.length,lt=ht-1,Tt=et+1;et<ht;et++,lt++,Tt++)lt===ht&&(lt=0),Tt===ht&&(Tt=0),G[et]=Y(P[et],P[lt],P[Tt]);const J=[];let nt,At=G.concat();for(let et=0,ht=A;et<ht;et++){const lt=D[et];nt=[];for(let Tt=0,_t=lt.length,Yt=_t-1,Nt=Tt+1;Tt<_t;Tt++,Yt++,Nt++)Yt===_t&&(Yt=0),Nt===_t&&(Nt=0),nt[Tt]=Y(lt[Tt],lt[Yt],lt[Nt]);J.push(nt),At=At.concat(nt)}let Ot;if(g===0)Ot=cs.triangulateShape(P,D);else{const et=[],ht=[];for(let lt=0;lt<g;lt++){const Tt=lt/g,_t=f*Math.cos(Tt*Math.PI/2),Yt=p*Math.sin(Tt*Math.PI/2)+x;for(let Nt=0,ee=P.length;Nt<ee;Nt++){const ie=I(P[Nt],G[Nt],Yt);Gt(ie.x,ie.y,-_t),Tt===0&&et.push(ie)}for(let Nt=0,ee=A;Nt<ee;Nt++){const ie=D[Nt];nt=J[Nt];const ue=[];for(let z=0,Le=ie.length;z<Le;z++){const Qt=I(ie[z],nt[z],Yt);Gt(Qt.x,Qt.y,-_t),Tt===0&&ue.push(Qt)}Tt===0&&ht.push(ue)}}Ot=cs.triangulateShape(et,ht)}const Z=Ot.length,xt=p+x;for(let et=0;et<U;et++){const ht=d?I(C[et],At[et],xt):C[et];_?(v.copy(T.normals[0]).multiplyScalar(ht.x),y.copy(T.binormals[0]).multiplyScalar(ht.y),E.copy(w[0]).add(v).add(y),Gt(E.x,E.y,E.z)):Gt(ht.x,ht.y,0)}for(let et=1;et<=u;et++)for(let ht=0;ht<U;ht++){const lt=d?I(C[ht],At[ht],xt):C[ht];_?(v.copy(T.normals[et]).multiplyScalar(lt.x),y.copy(T.binormals[et]).multiplyScalar(lt.y),E.copy(w[et]).add(v).add(y),Gt(E.x,E.y,E.z)):Gt(lt.x,lt.y,h/u*et)}for(let et=g-1;et>=0;et--){const ht=et/g,lt=f*Math.cos(ht*Math.PI/2),Tt=p*Math.sin(ht*Math.PI/2)+x;for(let _t=0,Yt=P.length;_t<Yt;_t++){const Nt=I(P[_t],G[_t],Tt);Gt(Nt.x,Nt.y,h+lt)}for(let _t=0,Yt=D.length;_t<Yt;_t++){const Nt=D[_t];nt=J[_t];for(let ee=0,ie=Nt.length;ee<ie;ee++){const ue=I(Nt[ee],nt[ee],Tt);_?Gt(ue.x,ue.y+w[u-1].y,w[u-1].x+lt):Gt(ue.x,ue.y,h+lt)}}}wt(),Bt();function wt(){const et=s.length/3;if(d){let ht=0,lt=U*ht;for(let Tt=0;Tt<Z;Tt++){const _t=Ot[Tt];Me(_t[2]+lt,_t[1]+lt,_t[0]+lt)}ht=u+g*2,lt=U*ht;for(let Tt=0;Tt<Z;Tt++){const _t=Ot[Tt];Me(_t[0]+lt,_t[1]+lt,_t[2]+lt)}}else{for(let ht=0;ht<Z;ht++){const lt=Ot[ht];Me(lt[2],lt[1],lt[0])}for(let ht=0;ht<Z;ht++){const lt=Ot[ht];Me(lt[0]+U*u,lt[1]+U*u,lt[2]+U*u)}}n.addGroup(et,s.length/3-et,0)}function Bt(){const et=s.length/3;let ht=0;St(P,ht),ht+=P.length;for(let lt=0,Tt=D.length;lt<Tt;lt++){const _t=D[lt];St(_t,ht),ht+=_t.length}n.addGroup(et,s.length/3-et,1)}function St(et,ht){let lt=et.length;for(;--lt>=0;){const Tt=lt;let _t=lt-1;_t<0&&(_t=et.length-1);for(let Yt=0,Nt=u+g*2;Yt<Nt;Yt++){const ee=U*Yt,ie=U*(Yt+1),ue=ht+Tt+ee,z=ht+_t+ee,Le=ht+_t+ie,Qt=ht+Tt+ie;kt(ue,z,Le,Qt)}}}function Gt(et,ht,lt){l.push(et),l.push(ht),l.push(lt)}function Me(et,ht,lt){jt(et),jt(ht),jt(lt);const Tt=s.length/3,_t=b.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);te(_t[0]),te(_t[1]),te(_t[2])}function kt(et,ht,lt,Tt){jt(et),jt(ht),jt(Tt),jt(ht),jt(lt),jt(Tt);const _t=s.length/3,Yt=b.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);te(Yt[0]),te(Yt[1]),te(Yt[3]),te(Yt[1]),te(Yt[2]),te(Yt[3])}function jt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function te(et){a.push(et.x),a.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Sm(e,n,t)}static fromJSON(t,e){const n=[];for(let a=0,r=t.shapes.length;a<r;a++){const o=e[t.shapes[a]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _l[s.type]().fromJSON(s)),new bs(n,t.options)}}const Mm={generateTopUV:function(i,t,e,n,s){const a=t[e*3],r=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new at(a,r),new at(o,l),new at(c,u)]},generateSideWallUV:function(i,t,e,n,s,a){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[a*3],g=t[a*3+1],m=t[a*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new at(r,1-l),new at(c,1-h),new at(d,1-p),new at(x,1-m)]:[new at(o,1-l),new at(u,1-h),new at(f,1-p),new at(g,1-m)]}};function Sm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const a=i[n];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fa extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){const b=m*d-r;for(let w=0;w<c;w++){const _=w*h-a;p.push(_,-b,0),x.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){const w=b+c*m,_=b+c*(m+1),T=b+1+c*(m+1),y=b+1+c*m;f.push(w,_,y),f.push(_,T,y)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fa(t.width,t.height,t.widthSegments,t.heightSegments)}}class Lr extends Xe{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new F,d=new F,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const b=[],w=m/n,_=r+w*o,T=t*Math.cos(_),y=Math.sqrt(t*t-T*T);let v=0;m===0&&r===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const N=E/e,C=s+N*a;h.x=-y*Math.cos(C),h.y=T,h.z=y*Math.sin(C),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(N+v,1-w),b.push(c++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){const w=u[m][b+1],_=u[m][b],T=u[m+1][b],y=u[m+1][b+1];(m!==0||r>0)&&f.push(w,_,y),(m!==n-1||l<Math.PI)&&f.push(_,T,y)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function ys(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(mu(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(mu(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){const t={};for(let e=0;e<i.length;e++){const n=ys(i[e]);for(const s in n)t[s]=n[s]}return t}function mu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Es={clone:ys,merge:nn};var ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Yh extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class hi extends Rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Am extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Tm extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class lc extends Ne{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class wm extends lc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const go=new me,gu=new F,vu=new F;class $h{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(gu),vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(go,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===sa||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(go)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Wa=new F,Xa=new gi,Pn=new F;class Jh extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wa,Xa,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Wa,Xa,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Pn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ai=new F,_u=new at,xu=new at;class xn extends Jh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gl*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,_u,xu),e.subVectors(xu,_u)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Rm extends $h{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}}class vo extends lc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class cc extends Jh{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Cm extends $h{constructor(){super(new cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pm extends lc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Cm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Lm extends Xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const ss=-90,as=1;class Sl extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(ss,as,t,e);s.layers=this.layers,this.add(s);const a=new xn(ss,as,t,e);a.layers=this.layers,this.add(a);const r=new xn(ss,as,t,e);r.layers=this.layers,this.add(r);const o=new xn(ss,as,t,e);o.layers=this.layers,this.add(o);const l=new xn(ss,as,t,e);l.layers=this.layers,this.add(l);const c=new xn(ss,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Dm extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Im{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Nm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Nm(){this._document.hidden===!1&&this.reset()}function Mu(i,t,e,n){const s=Um(n);switch(e){case xh:return i*t;case $l:return i*t/s.components*s.byteLength;case Jl:return i*t/s.components*s.byteLength;case Ui:return i*t*2/s.components*s.byteLength;case Zl:return i*t*2/s.components*s.byteLength;case Mh:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case Kl:return i*t*4/s.components*s.byteLength;case er:case nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:case ko:return Math.max(i,16)*Math.max(t,8)/4;case Bo:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case Vo:case Wo:case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:case pr:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case cl:case ul:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mr:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Um(i){switch(i){case gn:case mh:return{byteLength:1,components:1};case ia:case gh:case rn:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case On:case Xl:case wn:return{byteLength:4,components:1};case vh:case _h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zl}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zh(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Om(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){const p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){const x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Km=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,r0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,o0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,R0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,N0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,U0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,q0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ag=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ag=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Xg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Kg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ev=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,iv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,av=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ov=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,hv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kt={alphahash_fragment:Fm,alphahash_pars_fragment:zm,alphamap_fragment:Bm,alphamap_pars_fragment:Gm,alphatest_fragment:Hm,alphatest_pars_fragment:km,aomap_fragment:Vm,aomap_pars_fragment:Wm,batching_pars_vertex:Xm,batching_vertex:qm,begin_vertex:Ym,beginnormal_vertex:$m,bsdfs:Jm,iridescence_fragment:Zm,bumpmap_pars_fragment:Km,clipping_planes_fragment:jm,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:t0,clipping_planes_vertex:e0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:a0,common:r0,defaultnormal_vertex:o0,displacementmap_pars_vertex:l0,displacementmap_vertex:c0,emissivemap_fragment:u0,emissivemap_pars_fragment:h0,colorspace_fragment:d0,colorspace_pars_fragment:f0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:R0,envmap_vertex:_0,fog_vertex:x0,fog_pars_vertex:M0,fog_fragment:S0,fog_pars_fragment:b0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:E0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:T0,lights_pars_begin:w0,lights_toon_fragment:C0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:D0,lights_physical_fragment:I0,lights_physical_pars_fragment:N0,lights_fragment_begin:U0,lights_fragment_maps:O0,lights_fragment_end:F0,lightprobes_pars_fragment:z0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:k0,map_fragment:V0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:$0,morphinstance_vertex:J0,morphcolor_vertex:Z0,morphnormal_vertex:K0,morphtarget_pars_vertex:j0,morphtarget_vertex:Q0,normal_fragment_begin:tg,normal_fragment_maps:eg,normal_pars_fragment:ng,normal_pars_vertex:ig,normal_vertex:sg,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:og,clearcoat_pars_fragment:lg,iridescence_pars_fragment:cg,opaque_fragment:ug,packing:hg,premultiplied_alpha_fragment:dg,project_vertex:fg,dithering_fragment:pg,dithering_pars_fragment:mg,roughnessmap_fragment:gg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:xg,shadowmap_vertex:Mg,shadowmask_pars_fragment:Sg,skinbase_vertex:bg,skinning_pars_vertex:yg,skinning_vertex:Eg,skinnormal_vertex:Ag,specularmap_fragment:Tg,specularmap_pars_fragment:wg,tonemapping_fragment:Rg,tonemapping_pars_fragment:Cg,transmission_fragment:Pg,transmission_pars_fragment:Lg,uv_pars_fragment:Dg,uv_pars_vertex:Ig,uv_vertex:Ng,worldpos_vertex:Ug,background_vert:Og,background_frag:Fg,backgroundCube_vert:zg,backgroundCube_frag:Bg,cube_vert:Gg,cube_frag:Hg,depth_vert:kg,depth_frag:Vg,distance_vert:Wg,distance_frag:Xg,equirect_vert:qg,equirect_frag:Yg,linedashed_vert:$g,linedashed_frag:Jg,meshbasic_vert:Zg,meshbasic_frag:Kg,meshlambert_vert:jg,meshlambert_frag:Qg,meshmatcap_vert:tv,meshmatcap_frag:ev,meshnormal_vert:nv,meshnormal_frag:iv,meshphong_vert:sv,meshphong_frag:av,meshphysical_vert:rv,meshphysical_frag:ov,meshtoon_vert:lv,meshtoon_frag:cv,points_vert:uv,points_frag:hv,shadow_vert:dv,shadow_frag:fv,sprite_vert:pv,sprite_frag:mv},bt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Dn={basic:{uniforms:nn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:nn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:nn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:nn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:nn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:nn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:nn([bt.points,bt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:nn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:nn([bt.common,bt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:nn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:nn([bt.sprite,bt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:nn([bt.common,bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:nn([bt.lights,bt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Dn.physical={uniforms:nn([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const qa={r:0,b:0,g:0},gv=new me,Kh=new $t;Kh.set(-1,0,0,0,1,0,0,0,1);function vv(i,t,e,n,s,a){const r=new Dt(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){const _=b.backgroundBlurriness>0;w=t.get(w,_)}return w}function p(b){let w=!1;const _=f(b);_===null?g(r,o):_&&_.isColor&&(g(_,1),w=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,w){const _=f(w);_&&_.isCubeTexture?(c===void 0&&(c=new we(new sn(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:ys(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,y,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gv.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kh),c.material.toneMapped=re.getTransfer(_.colorSpace)!==fe,(u!==_||h!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new we(new fa(2,2),new Ue({name:"BackgroundMaterial",uniforms:ys(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=re.getTransfer(_.colorSpace)!==fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,w){b.getRGB(qa,qh(i)),e.buffers.color.setClear(qa.r,qa.g,qa.b,w,a)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,w=1){r.set(b),o=w,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(r,o)},render:p,addToRenderList:x,dispose:m}}function _v(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(D,B,W,A,P){let I=!1;const U=h(D,A,W,B);a!==U&&(a=U,c(a.object)),I=f(D,A,W,P),I&&p(D,A,W,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(I||r)&&(r=!1,_(D,B,W,A),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,B,W,A){const P=A.wireframe===!0;let I=n[B.id];I===void 0&&(I={},n[B.id]=I);const U=D.isInstancedMesh===!0?D.id:0;let Y=I[U];Y===void 0&&(Y={},I[U]=Y);let G=Y[W.id];G===void 0&&(G={},Y[W.id]=G);let J=G[P];return J===void 0&&(J=d(l()),G[P]=J),J}function d(D){const B=[],W=[],A=[];for(let P=0;P<e;P++)B[P]=0,W[P]=0,A[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:A,object:D,attributes:{},index:null}}function f(D,B,W,A){const P=a.attributes,I=B.attributes;let U=0;const Y=W.getAttributes();for(const G in Y)if(Y[G].location>=0){const nt=P[G];let At=I[G];if(At===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(At=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(At=D.instanceColor)),nt===void 0||nt.attribute!==At||At&&nt.data!==At.data)return!0;U++}return a.attributesNum!==U||a.index!==A}function p(D,B,W,A){const P={},I=B.attributes;let U=0;const Y=W.getAttributes();for(const G in Y)if(Y[G].location>=0){let nt=I[G];nt===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor));const At={};At.attribute=nt,nt&&nt.data&&(At.data=nt.data),P[G]=At,U++}a.attributes=P,a.attributesNum=U,a.index=A}function x(){const D=a.newAttributes;for(let B=0,W=D.length;B<W;B++)D[B]=0}function g(D){m(D,0)}function m(D,B){const W=a.newAttributes,A=a.enabledAttributes,P=a.attributeDivisors;W[D]=1,A[D]===0&&(i.enableVertexAttribArray(D),A[D]=1),P[D]!==B&&(i.vertexAttribDivisor(D,B),P[D]=B)}function b(){const D=a.newAttributes,B=a.enabledAttributes;for(let W=0,A=B.length;W<A;W++)B[W]!==D[W]&&(i.disableVertexAttribArray(W),B[W]=0)}function w(D,B,W,A,P,I,U){U===!0?i.vertexAttribIPointer(D,B,W,P,I):i.vertexAttribPointer(D,B,W,A,P,I)}function _(D,B,W,A){x();const P=A.attributes,I=W.getAttributes(),U=B.defaultAttributeValues;for(const Y in I){const G=I[Y];if(G.location>=0){let J=P[Y];if(J===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){const nt=J.normalized,At=J.itemSize,Ot=t.get(J);if(Ot===void 0)continue;const Z=Ot.buffer,xt=Ot.type,wt=Ot.bytesPerElement,Bt=xt===i.INT||xt===i.UNSIGNED_INT||J.gpuType===Xl;if(J.isInterleavedBufferAttribute){const St=J.data,Gt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Me=J.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let kt=0;kt<G.locationSize;kt++)m(G.location+kt,St.meshPerAttribute);D.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let kt=0;kt<G.locationSize;kt++)g(G.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let kt=0;kt<G.locationSize;kt++)w(G.location+kt,At/G.locationSize,xt,nt,Gt*wt,(Me+At/G.locationSize*kt)*wt,Bt)}else{if(J.isInstancedBufferAttribute){for(let St=0;St<G.locationSize;St++)m(G.location+St,J.meshPerAttribute);D.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let St=0;St<G.locationSize;St++)g(G.location+St);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let St=0;St<G.locationSize;St++)w(G.location+St,At/G.locationSize,xt,nt,At*wt,At/G.locationSize*St*wt,Bt)}}else if(U!==void 0){const nt=U[Y];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(G.location,nt);break;case 3:i.vertexAttrib3fv(G.location,nt);break;case 4:i.vertexAttrib4fv(G.location,nt);break;default:i.vertexAttrib1fv(G.location,nt)}}}}b()}function T(){N();for(const D in n){const B=n[D];for(const W in B){const A=B[W];for(const P in A){const I=A[P];for(const U in I)u(I[U].object),delete I[U];delete A[P]}}delete n[D]}}function y(D){if(n[D.id]===void 0)return;const B=n[D.id];for(const W in B){const A=B[W];for(const P in A){const I=A[P];for(const U in I)u(I[U].object),delete I[U];delete A[P]}}delete n[D.id]}function v(D){for(const B in n){const W=n[B];for(const A in W){const P=W[A];if(P[D.id]===void 0)continue;const I=P[D.id];for(const U in I)u(I[U].object),delete I[U];delete P[D.id]}}}function E(D){for(const B in n){const W=n[B],A=D.isInstancedMesh===!0?D.id:0,P=W[A];if(P!==void 0){for(const I in P){const U=P[I];for(const Y in U)u(U[Y].object),delete U[Y];delete P[I]}delete W[A],Object.keys(W).length===0&&delete n[B]}}}function N(){C(),r=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function xv(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Mv(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==Un&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const E=v===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==gn&&v!==wn&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(Xt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:_,maxSamples:T,samples:y}}function Sv(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new oi,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||a&&!g)a?u(null):c();else{const b=a?0:n,w=b*4;let _=m.clippingState||null;l.value=_,_=u(p,d,w,f);for(let T=0;T!==w;++T)_[T]=e[T];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){const x=h!==null?h.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,_=f;w!==x;++w,_+=4)r.copy(h[w]).applyMatrix4(b,o),r.normal.toArray(g,_),g[_+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}class uc extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Uh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new sn(5,5,5),a=new Ue({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Li});a.uniforms.tEquirect.value=e;const r=new we(s,a),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=un),new Sl(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}const Su=256,bv=3,yv=20,jh=256,Qh=16,Ev=3,Av=new F,Tv=new Dt;class Sr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sl(1,10,null),this._boxMesh=new we(new sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=Av}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Tv));const g=new Sl(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Su,vp(t))}_fromTexture(t,e){t.mapping===vs||t.mapping===na?this._setSize(t.image.length===0?Su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=bu(t,!1,!1),n=Math.log2(t)-bv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===vs||t.mapping===na?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wv(),this._integrationMaterial=Rv());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/Qh);for(let r=0;r<=n;r++){const o=Sr.lodToRoughness(r,n);if(r>n-Ev)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(jh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cv());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(a,0,n)}}function bu(i,t,e){return new uc(i,{minFilter:ci,generateMipmaps:t,type:rn,colorSpace:gr,depthBuffer:e})}function pa(i,t,e){return new Ue({name:i,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:an,blending:Li,depthTest:!1,depthWrite:!1})}function wv(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rv(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cv(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function yu(){return pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Eu(){return pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Pv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===Br||f===Gr)if(t.has(d)){const p=t.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const x=new uc(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===Br||f===Gr,x=f===vs||f===na;if(p||x){let g=e.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Sr(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const b=d.image;return p&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new Sr(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===Br?d.mapping=vs:f===Gr&&(d.mapping=na),d}function l(d){let f=0;const p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Lv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ar("WebGLRenderer: "+n+" extension not supported."),s}}}function Dv(i,t,e,n){const s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],r.unregister(p);const x=a.get(p);x&&(t.remove(x),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function u(p){const x=p.attributes;for(const g in x)t.update(x[g],i.ARRAY_BUFFER)}function h(p){const x=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const b=x!==null?x.array.length:g.array.length/3-1,w=g.count>=65535?Dh:Lh,_=new w(Math.ceil(b/3)*6,1),T=_.array;if(x!==null){const v=x.array;m=x.version;for(let E=0,N=0;E<b;E+=3){const C=v[E+0],D=v[E+1],B=v[E+2];T[N++]=C,T[N++]=D,T[N++]=D,T[N++]=B,T[N++]=B,T[N++]=C}}else{m=g.version;for(let v=0,E=0;v<b;v+=3){const N=v+0,C=v+1,D=v+2;T[E++]=N,T[E++]=C,T[E++]=C,T[E++]=D,T[E++]=D,T[E++]=N}}_.version=m;const y=a.get(p);y&&t.remove(y),a.set(p,_)}function d(p){const x=a.get(p);if(x){const g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return a.get(p)}function f(){for(const p in s){const x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Iv(i,t,e){let n;function s(h){n=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,d){i.drawElements(n,d,a,h*r),e.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,a,h*r,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,h,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Nv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:ce("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Uv(i,t,e){const n=new WeakMap,s=new Ee;function a(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let N=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let w=0;f===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let _=o.attributes.position.count*w,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const y=new Float32Array(_*T*4*h),v=new Rh(y,_,T,h);v.type=wn,v.needsUpdate=!0;const E=w*4;for(let C=0;C<h;C++){const D=g[C],B=m[C],W=b[C],A=_*T*4*C;for(let P=0;P<D.count;P++){const I=P*E;f===!0&&(s.fromBufferAttribute(D,P),y[A+I+0]=s.x,y[A+I+1]=s.y,y[A+I+2]=s.z,y[A+I+3]=0),p===!0&&(s.fromBufferAttribute(B,P),y[A+I+4]=s.x,y[A+I+5]=s.y,y[A+I+6]=s.z,y[A+I+7]=0),x===!0&&(s.fromBufferAttribute(W,P),y[A+I+8]=s.x,y[A+I+9]=s.y,y[A+I+10]=s.z,y[A+I+11]=W.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new at(_,T)},n.set(o,d),o.addEventListener("dispose",N)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function Ov(i,t,e,n,s){let a=new WeakMap;function r(c){const u=s.render.frame,h=c.geometry,d=t.get(c,h);if(a.get(d)!==u&&(t.update(d),a.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==u&&(f.update(),a.set(f,u))}return d}function o(){a=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}const Fv={[Bl]:"LINEAR_TONE_MAPPING",[Gl]:"REINHARD_TONE_MAPPING",[Hl]:"CINEON_TONE_MAPPING",[Cr]:"ACES_FILMIC_TONE_MAPPING",[Vl]:"AGX_TONE_MAPPING",[Wl]:"NEUTRAL_TONE_MAPPING",[kl]:"CUSTOM_TONE_MAPPING"};function zv(i,t,e,n,s,a){const r=new on(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Xe;u.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xe([0,2,0,0,2,0],2));const h=new Yh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new we(u,h),f=new cc(-1,1,1,-1,0,1);let p=null,x=null,g=!1,m,b=null,w=[],_=!1;this.setSize=function(T,y){r.setSize(T,y),o!==null&&o.setSize(T,y),l!==null&&l.setSize(T,y);for(let v=0;v<w.length;v++){const E=w[v];E.setSize&&E.setSize(T,y)}},this.setEffects=function(T){w=T,_=w.length>0&&w[0].isRenderPass===!0;const y=r.width,v=r.height;w.length>0&&o===null&&(o=new on(y,v,{type:rn,depthBuffer:!1,stencilBuffer:!1}),l=new on(y,v,{type:rn,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&w.some(N=>N.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ms(y,v),a===!0&&(c.format=ui,c.type=_s)),r.dispose(),r.depthTexture=E?c:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let N=0;N<w.length;N++){const C=w[N];C.setSize&&C.setSize(y,v),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,y){if(g||T.toneMapping===$n&&w.length===0)return!1;if(b=y,y!==null){const v=y.width,E=y.height;(r.width!==v||r.height!==E)&&this.setSize(v,E)}return _===!1&&T.setRenderTarget(r),m=T.toneMapping,T.toneMapping=$n,!0},this.hasRenderPass=function(){return _},this.end=function(T,y){T.toneMapping=m,g=!0;let v=r,E=o;for(let N=0;N<w.length;N++){const C=w[N];C.enabled!==!1&&(C.render(T,E,v,y),C.needsSwap!==!1&&(v=E,E=E===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,h.defines={},re.getTransfer(p)===fe&&(h.defines.SRGB_TRANSFER="");const N=Fv[x];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(b),T.render(d,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const td=new je,ed=new Ms(1,1),nd=new Oh(1),id=new Rh,sd=new yp,ad=new Uh,Au=[],Tu=[],wu=new Float32Array(16),Ru=new Float32Array(9),Cu=new Float32Array(4);function Cs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Au[s];if(a===void 0&&(a=new Float32Array(s),Au[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dr(i,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function Hv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function Vv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Cu.set(n),i.uniformMatrix2fv(this.addr,!1,Cu),Fe(e,n)}}function Wv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Ru.set(n),i.uniformMatrix3fv(this.addr,!1,Ru),Fe(e,n)}}function Xv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),Fe(e,n)}}function qv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function $v(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function Jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function Zv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function Qv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Ir(i){return i.version===0&&(i.compareFunction=yh,i.needsUpdate=!0),i}function t_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Ir(ed):a=td,e.setTexture2D(t||a,s)}function e_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sd,s)}function n_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ir(nd):a=ad,e.setTextureCube(t||a,s)}function i_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||id,s)}function s_(i){switch(i){case 5126:return Bv;case 35664:return Gv;case 35665:return Hv;case 35666:return kv;case 35674:return Vv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return $v;case 35669:case 35673:return Jv;case 5125:return Zv;case 36294:return Kv;case 36295:return jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}function a_(i,t){i.uniform1fv(this.addr,t)}function r_(i,t){const e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function o_(i,t){const e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function l_(i,t){const e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function c_(i,t){const e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u_(i,t){const e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h_(i,t){const e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function d_(i,t){i.uniform1iv(this.addr,t)}function f_(i,t){i.uniform2iv(this.addr,t)}function p_(i,t){i.uniform3iv(this.addr,t)}function m_(i,t){i.uniform4iv(this.addr,t)}function g_(i,t){i.uniform1uiv(this.addr,t)}function v_(i,t){i.uniform2uiv(this.addr,t)}function __(i,t){i.uniform3uiv(this.addr,t)}function x_(i,t){i.uniform4uiv(this.addr,t)}function M_(i,t,e){const n=this.cache,s=t.length,a=Dr(e,s);Oe(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Ir(ed):r=td;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function S_(i,t,e){const n=this.cache,s=t.length,a=Dr(e,s);Oe(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||sd,a[r])}function b_(i,t,e){const n=this.cache,s=t.length,a=Dr(e,s);Oe(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ir(nd):r=ad;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function y_(i,t,e){const n=this.cache,s=t.length,a=Dr(e,s);Oe(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||id,a[r])}function E_(i){switch(i){case 5126:return a_;case 35664:return r_;case 35665:return o_;case 35666:return l_;case 35674:return c_;case 35675:return u_;case 35676:return h_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return v_;case 36295:return __;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return y_}}class A_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s_(e.type)}}class T_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E_(e.type)}}class w_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const _o=/(\w+)(\])?(\[|\.)?/g;function Pu(i,t){i.seq.push(t),i.map[t.id]=t}function R_(i,t,e){const n=i.name,s=n.length;for(_o.lastIndex=0;;){const a=_o.exec(n),r=_o.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Pu(e,c===void 0?new A_(o,i,t):new T_(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new w_(o),Pu(e,h)),e=h}}}class rr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);R_(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Lu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const C_=37297;let P_=0;function L_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Du=new $t;function D_(i){re._getMatrix(Du,re.workingColorSpace,i);const t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case vr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Iu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+L_(i.getShaderSource(t),o)}else return a}function I_(i,t){const e=D_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const N_={[Bl]:"Linear",[Gl]:"Reinhard",[Hl]:"Cineon",[Cr]:"ACESFilmic",[Vl]:"AgX",[Wl]:"Neutral",[kl]:"Custom"};function U_(i,t){const e=N_[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ya=new F;function O_(){re.getLuminanceCoefficients(Ya);const i=Ya.x.toFixed(4),t=Ya.y.toFixed(4),e=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function z_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Ys(i){return i!==""}function Nu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(i){return i.replace(G_,H_)}function H_(i,t){const e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bl(e)}const k_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(i){return i.replace(k_,V_)}function V_(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Fu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const W_={[tr]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function X_(i){return W_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const q_={[na]:"ENVMAP_MODE_REFRACTION"};function Y_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":q_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const $_={[fh]:"ENVMAP_BLENDING_MULTIPLY",[ep]:"ENVMAP_BLENDING_MIX",[np]:"ENVMAP_BLENDING_ADD"};function J_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$_[i.combine]||"ENVMAP_BLENDING_NONE"}function Z_(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=X_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Y_(e),h=J_(e),d=F_(e),f=z_(a),p=s.createProgram();let x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ys).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ys).join(`
`),g.length>0&&(g+=`
`)):(x=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),g=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Kt.tonemapping_pars_fragment:"",e.toneMapping!==$n?U_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,I_("linearToOutputTexel",e.outputColorSpace),O_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),r=bl(r),r=Nu(r,e),r=Uu(r,e),o=bl(o),o=Nu(o,e),o=Uu(o,e),r=Ou(r),o=Ou(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const b=m+x+r,w=m+g+o,_=Lu(s,s.VERTEX_SHADER,b),T=Lu(s,s.FRAGMENT_SHADER,w);s.attachShader(p,_),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(C){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(_)||"",W=s.getShaderInfoLog(T)||"",A=D.trim(),P=B.trim(),I=W.trim();let U=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,T);else{const G=Iu(s,_,"vertex"),J=Iu(s,T,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+A+`
`+G+`
`+J)}else A!==""?Xt("WebGLProgram: Program Info Log:",A):(P===""||I==="")&&(Y=!1);Y&&(C.diagnostics={runnable:U,programLog:A,vertexShader:{log:P,prefix:x},fragmentShader:{log:I,prefix:g}})}s.deleteShader(_),s.deleteShader(T),v=new rr(s,p),E=B_(s,p)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,C_)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}let K_=0;class j_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Q_(t),e.set(t,n)),n}}class Q_{constructor(t){this.id=K_++,this.code=t,this.usedTimes=0}}function tx(i){return i===Ui||i===pr||i===mr}function ex(i,t,e,n,s,a){const r=new Ch,o=new j_,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,E,N,C,D,B){const W=C.fog,A=D.geometry,P=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=t.get(v.envMap||P,I),Y=d[v.type];let G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Xt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));const J=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,nt=J!==void 0?J.length:0;let At=0;A.morphAttributes.position!==void 0&&(At=1),A.morphAttributes.normal!==void 0&&(At=2),A.morphAttributes.color!==void 0&&(At=3);let Ot,Z,xt,wt;if(Y){const yt=Dn[Y];Ot=yt.vertexShader,Z=yt.fragmentShader}else{Ot=v.vertexShader,Z=v.fragmentShader;const yt=o.getVertexShaderStage(v),pe=o.getFragmentShaderStage(v);o.update(v,yt,pe),xt=yt.id,wt=pe.id}const Bt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Gt=D.isInstancedMesh===!0,Me=D.isBatchedMesh===!0,kt=!!v.map,jt=!!v.matcap,te=!!U,et=te&&U.isPMREMTexture===!0,ht=!!v.aoMap,lt=!!v.lightMap,Tt=!!v.bumpMap&&v.wireframe===!1,_t=!!v.normalMap,Yt=!!v.displacementMap,Nt=!!v.emissiveMap,ee=!!v.metalnessMap,ie=!!v.roughnessMap,ue=v.anisotropy>0,z=v.clearcoat>0,Le=v.diffuseRoughness>0,Qt=v.dispersion>0,ge=v.retroreflectivity>0,mt=v.iridescence>0,Re=v.sheen>0,Ht=v.transmission>0,Vt=ue&&!!v.anisotropyMap,R=z&&!!v.clearcoatMap,M=z&&!!v.clearcoatNormalMap,k=z&&!!v.clearcoatRoughnessMap,it=Le&&!!v.diffuseRoughnessMap,tt=mt&&!!v.iridescenceMap,ct=mt&&!!v.iridescenceThicknessMap,gt=Re&&!!v.sheenColorMap,K=Re&&!!v.sheenRoughnessMap,j=!!v.specularMap,dt=!!v.specularColorMap,L=!!v.specularIntensityMap,Q=Ht&&!!v.transmissionMap,q=Ht&&!!v.thicknessMap,ft=!!v.gradientMap,ot=!!v.alphaMap,ut=v.alphaTest>0,Ut=!!v.alphaHash,Zt=!!v.extensions;let rt=$n;v.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(rt=i.toneMapping);const zt=et?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Jt={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:Ot,fragmentShader:Z,defines:v.defines,customVertexShaderID:xt,customFragmentShaderID:wt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:Me,batchingColor:Me&&D._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&D.instanceColor!==null,instancingMorph:Gt&&D.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:kt,matcap:jt,envMap:te,envMapMode:te&&U.mapping,envMapPMREM:et,envMapMaxLod:et?zt.length-1:null,envMapSize:et?zt[0].width:null,aoMap:ht,lightMap:lt,bumpMap:Tt,normalMap:_t,displacementMap:Yt,emissiveMap:Nt,normalMapObjectSpace:_t&&v.normalMapType===ap,normalMapTangentSpace:_t&&v.normalMapType===ml,packedNormalMap:_t&&v.normalMapType===ml&&tx(v.normalMap.format),metalnessMap:ee,roughnessMap:ie,anisotropy:ue,anisotropyMap:Vt,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:Le,diffuseRoughnessMap:it,dispersion:Qt,retroreflection:ge,iridescence:mt,iridescenceMap:tt,iridescenceThicknessMap:ct,sheen:Re,sheenColorMap:gt,sheenRoughnessMap:K,specularMap:j,specularColorMap:dt,specularIntensityMap:L,transmission:Ht,transmissionMap:Q,thicknessMap:q,gradientMap:ft,opaque:v.transparent===!1&&v.blending===ps&&v.alphaToCoverage===!1,alphaMap:ot,alphaTest:ut,alphaHash:Ut,combine:v.combine,mapUv:kt&&f(v.map.channel),aoMapUv:ht&&f(v.aoMap.channel),lightMapUv:lt&&f(v.lightMap.channel),bumpMapUv:Tt&&f(v.bumpMap.channel),normalMapUv:_t&&f(v.normalMap.channel),displacementMapUv:Yt&&f(v.displacementMap.channel),emissiveMapUv:Nt&&f(v.emissiveMap.channel),metalnessMapUv:ee&&f(v.metalnessMap.channel),roughnessMapUv:ie&&f(v.roughnessMap.channel),anisotropyMapUv:Vt&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(v.sheenRoughnessMap.channel),specularMapUv:j&&f(v.specularMap.channel),specularColorMapUv:dt&&f(v.specularColorMap.channel),specularIntensityMapUv:L&&f(v.specularIntensityMap.channel),transmissionMapUv:Q&&f(v.transmissionMap.channel),thicknessMapUv:q&&f(v.thicknessMap.channel),alphaMapUv:ot&&f(v.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(_t||ue),vertexNormals:!!A.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!A.attributes.uv&&(kt||ot),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||A.attributes.normal===void 0&&_t===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:St,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:At,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:B.filter(yt=>yt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:kt&&v.map.isVideoTexture===!0&&re.getTransfer(v.map.colorSpace)===fe,decodeVideoTextureEmissive:Nt&&v.emissiveMap.isVideoTexture===!0&&re.getTransfer(v.emissiveMap.colorSpace)===fe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Sn,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function x(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const N in v.defines)E.push(N),E.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(g(E,v),m(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function g(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function m(v,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function b(v){const E=d[v.type];let N;if(E){const C=Dn[E];N=Es.clone(C.uniforms)}else N=v.uniforms;return N}function w(v,E){let N=u.get(E);return N!==void 0?++N.usedTimes:(N=new Z_(i,E,v,s),c.push(N),u.set(E,N)),N}function _(v){if(--v.usedTimes===0){const E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:w,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:y}}function nx(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function ix(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bu(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let b=i[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=r(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=g,b.group=m),t++,b}function l(d,f,p,x,g,m,b){b.reversedDepth===!0&&(g=-g);const w=o(d,f,p,x,g,m);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(d,f,p,x,g,m){const b=o(d,f,p,x,g,m);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function u(d,f){e.length>1&&e.sort(d||ix),n.length>1&&n.sort(f||zu),s.length>1&&s.sort(f||zu)}function h(){for(let d=t,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:h,sort:u}}function sx(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new Bu,i.set(n,[r])):s>=a.length?(r=new Bu,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function ax(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Dt};break;case"SpotLight":e={position:new F,direction:new F,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function rx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ox=0;function lx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cx(i){const t=new ax,e=rx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,a=new me,r=new me;function o(c){let u=0,h=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,b=0,w=0,_=0,T=0,y=0,v=0,E=0,N=0,C=0;c.sort(lx);for(let B=0,W=c.length;B<W;B++){const A=c[B],P=A.color,I=A.intensity,U=A.distance;let Y=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ui?Y=A.shadow.map.texture:Y=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=P.r*I,h+=P.g*I,d+=P.b*I;else if(A.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(A.sh.coefficients[G],I);C++}else if(A.isSunLight){const G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const J=A.shadow,nt=e.get(A);nt.shadowIntensity=J.intensity,nt.shadowBias=J.bias,nt.shadowNormalBias=J.normalBias,nt.shadowRadius=J.radius,nt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=nt,n.sunShadowMap[p]=Y;const At=J.getViewportCount();for(let Ot=0;Ot<At;Ot++)n.sunShadowMatrix[x+Ot]=J.getMatrix(Ot),n.sunShadowCascade[x+Ot]=J._cascadeData[Ot];x+=At,p++}n.sun[f]=G,f++}else if(A.isDirectionalLight){const G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const J=A.shadow,nt=e.get(A);nt.shadowIntensity=J.intensity,nt.shadowBias=J.bias,nt.shadowNormalBias=J.normalBias,nt.shadowRadius=J.radius,nt.shadowMapSize=J.mapSize,n.directionalShadow[g]=nt,n.directionalShadowMap[g]=Y,n.directionalShadowMatrix[g]=A.shadow.matrix,T++}n.directional[g]=G,g++}else if(A.isSpotLight){const G=t.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(P).multiplyScalar(I),G.distance=U,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[b]=G;const J=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,J.updateMatrices(A),A.castShadow&&N++),n.spotLightMatrix[b]=J.matrix,A.castShadow){const nt=e.get(A);nt.shadowIntensity=J.intensity,nt.shadowBias=J.bias,nt.shadowNormalBias=J.normalBias,nt.shadowRadius=J.radius,nt.shadowMapSize=J.mapSize,n.spotShadow[b]=nt,n.spotShadowMap[b]=Y,v++}b++}else if(A.isRectAreaLight){const G=t.get(A);G.color.copy(P).multiplyScalar(I),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[w]=G,w++}else if(A.isPointLight){const G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){const J=A.shadow,nt=e.get(A);nt.shadowIntensity=J.intensity,nt.shadowBias=J.bias,nt.shadowNormalBias=J.normalBias,nt.shadowRadius=J.radius,nt.shadowMapSize=J.mapSize,nt.shadowCameraNear=J.camera.near,nt.shadowCameraFar=J.camera.far,n.pointShadow[m]=nt,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=A.shadow.matrix,y++}n.point[m]=G,m++}else if(A.isHemisphereLight){const G=t.get(A);G.skyColor.copy(A.color).multiplyScalar(I),G.groundColor.copy(A.groundColor).multiplyScalar(I),n.hemi[_]=G,_++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const D=n.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==b||D.rectAreaLength!==w||D.hemiLength!==_||D.numSunShadows!==p||D.numDirectionalShadows!==T||D.numPointShadows!==y||D.numSpotShadows!==v||D.numSpotMaps!==E||D.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=b,n.rectArea.length=w,n.point.length=m,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-N,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=C,D.sunLength=f,D.directionalLength=g,D.pointLength=m,D.spotLength=b,D.rectAreaLength=w,D.hemiLength=_,D.numSunShadows=p,D.numDirectionalShadows=T,D.numPointShadows=y,D.numSpotShadows=v,D.numSpotMaps=E,D.numLightProbes=C,n.version=ox++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=0;const m=u.matrixWorldInverse;for(let b=0,w=c.length;b<w;b++){const _=c[b];if(_.isSunLight){const T=n.sun[h];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),h++}else if(_.isDirectionalLight){const T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(_.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),r.identity(),a.copy(_.matrixWorld),a.premultiply(m),r.extractRotation(a),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),x++}else if(_.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const T=n.hemi[g];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Gu(i){const t=new cx(i),e=[],n=[],s=[];function a(h){u.camera=h,e.length=0,n.length=0,s.length=0}function r(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function ux(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Gu(i),t.set(s,[o])):a>=r.length?(o=new Gu(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],px=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Hu=new me,Vs=new F,xo=new F;function mx(i,t,e){let n=new aa;const s=new at,a=new at,r=new Ee,o=new Am,l=new Tm,c={},u=e.maxTextureSize,h={[Ii]:an,[an]:Ii,[Sn]:Sn},d=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:hx,fragmentShader:dx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Xe;p.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new we(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let m=this.type;this.render=function(y,v,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===uh&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);const N=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Li),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const W=m!==this.type;W&&v.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(P=>P.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,P=y.length;A<P;A++){const I=y[A],U=I.shadow;if(U===void 0){Xt("WebGLShadowMap:",I,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const Y=U.getFrameExtents();s.multiply(Y),a.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/Y.x),s.x=a.x*Y.x,U.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/Y.y),s.y=a.y*Y.y,U.mapSize.y=a.y));const G=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||W===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Xs){if(I.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new on(s.x,s.y,{format:Ui,type:rn,minFilter:un,magFilter:un,generateMipmaps:!1}),U.map.texture.name=I.name+".shadowMap",U.map.depthTexture=new Ms(s.x,s.y,wn),U.map.depthTexture.name=I.name+".shadowMapDepth",U.map.depthTexture.format=di,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ve,U.map.depthTexture.magFilter=Ve}else I.isPointLight?(U.map=new uc(s.x),U.map.depthTexture=new Oh(s.x,On)):(U.map=new on(s.x,s.y),U.map.depthTexture=new Ms(s.x,s.y,On)),U.map.depthTexture.name=I.name+".shadowMap",U.map.depthTexture.format=di,this.type===tr?(U.map.depthTexture.compareFunction=G?bh:Sh,U.map.depthTexture.minFilter=un,U.map.depthTexture.magFilter=un):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ve,U.map.depthTexture.magFilter=Ve);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);const J=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();I.isPointLight!==!0&&U.updateMatrices(I,E);const nt=U.camera.layers.mask&4294967294?U.camera.layers:E.layers;for(let At=0;At<J;At++){const Ot=U.getCamera(At);if(I.isPointLight){const Z=U.camera,xt=U.matrix,wt=I.distance||Z.far;wt!==Z.far&&(Z.far=wt,Z.updateProjectionMatrix()),Vs.setFromMatrixPosition(I.matrixWorld),Z.position.copy(Vs),xo.copy(Z.position),xo.add(fx[At]),Z.up.copy(px[At]),Z.lookAt(xo),Z.updateMatrixWorld(),xt.makeTranslation(-Vs.x,-Vs.y,-Vs.z),Hu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Hu,Z.coordinateSystem,Z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,At),i.clear();else{At===0&&(i.setRenderTarget(U.map),i.clear());const Z=U.getViewport(At);r.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),B.viewport(r)}n=U.getFrustum(At),_(v,E,Ot,I,nt,this.type)}U.isPointLightShadow!==!0&&this.type===Xs&&b(U,E),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(N,C,D)};function b(y,v){const E=t.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new on(s.x,s.y,{format:Ui,type:rn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(v,null,E,d,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(v,null,E,f,x,null)}function w(y,v,E,N){let C=null;const D=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)C=D;else if(C=E.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const B=C.uuid,W=v.uuid;let A=c[B];A===void 0&&(A={},c[B]=A);let P=A[W];P===void 0&&(P=C.clone(),A[W]=P,v.addEventListener("dispose",T)),C=P}if(C.visible=v.visible,C.wireframe=v.wireframe,N===Xs?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:h[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const B=i.properties.get(C);B.light=E}return C}function _(y,v,E,N,C,D){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&D===Xs)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const A=t.update(y),P=y.material;if(Array.isArray(P)){const I=A.groups;for(let U=0,Y=I.length;U<Y;U++){const G=I[U],J=P[G.materialIndex];if(J&&J.visible){const nt=w(y,J,N,D);y.onBeforeShadow(i,y,v,E,A,nt,G),i.renderBufferDirect(E,null,A,nt,y,G),y.onAfterShadow(i,y,v,E,A,nt,G)}}}else if(P.visible){const I=w(y,P,N,D);y.onBeforeShadow(i,y,v,E,A,I,null),i.renderBufferDirect(E,null,A,I,y,null),y.onAfterShadow(i,y,v,E,A,I,null)}}const W=y.children;for(let A=0,P=W.length;A<P;A++)_(W[A],v,E,N,C,D)}function T(y){y.target.removeEventListener("dispose",T);for(const E in c){const N=c[E],C=y.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function gx(i,t){function e(){let L=!1;const Q=new Ee;let q=null;const ft=new Ee(0,0,0,0);return{setMask:function(ot){q!==ot&&!L&&(i.colorMask(ot,ot,ot,ot),q=ot)},setLocked:function(ot){L=ot},setClear:function(ot,ut,Ut,Zt,rt){rt===!0&&(ot*=Zt,ut*=Zt,Ut*=Zt),Q.set(ot,ut,Ut,Zt),ft.equals(Q)===!1&&(i.clearColor(ot,ut,Ut,Zt),ft.copy(Q))},reset:function(){L=!1,q=null,ft.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,q=null,ft=null,ot=null;return{setReversed:function(ut){if(Q!==ut){const Ut=t.get("EXT_clip_control");ut?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Q=ut;const Zt=ot;ot=null,this.setClear(Zt)}},getReversed:function(){return Q},setTest:function(ut){ut?St(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(ut){q!==ut&&!L&&(i.depthMask(ut),q=ut)},setFunc:function(ut){if(Q&&(ut=mp[ut]),ft!==ut){switch(ut){case Po:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case ea:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=ut}},setLocked:function(ut){L=ut},setClear:function(ut){ot!==ut&&(ot=ut,Q&&(ut=1-ut),i.clearDepth(ut))},reset:function(){L=!1,q=null,ft=null,ot=null,Q=!1}}}function s(){let L=!1,Q=null,q=null,ft=null,ot=null,ut=null,Ut=null,Zt=null,rt=null;return{setTest:function(zt){L||(zt?St(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(zt){Q!==zt&&!L&&(i.stencilMask(zt),Q=zt)},setFunc:function(zt,Jt,yt){(q!==zt||ft!==Jt||ot!==yt)&&(i.stencilFunc(zt,Jt,yt),q=zt,ft=Jt,ot=yt)},setOp:function(zt,Jt,yt){(ut!==zt||Ut!==Jt||Zt!==yt)&&(i.stencilOp(zt,Jt,yt),ut=zt,Ut=Jt,Zt=yt)},setLocked:function(zt){L=zt},setClear:function(zt){rt!==zt&&(i.clearStencil(zt),rt=zt)},reset:function(){L=!1,Q=null,q=null,ft=null,ot=null,ut=null,Ut=null,Zt=null,rt=null}}}const a=new e,r=new n,o=new s;let l={};const c=new WeakMap;let u={},h={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,w=null,_=null,T=null,y=null,v=null,E=new Dt(0,0,0),N=0,C=!1,D=null,B=null,W=null,A=null,P=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Y=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=Y>=2);let J=null,nt={};const At=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Z=new Ee().fromArray(At),xt=new Ee().fromArray(Ot);function wt(L,Q,q,ft){const ot=new Uint8Array(4),ut=i.createTexture();i.bindTexture(L,ut),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<q;Ut++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(Q+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return ut}const Bt={};Bt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),St(i.DEPTH_TEST),r.setFunc(ea),Tt(!1),_t(Oc),St(i.CULL_FACE),ht(Li);function St(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Gt(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Me(L,Q){return d[L]!==Q?(i.bindFramebuffer(L,Q),d[L]=Q,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Q),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function kt(L,Q){let q=p,ft=!1;if(L){q=f.get(Q),q===void 0&&(q=[],f.set(Q,q));const ot=L.textures;if(q.length!==ot.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Ut=ot.length;ut<Ut;ut++)q[ut]=i.COLOR_ATTACHMENT0+ut;q.length=ot.length,ft=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ft=!0);ft&&i.drawBuffers(q)}function jt(L){return x!==L?(i.useProgram(L),x=L,!0):!1}const te={[rs]:i.FUNC_ADD,[zf]:i.FUNC_SUBTRACT,[Bf]:i.FUNC_REVERSE_SUBTRACT};te[Gf]=i.MIN,te[Hf]=i.MAX;const et={[kf]:i.ZERO,[Vf]:i.ONE,[Wf]:i.SRC_COLOR,[hh]:i.SRC_ALPHA,[Zf]:i.SRC_ALPHA_SATURATE,[$f]:i.DST_COLOR,[qf]:i.DST_ALPHA,[Xf]:i.ONE_MINUS_SRC_COLOR,[dh]:i.ONE_MINUS_SRC_ALPHA,[Jf]:i.ONE_MINUS_DST_COLOR,[Yf]:i.ONE_MINUS_DST_ALPHA,[Kf]:i.CONSTANT_COLOR,[jf]:i.ONE_MINUS_CONSTANT_COLOR,[Qf]:i.CONSTANT_ALPHA,[tp]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(L,Q,q,ft,ot,ut,Ut,Zt,rt,zt){if(L===Li){g===!0&&(Gt(i.BLEND),g=!1);return}if(g===!1&&(St(i.BLEND),g=!0),L!==Ff){if(L!==m||zt!==C){if((b!==rs||T!==rs)&&(i.blendEquation(i.FUNC_ADD),b=rs,T=rs),zt)switch(L){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",L);break}else switch(L){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fc:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zc:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",L);break}w=null,_=null,y=null,v=null,E.set(0,0,0),N=0,m=L,C=zt}return}ot=ot||Q,ut=ut||q,Ut=Ut||ft,(Q!==b||ot!==T)&&(i.blendEquationSeparate(te[Q],te[ot]),b=Q,T=ot),(q!==w||ft!==_||ut!==y||Ut!==v)&&(i.blendFuncSeparate(et[q],et[ft],et[ut],et[Ut]),w=q,_=ft,y=ut,v=Ut),(Zt.equals(E)===!1||rt!==N)&&(i.blendColor(Zt.r,Zt.g,Zt.b,rt),E.copy(Zt),N=rt),m=L,C=!1}function lt(L,Q){L.side===Sn?Gt(i.CULL_FACE):St(i.CULL_FACE);let q=L.side===an;Q&&(q=!q),Tt(q),L.blending===ps&&L.transparent===!1?ht(Li):ht(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);const ft=L.stencilWrite;o.setTest(ft),ft&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Nt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function _t(L){L!==Uf?(St(i.CULL_FACE),L!==B&&(L===Oc?i.cullFace(i.BACK):L===Of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),B=L}function Yt(L){L!==W&&(U&&i.lineWidth(L),W=L)}function Nt(L,Q,q){L?(St(i.POLYGON_OFFSET_FILL),(A!==Q||P!==q)&&(A=Q,P=q,r.getReversed()&&(Q=-Q,q=-q),i.polygonOffset(Q,q))):Gt(i.POLYGON_OFFSET_FILL)}function ee(L){L?St(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function ie(L){L===void 0&&(L=i.TEXTURE0+I-1),J!==L&&(i.activeTexture(L),J=L)}function ue(L,Q,q){q===void 0&&(J===null?q=i.TEXTURE0+I-1:q=J);let ft=nt[q];ft===void 0&&(ft={type:void 0,texture:void 0},nt[q]=ft),(ft.type!==L||ft.texture!==Q)&&(J!==q&&(i.activeTexture(q),J=q),i.bindTexture(L,Q||Bt[L]),ft.type=L,ft.texture=Q)}function z(){const L=nt[J];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Le(){try{i.compressedTexImage2D(...arguments)}catch(L){ce("WebGLState:",L)}}function Qt(){try{i.compressedTexImage3D(...arguments)}catch(L){ce("WebGLState:",L)}}function ge(){try{i.texSubImage2D(...arguments)}catch(L){ce("WebGLState:",L)}}function mt(){try{i.texSubImage3D(...arguments)}catch(L){ce("WebGLState:",L)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ce("WebGLState:",L)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ce("WebGLState:",L)}}function Vt(){try{i.texStorage2D(...arguments)}catch(L){ce("WebGLState:",L)}}function R(){try{i.texStorage3D(...arguments)}catch(L){ce("WebGLState:",L)}}function M(){try{i.texImage2D(...arguments)}catch(L){ce("WebGLState:",L)}}function k(){try{i.texImage3D(...arguments)}catch(L){ce("WebGLState:",L)}}function it(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function tt(L,Q){h[L]!==Q&&(i.pixelStorei(L,Q),h[L]=Q)}function ct(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function gt(L){xt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),xt.copy(L))}function K(L,Q){let q=c.get(Q);q===void 0&&(q=new WeakMap,c.set(Q,q));let ft=q.get(L);ft===void 0&&(ft=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,ft,ft),q.set(L,ft))}function j(L,Q,q){const ot=c.get(Q).get(L);l[ot]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ot,q),l[ot]=q)}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,nt={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,w=null,_=null,T=null,y=null,v=null,E=new Dt(0,0,0),N=0,C=!1,D=null,B=null,W=null,A=null,P=null,Z.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:St,disable:Gt,bindFramebuffer:Me,drawBuffers:kt,useProgram:jt,setBlending:ht,setMaterial:lt,setFlipSided:Tt,setCullFace:_t,setLineWidth:Yt,setPolygonOffset:Nt,setScissorTest:ee,activeTexture:ie,bindTexture:ue,unbindTexture:z,compressedTexImage2D:Le,compressedTexImage3D:Qt,texImage2D:M,texImage3D:k,pixelStorei:tt,getParameter:it,updateUBOMapping:K,uniformBlockBinding:j,texStorage2D:Vt,texStorage3D:R,texSubImage2D:ge,texSubImage3D:mt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ht,scissor:ct,viewport:gt,reset:dt}}function vx(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap,h=new Set;let d;const f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return g?new OffscreenCanvas(R,M):_r("canvas")}function b(R,M,k){let it=1;const tt=Vt(R);if((tt.width>k||tt.height>k)&&(it=k/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ct=Math.floor(it*tt.width),gt=Math.floor(it*tt.height);d===void 0&&(d=m(ct,gt));const K=M?m(ct,gt):d;return K.width=ct,K.height=gt,K.getContext("2d").drawImage(R,0,0,ct,gt),Xt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ct+"x"+gt+")."),K}else return"data"in R&&Xt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function w(R){return R.generateMipmaps}function _(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,M,k,it,tt,ct=!1){if(R!==null){if(i[R]!==void 0)return i[R];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;it&&(gt=t.get("EXT_texture_norm16"),gt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8),k===i.UNSIGNED_SHORT&&gt&&(K=gt.R16_EXT),k===i.SHORT&&gt&&(K=gt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),M===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8),k===i.UNSIGNED_SHORT&&gt&&(K=gt.RG16_EXT),k===i.SHORT&&gt&&(K=gt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&gt&&(K=gt.RGB16_EXT),k===i.SHORT&&gt&&(K=gt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){const j=ct?vr:re.getTransfer(tt);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=j===fe?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&gt&&(K=gt.RGBA16_EXT),k===i.SHORT&&gt&&(K=gt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(R,M){let k;return R?M===null||M===On||M===_s?k=i.DEPTH24_STENCIL8:M===wn?k=i.DEPTH32F_STENCIL8:M===ia&&(k=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===On||M===_s?k=i.DEPTH_COMPONENT24:M===wn?k=i.DEPTH_COMPONENT32F:M===ia&&(k=i.DEPTH_COMPONENT16),k}function E(R,M){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ve&&R.minFilter!==un?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function N(R){const M=new WeakRef(R);n.get(R).__ref=M,p.add(M),x.register(R,M,M)}function C(R){const M=n.get(R).__ref;M!==void 0&&(p.delete(M),x.unregister(M))}function D(R){W(R.target)}function B(R){A(R.target)}function W(R){R.removeEventListener("dispose",D),C(R),I(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function A(R){R.removeEventListener("dispose",B),C(R),Y(R)}function P(){for(const R of p){const M=R.deref();M!==void 0&&(M.isRenderTarget===!0?A(M):W(M))}p.clear(),h.clear()}function I(R){const M=n.get(R);if(M.__webglInit===void 0)return;const k=R.source,it=f.get(k);if(it){const tt=it[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&U(R),Object.keys(it).length===0&&f.delete(k)}n.remove(R)}function U(R){const M=n.get(R);i.deleteTexture(M.__webglTexture);const k=R.source,it=f.get(k);delete it[M.__cacheKey],r.memory.textures--}function Y(R){const M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();const k=R.depthTexture;if(k&&k.renderTarget===R&&W(k),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(M.__webglFramebuffer[tt]))for(let ct=0;ct<M.__webglFramebuffer[tt].length;ct++)i.deleteFramebuffer(M.__webglFramebuffer[tt][ct]);else i.deleteFramebuffer(M.__webglFramebuffer[tt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[tt])}else{if(Array.isArray(M.__webglFramebuffer))for(let tt=0;tt<M.__webglFramebuffer.length;tt++)i.deleteFramebuffer(M.__webglFramebuffer[tt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let tt=0;tt<M.__webglColorRenderbuffer.length;tt++)M.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[tt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const it=R.textures;for(let tt=0,ct=it.length;tt<ct;tt++){const gt=n.get(it[tt]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),r.memory.textures--),n.remove(it[tt])}n.remove(R)}let G=0;function J(){G=0}function nt(){return G}function At(R){G=R}function Ot(){const R=G;return R>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,R}function Z(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function xt(R,M){const k=n.get(R);if(R.isVideoTexture&&Re(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){const it=R.image;if(it===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(k,R,M);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function wt(R,M){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){lt(k,R,M);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function Bt(R,M){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){lt(k,R,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function St(R,M){const k=n.get(R);if(R.version>0&&k.__version!==R.version){Tt(k,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}const Gt={[Fo]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},Me={[Ve]:i.NEAREST,[ip]:i.NEAREST_MIPMAP_NEAREST,[Ma]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Hr]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},kt={[op]:i.NEVER,[yh]:i.ALWAYS,[lp]:i.LESS,[Sh]:i.LEQUAL,[cp]:i.EQUAL,[bh]:i.GEQUAL,[up]:i.GREATER,[hp]:i.NOTEQUAL};function jt(R,M){if(M.type===wn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===un||M.magFilter===Hr||M.magFilter===Ma||M.magFilter===ci||M.minFilter===un||M.minFilter===Hr||M.minFilter===Ma||M.minFilter===ci)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Gt[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Gt[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Gt[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Me[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Me[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,kt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ve||M.minFilter!==Ma&&M.minFilter!==ci||M.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function te(R,M){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",D),N(M));const it=M.source;let tt=f.get(it);tt===void 0&&(tt={},f.set(it,tt));const ct=Z(M);if(ct!==R.__cacheKey){tt[ct]===void 0&&(tt[ct]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,k=!0),tt[ct].usedTimes++;const gt=tt[R.__cacheKey];gt!==void 0&&(tt[R.__cacheKey].usedTimes--,gt.usedTimes===0&&U(M)),R.__cacheKey=ct,R.__webglTexture=tt[ct].texture}return k}function et(R,M,k){return Math.floor(Math.floor(R/k)/M)}function ht(R,M,k,it){const ct=R.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,it,M.data);else{ct.sort((L,Q)=>L.start-Q.start);let gt=0;for(let L=1;L<ct.length;L++){const Q=ct[gt],q=ct[L],ft=Q.start+Q.count,ot=et(q.start,M.width,4),ut=et(Q.start,M.width,4);q.start<=ft+1&&ot===ut&&et(q.start+q.count-1,M.width,4)===ot?Q.count=Math.max(Q.count,q.start+q.count-Q.start):(++gt,ct[gt]=q)}ct.length=gt+1;const K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let L=0,Q=ct.length;L<Q;L++){const q=ct[L],ft=Math.floor(q.start/4),ot=Math.ceil(q.count/4),ut=ft%M.width,Ut=Math.floor(ft/M.width),Zt=ot,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,ut,Ut,Zt,rt,k,it,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function lt(R,M,k){let it=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=i.TEXTURE_3D);const tt=te(R,M),ct=M.source;e.bindTexture(it,R.__webglTexture,i.TEXTURE0+k);const gt=n.get(ct);if(ct.version!==gt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const rt=re.getPrimaries(re.workingColorSpace),zt=M.colorSpace===Nn?null:re.getPrimaries(M.colorSpace),Jt=M.colorSpace===Nn||rt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let j=b(M.image,!1,s.maxTextureSize);j=Ht(M,j);const dt=a.convert(M.format,M.colorSpace),L=a.convert(M.type);let Q=y(M.internalFormat,dt,L,M.normalized,M.colorSpace,M.isVideoTexture);jt(it,M);let q;const ft=M.mipmaps,ot=M.isVideoTexture!==!0,ut=gt.__version===void 0||tt===!0,Ut=ct.dataReady,Zt=E(M,j);if(M.isDepthTexture)Q=v(M.format===ui,M.type),ut&&(ot?e.texStorage2D(i.TEXTURE_2D,1,Q,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,Q,j.width,j.height,0,dt,L,null));else if(M.isDataTexture)if(ft.length>0){ot&&ut&&e.texStorage2D(i.TEXTURE_2D,Zt,Q,ft[0].width,ft[0].height);for(let rt=0,zt=ft.length;rt<zt;rt++)q=ft[rt],ot?Ut&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,q.width,q.height,dt,L,q.data):e.texImage2D(i.TEXTURE_2D,rt,Q,q.width,q.height,0,dt,L,q.data);M.generateMipmaps=!1}else ot?(ut&&e.texStorage2D(i.TEXTURE_2D,Zt,Q,j.width,j.height),Ut&&ht(M,j,dt,L)):e.texImage2D(i.TEXTURE_2D,0,Q,j.width,j.height,0,dt,L,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ot&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,Q,ft[0].width,ft[0].height,j.depth);for(let rt=0,zt=ft.length;rt<zt;rt++)if(q=ft[rt],M.format!==Un)if(dt!==null)if(ot){if(Ut)if(M.layerUpdates.size>0){const Jt=Mu(q.width,q.height,M.format,M.type);for(const yt of M.layerUpdates){const pe=q.data.subarray(yt*Jt/q.data.BYTES_PER_ELEMENT,(yt+1)*Jt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,yt,q.width,q.height,1,dt,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,q.width,q.height,j.depth,dt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Q,q.width,q.height,j.depth,0,q.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,q.width,q.height,j.depth,dt,L,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Q,q.width,q.height,j.depth,0,dt,L,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ot&&ut&&e.texStorage2D(i.TEXTURE_2D,Zt,Q,ft[0].width,ft[0].height);for(let rt=0,zt=ft.length;rt<zt;rt++)q=ft[rt],M.format!==Un?dt!==null?ot?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,q.width,q.height,dt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Q,q.width,q.height,0,q.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Ut&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,q.width,q.height,dt,L,q.data):e.texImage2D(i.TEXTURE_2D,rt,Q,q.width,q.height,0,dt,L,q.data)}else if(M.isDataArrayTexture)if(ot){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,Q,j.width,j.height,j.depth),Ut)if(M.layerUpdates.size>0){const rt=Mu(j.width,j.height,M.format,M.type);for(const zt of M.layerUpdates){const Jt=j.data.subarray(zt*rt/j.data.BYTES_PER_ELEMENT,(zt+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,zt,j.width,j.height,1,dt,L,Jt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,L,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,j.width,j.height,j.depth,0,dt,L,j.data);else if(M.isData3DTexture)ot?(ut&&e.texStorage3D(i.TEXTURE_3D,Zt,Q,j.width,j.height,j.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,L,j.data)):e.texImage3D(i.TEXTURE_3D,0,Q,j.width,j.height,j.depth,0,dt,L,j.data);else if(M.isFramebufferTexture){if(ut)if(ot)e.texStorage2D(i.TEXTURE_2D,Zt,Q,j.width,j.height);else{let rt=j.width,zt=j.height;for(let Jt=0;Jt<Zt;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,Q,rt,zt,0,dt,L,null),rt>>=1,zt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){const rt=i.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),j.parentNode!==rt){rt.appendChild(j),h.add(M),rt.onpaint=zt=>{const Jt=zt.changedElements;for(const yt of h)Jt.includes(yt.image)&&(yt.needsUpdate=!0)},rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const Jt=i.RGBA,yt=i.RGBA,pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Jt,yt,pe,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(ot&&ut){const rt=Vt(ft[0]);e.texStorage2D(i.TEXTURE_2D,Zt,Q,rt.width,rt.height)}for(let rt=0,zt=ft.length;rt<zt;rt++)q=ft[rt],ot?Ut&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,dt,L,q):e.texImage2D(i.TEXTURE_2D,rt,Q,dt,L,q);M.generateMipmaps=!1}else if(ot){if(ut){const rt=Vt(j);e.texStorage2D(i.TEXTURE_2D,Zt,Q,rt.width,rt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,L,j)}else e.texImage2D(i.TEXTURE_2D,0,Q,dt,L,j);w(M)&&M.mipmapsAutoUpdate===!0&&_(it),gt.__version=ct.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Tt(R,M,k){if(M.image.length!==6)return;const it=te(R,M),tt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);const ct=n.get(tt);if(tt.version!==ct.__version||it===!0){e.activeTexture(i.TEXTURE0+k);const gt=re.getPrimaries(re.workingColorSpace),K=M.colorSpace===Nn?null:re.getPrimaries(M.colorSpace),j=M.colorSpace===Nn||gt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const dt=M.isCompressedTexture||M.image[0].isCompressedTexture,L=M.image[0]&&M.image[0].isDataTexture,Q=[];for(let yt=0;yt<6;yt++)!dt&&!L?Q[yt]=b(M.image[yt],!0,s.maxCubemapSize):Q[yt]=L?M.image[yt].image:M.image[yt],Q[yt]=Ht(M,Q[yt]);const q=Q[0],ft=a.convert(M.format,M.colorSpace),ot=a.convert(M.type);let ut=y(M.internalFormat,ft,ot,M.normalized,M.colorSpace);const Ut=M.isVideoTexture!==!0,Zt=ct.__version===void 0||it===!0,rt=tt.dataReady;let zt=E(M,q);jt(i.TEXTURE_CUBE_MAP,M);let Jt;if(M.isDepthTexture){if(ut=v(M.format===ui,M.type),Zt)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,q.width,q.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ut,q.width,q.height,0,ft,ot,null)}else if(dt){Ut&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ut,q.width,q.height);for(let yt=0;yt<6;yt++){Jt=Q[yt].mipmaps;for(let pe=0;pe<Jt.length;pe++){const ze=Jt[pe];M.format!==Un?ft!==null?Ut?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,pe,0,0,ze.width,ze.height,ft,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,pe,ut,ze.width,ze.height,0,ze.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,pe,0,0,ze.width,ze.height,ft,ot,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,pe,ut,ze.width,ze.height,0,ft,ot,ze.data)}}}else{if(Jt=M.mipmaps,Ut&&Zt){Jt.length>0&&zt++;const yt=Vt(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ut,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(L){Ut?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Q[yt].width,Q[yt].height,ft,ot,Q[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ut,Q[yt].width,Q[yt].height,0,ft,ot,Q[yt].data);for(let pe=0;pe<Jt.length;pe++){const Qn=Jt[pe].image[yt].image;Ut?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,pe+1,0,0,Qn.width,Qn.height,ft,ot,Qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,pe+1,ut,Qn.width,Qn.height,0,ft,ot,Qn.data)}}else{Ut?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ft,ot,Q[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ut,ft,ot,Q[yt]);for(let pe=0;pe<Jt.length;pe++){const ze=Jt[pe];Ut?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,pe+1,0,0,ft,ot,ze.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,pe+1,ut,ft,ot,ze.image[yt])}}}w(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ct.__version=tt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function _t(R,M,k,it,tt,ct){const gt=a.convert(k.format,k.colorSpace),K=a.convert(k.type),j=y(k.internalFormat,gt,K,k.normalized,k.colorSpace),dt=n.get(M),L=n.get(k);if(L.__renderTarget=M,!dt.__hasExternalTextures){const Q=Math.max(1,M.width>>ct),q=Math.max(1,M.height>>ct);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ct,j,Q,q,M.depth,0,gt,K,null):e.texImage2D(tt,ct,j,Q,q,0,gt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),mt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,tt,L.__webglTexture,0,ge(M)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,tt,L.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(R,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){const it=M.depthTexture,tt=it&&it.isDepthTexture?it.type:null,ct=v(M.stencilBuffer,tt),gt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(M),ct,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(M),ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ct,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,R)}else{const it=M.textures;for(let tt=0;tt<it.length;tt++){const ct=it[tt],gt=a.convert(ct.format,ct.colorSpace),K=a.convert(ct.type),j=y(ct.internalFormat,gt,K,ct.normalized,ct.colorSpace);mt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(M),j,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(M),j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(R,M,k){const it=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const tt=n.get(M.depthTexture);tt.__renderTarget=M;const ct=it?M.depthTexture.image[0]:M.depthTexture.image;(!tt.__webglTexture||ct.width!==M.width||ct.height!==M.height)&&(ct.width=M.width,ct.height=M.height,M.depthTexture.needsUpdate=!0),it?St(M.depthTexture,0):xt(M.depthTexture,0);const gt=tt.__webglTexture,K=ge(M),j=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,dt=M.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===di)mt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,j,gt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,dt,j,gt,0);else if(M.depthTexture.format===ui)mt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,j,gt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,dt,j,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(R){const M=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const it=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){const tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=it}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let it=0;it<6;it++)Nt(M.__webglFramebuffer[it],R,it);else R.texture.mipmaps.length>0?Nt(M.__webglFramebuffer[0],R,0):Nt(M.__webglFramebuffer,R,0);else if(k){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=i.createRenderbuffer(),Yt(M.__webglDepthbuffer[it],R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ct)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Yt(M.__webglDepthbuffer,R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(R,M,k){const it=n.get(R);M!==void 0&&_t(it.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ee(R)}function ue(R){const M=R.texture,k=n.get(R),it=n.get(M);R.addEventListener("dispose",B),N(R);const tt=R.textures,ct=R.isWebGLCubeRenderTarget===!0,gt=tt.length>1;if(gt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=M.version,r.memory.textures++),ct){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let j=0;j<M.mipmaps.length;j++)k.__webglFramebuffer[K][j]=i.createFramebuffer()}else k.__webglFramebuffer[K]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[K]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(gt)for(let K=0,j=tt.length;K<j;K++){const dt=n.get(tt[K]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&mt(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){const j=tt[K];k.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[K]);const dt=a.convert(j.format,j.colorSpace),L=a.convert(j.type),Q=y(j.internalFormat,dt,L,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),q=ge(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Q,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,k.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),jt(i.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)_t(k.__webglFramebuffer[K][j],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else _t(k.__webglFramebuffer[K],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let K=0,j=tt.length;K<j;K++){const dt=tt[K],L=n.get(dt);let Q=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,L.__webglTexture),jt(Q,dt),_t(k.__webglFramebuffer,R,dt,i.COLOR_ATTACHMENT0+K,Q,0),w(dt)&&_(Q)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),jt(K,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)_t(k.__webglFramebuffer[j],R,M,i.COLOR_ATTACHMENT0,K,j);else _t(k.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,K,0);w(M)?_(K):M.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ee(R)}function z(R){const M=R.textures;for(let k=0,it=M.length;k<it;k++){const tt=M[k];if(w(tt)&&tt.mipmapsAutoUpdate===!0){const ct=T(R),gt=n.get(tt).__webglTexture;e.bindTexture(ct,gt),_(ct),e.unbindTexture()}}}const Le=[];function Qt(R){if(R.samples>0){if(mt(R)===!1){const M=R.textures,k=R.width,it=R.height;let tt=i.COLOR_BUFFER_BIT;const ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(R),K=M.length>1;if(K)for(let dt=0;dt<M.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<M.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);const L=n.get(M[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,k,it,0,0,k,it,tt,i.NEAREST),l===!0&&(Le.length=0,Le.push(i.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Le.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let dt=0;dt<M.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);const L=n.get(M[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ge(R){return Math.min(s.maxSamples,R.samples)}function mt(R){const M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Re(R){const M=r.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function Ht(R,M){const k=R.colorSpace,it=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==gr&&k!==Nn&&(re.getTransfer(k)===fe?(it!==Un||tt!==gn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",k)),M}function Vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=J,this.getTextureUnits=nt,this.setTextureUnits=At,this.setTexture2D=xt,this.setTexture2DArray=wt,this.setTexture3D=Bt,this.setTextureCube=St,this.rebindTextures=ie,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=mt,this.dispose=P}function _x(i,t){function e(n,s=Nn){let a;const r=re.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===ia)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===Un)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===$l)return i.RED;if(n===Jl)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===er||n===nr||n===ir||n===sr)if(r===fe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===er)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ir)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===er)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ir)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===Go||n===Ho||n===ko)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Bo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===pr||n===$o)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Vo||n===Wo)return r===fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Xo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===qo)return a.COMPRESSED_R11_EAC;if(n===Yo)return a.COMPRESSED_SIGNED_R11_EAC;if(n===pr)return a.COMPRESSED_RG11_EAC;if(n===$o)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jo||n===Zo||n===Ko||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===al||n===rl||n===ol||n===ll)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Jo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return r===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===ul||n===hl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===cl)return r===fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===fl||n===mr||n===pl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===dl)return a.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Sx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Fh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ue({vertexShader:xx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new fa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bx extends Fi{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",g=new Sx,m={},b=e.getContextAttributes();let w=null,_=null;const T=[],y=[],v=new at;let E=null,N=null;const C=new xn;C.viewport=new Ee;const D=new xn;D.viewport=new Ee;const B=[C,D],W=new Dm;let A=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xt=T[Z];return xt===void 0&&(xt=new Zr,T[Z]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Z){let xt=T[Z];return xt===void 0&&(xt=new Zr,T[Z]=xt),xt.getGripSpace()},this.getHand=function(Z){let xt=T[Z];return xt===void 0&&(xt=new Zr,T[Z]=xt),xt.getHandSpace()};function I(Z){const xt=y.indexOf(Z.inputSource);if(xt===-1)return;const wt=T[xt];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||r),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<T.length;Z++){const xt=y[Z];xt!==null&&(y[Z]=null,T[Z].disconnect(xt))}A=null,P=null,g.reset();for(const Z in m)delete m[Z];if(t.setRenderTarget(w),f=null,d=null,h=null,s=null,_=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),N!==null){const Z=N.camera;Z.fov=N.fov,Z.zoom=N.zoom,Z.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Y),b.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Bt=null,St=null;b.depth&&(St=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=b.stencil?ui:di,Bt=b.stencil?_s:On);const Gt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new on(d.textureWidth,d.textureHeight,{format:Un,type:gn,depthTexture:new Ms(d.textureWidth,d.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const wt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new on(f.framebufferWidth,f.framebufferHeight,{format:Un,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(Z){for(let xt=0;xt<Z.removed.length;xt++){const wt=Z.removed[xt],Bt=y.indexOf(wt);Bt>=0&&(y[Bt]=null,T[Bt].disconnect(wt))}for(let xt=0;xt<Z.added.length;xt++){const wt=Z.added[xt];let Bt=y.indexOf(wt);if(Bt===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=y.length){y.push(wt),Bt=Gt;break}else if(y[Gt]===null){y[Gt]=wt,Bt=Gt;break}if(Bt===-1)break}const St=T[Bt];St&&St.connect(wt)}}function G(Z,xt){xt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let xt=Z.near,wt=Z.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),W.near=D.near=C.near=xt,W.far=D.far=C.far=wt,(A!==W.near||P!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),A=W.near,P=W.far),W.layers.mask=Z.layers.mask|6,C.layers.mask=W.layers.mask&-5,D.layers.mask=W.layers.mask&-3;const Bt=Z.parent,St=W.cameras;G(W,Bt);for(let Gt=0;Gt<St.length;Gt++)G(St[Gt],Bt);W.projectionMatrix.copy(C.projectionMatrix),W.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&Z.isPerspectiveCamera&&(N={camera:Z,fov:Z.fov,zoom:Z.zoom}),J(Z,W,Bt)};function J(Z,xt,wt){wt===null?Z.matrix.copy(xt.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xt.projectionMatrix),Z.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=gl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(Z){return m[Z]};let nt=null;function At(Z,xt){if(u=xt.getViewerPose(c||r),p=xt,u!==null){const wt=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Bt=!1;wt.length!==W.cameras.length&&(W.cameras.length=0,Bt=!0);for(let kt=0;kt<wt.length;kt++){const jt=wt[kt];let te=null;if(f!==null)te=f.getViewport(jt);else{const ht=h.getViewSubImage(d,jt);te=ht.viewport,kt===0&&(t.setRenderTargetTextures(_,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(_))}let et=B[kt];et===void 0&&(et=new xn,et.layers.enable(kt),et.viewport=new Ee,B[kt]=et),et.matrix.fromArray(jt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(jt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(te.x,te.y,te.width,te.height),kt===0&&(W.matrix.copy(et.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Bt===!0&&W.cameras.push(et)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const kt=h.getDepthInformation(wt[0]);kt&&kt.isValid&&kt.texture&&g.init(kt,s.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let kt=0;kt<wt.length;kt++){const jt=wt[kt].camera;if(jt){let te=m[jt];te||(te=new Fh,m[jt]=te);const et=h.getCameraImage(jt);te.sourceTexture=et}}}}for(let wt=0;wt<T.length;wt++){const Bt=y[wt],St=T[wt];Bt!==null&&St!==void 0&&St.update(Bt,xt,c||r)}nt&&nt(Z,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}const Ot=new Zh;Ot.setAnimationLoop(At),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}}const yx=new me,rd=new $t;rd.set(-1,0,0,0,1,0,0,0,1);function Ex(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,qh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,w,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),h(g,m)):m.isMeshPhongMaterial?(a(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),x(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===an&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===an&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const b=t.get(m),w=b.envMap,_=b.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(rd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ax(i,t,e,n){let s={},a={};function r(b,w){const _=w.program;n.uniformBlockBinding(b,_,s[b.id])}function o(b,w){let _=s[b.id];_===void 0&&(p(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",g));const T=w.program;n.updateUBOMapping(b,T);const y=t.render.frame;a[b.id]!==y&&(c(b),a[b.id]=y)}function l(b){const w=i.createBuffer(),_=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(b){const w=s[b.id],_=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,v=_.length;y<v;y++){const E=_[y];if(Array.isArray(E))for(let N=0,C=E.length;N<C;N++)u(E[N],y,N,T);else u(E,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,w,_,T){if(d(b,w,_,T)===!0){const y=b.__offset,v=b.value;if(Array.isArray(v)){let E=0;for(let N=0;N<v.length;N++){const C=v[N],D=x(C,!0);h(C,b.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,b.__data)}}function h(b,w,_){typeof b=="number"||typeof b=="boolean"?w[_]=b:b.isMatrix3?(w[_]=b.elements[0],w[_+1]=b.elements[1],w[_+2]=b.elements[2],w[_+3]=0,w[_+4]=b.elements[3],w[_+5]=b.elements[4],w[_+6]=b.elements[5],w[_+7]=0,w[_+8]=b.elements[6],w[_+9]=b.elements[7],w[_+10]=b.elements[8],w[_+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-_),_):b.toArray(w,_)}function d(b,w,_,T){const y=b.value,v=w+"_"+_;if(Array.isArray(y)){T[v]===void 0&&(T[v]=[]);const E=T[v];let N=!1;for(let C=0;C<y.length;C++)f(y[C],E,C)===!0&&(N=!0);return N}return f(y,T,v)}function f(b,w,_){if(w[_]===void 0)return typeof b=="number"||typeof b=="boolean"?w[_]=b:ArrayBuffer.isView(b)?w[_]=b.slice():w[_]=b.clone(),!0;{const T=w[_];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return w[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function p(b){const w=b.uniforms;let _=0;const T=16;for(let v=0,E=w.length;v<E;v++){const N=Array.isArray(w[v])?w[v]:[w[v]];for(let C=0,D=N.length;C<D;C++){const B=N[C],W=Array.isArray(B.value)?B.value:[B.value],A=Array.isArray(w[v])||Array.isArray(B.value);let P=_;for(let U=0,Y=W.length;U<Y;U++){const G=W[U],J=x(G,A),nt=_%T,At=nt%J.boundary,Ot=nt+At;_+=At,Ot!==0&&T-Ot<J.storage&&(_+=T-Ot),U===0&&(P=_),_+=J.storage}const I=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new I((_-P)/Float32Array.BYTES_PER_ELEMENT),B.__offset=P}}const y=_%T;return y>0&&(_+=T-y),b.__size=_,b.__cache={},this}function x(b,w){const _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(b){const w=b.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function m(){for(const b in s)i.deleteBuffer(s[b]);s={},a={}}return{bind:r,update:o,dispose:m}}const Tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ln=null;function wx(){return Ln===null&&(Ln=new Nh(Tx,16,16,Ui,rn),Ln.name="DFG_LUT",Ln.minFilter=un,Ln.magFilter=un,Ln.wrapS=Yn,Ln.wrapT=Yn,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}class Rx{constructor(t={}){const{canvas:e=fp(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const x=f,g=new Set([Kl,Zl,Jl]),m=new Set([gn,On,ia,_s,ql,Yl]),b=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let T=null,y=null;const v=[],E=[];let N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let D=!1,B=null,W=null,A=null,P=null;this._outputColorSpace=pn;let I=0,U=0,Y=null,G=-1,J=null;const nt=new Ee,At=new Ee;let Ot=null;const Z=new Dt(0);let xt=0,wt=e.width,Bt=e.height,St=1,Gt=null,Me=null;const kt=new Ee(0,0,wt,Bt),jt=new Ee(0,0,wt,Bt);let te=!1;const et=new aa,ht=new tc;let lt=!1,Tt=!1;const _t=new me,Yt=new F,Nt=new Ee,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function ue(){return Y===null?St:1}let z=n;function Le(S,O){return e.getContext(S,O)}let Qt,ge,mt,Re,Ht,Vt,R,M,k,it,tt,ct,gt,K,j,dt,L,Q,q,ft,ot,ut,Ut;try{const S={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zl}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){const O="webgl2";if(z=Le(O,S),z===null)throw Le(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(S){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),ce("WebGLRenderer: "+S.message),S}function Zt(){Qt=new Lv(z),Qt.init(),ot=new _x(z,Qt),ge=new Mv(z,Qt,t,ot),mt=new gx(z,Qt),ge.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),W=z.createFramebuffer(),A=z.createFramebuffer(),P=z.createFramebuffer(),Re=new Nv(z),Ht=new nx,Vt=new vx(z,Qt,mt,Ht,ge,ot,Re),R=new Pv(C),M=new Om(z),ut=new _v(z,M),k=new Dv(z,M,Re,ut),it=new Ov(z,k,M,ut,Re),Q=new Uv(z,ge,Vt),j=new Sv(Ht),tt=new ex(C,R,Qt,ge,ut,j),ct=new Ex(C,Ht),gt=new sx,K=new ux(Qt),L=new vv(C,R,mt,it,p,l),dt=new mx(C,it,ge),Ut=new Ax(z,Re,ge,mt),q=new xv(z,Qt,Re),ft=new Iv(z,Qt,Re),Re.programs=tt.programs,C.capabilities=ge,C.extensions=Qt,C.properties=Ht,C.renderLists=gt,C.shadowMap=dt,C.state=mt,C.info=Re}x!==gn&&(N=new zv(x,e.width,e.height,o,s,a));const rt=new bx(C,z);this.xr=rt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const S=Qt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Qt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(S){S!==void 0&&(St=S,this.setSize(wt,Bt,!1))},this.getSize=function(S){return S.set(wt,Bt)},this.setSize=function(S,O,X=!0){if(rt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=S,Bt=O,e.width=Math.floor(S*St),e.height=Math.floor(O*St),X===!0&&(e.style.width=S+"px",e.style.height=O+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(wt*St,Bt*St).floor()},this.setDrawingBufferSize=function(S,O,X){wt=S,Bt=O,St=X,e.width=Math.floor(S*X),e.height=Math.floor(O*X),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(x===gn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(nt)},this.getViewport=function(S){return S.copy(kt)},this.setViewport=function(S,O,X,H){S.isVector4?kt.set(S.x,S.y,S.z,S.w):kt.set(S,O,X,H),mt.viewport(nt.copy(kt).multiplyScalar(ue()).round())},this.getScissor=function(S){return S.copy(jt)},this.setScissor=function(S,O,X,H){S.isVector4?jt.set(S.x,S.y,S.z,S.w):jt.set(S,O,X,H),mt.scissor(At.copy(jt).multiplyScalar(ue()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(S){mt.setScissorTest(te=S)},this.setOpaqueSort=function(S){Gt=S},this.setTransparentSort=function(S){Me=S},this.getClearColor=function(S){return S.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,X=!0){let H=0;if(S){let V=!1;if(Y!==null){const vt=Y.texture.format;V=g.has(vt)}if(V){const vt=Y.texture.type,Rt=m.has(vt),pt=L.getClearColor(),Et=L.getClearAlpha(),It=pt.r,qt=pt.g,se=pt.b;Rt?(b[0]=It,b[1]=qt,b[2]=se,b[3]=Et,z.clearBufferuiv(z.COLOR,0,b)):(w[0]=It,w[1]=qt,w[2]=se,w[3]=Et,z.clearBufferiv(z.COLOR,0,w))}else H|=z.COLOR_BUFFER_BIT}O&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),L.dispose(),gt.dispose(),K.dispose(),Vt.dispose(),Ht.dispose(),R.dispose(),it.dispose(),k.dispose(),ut.dispose(),Ut.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Sc),rt.removeEventListener("sessionend",bc),_i.stop()};function zt(S){S.preventDefault(),xr("WebGLRenderer: Context Lost."),D=!0}function Jt(){xr("WebGLRenderer: Context Restored."),D=!1;const S=Re.autoReset,O=dt.enabled,X=dt.autoUpdate,H=dt.needsUpdate,V=dt.type;Zt(),Re.autoReset=S,dt.enabled=O,dt.autoUpdate=X,dt.needsUpdate=H,dt.type=V}function yt(S){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function pe(S){const O=S.target;O.removeEventListener("dispose",pe),ze(O)}function ze(S){Qn(S),Ht.remove(S)}function Qn(S){const O=Ht.get(S).programs;O!==void 0&&(O.forEach(function(X){tt.releaseProgram(X)}),S.isShaderMaterial&&tt.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,X,H,V,vt){O===null&&(O=ee);const Rt=V.isMesh&&V.matrixWorld.determinantAffine()<0,pt=lf(S,O,X,H,V);mt.setMaterial(H,Rt);let Et=X.index,It=1;if(H.wireframe===!0){if(Et=k.getWireframeAttribute(X),Et===void 0)return;It=2}const qt=X.drawRange,se=X.attributes.position;let Pt=qt.start*It,ae=(qt.start+qt.count)*It;vt!==null&&(Pt=Math.max(Pt,vt.start*It),ae=Math.min(ae,(vt.start+vt.count)*It)),Et!==null?(Pt=Math.max(Pt,0),ae=Math.min(ae,Et.count)):se!=null&&(Pt=Math.max(Pt,0),ae=Math.min(ae,se.count));const De=ae-Pt;if(De<0||De===1/0)return;ut.setup(V,H,pt,X,Et);let _e,ve=q;if(Et!==null&&(_e=M.get(Et),ve=ft,ve.setIndex(_e)),V.isMesh)H.wireframe===!0?(mt.setLineWidth(H.wireframeLinewidth*ue()),ve.setMode(z.LINES)):ve.setMode(z.TRIANGLES);else if(V.isLine){let qe=H.linewidth;qe===void 0&&(qe=1),mt.setLineWidth(qe*ue()),V.isLineSegments?ve.setMode(z.LINES):V.isLineLoop?ve.setMode(z.LINE_LOOP):ve.setMode(z.LINE_STRIP)}else V.isPoints?ve.setMode(z.POINTS):V.isSprite&&ve.setMode(z.TRIANGLES);if(V.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))ve.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const qe=V._multiDrawStarts,Lt=V._multiDrawCounts,tn=V._multiDrawCount,de=Et?M.get(Et).bytesPerElement:1,xi=Ht.get(H).currentProgram.getUniforms();for(let Ye=0;Ye<tn;Ye++)xi.setValue(z,"_gl_DrawID",Ye),ve.render(qe[Ye]/de,Lt[Ye])}else if(V.isInstancedMesh)ve.renderInstances(Pt,De,V.count);else if(X.isInstancedBufferGeometry){const qe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Lt=Math.min(X.instanceCount,qe);ve.renderInstances(Pt,De,Lt)}else ve.render(Pt,De)};function Mc(S,O,X,H){B!==null&&S.isNodeMaterial&&B.setObject(H,S),lt===!0&&j.setState(S,X,!1),S.transparent===!0&&S.side===Sn&&S.forceSinglePass===!1?(S.side=an,S.needsUpdate=!0,Ds(S,O,H),S.side=Ii,S.needsUpdate=!0,Ds(S,O,H),S.side=Sn):Ds(S,O,H)}this.compile=function(S,O,X=null){X===null&&(X=S),B!==null&&B.renderStart(S,O,X),y=K.get(X),y.init(O),E.push(y),X.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),S!==X&&S.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),y.setupLights(),B!==null&&B.updateLights(y.state.lightsArray),Tt=this.localClippingEnabled,lt=j.init(this.clippingPlanes,Tt),lt===!0&&j.setGlobalState(this.clippingPlanes,O),B!==null&&dt.render(y.state.shadowsArray,X,O);const H=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const vt=V.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){const pt=vt[Rt];Mc(pt,X,O,V),H.add(pt)}else Mc(vt,X,O,V),H.add(vt)}),y=E.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(S,O,X=null){const H=this.compile(S,O,X);return new Promise(V=>{function vt(){if(H.forEach(function(Rt){const Et=Ht.get(Rt).currentProgram;(Et===void 0||Et.isReady())&&H.delete(Rt)}),H.size===0){V(S);return}setTimeout(vt,10)}Qt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Fr=null;function rf(S){Fr&&Fr(S)}function Sc(){_i.stop()}function bc(){_i.start()}const _i=new Zh;_i.setAnimationLoop(rf),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(S){Fr=S,rt.setAnimationLoop(S),S===null?_i.stop():_i.start()},rt.addEventListener("sessionstart",Sc),rt.addEventListener("sessionend",bc),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(S,O);const X=rt.enabled===!0&&rt.isPresenting===!0,H=N!==null&&(Y===null||X)&&N.begin(C,Y);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,O,Y),y=K.get(S,E.length),y.init(O),y.state.textureUnits=Vt.getTextureUnits(),E.push(y),_t.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ht.setFromArrayCamera(O):et.setFromProjectionMatrix(_t,Rn,O.reversedDepth),Tt=this.localClippingEnabled,lt=j.init(this.clippingPlanes,Tt),T=gt.get(S,v.length),T.init(),v.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){const Rt=C.xr.getDepthSensingMesh();Rt!==null&&zr(Rt,O,-1/0,C.sortObjects)}zr(S,O,0,C.sortObjects),T.finish(),B!==null&&B.updateLights(y.state.lightsArray),C.sortObjects===!0&&T.sort(Gt,Me),ie=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ie&&L.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),lt===!0&&j.beginShadows();const V=y.state.shadowsArray;if(dt.render(V,S,O),lt===!0&&j.endShadows(),(H&&N.hasRenderPass())===!1){const Rt=T.opaque,pt=T.transmissive;if(y.setupLights(),O.isArrayCamera){const Et=O.cameras;if(pt.length>0)for(let It=0,qt=Et.length;It<qt;It++){const se=Et[It];Ec(Rt,pt,S,se)}ie&&L.render(S);for(let It=0,qt=Et.length;It<qt;It++){const se=Et[It];yc(T,S,se,se.viewport)}}else pt.length>0&&Ec(Rt,pt,S,O),ie&&L.render(S),yc(T,S,O)}Y!==null&&U===0&&(Vt.updateMultisampleRenderTarget(Y),Vt.updateRenderTargetMipmap(Y)),H&&N.end(C),S.isScene===!0&&S.onAfterRender(C,S,O),ut.resetDefaultState(),G=-1,J=null,E.pop(),E.length>0?(y=E[E.length-1],Vt.setTextureUnits(y.state.textureUnits),lt===!0&&j.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,B!==null&&B.renderEnd()};function zr(S,O,X,H){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)y.pushLight(S),S.castShadow&&y.pushShadow(S);else if(S.isSprite){const Rt=O.isArrayCamera?ht:et;if(!S.frustumCulled||S.intersectsFrustum(Rt)){H&&Nt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_t);const pt=it.update(S),Et=S.material;Et.visible&&T.push(S,pt,Et,X,Nt.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){const Rt=O.isArrayCamera?ht:et;if(!S.frustumCulled||S.intersectsFrustum(Rt)){const pt=it.update(S),Et=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Nt.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Nt.copy(pt.boundingSphere.center)),Nt.applyMatrix4(S.matrixWorld).applyMatrix4(_t)),Array.isArray(Et)){const It=pt.groups;for(let qt=0,se=It.length;qt<se;qt++){const Pt=It[qt],ae=Et[Pt.materialIndex];ae&&ae.visible&&T.push(S,pt,ae,X,Nt.z,Pt,O)}}else Et.visible&&T.push(S,pt,Et,X,Nt.z,null,O)}}}const vt=S.children;for(let Rt=0,pt=vt.length;Rt<pt;Rt++)zr(vt[Rt],O,X,H)}function yc(S,O,X,H){const{opaque:V,transmissive:vt,transparent:Rt}=S;y.setupLightsView(X),lt===!0&&j.setGlobalState(C.clippingPlanes,X),H&&mt.viewport(nt.copy(H)),V.length>0&&va(V,O,X),vt.length>0&&va(vt,O,X),Rt.length>0&&va(Rt,O,X),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Ec(S,O,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[H.id]===void 0){const Pt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[H.id]=new on(1,1,{generateMipmaps:!0,type:Pt?rn:gn,minFilter:ci,samples:Math.max(4,ge.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}const vt=y.state.transmissionRenderTarget[H.id],Rt=H.viewport||nt;vt.setSize(Rt.z*C.transmissionResolutionScale,Rt.w*C.transmissionResolutionScale);const pt=C.getRenderTarget(),Et=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor(Z),xt=C.getClearAlpha(),xt<1&&C.setClearColor(16777215,.5),C.clear(),ie&&L.render(X);const qt=C.toneMapping;C.toneMapping=$n;const se=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),y.setupLightsView(H),lt===!0&&j.setGlobalState(C.clippingPlanes,H),va(S,X,H),Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ae=0,De=O.length;ae<De;ae++){const _e=O[ae],{object:ve,geometry:qe,material:Lt,group:tn}=_e;if(Lt.side===Sn&&ve.layers.test(H.layers)){const de=Lt.side;Lt.side=an,Lt.needsUpdate=!0,Ac(ve,X,H,qe,Lt,tn),Lt.side=de,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt))}C.setRenderTarget(pt,Et,It),C.setClearColor(Z,xt),se!==void 0&&(H.viewport=se),C.toneMapping=qt}function va(S,O,X){const H=O.isScene===!0?O.overrideMaterial:null;for(let V=0,vt=S.length;V<vt;V++){const Rt=S[V],{object:pt,geometry:Et,group:It}=Rt;let qt=Rt.material;qt.allowOverride===!0&&H!==null&&(qt=H),pt.layers.test(X.layers)&&Ac(pt,O,X,Et,qt,It)}}function Ac(S,O,X,H,V,vt){B!==null&&V.isNodeMaterial&&B.setObject(S,V),S.onBeforeRender(C,O,X,H,V,vt),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(C,O,X,H,S,vt),V.transparent===!0&&V.side===Sn&&V.forceSinglePass===!1?(V.side=an,V.needsUpdate=!0,C.renderBufferDirect(X,O,H,V,S,vt),V.side=Ii,V.needsUpdate=!0,C.renderBufferDirect(X,O,H,V,S,vt),V.side=Sn):C.renderBufferDirect(X,O,H,V,S,vt),S.onAfterRender(C,O,X,H,V,vt)}function Tc(S){let O=0;for(const X of S)X.texture!==null&&O++;return O}function Ds(S,O,X){O.isScene!==!0&&(O=ee);const H=Ht.get(S),V=y.state.lights,vt=y.state.shadowsArray,Rt=V.state.version,pt=tt.getParameters(S,V.state,vt,O,X,y.state.lightProbeGridArray),Et=tt.getProgramCacheKey(pt);let It=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;const qt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=R.get(S.envMap||H.environment,qt),H.envMapRotation=H.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,It===void 0&&(S.addEventListener("dispose",pe),It=new Map,H.programs=It,H.programVariants=new Map);let se=It.get(Et);if(se!==void 0){if(H.currentProgram===se&&H.lightsStateVersion===Rt)return Rc(S,pt),se}else pt.uniforms=tt.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,X,pt),S.onBeforeCompile(pt,C),se=tt.acquireProgram(pt,Et),It.set(Et,se),H.uniforms=pt.uniforms;const Pt=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=j.uniform),Rc(S,pt),H.needsLights=uf(S),H.lightsStateVersion=Rt,H.needsLights&&(Pt.ambientLightColor.value=V.state.ambient,Pt.lightProbe.value=V.state.probe,Pt.sunLights.value=V.state.sun,Pt.sunLightShadows.value=V.state.sunShadow,Pt.directionalLights.value=V.state.directional,Pt.directionalLightShadows.value=V.state.directionalShadow,Pt.spotLights.value=V.state.spot,Pt.spotLightShadows.value=V.state.spotShadow,Pt.rectAreaLights.value=V.state.rectArea,Pt.ltc_1.value=V.state.rectAreaLTC1,Pt.ltc_2.value=V.state.rectAreaLTC2,Pt.pointLights.value=V.state.point,Pt.pointLightShadows.value=V.state.pointShadow,Pt.hemisphereLights.value=V.state.hemi,Pt.sunShadowMatrix.value=V.state.sunShadowMatrix,Pt.sunShadowCascade.value=V.state.sunShadowCascade,Pt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pt.spotLightMatrix.value=V.state.spotLightMatrix,Pt.spotLightMap.value=V.state.spotLightMap,Pt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Tc(y.state.lightProbeGridArray),H.currentProgram=se,H.uniformsList=null,se}function of(S,O,X,H,V){const vt=Ht.get(S),Rt=vt.currentProgram.id+","+H+","+V;let pt=vt.programVariants.get(Rt);return pt===void 0?(pt=Ds(S,O,X),vt.programVariants.set(Rt,pt)):(vt.currentProgram=pt,vt.uniformsList=null,vt.outputColorSpace=H,vt.toneMapping=V),pt}function wc(S){if(S.uniformsList===null){const O=S.currentProgram.getUniforms();S.uniformsList=rr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Rc(S,O){const X=Ht.get(S);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function lf(S,O,X,H,V){O.isScene!==!0&&(O=ee),Vt.resetTextureUnits();const vt=O.fog,Rt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,pt=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:re.workingColorSpace,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,It=R.get(H.envMap||Rt,Et),qt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,se=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pt=!!X.morphAttributes.position,ae=!!X.morphAttributes.normal,De=!!X.morphAttributes.color;let _e=$n;H.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(_e=C.toneMapping);const ve=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,qe=ve!==void 0?ve.length:0,Lt=Ht.get(H),tn=y.state.lights;if(lt===!0&&(Tt===!0||S!==J)){const be=S===J&&H.id===G;j.setState(H,S,be)}let de=!1,xi=!1;H.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==tn.state.version||V.isBatchedMesh&&Lt.batching===!1||!V.isBatchedMesh&&Lt.batching===!0||V.isBatchedMesh&&Lt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Lt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Lt.instancing===!1||!V.isInstancedMesh&&Lt.instancing===!0||V.isSkinnedMesh&&Lt.skinning===!1||!V.isSkinnedMesh&&Lt.skinning===!0||V.isInstancedMesh&&Lt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Lt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Lt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Lt.instancingMorph===!1&&V.morphTexture!==null||Lt.envMap!==It||H.fog===!0&&Lt.fog!==vt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==j.numPlanes||Lt.numIntersection!==j.numIntersection)||Lt.vertexAlphas!==qt||Lt.vertexTangents!==se||Lt.morphTargets!==Pt||Lt.morphNormals!==ae||Lt.morphColors!==De||Lt.morphTargetsCount!==qe||Lt.numLightProbeGrids!==Tc(y.state.lightProbeGridArray)?de=!0:(Lt.outputColorSpace!==pt||Lt.toneMapping!==_e)&&(xi=!0):(de=!0,Lt.__version=H.version);let Ye=Lt.currentProgram;(de===!0||xi===!0)&&(Ye=xi===!0?of(H,O,V,pt,_e):Ds(H,O,V),B&&H.isNodeMaterial&&B.onUpdateProgram(H,Ye,Lt));let _a=!1,ti=!1,Mi=!1;const oe=Ye.getUniforms(),ke=Lt.uniforms;if(mt.useProgram(Ye.program)&&(_a=!0,ti=!0,Mi=!0),H.id!==G&&(G=H.id,ti=!0),_a||J!==S){mt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),oe.setValue(z,"projectionMatrix",S.projectionMatrix),oe.setValue(z,"viewMatrix",S.matrixWorldInverse);const Be=oe.map.cameraPosition;Be!==void 0&&Be.setValue(z,Yt.setFromMatrixPosition(S.matrixWorld)),ge.logarithmicDepthBuffer&&oe.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&oe.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),J!==S&&(J=S,ti=!0,Mi=!0)}if(Lt.needsLights&&(tn.state.sunShadowMap.length>0&&oe.setValue(z,"sunShadowMap",tn.state.sunShadowMap,Vt),tn.state.directionalShadowMap.length>0&&oe.setValue(z,"directionalShadowMap",tn.state.directionalShadowMap,Vt),tn.state.spotShadowMap.length>0&&oe.setValue(z,"spotShadowMap",tn.state.spotShadowMap,Vt),tn.state.pointShadowMap.length>0&&oe.setValue(z,"pointShadowMap",tn.state.pointShadowMap,Vt)),V.isSkinnedMesh){oe.setOptional(z,V,"bindMatrix"),oe.setOptional(z,V,"bindMatrixInverse");const be=V.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),oe.setValue(z,"boneTexture",be.boneTexture,Vt))}V.isBatchedMesh&&(oe.setOptional(z,V,"batchingTexture"),oe.setValue(z,"batchingTexture",V._matricesTexture,Vt),oe.setOptional(z,V,"batchingIdTexture"),oe.setValue(z,"batchingIdTexture",V._indirectTexture,Vt),oe.setOptional(z,V,"batchingColorTexture"),V._colorsTexture!==null&&oe.setValue(z,"batchingColorTexture",V._colorsTexture,Vt));const yn=X.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&Q.update(V,X,Ye),(ti||Lt.receiveShadow!==V.receiveShadow)&&(Lt.receiveShadow=V.receiveShadow,oe.setValue(z,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(ke.envMapIntensity.value=O.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=wx()),ti){if(oe.setValue(z,"toneMappingExposure",C.toneMappingExposure),Lt.needsLights&&cf(ke,Mi),vt&&H.fog===!0&&ct.refreshFogUniforms(ke,vt),ct.refreshMaterialUniforms(ke,H,St,Bt,y.state.transmissionRenderTarget[S.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){const be=_;let Be=0;for(const zn of y.state.lightProbeGridArray)zn.texture!==null&&(be.textures[Be]=zn.texture,be.min[Be]=zn.boundingBox.min,be.max[Be]=zn.boundingBox.max,be.resolution[Be]=zn.resolution,Be++);for(const zn in be)be[zn].length=Be;ke.probesSH.value=be.textures,ke.probesMin.value=be.min,ke.probesMax.value=be.max,ke.probesResolution.value=be.resolution}rr.upload(z,wc(Lt),ke,Vt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(rr.upload(z,wc(Lt),ke,Vt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&oe.setValue(z,"center",V.center),oe.setValue(z,"modelViewMatrix",V.modelViewMatrix),oe.setValue(z,"normalMatrix",V.normalMatrix),oe.setValue(z,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const be=H.uniformsGroups;for(let Be=0,zn=be.length;Be<zn;Be++){const Pc=be[Be];Ut.update(Pc,Ye),Ut.bind(Pc,Ye)}}return Ye}function cf(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function uf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(S,O,X){const H=Ht.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ht.get(S.texture).__webglTexture=O,Ht.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){const X=Ht.get(S);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,X=0){Y=S,I=O,U=X;let H=null,V=!1,vt=!1;if(S){const pt=Ht.get(S);if(pt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(z.FRAMEBUFFER,pt.__webglFramebuffer),nt.copy(S.viewport),At.copy(S.scissor),Ot=S.scissorTest,mt.viewport(nt),mt.scissor(At),mt.setScissorTest(Ot),G=-1;return}else if(pt.__webglFramebuffer===void 0)Vt.setupRenderTarget(S);else if(pt.__hasExternalTextures)Vt.rebindTextures(S,Ht.get(S.texture).__webglTexture,Ht.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const qt=S.depthTexture;if(pt.__boundDepthTexture!==qt){if(qt!==null&&Ht.has(qt)&&(S.width!==qt.image.width||S.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(S)}}const Et=S.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(vt=!0);const It=Ht.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(It[O])?H=It[O][X]:H=It[O],V=!0):S.samples>0&&Vt.useMultisampledRTT(S)===!1?H=Ht.get(S).__webglMultisampledFramebuffer:Array.isArray(It)?H=It[X]:H=It,nt.copy(S.viewport),At.copy(S.scissor),Ot=S.scissorTest}else nt.copy(kt).multiplyScalar(St).floor(),At.copy(jt).multiplyScalar(St).floor(),Ot=te;if(X!==0&&(H=W),mt.bindFramebuffer(z.FRAMEBUFFER,H)&&mt.drawBuffers(S,H),mt.viewport(nt),mt.scissor(At),mt.setScissorTest(Ot),V){const pt=Ht.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,pt.__webglTexture,X)}else if(vt){const pt=O;for(let Et=0;Et<S.textures.length;Et++){const It=Ht.get(S.textures[Et]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Et,It.__webglTexture,X,pt)}}else if(S!==null&&X!==0){const pt=Ht.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pt.__webglTexture,X)}G=-1};function Cc(S){const O=Ht.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=ge.textureFormatReadable(S.format),O.__typeReadable=ge.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,X,H,V,vt,Rt,pt=0){if(!(S&&S.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ht.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt],Array.isArray(Et)&&(Et=Et[0])),Et){mt.bindFramebuffer(z.FRAMEBUFFER,Et);try{const It=S.textures[pt],qt=It.format,se=It.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pt);const Pt=Cc(It);if(Pt.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-H&&X>=0&&X<=S.height-V&&z.readPixels(O,X,H,V,ot.convert(qt),ot.convert(se),vt)}finally{const It=Y!==null?Ht.get(Y).__webglFramebuffer:null;mt.bindFramebuffer(z.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(S,O,X,H,V,vt,Rt,pt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ht.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt],Array.isArray(Et)&&(Et=Et[0])),Et)if(O>=0&&O<=S.width-H&&X>=0&&X<=S.height-V){mt.bindFramebuffer(z.FRAMEBUFFER,Et);const It=S.textures[pt],qt=It.format,se=It.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pt);const Pt=Cc(It);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ae),z.bufferData(z.PIXEL_PACK_BUFFER,vt.byteLength,z.STREAM_READ),z.readPixels(O,X,H,V,ot.convert(qt),ot.convert(se),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const De=Y!==null?Ht.get(Y).__webglFramebuffer:null;mt.bindFramebuffer(z.FRAMEBUFFER,De);const _e=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await pp(z,_e,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ae),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,vt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ae),z.deleteSync(_e),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,X=0){const H=Math.pow(2,-X),V=Math.floor(S.image.width*H),vt=Math.floor(S.image.height*H),Rt=O!==null?O.x:0,pt=O!==null?O.y:0;Vt.setTexture2D(S,0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,Rt,pt,V,vt),mt.unbindTexture()},this.copyTextureToTexture=function(S,O,X=null,H=null,V=0,vt=0){let Rt,pt,Et,It,qt,se,Pt,ae,De;const _e=S.isCompressedTexture?S.mipmaps[vt]:S.image;if(X!==null)Rt=X.max.x-X.min.x,pt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,qt=X.min.y,se=X.isBox3?X.min.z:0;else{const oe=Math.pow(2,-V);Rt=Math.floor(_e.width*oe),pt=Math.floor(_e.height*oe),S.isDataArrayTexture?Et=_e.depth:S.isData3DTexture?Et=Math.floor(_e.depth*oe):Et=1,It=0,qt=0,se=0}H!==null?(Pt=H.x,ae=H.y,De=H.z):(Pt=0,ae=0,De=0);const ve=ot.convert(O.format),qe=ot.convert(O.type);let Lt;O.isData3DTexture?(Vt.setTexture3D(O,0),Lt=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Vt.setTexture2DArray(O,0),Lt=z.TEXTURE_2D_ARRAY):(Vt.setTexture2D(O,0),Lt=z.TEXTURE_2D),mt.activeTexture(z.TEXTURE0),mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);const tn=mt.getParameter(z.UNPACK_ROW_LENGTH),de=mt.getParameter(z.UNPACK_IMAGE_HEIGHT),xi=mt.getParameter(z.UNPACK_SKIP_PIXELS),Ye=mt.getParameter(z.UNPACK_SKIP_ROWS),_a=mt.getParameter(z.UNPACK_SKIP_IMAGES);mt.pixelStorei(z.UNPACK_ROW_LENGTH,_e.width),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_e.height),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,It),mt.pixelStorei(z.UNPACK_SKIP_ROWS,qt),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,se);const ti=S.isDataArrayTexture||S.isData3DTexture,Mi=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){const oe=Ht.get(S),ke=Ht.get(O),yn=Ht.get(oe.__renderTarget),be=Ht.get(ke.__renderTarget);mt.bindFramebuffer(z.READ_FRAMEBUFFER,yn.__webglFramebuffer),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Be=0;Be<Et;Be++)ti&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(S).__webglTexture,V,se+Be),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(O).__webglTexture,vt,De+Be)),z.blitFramebuffer(It,qt,It+Rt,qt+pt,Pt,ae,Pt+Rt,ae+pt,z.DEPTH_BUFFER_BIT,z.NEAREST);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Ht.has(S)){const oe=Ht.get(S),ke=Ht.get(O);mt.bindFramebuffer(z.READ_FRAMEBUFFER,A),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,P);for(let yn=0;yn<Et;yn++)ti?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,oe.__webglTexture,V,se+yn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,oe.__webglTexture,V),Mi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.__webglTexture,vt,De+yn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ke.__webglTexture,vt),V!==0?z.blitFramebuffer(It,qt,It+Rt,qt+pt,Pt,ae,Pt+Rt,ae+pt,z.COLOR_BUFFER_BIT,z.NEAREST):Mi?z.copyTexSubImage3D(Lt,vt,Pt,ae,De+yn,It,qt,Rt,pt):z.copyTexSubImage2D(Lt,vt,Pt,ae,It,qt,Rt,pt);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Mi?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Lt,vt,Pt,ae,De,Rt,pt,Et,ve,qe,_e.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Lt,vt,Pt,ae,De,Rt,pt,Et,ve,_e.data):z.texSubImage3D(Lt,vt,Pt,ae,De,Rt,pt,Et,ve,qe,_e):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,vt,Pt,ae,Rt,pt,ve,qe,_e.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,vt,Pt,ae,_e.width,_e.height,ve,_e.data):z.texSubImage2D(z.TEXTURE_2D,vt,Pt,ae,Rt,pt,ve,qe,_e);mt.pixelStorei(z.UNPACK_ROW_LENGTH,tn),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,de),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,xi),mt.pixelStorei(z.UNPACK_SKIP_ROWS,Ye),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,_a),vt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Lt),mt.unbindTexture()},this.initRenderTarget=function(S){Ht.get(S).__webglFramebuffer===void 0&&Vt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Vt.setTextureCube(S,0):S.isData3DTexture?Vt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Vt.setTexture2DArray(S,0):Vt.setTexture2D(S,0),mt.unbindTexture()},this.resetState=function(){I=0,U=0,Y=null,mt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ps{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Cx=new cc(-1,1,1,-1,0,1);class Px extends Xe{constructor(){super(),this.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xe([0,2,0,0,2,0],2))}}const Lx=new Px;class hc{constructor(t){this._mesh=new we(Lx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Cx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Dx extends Ps{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Es.clone(t.uniforms),this.material=new Ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new hc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ku extends Ps{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class Ix extends Ps{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Nx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new at);this._width=n.width,this._height=n.height,e=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dx(or),this.copyPass.material.blending=Li,this.timer=new Im}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,a=this.passes.length;s<a;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ku!==void 0&&(r instanceof ku?n=!0:r instanceof Ix&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ux extends Ps{constructor(t,e,n=null,s=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Dt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const Ox={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class As extends Ps{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new Dt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new on(a,r,{type:rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new on(a,r,{type:rn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new on(a,r,{type:rn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}const o=Ox;this.highPassUniforms=Es.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ue({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new at(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Es.clone(or.uniforms),this.blendMaterial=new Ue({uniforms:this.copyUniforms,vertexShader:or.vertexShader,fragmentShader:or.fragmentShader,premultipliedAlpha:!0,blending:Ni,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Dt,this._oldClearAlpha=1,this._basic=new xs,this._fsQuad=new hc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,s),this.renderTargetsVertical[a].setSize(n,s),this.separableBlurMaterials[a].uniforms.invSize.value=new at(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=As.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=As.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(n*n))/n);const s=[],a=[];for(let r=1;r<t;r+=2){const o=e[r],l=r+1<t?e[r+1]:0,c=o+l;s.push((r*o+(r+1)*l)/c),a.push(c)}return new Ue({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:a}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}As.BlurDirectionX=new at(1,0);As.BlurDirectionY=new at(0,1);const $a={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Fx extends Ps{constructor(){super(),this.isOutputPass=!0,this.uniforms=Es.clone($a.uniforms),this.material=new Yh({name:$a.name,uniforms:this.uniforms,vertexShader:$a.vertexShader,fragmentShader:$a.fragmentShader}),this._fsQuad=new hc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},re.getTransfer(this._outputColorSpace)===fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===kl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function zx(i,t){const e=new URLSearchParams(i);if(t&&typeof t=="object")for(const[n,s]of Object.entries(t))s!=null&&e.set(n,String(s));return e}const od=()=>zx(typeof location>"u"?"":location.search,typeof window>"u"?null:window.FLAK_PARAMS);function ld(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,l=new Xe;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(const u in a){const h=Vu(a[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let x=0;x<r[u].length;++x)f.push(r[u][x][d]);const p=Vu(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Vu(i){let t,e,n,s=-1,a=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=u.count*e}const r=new t(a),o=new Qe(r,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<e;p++){const x=u.getComponent(d,p);o.setComponent(d+h,p,x)}}else r.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}function Ls(i,t){const e=new Dt(t),n=i.getAttribute("position").count,s=new Float32Array(n*3);for(let a=0;a<n;a++)s[a*3]=e.r,s[a*3+1]=e.g,s[a*3+2]=e.b;return i.setAttribute("color",new Qe(s,3)),i}function $(i,t,e,n,s,a,r,o=0,l=0,c=0){const u=new sn(i,t,e);return l&&u.rotateX(l),o&&u.rotateY(o),c&&u.rotateZ(c),u.translate(n,s,a),Ls(u,r)}function le(i,t,e,n,s,a,r,o=8){const l=new jn(t,i,e,o,1);return l.rotateX(Math.PI/2),l.translate(n,s,a),Ls(l,r)}function Se(i,t,e,n,s,a,r,o=8){const l=new jn(t,i,e,o,1);return l.translate(n,s+e/2,a),Ls(l,r)}function Zn(i){const t=ld(i.map(e=>e.index?e.toNonIndexed():e),!1);return t.computeVertexNormals(),t}const Ri=4936246,br=7041360,Bx=9147030,lr=4080455,He=10467528,us=1842204;function Gx(){const i=[le(1.2,1.7,9,0,0,6.5,Ri),le(1.7,1.6,8,0,0,-2,Ri),le(1.6,.5,8,0,.3,-10,Ri),le(1.25,.6,1.8,0,0,11.8,He),$(1.6,.9,2.4,0,1.4,7.5,He),$(32,.45,4.6,0,-.2,2.5,br),$(10,.35,2.6,0,.5,-12.6,br),$(.35,4.2,3,0,2.4,-12.8,Ri),$(3,.3,4,0,-1.5,1.5,Bx)];for(const t of[-11,-5.5,5.5,11])i.push(le(.75,.9,5,t,-.3,4.4,lr),le(.95,.95,.5,t,-.3,7,us));return Zn(i)}function Hx(){return Zn([le(.85,.75,4.6,0,0,1.8,Ri),le(.75,.25,4.5,0,.1,-2.7,Ri),le(.9,.9,.4,0,0,4.2,us),$(.8,.6,1.6,0,.75,.2,He),$(11,.22,2.1,0,-.35,.9,br),$(3.8,.18,1.2,0,.15,-4.4,br),$(.18,1.6,1.4,0,.9,-4.5,Ri)])}function kx(){return Zn([le(.9,.85,5,0,0,2,lr),le(.85,.3,5,0,.1,-3,lr),le(.95,.95,.4,0,0,4.6,us),$(.9,.8,3.2,0,.8,.2,He),$(14,.25,2.3,0,-.4,1,5593423,0,0,0),$(4.4,.2,1.3,0,.2,-5,5593423),$(.2,1.8,1.5,0,1,-5.1,lr),$(.35,1.6,.9,-1.6,-1.3,2,us),$(.35,1.6,.9,1.6,-1.3,2,us),le(.25,.25,2.2,0,-1.2,1.2,us)])}function cd(i,t){const e=[],n=(s,a,r,o,l,c,u)=>{for(let h=e.length?1:0;h<=u;h++){const d=h/u,f=1-d;e.push([f*f*s+2*f*d*r+d*d*l,f*f*a+2*f*d*o+d*d*c])}};n(0,i,t*1.05,i*.55,t,i*.1,8);for(let s=1;s<=6;s++){const a=s/6;e.push([t+(t*.92-t)*a,i*.1+(-i*.85-i*.1)*a])}return n(t*.92,-i*.85,t*.6,-i,0,-i,6),e}function js(i,t){for(let e=1;e<i.length;e++){const[n,s]=i[e-1],[a,r]=i[e];if(t<=s&&t>=r&&s!==r)return n+(a-n)*(t-s)/(r-s)}return 0}function ud(i,t,e,n=1){const s=[[js(i,e)*n,e]];for(const[r,o]of i)o<e&&o>t&&s.push([r*n,o]);s.push([js(i,t)*n,t]);const a=new oc;a.moveTo(s[0][0],s[0][1]);for(const[r,o]of s.slice(1))a.lineTo(r,o);for(const[r,o]of s.slice().reverse())r>1e-6&&a.lineTo(-r,o);return a.closePath(),a}const hd=7219746,dd=1908513,fd=5331038,Vx=1512207;function yl(i,t,e,n){const s=new bs(ud(i,t,e),{depth:6.5,steps:13,bevelEnabled:!1});s.rotateX(Math.PI/2),s.translate(0,3.5,0);const a=s.index?s.toNonIndexed():s,r=a.getAttribute("position"),o=new Float32Array(r.count*3),l=new Dt;for(let c=0;c<r.count;c+=3){const u=(r.getY(c)+r.getY(c+1)+r.getY(c+2))/3,h=n!==null&&[0,1,2].every(d=>Math.abs(r.getZ(c+d)-n)<.001);l.setHex(h?Vx:u<-.3?hd:u<.5?dd:fd);for(let d=0;d<3;d++)o.set([l.r,l.g,l.b],(c+d)*3)}return a.setAttribute("color",new Qe(o,3)),a}function El(i,t,e){const n=new bs(ud(i,t,e,.95),{depth:.15,bevelEnabled:!1});return n.rotateX(Math.PI/2),n.translate(0,3.55,0),Ls(n,7037527)}const Mo=[-.05,-.12,.15],Wx=["destructor","crucero","mercante"],Xx={destructor:Mo[0],crucero:Mo[1],mercante:Mo[2],acorazado:-.07,yamato:-.03,petrolero:.22,liberty:-.12,lcs:.08,cuatro:.22,kgv:-.19,renown:-.2,littorio:-.06,cavour:-.04};function qx(i){return typeof i=="number"?Wx[i]??"mercante":i}function Yx(i,t,e){const n=new hn,s=qx(e),a=i/2,r=t/2,o=cd(a,r),l=i*Xx[s],c=[],u=8094343,h=3159354,d=13223611,f=1381653,p=(A,P,I)=>{for(const U of[-1,1])c.push($(1.4,.9,5,U*I,P,A,d),$(.2,1.6,.2,U*(I-.3),P+.9,A+2,h),$(.2,1.6,.2,U*(I-.3),P+.9,A-2,h))},x=(A,P,I,U=h)=>c.push(Se(A,A*.88,P,0,3.4,I,U,10),Se(A*.9,A*.9,.7,0,3.4+P,I,f,10)),g=(A,P,I)=>c.push(Se(.25,.15,A,0,3.4,P,h),$(I,.18,.18,0,3.4+A*.8,P,h)),m=(A,P,I)=>c.push(Se(1,1,.9,A,P,I,u,8),le(.1,.1,2.2,A-.25,P+1.1,I+1,f,5),le(.1,.1,2.2,A+.25,P+1.1,I+1,f,5)),b=(A,P)=>{for(let I=A;I<P;I+=3){const U=js(o,I)*.93;if(U>.5)for(const Y of[-1,1])c.push($(.12,.9,.12,Y*U,3.95,I,u))}},w=(A,P,I)=>{const U=A<l&&l<P?[[A,l],[l,P]]:[[A,P]];for(const[Y,G]of U)G-Y>.3&&c.push(I((Y+G)/2,G-Y))},_=(A,P,I,U,Y,G,J,nt=h)=>{const At=new F(U-A,Y-P,G-I),Ot=new jn(J*.8,J,At.length(),6,1);Ot.applyQuaternion(new gi().setFromUnitVectors(new F(0,1,0),At.clone().normalize())),Ot.translate((A+U)/2,(P+Y)/2,(I+G)/2),c.push(Ls(Ot,nt))},T=(A,P,I,U,Y=Math.min(5,r*.72))=>{const G=3.4+P;P>0&&c.push(Se(Y*.48,Y*.48,P,0,3.4,A,u,12)),c.push($(Y,1.9,Y*1.1,0,G+.95,A,u),$(Y*.8,.5,Y*.7,0,G+2.1,A-U*.4,u));for(let J=0;J<I;J++)c.push(le(.26,.2,8,(J-(I-1)/2)*Y*.26,G+1.1,A+U*(Y*.55+4),f,6))},y=(A,P,I,U=!1,Y=1.25)=>{c.push(Se(Y,Y*.95,1.1,0,P,A,u,10));for(const G of U?[-.35,.35]:[0])c.push(le(.17,.14,3.4,G,P+1.3,A+I*(Y+1.2),f,5))},v=(A,P,I=8)=>c.push($(.25,.25,I,0,4.6+I*.21,A+P*I*.45,h,0,-P*.44)),E=14209732;if(s==="acorazado"){T(i*.33,0,3,1),T(i*.21,1.7,3,1),T(-i*.27,1.7,3,-1),T(-i*.37,0,3,-1),c.push($(t*.5,3.2,12,0,5,i*.09,u),$(t*.36,2.4,6,0,7.8,i*.1,u),$(t*.38,.8,1,0,8,i*.1+3.2,He),$(t*.4,2.6,9,0,4.7,-i*.14,u));const A=i*.1,P=-i*.14;_(0,9,A,0,19,A,.4),_(-2.2,3.4,A-3.5,0,17.5,A,.32),_(2.2,3.4,A-3.5,0,17.5,A,.32),c.push($(3.4,2.2,3.4,0,19.6,A,h),$(4.4,.3,4.4,0,18.4,A,h)),_(0,6,P,0,15,P,.35),_(-1.8,3.4,P+3,0,13.8,P,.28),_(1.8,3.4,P+3,0,13.8,P,.28),c.push($(2.6,1.6,2.6,0,15.3,P,h)),x(2.1,7,-i*.02);for(const I of[.15,.07,-.05])for(const U of[-1,1])c.push($(2.4,.3,.3,U*r*.95,4.4,i*I,f));p(-i*.07,5,r*.68),m(-r*.55,6.6,i*.05),m(r*.55,6.6,i*.05),b(i*.38,a*.85)}else if(s==="yamato"){const A=Math.min(6,r*.86);T(i*.3,0,3,1,A),T(i*.19,1.8,3,1,A),T(-i*.3,0,3,-1,A),T(i*.105,3.4,3,1,3),T(-i*.2,1.8,3,-1,3);const P=i*.04;c.push($(t*.56,3.6,12,0,5.2,P,u),$(t*.42,3.2,8,0,8.6,P+.5,u),$(t*.3,3.2,5,0,11.8,P+.8,u),$(t*.24,2.6,3.6,0,14.7,P+.8,u),$(t*.26,.7,1,0,14.9,P+2.6,He),$(t*.32,.6,1,0,9.4,P+4.5,He),$(t*.18,1.6,2.6,0,16.8,P+.6,h),$(t*.62,.7,1.1,0,18,P+.6,h));const I=-i*.065;_(0,3.4,I+1.2,0,13.4,I-2.2,2.3,h),_(0,13.2,I-2.1,0,14,I-2.4,1.9,f),_(0,3.4,-i*.135,0,15.5,-i*.15,.3),c.push($(4,.2,.2,0,13.5,-i*.148,h));for(const U of[-1,1]){for(const Y of[.05,-.02,-.09])c.push($(2.2,1.3,2.4,U*r*.66,4.05,i*Y,u),le(.12,.1,2.6,U*r*.66-.4,4.6,i*Y+2.2,f,5),le(.12,.1,2.6,U*r*.66+.4,4.6,i*Y+2.2,f,5));for(const Y of[.13,-.13,-.17])m(U*r*.62,3.4,i*Y);m(U*r*.45,7,P-2),m(U*r*.38,7,I-3)}for(const U of[-1,1])c.push($(.6,.4,9,U*r*.5,3.75,-i*.42,h,U*.25));p(-i*.1,5,r*.36),b(i*.37,a*.85)}else if(s==="kgv"){const A=Math.min(6,r*.86);T(i*.31,0,4,1,A),T(i*.2,1.8,2,1,A*.85),T(-i*.31,0,4,-1,A);const P=i*.08;c.push($(t*.56,3.4,11,0,5.1,P,u),$(t*.44,3,7,0,8.3,P+.5,u),$(t*.46,.7,1,0,9.2,P+4,He),$(t*.3,2.2,4,0,10.9,P+.5,u),$(t*.22,1.5,2.4,0,12.8,P+.3,h),$(t*.5,.6,1,0,13.7,P+.3,h)),x(1.9,7.5,-i*.01),x(1.9,7.5,-i*.11),c.push($(t*.5,2.6,7,0,4.7,-i*.06,u),$(t*.92,.35,1.2,0,6.2,-i*.06,h)),g(15,P-4,5),g(12,-i*.17,4);for(const I of[-1,1]){for(const U of[.13,.05,-.14,-.21])c.push($(2.4,1.4,2.6,I*r*.62,4.1+(Math.abs(U)<.1?1.2:0),i*U,u),le(.14,.11,3,I*r*.62-.4,4.8+(Math.abs(U)<.1?1.2:0),i*U+(U>0?2.4:-2.4),f,5),le(.14,.11,3,I*r*.62+.4,4.8+(Math.abs(U)<.1?1.2:0),i*U+(U>0?2.4:-2.4),f,5));m(I*r*.4,7.2,-i*.06),m(I*r*.35,6.9,P+6)}p(-i*.16,4.6,r*.4),b(i*.38,a*.85)}else if(s==="littorio"){const A=Math.min(6,r*.86);T(i*.3,0,3,1,A),T(i*.19,1.8,3,1,A),T(-i*.29,1.2,3,-1,A);const P=i*.075;c.push($(t*.56,3.4,13,0,5.1,P-1,u),Se(t*.2,t*.17,9,0,6.8,P,u,10),$(t*.4,.7,1,0,9.4,P+3.6,He),$(t*.3,1.8,3.2,0,15.8,P,u),$(t*.6,.6,1,0,17,P,h)),x(1.8,7,-i*.02),x(1.8,8,-i*.09),c.push($(t*.44,2.4,i*.12,0,4.6,-i*.055,u)),g(14,-i*.14,4);for(const I of[-1,1])for(const[U,Y]of[[.13,1],[-.17,-1]]){c.push($(2.8,1.4,3,I*r*.6,4.1,i*U,u));for(const G of[-.6,0,.6])c.push(le(.13,.1,3.2,I*r*.6+G,4.7,i*U+Y*2.8,f,5))}for(const I of[-1,1])m(I*r*.42,6.8,P-4),m(I*r*.4,6.8,-i*.12);c.push($(.7,.4,10,0,3.75,-i*.43,h)),p(-i*.05,5,r*.36),b(i*.37,a*.85)}else if(s==="cavour"){const A=Math.min(5.6,r*.82);T(i*.32,0,3,1,A),T(i*.21,1.7,2,1,A*.85),T(-i*.33,0,3,-1,A),T(-i*.22,1.7,2,-1,A*.85);const P=i*.1;c.push($(t*.5,3.2,10,0,5,P,u),Se(t*.16,t*.14,7,0,6.6,P,u,10),$(t*.38,.7,1,0,8.3,P+3.2,He),$(t*.28,1.6,3,0,13.6,P,u),$(t*.55,.5,.9,0,14.6,P,h)),x(1.9,6.5,i*0),x(1.9,6.5,-i*.09),c.push($(t*.42,2.2,i*.13,0,4.5,-i*.045,u)),g(12,-i*.14,4);for(const I of[-1,1])for(const U of[.07,-.03,-.12])c.push($(2.2,1.2,2.4,I*r*.62,4,i*U,u),le(.12,.1,2.6,I*r*.62-.35,4.5,i*U+2.2,f,5),le(.12,.1,2.6,I*r*.62+.35,4.5,i*U+2.2,f,5));for(const I of[-1,1])m(I*r*.4,6.4,-i*.045);p(-i*.16,4.6,r*.4),b(i*.38,a*.85)}else if(s==="renown"){const A=Math.min(5.4,r*.8);T(i*.32,0,2,1,A),T(i*.22,1.7,2,1,A),T(-i*.33,0,2,-1,A);const P=i*.11;c.push($(t*.5,3,9,0,4.9,P,u),$(t*.36,2.2,5,0,7.5,P+.5,u),$(t*.38,.7,1,0,7.9,P+3.1,He)),_(0,8.6,P,0,18.5,P,.4),_(-2,3.4,P-3.6,0,17,P,.3),_(2,3.4,P-3.6,0,17,P,.3),c.push($(3.2,2,3.2,0,19.2,P,h),$(4.2,.3,4.2,0,17.9,P,h)),x(2.2,7,0),x(2.2,7,-i*.1),c.push($(t*.42,2.4,i*.14,0,4.6,-i*.05,u)),_(0,3.4,-i*.2,0,15,-i*.21,.3),c.push($(4,.2,.2,0,13,-i*.21,h));for(const I of[-1,1]){for(const U of[.05,-.05,-.15])c.push($(1.8,1,2,I*r*.55,6.4,i*U,u),le(.12,.1,2.4,I*r*.55,6.9,i*U+2,f,5));for(const U of[.18,-.24])c.push($(2.4,.3,.3,I*r*.95,4.4,i*U,f));m(I*r*.45,6.4,-i*.13)}p(-i*.05,5.9,r*.62),b(i*.38,a*.85)}else if(s==="petrolero"){const A=i*.1,P=-i*.27,I=-i*.355;c.push($(t*.7,3.4,7,0,5.1,A,E),$(t*.5,2.4,4,0,8,A,E),$(t*.52,.8,1,0,8.3,A+2.1,He),$(t*.85,4.6,P- -i*.445,0,5.7,(P-i*.445)/2,E),$(t*.6,2.2,i*.08,0,9.1,I+1,E),Se(1.7,1.55,5,0,8,-i*.4,h,10),Se(1.45,1.45,.7,0,13,-i*.4,f,10));for(const[U,Y]of[[A+3.5,i*.4],[P,A-3.5]]){w(U,Y,(G,J)=>$(1.3,.25,J,0,6.6,G,h));for(const G of[-1.7,1.7,-3.1])w(U,Y,(J,nt)=>le(.24,.24,nt,G,3.75,J,5917242,6));for(let G=U+2;G<Y;G+=6)c.push($(.2,3,.2,0,5,G,h));for(let G=U+4;G<Y-1;G+=7)for(const J of[-1,1])js(o,G)>4&&c.push($(1.4,.4,1.4,J*3,3.6,G,h))}g(11,i*.3,5),y(i*.41,3.4,1),y(-i*.445,8,-1,!0,1.1),p(-i*.31,8.6,r*.78)}else if(s==="liberty"){c.push($(t*.78,3.6,i*.15,0,5.2,-i*.02,8752008),$(t*.6,2.6,i*.09,0,8.3,0,8752008),$(t*.62,.8,1,0,8.6,i*.045+.5,He),$(t*.9,.25,2.2,0,9.7,i*.03,h),Se(1.3,1.2,5,0,9.6,-i*.05,h,10),Se(1.15,1.15,.6,0,14.6,-i*.05,f,10));for(const P of[.37,.25,.13,-.2,-.33]){const I=Math.min(t*.55,js(o,i*P)*1.3);c.push($(I,1,i*.07,0,3.9,i*P,4143667),$(I*1.04,.3,.4,0,4.5,i*P,2894116))}for(const[P,I]of[[.31,[1,-1]],[.19,[1,-1]],[-.265,[1,-1]]]){c.push(Se(.32,.2,12,0,3.4,i*P,h),$(t*.5,.2,.2,0,13.4,i*P,h));for(const U of I)v(i*P,U,Math.min(8,i*.07))}y(i*.43,3.4,1),y(-i*.44,3.4,-1,!1,1.4),p(-i*.04,7.3,r*.7),m(-r*.6,7,i*.05),m(r*.6,7,i*.05),b(i*.4,a*.85)}else if(s==="lcs"){c.push($(t*.42,3,6,0,4.9,-i*.04,u),$(t*.34,1.8,3.6,0,7.3,-i*.03,u),$(t*.36,.6,1,0,7.5,-i*.03+1.9,He),Se(.2,.12,8,0,8.2,-i*.06,h),$(3,.15,.15,0,14.6,-i*.06,h)),y(i*.36,3.4,1),y(i*.22,3.8,1,!0,1.5),y(-i*.22,3.6,-1,!0,1.5),y(-i*.37,3.4,-1,!0,1.4);for(const A of[-1,1])c.push($(1.6,.5,2,A*r*.5,3.9,i*.13,h,0,-.4),$(.6,.9,.6,A*r*.7,3.9,-i*.3,f));m(-r*.55,3.4,-i*.13),m(r*.55,3.4,-i*.13)}else if(s==="cuatro"){c.push($(t*.42,3,6,0,4.9,i*.28,u),$(t*.34,2,3.5,0,7.4,i*.29,u),$(t*.36,.7,1,0,7.5,i*.29+1.8,He),$(t*.35,2,8,0,4.4,-i*.24,u));for(const A of[.17,.09,.01,-.07])x(1.05,6.8,i*A);g(13,i*.25,5),g(9,-i*.3,3),y(i*.36,3.4,1),y(-i*.24,5.4,-1),y(-i*.42,3.4,-1);for(const A of[-1,1])for(const P of[-.13,-.17]){c.push($(1.8,.5,1.2,A*r*.55,3.7,i*P,h));for(const I of[-.5,0,.5])c.push(le(.2,.2,5,A*r*.55+I,4.2,i*P,h,5))}p(i*.05,4.6,r*.66),b(i*.32,a*.85)}else if(s==="destructor"){c.push($(t*.5,4,7,0,5.4,i*.18,u),$(t*.35,2.4,4,0,8.4,i*.2,u),$(t*.38,.9,1.2,0,7.6,i*.2+2.6,He),$(t*.6,.25,3,0,9.7,i*.2,h)),x(1.3,6,i*.02),x(1.3,5.5,-i*.1),g(14,i*.12,6);for(const A of[.34,-.3,-.4])c.push(Se(1.6,1.4,1.6,0,3.4,i*A,u),le(.18,.18,4,0,4.4,i*A+(A>0?2.5:-2.5)*1,h));c.push(le(.45,.45,6,0,4.4,-i*.18,h,6),$(1.6,.6,1.4,0,4,-i*.18,u)),p(i*.08,5,r*.62),m(-r*.5,3.4,-i*.04),m(r*.5,3.4,-i*.04),b(i*.25,a*.85)}else if(s==="crucero"){c.push($(t*.55,5,14,0,5.9,i*.12,u),$(t*.4,4,7,0,10,i*.14,u),$(t*.42,1,1.4,0,11.2,i*.14+3.8,He),Se(1.4,1.4,1.2,0,14,i*.14,h,8),$(t*.45,3,10,0,4.9,-i*.2,u)),x(2,8,-i*.04),g(20,i*.1,9),g(13,-i*.25,6);for(const A of[.36,.27,-.33,-.42]){c.push($(4.2,1.8,5,0,4.3+(A===.27||A===-.33?1.6:0),i*A,u));const P=5.2+(A===.27||A===-.33?1.6:0),I=i*A+(A>0?5:-5);c.push(le(.22,.22,6,-.9,P,I,h),le(.22,.22,6,.9,P,I,h))}p(-i*.1,5.2,r*.66),p(i*.02,5.2,r*.66);for(const A of[.05,-.15])m(-r*.6,3.4,i*A),m(r*.6,3.4,i*A);b(i*.4,a*.85)}else c.push($(t*.85,6,12,0,6.4,-i*.3,14209732),$(t*.6,3,7,0,10.9,-i*.3,14209732),$(t*.62,.8,1,0,11.4,-i*.3+3.6,He),$(t*.7,1.2,9,0,4,i*.05,4143667),$(t*.7,1.2,9,0,4,i*.28,4143667),$(t*.72,.3,.5,0,4.7,i*.05,2894116),$(t*.72,.3,.5,0,4.7,i*.28,2894116),Se(.3,.2,13,0,3.4,i*.17,h),$(.3,.3,10,0,14,i*.17+3,h,0,-.5),$(.3,.3,9,0,12,i*.17-3,h,0,.55),$(t*.55,.3,.3,0,13.6,i*.17,h)),c.push(Se(1.6,1.5,6,0,12.4,-i*.36,8007202),Se(1.45,1.45,.7,0,18.4,-i*.36,f,10)),p(-i*.24,9.9,r*.72),g(9,-i*.44,4),b(i*.35,a*.85);const N=[yl(o,l,a,l),El(o,l,a)],C=[yl(o,-a,l,l),El(o,-a,l)],D=new F;for(const A of c)A.computeBoundingBox(),A.boundingBox.getCenter(D),(D.z>=l?N:C).push(A);const B=new hi({vertexColors:!0,roughness:.8,metalness:.15}),W=A=>{const P=new hn;P.position.z=l;const I=new we(Zn(A),B);return I.position.z=-l,I.castShadow=!0,I.receiveShadow=!0,P.add(I),n.add(P),P};return n.userData={proa:W(N),popa:W(C),corte:l},n}function $x(){const i=new hn,t=new hn,e=new hn,n=new hi({vertexColors:!0,roughness:.75,metalness:.3});return i.add(new we(Zn([Se(4.2,3.8,1.4,0,-1.4,0,6119506,12),Se(4.6,4.6,.6,0,-.1,0,4869184,12)]),n)),t.add(new we(Zn([$(3.6,2,3,0,1,0,5922888),$(.3,1.6,2.6,-1.9,1.6,0,5067325),$(.3,1.6,2.6,1.9,1.6,0,5067325)]),n)),e.add(new we(Zn([le(.22,.16,7,-.6,0,3.4,2236962),le(.22,.16,7,.6,0,3.4,2236962),$(1.8,1,1.4,0,0,0,5067325)]),n)),e.position.y=2,t.add(e),i.add(t),{raiz:i,torre:t,canones:e}}const mn=[[0,30],[9,33],[17,38],[24,45],[29,53],[32.5,62],[34,72],[34.5,90],[34.5,340]];function Jx(i){if(i<mn[0][1])return 0;for(let t=1;t<mn.length;t++){const[e,n]=mn[t-1],[s,a]=mn[t];if(i<=a)return e+(s-e)*(i-n)/(a-n)}return mn[mn.length-1][0]}function Zx(){const i=h=>{const d=new oc;d.moveTo(0,mn[0][1]);for(const[f,p]of mn.slice(1))d.lineTo(f*h,p);for(const[f,p]of mn.slice().reverse())f>0&&d.lineTo(-f*h,p);return d.closePath(),d},t=new bs(i(1),{depth:6.5,bevelEnabled:!1});t.rotateX(Math.PI/2),t.translate(0,2.5,0);const e=t.toNonIndexed(),n=e.getAttribute("position"),s=new Float32Array(n.count*3),a=new Dt;for(let h=0;h<n.count;h+=3){const d=(n.getY(h)+n.getY(h+1)+n.getY(h+2))/3;a.setHex(d>2.4?6053725:d<-.3?hd:d<.4?dd:fd);for(let f=0;f<3;f++)s.set([a.r,a.g,a.b],(h+f)*3)}e.setAttribute("color",new Qe(s,3));const r=new bs(i(.93),{depth:.1,bevelEnabled:!1});r.rotateX(Math.PI/2),r.translate(0,2.6,0);const o=[e,Ls(r,8088146)];for(let h=-30;h<=30;h+=3){const d=(mn.find(([f])=>f*.93>Math.abs(h)+.5)?.[1]??90)+1;o.push($(.12,.04,256-d,h,2.62,(d+256)/2,5129013))}for(const h of[-1,1])o.push($(20,1.6,.5,h*9.5,3.4,52.5,5593434,h*.32));for(const h of[-1,1]){o.push(Se(1.3,1.1,1.2,h*3.2,2.6,44,4013886,10),$(.5,.25,12,h*2.2,2.7,37.5,2763304,h*.12));for(const d of[58,100,140])o.push(Se(.45,.45,.9,h*30,2.6,d,3355955,8),Se(.45,.45,.9,h*30,2.6,d+1.6,3355955,8))}for(const[h,d]of[[-31,70],[31,70],[-8,82],[8,82],[-22,86],[22,86]])o.push($(2.4,1.3,1.6,h,3.3,d,4936259),$(2.5,.12,1.7,h,4,d,3883317));for(const h of[-1,1])for(let d=1;d<mn.length;d++){const[f,p]=mn[d-1],[x,g]=mn[d],m=Math.hypot(x-f,g-p),b=Math.atan2(h*(x-f),g-p),w=h*(f+x)/2*.985,_=(p+g)/2;for(const y of[3.4,4.2])o.push($(.08,.08,m,w,y,_,2829355,b));const T=Math.max(1,Math.round(m/3));for(let y=0;y<=T;y++){const v=y/T;o.push($(.1,1.7,.1,h*(f+(x-f)*v)*.985,3.4,p+(g-p)*v,2829355))}}const l=new hi({vertexColors:!0,roughness:.85,metalness:.15}),c=new hn,u=new we(Zn(o),l);return u.castShadow=!0,u.receiveShadow=!0,c.add(u),c}function Kx(i,t){return Jx(t-5)>=Math.abs(i)+5.5}function jx(){const i=cd(13,4.6),t=new we(Zn([yl(i,-13,13,null),El(i,-13,13)]),new hi({vertexColors:!0,roughness:.8,metalness:.2}));t.castShadow=!0,t.receiveShadow=!0;const e=new hn;return e.add(t),t.position.y=-1,t.rotation.y=Math.PI,e}const Qx={bombardero:{centros:[-11,-5.5,5.5,11].map(i=>[i,-.3,7.3]),r:2},caza:{centros:[[0,0,4.45]],r:1.75},picado:{centros:[[0,0,4.85]],r:1.85}};function tM(i){const{centros:t,r:e}=Qx[i],n=t.map(([s,a,r])=>{const o=new ic(e,20);o.translate(s,a,r);const l=o.getAttribute("position"),c=new Float32Array(l.count*2);for(let u=0;u<l.count;u++)c[u*2]=(l.getX(u)-s)/e,c[u*2+1]=(l.getY(u)-a)/e;return o.setAttribute("dc",new Qe(c,2)),o.deleteAttribute("normal"),o.deleteAttribute("uv"),o});return ld(n,!1)}function eM(){return new Ue({uniforms:{uT:{value:0}},vertexShader:`
      attribute vec2 dc; varying vec2 vC; varying float vF;
      void main(){ vC = dc; vF = float(gl_InstanceID)*1.7;
        gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }`,fragmentShader:`
      uniform float uT; varying vec2 vC; varying float vF;
      void main(){
        float r = length(vC), a = atan(vC.y, vC.x);
        float palas = pow(.5 + .5*cos(3.*a - uT*7. - vF), 10.);
        float al = (.10 + .30*palas*smoothstep(.15, .5, r)) * smoothstep(1., .9, r) + .5*smoothstep(.18, .1, r);
        gl_FragColor = vec4(vec3(.09 + .35*smoothstep(.85, 1., r)), al);
      }`,transparent:!0,depthWrite:!1,side:Sn})}const nM=15,pd=i=>Math.min(1,Math.max(0,i)),Wn=(i,t,e)=>{const n=pd((e-i)/(t-i));return n*n*(3-2*n)};function Wu(i,t){const e=pd((i-1)/13),n=Wn(0,5,i)*(1-.5*Wn(9,14,i));return{y:-2*Wn(0,1.2,i)-46*e*e,rz:(t%2?.16:-.13)*Wn(0,6,i),rx:.04*Wn(0,8,i),proa:(.08+.52*n)*Wn(0,.8,i),popa:(.06+.38*n)*Wn(0,.8,i),giro:(t%2?.2:-.2)*Wn(.3,6,i),grieta:n*(1-Wn(9,13,i))}}function iM(i,t,e){const n=t-e;return i.y+Math.abs(n)*Math.sin(n>0?i.proa:i.popa)-n*Math.sin(i.rx)}const sM=10,aM=900;function rM(i,t,e){let n=-1,s=0;for(const a of i){if(a.estado!=="cae"||a.p.y<sM)continue;if(a.id===t)return t;const r=Math.hypot(a.p.x-e.x,a.p.y-e.y,a.p.z-e.z);if(r>aM)continue;const o=(a.tipo==="bombardero"?1.6:1)*Math.min(1,a.p.y/220)/(1+r/350);o>s&&(s=o,n=a.id)}return n}function oM(i,t,e,n=40){const s={x:t.x+(e.x-t.x)*.5,y:Math.min(t.y+25,t.y+(e.y-t.y)*.5),z:t.z},a=Math.max(-n,Math.min(n,(e.x-i.x)*.3));return{pos:{x:i.x+a,y:i.y,z:i.z},mira:s}}const So=(i,t)=>1-Math.exp(-Math.max(0,i)*t),md={azimut0:1.05,azimut1:.95,dist0:2.6,dist1:2.2,alto:60,miraX:-40,miraY:100,miraZ:40,segundos:13};function Al(i,t,e=md){const n=Math.min(1,Math.max(0,t/e.segundos)),s=n*n*(3-2*n),a=e.azimut0+(e.azimut1-e.azimut0)*s,r=i.largo*(e.dist0+(e.dist1-e.dist0)*s),o=Math.sin(i.rumbo)*Math.cos(a)+Math.cos(i.rumbo)*Math.sin(a),l=Math.cos(i.rumbo)*Math.cos(a)-Math.sin(i.rumbo)*Math.sin(a);return{pos:{x:i.x+o*r,y:e.alto,z:i.z+l*r},mira:{x:i.x+e.miraX,y:e.miraY,z:i.z-e.miraZ}}}const lM={desde:4,hasta:7};function gd(i,t=lM){const e=Math.min(1,Math.max(0,(i-t.desde)/(t.hasta-t.desde)));return e*e*(3-2*e)}function Xu(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createImageData(128,128);let s=7;const a=()=>(s=s*16807%2147483647,s/2147483647),r=16,o=Array.from({length:r*r},a),l=(h,d)=>{const f=Math.floor(h),p=Math.floor(d),x=h-f,g=d-p,m=x*x*(3-2*x),b=g*g*(3-2*g),w=(_,T)=>o[(_%r+r)%r+(T%r+r)%r*r];return(w(f,p)*(1-m)+w(f+1,p)*m)*(1-b)+(w(f,p+1)*(1-m)+w(f+1,p+1)*m)*b},c=(h,d)=>{let f=0,p=.5,x=1;for(let g=0;g<4;g++)f+=p*l(h*x,d*x),x*=2.03,p*=.5;return f};for(let h=0;h<128;h++)for(let d=0;d<128;d++){const f=d/128-.5,p=h/128-.5,x=Math.hypot(f,p)*2,g=c(d/128*5+3,h/128*5+7),m=Math.max(0,Math.min(1,(1-x*(.75+.6*g))*2.2-.25))*(.6+.6*c(d/128*9,h/128*9)),b=(h*128+d)*4;n.data[b]=n.data[b+1]=n.data[b+2]=255,n.data[b+3]=Math.min(255,m*255)}e.putImageData(n,0,0);const u=new ec(t);return u.colorSpace=Nn,u}function cM(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.08,"rgba(255,252,235,1)"),n.addColorStop(.18,"rgba(255,225,160,0.75)"),n.addColorStop(.45,"rgba(255,170,80,0.22)"),n.addColorStop(1,"rgba(255,140,60,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new ec(t);return s.colorSpace=pn,s}function uM(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createImageData(128,128);for(let a=0;a<128;a++)for(let r=0;r<128;r++){const o=Math.hypot(r/128-.5,a/128-.5)*2,l=Math.exp(-Math.pow((o-.82)/.09,2))+.12*Math.max(0,1-o),c=(a*128+r)*4;n.data[c]=n.data[c+1]=n.data[c+2]=255,n.data[c+3]=Math.min(255,l*255)}e.putImageData(n,0,0);const s=new ec(t);return s.colorSpace=Nn,s}class Ja{constructor(t,e,n){this.max=t;const s=this.geo=new Lm;s.setAttribute("position",new xe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.dat=new Float32Array(t*2),this.col=new Float32Array(t*4),this.vida=new Float32Array(t),this.dur=new Float32Array(t),this.crec=new Float32Array(t),this.grav=new Float32Array(t),this.roce=new Float32Array(t),this.a0=new Float32Array(t),this.aP=new Js(this.p,3),this.aD=new Js(this.dat,2),this.aC=new Js(this.col,4);for(const r of[this.aP,this.aD,this.aC])r.setUsage(Di);s.setAttribute("iP",this.aP),s.setAttribute("iD",this.aD),s.setAttribute("iC",this.aC);const a=new Ue({uniforms:{uTex:{value:n},uK:{value:1},uCerca:{value:0}},vertexShader:`
        attribute vec3 iP; attribute vec2 iD; attribute vec4 iC; varying vec2 vUv; varying vec4 vC; varying float vZ;
        void main(){
          vZ = -(viewMatrix*vec4(iP, 1.)).z;
          vec3 cx = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), cy = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          float c = cos(iD.y), s = sin(iD.y); vec2 q = vec2(c*position.x - s*position.y, s*position.x + c*position.y);
          vUv = position.xy*.5 + .5; vC = iC;
          gl_Position = projectionMatrix*viewMatrix*vec4(iP + (cx*q.x + cy*q.y)*iD.x, 1.);
        }`,fragmentShader:`
        uniform sampler2D uTex; uniform float uK; uniform float uCerca; varying vec2 vUv; varying vec4 vC; varying float vZ;
        void main(){ float a = texture2D(uTex, vUv).a*vC.a*(uCerca > 0. ? smoothstep(uCerca*.35, uCerca, vZ) : 1.); if(a < .004) discard; gl_FragColor = vec4(vC.rgb*uK, a); }`,transparent:!0,depthWrite:!1,blending:e?Ni:ps});a.toneMapped=!e,this.malla=new we(s,a),this.malla.frustumCulled=!1,this.malla.renderOrder=e?3:2}malla;n=0;rnd=Math.random;p;v;dat;col;vida;dur;crec;grav;roce;a0;aP;aD;aC;geo;get cerca(){return this.malla.material.uniforms.uCerca.value}set cerca(t){this.malla.material.uniforms.uCerca.value=Math.max(0,t)}emite(t){if(this.n>=this.max)return;const e=this.n++;this.p[e*3]=t.x,this.p[e*3+1]=t.y,this.p[e*3+2]=t.z,this.v[e*3]=t.vx??0,this.v[e*3+1]=t.vy??0,this.v[e*3+2]=t.vz??0,this.dat[e*2]=t.tam,this.dat[e*2+1]=t.rot??this.rnd()*6.28,this.col[e*4]=t.r,this.col[e*4+1]=t.g,this.col[e*4+2]=t.b,this.col[e*4+3]=t.a??1,this.vida[e]=0,this.dur[e]=t.dur,this.crec[e]=t.crece??0,this.grav[e]=t.grav??0,this.roce[e]=t.roce??0,this.a0[e]=t.a??1}actualiza(t){let e=0;for(;e<this.n;){if(this.vida[e]+=t,this.vida[e]>=this.dur[e]){this.mata(e);continue}const n=1-this.roce[e]*t;this.v[e*3]*=n,this.v[e*3+1]=this.v[e*3+1]*n-this.grav[e]*t,this.v[e*3+2]*=n,this.p[e*3]+=this.v[e*3]*t,this.p[e*3+1]+=this.v[e*3+1]*t,this.p[e*3+2]+=this.v[e*3+2]*t,this.dat[e*2]+=this.crec[e]*t,this.dat[e*2+1]+=t*.3;const s=this.vida[e]/this.dur[e];this.col[e*4+3]=this.a0[e]*(s<.08?s/.08:1-(s-.08)/.92),e++}this.geo.instanceCount=this.n,this.aP.needsUpdate=this.aD.needsUpdate=this.aC.needsUpdate=!0}mata(t){const e=--this.n;if(t!==e){for(let n=0;n<3;n++)this.p[t*3+n]=this.p[e*3+n],this.v[t*3+n]=this.v[e*3+n];for(let n=0;n<2;n++)this.dat[t*2+n]=this.dat[e*2+n];for(let n=0;n<4;n++)this.col[t*4+n]=this.col[e*4+n];this.vida[t]=this.vida[e],this.dur[t]=this.dur[e],this.crec[t]=this.crec[e],this.grav[t]=this.grav[e],this.roce[t]=this.roce[e],this.a0[t]=this.a0[e]}}vacia(){this.n=0,this.geo.instanceCount=0}}const hs={largo:26,boca:7,desde:.01,grueso:.5,crece:1.1,halo:2.6};function hM(i,t=820){return{largo:Math.max(0,Math.min(hs.largo,i*t-hs.boca)),grueso:hs.grueso+i*hs.crece}}class dM{malla;halo;o=new Ne;mira=new F;constructor(t=900){const e=o=>new jn(.55*o,.12*o,1,6).rotateX(Math.PI/2),n=e(1),s=new xs({color:new Dt(3.2,1.9,.8),transparent:!0,opacity:.95,blending:Ni,depthWrite:!1});s.toneMapped=!1,this.malla=new ls(n,s,t),this.malla.instanceMatrix.setUsage(Di),this.malla.frustumCulled=!1,this.malla.renderOrder=4;const a=e(hs.halo),r=new xs({color:new Dt(1,.42,.08),transparent:!0,opacity:.4,depthWrite:!1});r.toneMapped=!1,this.halo=new ls(a,r,t),this.halo.instanceMatrix=this.malla.instanceMatrix,this.halo.frustumCulled=!1,this.halo.renderOrder=3}pon(t,e,n=0){let s=0;const a=this.malla.instanceMatrix.count,r=(o,l,c,u)=>{s>=a||c<=0||(this.o.position.set(o.x+l.x*n,o.y+l.y*n,o.z+l.z*n),this.mira.set(o.x+l.x*(1+n),o.y+l.y*(1+n),o.z+l.z*(1+n)),this.o.lookAt(this.mira),this.o.translateZ(-c/2),this.o.scale.set(u,u,c),this.o.updateMatrix(),this.malla.setMatrixAt(s++,this.o.matrix))};for(const o of t)if(o.t+n>hs.desde){const l=hM(o.t+n);r(o.p,o.v,l.largo,l.grueso)}for(const o of e)r(o.p,o.v,6,1.6);this.malla.count=this.halo.count=s,this.malla.instanceMatrix.needsUpdate=!0}}class fM{constructor(t=160,e=18,n=new Dt(1,1,1)){this.max=t,this.puntos=e;const s=t*(e+1)*2;this.pos=new Float32Array(s*3),this.alfa=new Float32Array(s);const a=[];for(let l=0;l<t;l++)for(let c=0;c<e;c++){const u=(l*(e+1)+c)*2;a.push(u,u+1,u+2,u+1,u+3,u+2)}const r=this.geo=new Xe;this.aPos=new Qe(this.pos,3).setUsage(Di),this.aAlfa=new Qe(this.alfa,1).setUsage(Di),r.setAttribute("position",this.aPos),r.setAttribute("alfa",this.aAlfa),r.setIndex(a),r.setDrawRange(0,0);const o=new Ue({uniforms:{uC:{value:n}},vertexShader:"attribute float alfa; varying float vA; void main(){ vA = alfa; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 uC; varying float vA; void main(){ if (vA < .003) discard; gl_FragColor = vec4(uC, vA); }",transparent:!0,depthWrite:!1,side:Sn});this.malla=new we(r,o),this.malla.frustumCulled=!1,this.malla.renderOrder=1}malla;tiras=new Map;pos;alfa;geo;aPos;aAlfa;a=new F;b=new F;d=new F;s=new F;c=new F;muestra(t,e,n,s){let a=this.tiras.get(t);if(!a){if(this.tiras.size>=this.max)return;a={p:new Float32Array(this.puntos*3),n:0,usado:!0},this.tiras.set(t,a)}a.usado=!0,a.p.copyWithin(3,0,(this.puntos-1)*3),a.p[0]=e,a.p[1]=n,a.p[2]=s,a.n=Math.min(this.puntos,a.n+1)}poda(){for(const[t,e]of this.tiras){if(e.usado){e.usado=!1;continue}e.p.copyWithin(3,0,(this.puntos-1)*3),e.n--,e.n<2&&this.tiras.delete(t)}}vacia(){this.tiras.clear(),this.geo.setDrawRange(0,0)}pinta(t,e,n,s){let a=0;const r=this.puntos+1;for(const[o,l]of this.tiras){if(l.n<2)continue;const c=s(o),u=a*r*2;for(let h=0;h<r;h++){const d=Math.min(h===0?0:h-1,l.n-1);h===0&&c?this.a.set(c.x,c.y,c.z):this.a.set(l.p[d*3],l.p[d*3+1],l.p[d*3+2]);const f=Math.min(h,l.n-1);this.b.set(l.p[f*3],l.p[f*3+1],l.p[f*3+2]),this.d.subVectors(this.a,this.b),this.d.lengthSq()<1e-6&&this.d.set(0,0,1),this.c.subVectors(t,this.a),this.s.crossVectors(this.d,this.c).normalize();const p=h/this.puntos,x=e*(.4+1.6*p),g=h>l.n?0:1,m=n*g*(h===0?0:Math.min(1,h/2))*(1-p)*(1-p),b=u+h*2;this.pos[b*3]=this.a.x+this.s.x*x,this.pos[b*3+1]=this.a.y+this.s.y*x,this.pos[b*3+2]=this.a.z+this.s.z*x,this.pos[b*3+3]=this.a.x-this.s.x*x,this.pos[b*3+4]=this.a.y-this.s.y*x,this.pos[b*3+5]=this.a.z-this.s.z*x,this.alfa[b]=this.alfa[b+1]=m}if(++a>=this.max)break}return this.geo.setDrawRange(0,a*this.puntos*6),this.aPos.needsUpdate=!0,this.aAlfa.needsUpdate=!0,a}}const pM=24,mM=.35;class qu{constructor(t,e=Math.random){this.max=t,this.rnd=e}lista=[];lanza(t){let e=0;for(let n=0;n<t.n&&this.lista.length<this.max;n++,e++){const s=()=>this.rnd()-.5;let a=s(),r=s(),o=s();const l=Math.hypot(a,r,o)||1;a/=l,r/=l,o/=l,t.arriba&&(r=Math.abs(r)*.8+.4);const c=t.fuerza*(.45+.55*this.rnd());let u=s(),h=s(),d=s();const f=Math.hypot(u,h,d)||1;u/=f,h/=f,d/=f;const p=t.tam*(.5+this.rnd());this.lista.push({x:t.x,y:t.y,z:t.z,vx:(t.vx??0)*.6+a*c,vy:(t.vy??0)*.6+r*c,vz:(t.vz??0)*.6+o*c,ex:u,ey:h,ez:d,ang:this.rnd()*6.28,giro:(4+this.rnd()*10)*(this.rnd()<.5?-1:1),sx:p,sy:p*.18,sz:p*(.35+.4*this.rnd()),vida:0,dur:2.2+this.rnd()*2.2,arde:this.rnd()<t.ardiendo?.8+this.rnd()*1.6:0})}return e}paso(t,e){const n=Math.max(0,1-mM*t);let s=0;for(let a=0;a<this.lista.length;a++){const r=this.lista[a];if(r.vida+=t,r.vx*=n,r.vz*=n,r.vy=r.vy*n-pM*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.ang+=r.giro*t,r.y<=.3){e?.(r);continue}r.vida>=r.dur||(this.lista[s++]=r)}this.lista.length=s}static ardiendo(t){return t.vida<t.arde}vacia(){this.lista.length=0}}const bo={bombardero:7,caza:4,picado:5,impacto:9,hundido:16},gM=[{x:-118,y:4,z:-150},{x:118,y:4,z:-150},{x:-230,y:2,z:-330},{x:260,y:2,z:-330},{x:-420,y:2,z:-600}],yr=3200,vM=.03,Yu=.85,$u=.3;function _M(i,t){return{x:Math.sin(i)*Math.cos(t),y:Math.sin(t),z:-Math.cos(i)*Math.cos(t)}}function Za(i,t){const e=t.x-i.x,n=t.y-i.y,s=t.z-i.z,a=Math.hypot(e,s);return{az:Math.atan2(e,-s),el:Math.atan2(n,a),d:Math.hypot(a,n)}}const Tl=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ka=(i,t,e)=>{const n=Tl(t-i);return i+Math.max(-e,Math.min(e,n))},xM=i=>i.estado==="vuela"||i.estado==="picando";class MM{hazes;constructor(t=gM){this.hazes=t.map((e,n)=>({...e,az:0,el:.8,objetivo:-1,atrapado:-1,fase:n*1.7,espera:0})),this.reinicia(1)}reinicia(t){this.hazes.forEach((e,n)=>{const s=(t*2654435761+n*40503>>>0)/4294967296;e.fase=n*1.7+s*6.28,e.az=-e.x/600+Math.sin(e.fase)*.5,e.el=.75+Math.sin(e.fase*1.3)*.2,e.objetivo=-1,e.atrapado=-1,e.espera=s*1.5})}paso(t,e){const n=new Map;for(const a of t)xM(a)&&n.set(a.id,a);const s=new Set;for(const a of this.hazes){const r=n.get(a.objetivo);a.objetivo>=0&&(!r||Za(a,r.p).d>yr)?(a.objetivo=-1,a.espera=1.2):r&&s.add(a.objetivo)}for(const a of this.hazes){a.espera=Math.max(0,a.espera-Ft),a.objetivo<0&&a.espera===0&&(a.objetivo=this.elige(a,n,s));const r=n.get(a.objetivo);if(r){const o=Za(a,r.p);a.az=Ka(a.az,o.az,Yu*Ft),a.el=Ka(a.el,Math.max(.12,o.el),Yu*Ft)}else{const o=-a.x/600+Math.sin(e*.21+a.fase)*.55,l=.78+Math.sin(e*.17+a.fase*1.3)*.22;a.az=Ka(a.az,o,$u*Ft),a.el=Ka(a.el,l,$u*Ft)}if(a.atrapado=-1,r){const o=Za(a,r.p),l=14/Math.max(o.d,1);Math.hypot(Tl(o.az-a.az)*Math.cos(o.el),o.el-a.el)<vM+l&&(a.atrapado=r.id)}}}elige(t,e,n){let s=-1,a=1/0;for(const r of e.values()){if(n.has(r.id))continue;const o=Za(t,r.p);if(o.d>yr||o.el<.1)continue;const l=Math.hypot(Tl(o.az-t.az),o.el-t.el)*(r.tipo==="bombardero"?.6:1);l<a&&(a=l,s=r.id)}return s>=0&&n.add(s),s}}class SM{grupo=new hn;conos=[];q=new gi;arriba=new F(0,1,0);d=new F;constructor(t,e=new Dt(.75,.85,1)){const n=new jn(38,1.4,1,20,1,!0);n.translate(0,.5,0);const s=new Ue({uniforms:{uC:{value:e}},vertexShader:`varying float vV; varying vec3 vN, vVista;
        void main(){ vV = position.y; vec4 mv = modelViewMatrix*vec4(position, 1.); vN = normalize(normalMatrix*normal); vVista = normalize(-mv.xyz);
          gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform vec3 uC; varying float vV; varying vec3 vN, vVista;
        void main(){ float borde = pow(abs(dot(normalize(vN), normalize(vVista))), 2.2);
          float largo = pow(1. - vV, 1.6)*(.35 + .65*smoothstep(0., .02, vV)) + .9*exp(-vV*60.);
          gl_FragColor = vec4(uC*borde*largo*.3, 1.); }`,transparent:!0,depthWrite:!1,blending:Ni,side:Sn});s.toneMapped=!1;const a=new xs({color:new Dt(4,4.4,5)});a.toneMapped=!1;const r=new Lr(2.2,10,6);for(let o=0;o<t;o++){const l=new we(n,s);l.frustumCulled=!1,l.renderOrder=4,this.conos.push(l),this.grupo.add(l),l.add(new we(r,a))}}pon(t){t.forEach((e,n)=>{const s=this.conos[n];if(!s)return;const a=_M(e.az,e.el);this.q.setFromUnitVectors(this.arriba,this.d.set(a.x,a.y,a.z)),s.position.set(e.x,e.y,e.z),s.quaternion.copy(this.q),s.scale.set(1,yr,1),s.children[0].scale.set(1,1/yr,1)})}}const ri={base:-2.5,eje:2,lado:.6,boca:6.9},bM=.075,yo={m:.7,vuelta:.09};function yM(i,t){return{giro:Math.atan2(t.x-i.x,t.z-i.z),elev:Math.atan2(t.y-i.y,Math.hypot(t.x-i.x,t.z-i.z))}}function EM(i,t,e){const{giro:n,elev:s}=yM(i,t),a=Math.cos(s),r=Math.sin(s),o=Math.cos(n),l=Math.sin(n),c={x:l*a,y:r,z:o*a},u=o*e*ri.lado,h=-l*e*ri.lado,d=i.y+ri.base+ri.eje;return{p:{x:i.x+u+c.x*ri.boca,y:d+c.y*ri.boca,z:i.z+h+c.z*ri.boca},d:c}}function AM(i){if(i<0||i>=yo.vuelta)return 0;const t=i/yo.vuelta;return yo.m*(1-t)*(1-t)}function TM(i){const t=ri.boca-1;return{x:i.p.x-i.d.x*t,y:i.p.y-i.d.y*t,z:i.p.z-i.d.z*t}}function wM(i,t,e=1){const{p:n,d:s}=i,a=[],r=[],o=bM*(.85+.3*t);a.push({x:n.x,y:n.y,z:n.z,tam:2.4*e,dur:o,r:4,g:3.2,b:1.8});for(let f=1;f<=3;f++){const p=1.5*f*e;a.push({x:n.x+s.x*p,y:n.y+s.y*p,z:n.z+s.z*p,tam:(2.3-.42*f)*e,dur:o*(1-.15*f),r:3.4,g:1.7-.25*f,b:.45,a:.9})}r.push({x:n.x+s.x*2*e,y:n.y+s.y*2*e,z:n.z+s.z*2*e,vx:s.x*18,vy:s.y*18+2,vz:s.z*18,tam:1.2*e,crece:3.5,dur:.9+.4*t,r:.72,g:.7,b:.66,a:.22,roce:3.5});const l=-s.z,c=s.x,u=Math.hypot(l,c)||1,h=t<.5?-1:1,d=TM(i);return a.push({x:d.x,y:d.y,z:d.z,vx:h*l/u*(3+2*t)-s.x*2,vy:4+2*t,vz:h*c/u*(3+2*t)-s.z*2,tam:.22*e,dur:.55,r:1.3,g:.9,b:.35,a:.9,grav:9.8}),{luz:a,gas:r}}const vd=4,_d=560,RM=140,Ju=3,Ai=(_d-RM)/vd;function CM(i,t){const e=[];for(let n=0;n<t;n++){const s=((i+n*Ai/Math.max(1,t)+n*7.3)%Ai+Ai)%Ai,a=Math.floor((i+n*Ai/Math.max(1,t)+n*7.3)/Ai),r=Math.min(1,s/Ju,(Ai-s)/Ju),o=(a*37+n*53)%90-45;e.push({x:30+n*32+o*.5,y:_d-s*vd,z:-380-n*90,brillo:Math.max(0,r)})}return e}const Zu=1.45,Ku=.4,PM={bombardero:15.6,caza:5.3,picado:6.8},xd={alta:{dpr:2,sombra:2048,bloom:!0,humo:5e3,luz:4e3,estelas:18,restos:160},media:{dpr:1.5,sombra:1024,bloom:!0,humo:3500,luz:2500,estelas:16,restos:110},baja:{dpr:1,sombra:0,bloom:!1,humo:2e3,luz:1500,estelas:11,restos:60}},Md=[{nombre:"dusk",cenit:1450301,horizonte:15303754,sol:16752736,luz:2.2,mar:1780275,elev:.09,azim:-.5,exp:1,nubes:12614238},{nombre:"dawn",cenit:3099250,horizonte:16171146,sol:16765088,luz:2.4,mar:2044993,elev:.14,azim:.6,exp:1.05,nubes:14726298},{nombre:"storm",cenit:2897216,horizonte:9279130,sol:14673642,luz:1.6,mar:1911344,elev:.5,azim:2.6,exp:1.1,nubes:7305084},{nombre:"noon",cenit:3894952,horizonte:12572390,sol:16774112,luz:2.8,mar:1917526,elev:.75,azim:2.8,exp:.95,nubes:15790836},{nombre:"night",cenit:66314,horizonte:923174,sol:11058406,luz:.7,mar:264207,elev:.38,azim:.75,exp:1.2,nubes:2305085,hemi:.3,estrellas:1,reflectores:!0,humo:.24}],Eo=4;function ca(i){return Number.isInteger(i)&&i>=0&&i<Md.length?i:(Math.trunc(i)%Eo+Eo)%Eo}const LM=3.5;class DM{constructor(t,e,n){this.calidad=e;const s=xd[e];this.paleta=Md[ca(n)];const a=od();this.renderer=new Rx({antialias:!s.bloom,powerPreference:"high-performance",preserveDrawingBuffer:a.get("foto")==="1"}),this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,s.dpr)),this.renderer.setSize(innerWidth,innerHeight),this.renderer.toneMapping=Cr,this.renderer.toneMappingExposure=this.paleta.exp,this.renderer.shadowMap.enabled=s.sombra>0,this.renderer.shadowMap.type=uh,t.appendChild(this.renderer.domElement),this.cam=new xn(62,innerWidth/innerHeight,1,12e3);const r=this.paleta,o=new F(Math.sin(r.azim)*Math.cos(r.elev),Math.sin(r.elev),-Math.cos(r.azim)*Math.cos(r.elev)).normalize();this.escena.fog=new Ql(r.horizonte,1500,7e3),this.escena.add(this.cielo(o)),this.escena.add(new wm(new Dt(r.cenit).lerp(new Dt(r.horizonte),.5),5919562,1.4*(r.hemi??1)));const l=new Pm(r.sol,r.luz);if(l.position.copy(o).multiplyScalar(600),l.target.position.set(0,0,0),s.sombra){l.castShadow=!0,l.shadow.mapSize.set(s.sombra,s.sombra);const g=l.shadow.camera;g.left=-160,g.right=160,g.top=160,g.bottom=-160,g.near=10,g.far=1400,l.shadow.bias=-6e-4}this.escena.add(l,l.target),this.mar=this.marMaterial(o),this.mar.uniforms.uEst.value=this.brillos;const c=new we(new fa(16e3,16e3),this.mar);c.rotation.x=-Math.PI/2,c.receiveShadow=!1,this.escena.add(c),this.puerto(),this.nubes(o);const u=new hi({vertexColors:!0,roughness:.65,metalness:.25}),h=(g,m)=>{const b=new ls(g,u,m);return b.instanceMatrix.setUsage(Di),b.count=0,b.frustumCulled=!1,b.castShadow=s.sombra>0,this.escena.add(b),b};this.aviones={bombardero:h(Gx(),200),caza:h(Hx(),80),picado:h(kx(),60)};const d=g=>{const m=new ls(tM(g),this.matHelice,this.aviones[g].instanceMatrix.count);return m.instanceMatrix.setUsage(Di),m.count=0,m.frustumCulled=!1,m.renderOrder=1,this.escena.add(m),m};this.helices={bombardero:d("bombardero"),caza:d("caza"),picado:d("picado")},this.estelas=new fM(160,s.estelas,new Dt(this.paleta.nubes).lerp(new Dt(1,1,1),.6)),this.escena.add(this.estelas.malla);const f=new nc(.35,1.6,2,6);f.rotateX(Math.PI/2),this.bombas=new ls(f,new hi({color:2829094,roughness:.6}),200),this.bombas.count=0,this.bombas.frustumCulled=!1,this.escena.add(this.bombas);const p=Xu();this.humo=new Ja(s.humo,!1,p),this.luz=new Ja(s.luz,!0,p),this.traz=new dM,this.ondas=new Ja(64,!0,uM()),this.bocaLuz=new Ja(256,!0,p),this.escena.add(this.humo.malla,this.luz.malla,this.bocaLuz.malla,this.traz.malla,this.traz.halo,this.ondas.malla),this.restos=new qu(s.restos);const x=new sn(1,1,1);if(this.mRestos=new ls(x,new hi({color:2894117,roughness:.75,metalness:.35}),s.restos),this.mRestos.instanceMatrix.setUsage(Di),this.mRestos.count=0,this.mRestos.frustumCulled=!1,this.escena.add(this.mRestos),this.explosiones=a.get("restos")!=="0",this.humo.malla.material.uniforms.uK.value=r.humo??1,r.reflectores&&(this.refl=new MM,this.haces=new SM(this.refl.hazes.length),this.escena.add(this.haces.grupo)),this.destello=new vo(16752720,0,700,1.6),this.escena.add(this.destello),this.bocas=a.get("boca")!=="0",this.bocas&&e==="alta"&&(this.luzBoca=new vo(16756832,0,70,2),this.escena.add(this.luzBoca)),s.bloom&&a.get("bloom")!=="0"){const g=new on(1,1,{type:rn,samples:e==="alta"?4:2});this.comp=new Nx(this.renderer,g),this.comp.addPass(new Ux(this.escena,this.cam)),this.bloomPass=new As(new at(innerWidth,innerHeight),Ku,.45,1.2),this.comp.addPass(this.bloomPass),this.comp.addPass(new Fx)}this.ajusta(),addEventListener("resize",()=>this.ajusta())}renderer;escena=new Lp;cam;comp=null;humo;luz;traz;ondas;restos;mRestos;eje=new F;explosiones=!0;aviones;helices;matHelice=eM();estelas;brillos=Array.from({length:4},()=>new Ee(0,-999,0,-99));sigBrillo=0;porId=new Map;bombas;barcos=[];bats=[];gPuerto=new hn;gAltaMar=new hn;lanchas=[];mar;destello;o=new Ne;v3=new F;sacudida=0;tDestello=0;rng=new qn(1);bocas=!0;rngBoca=new qn(2);tDisparo=[];ladoBat=[];miraPaso=null;luzBoca=null;pulsoBoca=0;bocaLuz;paleta;refl=null;haces=null;reflOn=!0;nBeng=0;gBeng=[];luzBeng=null;modoCam="juego";barcoCam=1;contencion=1;humoNegro=1;bloomPass=null;set bloomK(t){if(!this.bloomPass)return;const e=Math.max(0,Math.min(1,t));this.bloomPass.strength=Ku*e,this.bloomPass.enabled=e>0}lento=0;foco=null;seguido=-1;pesoSigue=0;camPos=new F;camMira=new F;prepara(t){for(const r of this.barcos)this.escena.remove(r);for(const r of this.bats)this.escena.remove(r.raiz);for(const r of this.lanchas)this.escena.remove(r);this.lanchas=[];const e=Kn(t.opc.batalla),n=e?.siluetas,s=!!e?.altaMar;this.gPuerto.visible=!s,this.gAltaMar.visible=s,this.barcos=t.barcos.map((r,o)=>{const l=Yx(r.largo,r.ancho,n?.[o]??o);return l.position.set(r.x,0,r.z),l.rotation.y=r.rumbo,this.escena.add(l),l}),this.bats=[],this.humo.vacia(),this.luz.vacia(),this.bocaLuz.vacia(),this.estelas.vacia(),this.ondas.vacia(),this.restos.vacia(),this.mRestos.count=0;for(const r of this.brillos)r.set(0,-999,0,-99);this.rng=new qn(t.opc.semilla^1540483477);const a=()=>this.rng.sig();if(this.humo.rnd=a,this.luz.rnd=a,this.ondas.rnd=a,this.restos.rnd=a,this.sacudida=0,this.seguido=-1,this.pesoSigue=0,this.rngBoca=new qn(t.opc.semilla^625341585),this.tDisparo=[],this.ladoBat=[],this.pulsoBoca=0,this.refl?.reinicia(t.opc.semilla),this.reflOn=!e?.sinReflectores,this.haces&&(this.haces.grupo.visible=this.reflOn),this.nBeng=e?.bengalas??0,this.nBeng&&!this.luzBeng){const r=new vl({map:cM(),color:16777215,blending:Ni,depthWrite:!1,transparent:!0,fog:!1});for(let o=0;o<8;o++){const l=new eu(r.clone());l.visible=!1,this.gBeng.push(l),this.escena.add(l)}this.luzBeng=new vo(16771264,0,2200,0),this.escena.add(this.luzBeng)}for(const r of this.gBeng)r.visible=!1;this.luzBeng&&(this.luzBeng.intensity=0)}ajusta(){this.cam.aspect=innerWidth/innerHeight,this.cam.fov=this.cam.aspect<.7?60:48,this.cam.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight),this.comp&&(this.comp.setPixelRatio(this.renderer.getPixelRatio()),this.comp.setSize(innerWidth,innerHeight))}pantalla(t){const e=this.v3.set(t.x,t.y,t.z).project(this.cam);return e.z>1?null:{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight}}aligera(t=!1){if(this.comp)return this.comp.dispose(),this.comp=null,this.renderer.toneMappingExposure=this.paleta.exp,!0;const e=this.renderer.getPixelRatio();return e>1.01?(this.renderer.setPixelRatio(Math.max(1,e-.5)),this.ajusta(),!0):this.renderer.shadowMap.enabled?(this.renderer.shadowMap.enabled=!1,this.escena.traverse(n=>{const s=n.material;s&&(s.needsUpdate=!0)}),!0):t&&e>.76?(this.renderer.setPixelRatio(.75),this.ajusta(),!0):!1}rayo(t,e){const n=new F(t/innerWidth*2-1,-(e/innerHeight)*2+1,.5).unproject(this.cam).sub(this.cam.position).normalize();return{o:{x:this.cam.position.x,y:this.cam.position.y,z:this.cam.position.z},d:{x:n.x,y:n.y,z:n.z}}}cielo(t){const e=this.paleta,n=new Ue({side:an,depthWrite:!1,fog:!1,uniforms:{uC:{value:new Dt(e.cenit)},uH:{value:new Dt(e.horizonte)},uS:{value:new Dt(e.sol)},uD:{value:t},uE:{value:e.estrellas??0}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z = gl_Position.w; }",fragmentShader:`uniform vec3 uC, uH, uS, uD; uniform float uE; varying vec3 vD;
        float hash(vec3 p){ p = fract(p*.3183099 + .1); p *= 17.; return fract(p.x*p.y*p.z*(p.x + p.y + p.z)); }
        void main(){ float h = max(vD.y, 0.); vec3 c = mix(uH, uC, smoothstep(0., .55, pow(h, .7)));
          float s = max(dot(normalize(vD), uD), 0.); c += uS*(pow(s, 600.)*6. + pow(s, 12.)*.35);
          if (uE > 0.) { vec3 q = floor(normalize(vD)*380.); float e = hash(q);
            if (e > .9985) c += vec3(.8, .85, 1.)*uE*(e - .9985)*500.*smoothstep(.04, .3, h); }
          if (vD.y < 0.) c = uH*.85; gl_FragColor = vec4(c, 1.); }`}),s=new we(new Lr(9e3,24,12),n);return s.renderOrder=-1,s.frustumCulled=!1,s}marMaterial(t){const e=this.paleta;return new Ue({fog:!0,uniforms:Es.merge([bt.fog,{uT:{value:0},uMar:{value:new Dt(e.mar)},uC:{value:new Dt(e.cenit)},uH:{value:new Dt(e.horizonte)},uS:{value:new Dt(e.sol)},uD:{value:t},uCam:{value:new F},uFl:{value:new Ee(0,-999,0,0)},uEst:{value:this.brillos},uFu:{value:[new F,new F,new F]}}]),vertexShader:`varying vec3 vW;
        #include <fog_pars_vertex>
        void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition;
        #include <fog_vertex>
        }`,fragmentShader:`uniform float uT; uniform vec3 uMar, uC, uH, uS, uD, uCam; uniform vec4 uFl; uniform vec4 uEst[4]; uniform vec3 uFu[3]; varying vec3 vW;
        #include <fog_pars_fragment>
        vec2 ola(vec2 p, vec2 d, float f, float a, float v){ float k = dot(p, d)*f + uT*v; return d*cos(k)*a*f; }
        // Brillo de una luz puntual en el agua: reflejo especular (se alarga hacia la cámara con las olas) y halo
        vec3 luzAgua(vec3 r, vec3 lp, float i, vec3 col, float dur){ vec3 l = lp - vW; float d = length(l);
          return col*i*(pow(max(dot(r, l/d), 0.), dur)*2.2 + .08*exp(-d*.03)) / (1. + d*d*.000004); }
        void main(){
          vec2 p = vW.xz, g = vec2(0.);
          g += ola(p, normalize(vec2(.3, 1.)), .031, .7, 1.1); g += ola(p, normalize(vec2(-.7, .6)), .057, .42, 1.6);
          g += ola(p, normalize(vec2(.9, .25)), .113, .2, 2.3); g += ola(p, normalize(vec2(-.35, -1.)), .19, .11, 3.1);
          g += ola(p, normalize(vec2(.6, -.8)), .37, .05, 4.3); g += ola(p, normalize(vec2(-1., .1)), .71, .022, 6.1);
          vec3 n = normalize(vec3(-g.x, 1., -g.y));
          vec3 v = normalize(uCam - vW); float fr = .02 + .98*pow(1. - max(dot(n, v), 0.), 5.);
          vec3 r = reflect(-v, n); vec3 cielo = mix(uH, uC, pow(max(r.y, 0.), .5));
          float sp = pow(max(dot(r, uD), 0.), 220.)*8. + pow(max(dot(r, uD), 0.), 18.)*.25;
          vec3 c = mix(uMar, cielo, fr) + uS*sp;
          if (uFl.w > 0.) c += luzAgua(r, uFl.xyz, uFl.w, vec3(1., .55, .2), 90.);
          for (int k = 0; k < 4; k++) { float i = max(0., 1. - (uT - uEst[k].w)*3.5); if (i > 0.) c += luzAgua(r, uEst[k].xyz, i*.6, vec3(1., .7, .35), 60.); }
          for (int k = 0; k < 3; k++) if (uFu[k].z > 0.) c += luzAgua(r, vec3(uFu[k].x, 9., uFu[k].y), uFu[k].z*(.75 + .25*sin(uT*13. + float(k)*2.)), vec3(1., .45, .12), 24.)*.6;
          gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`})}puerto(){const t=c=>new hi({color:c,roughness:.9,metalness:.05}),e=(c,u,h,d,f,p=!0)=>{const x=new we(c,u);return x.position.set(h,d,f),x.receiveShadow=p,x.castShadow=p,this.gPuerto.add(x),x};this.escena.add(this.gPuerto,this.gAltaMar),this.gAltaMar.add(Zx()),this.gAltaMar.visible=!1;const n=t(7301730),s=t(4538941),a=t(7027500),r=t(9076590);e(new sn(900,6,340),n,0,-.5,230),e(new sn(40,6,200),n,-112,-.5,-40),e(new sn(40,6,200),n,112,-.5,-40),e(new sn(260,4,14),s,-260,-1,-320),e(new sn(260,4,14),s,260,-1,-320);for(const[c,u,h,d,f]of[[-120,10,28,12,50],[-118,-80,24,9,40],[118,-20,26,14,60],[-70,120,50,14,30],[80,118,46,18,28],[140,100,30,10,40],[-150,105,36,12,40]]){e(new sn(h,d,f),r,c,d/2+2.5,u);const p=new jn(h*.58,h*.58,f,3,1);p.rotateX(Math.PI/2),p.rotateZ(Math.PI/2);const x=e(p,a,c,d+2.5+h*.12,u);x.scale.set(.25,1,1),x.rotation.z=Math.PI/2}const o=t(8016435);for(const[c,u,h]of[[-104,-10,.6],[104,-70,-.8],[104,30,-.5]]){e(new sn(2,30,2),o,c,17,u);const d=e(new sn(1.4,1.4,34),o,c,31,u);d.rotation.y=h,d.translateZ(12)}const l=new xs({color:new Dt(this.paleta.horizonte).multiplyScalar(.55),fog:!0});for(let c=0;c<9;c++){const u=-3200+c*800+c%2*200,h=160+c*97%5*60;Math.abs(u)<900||e(new sc(700,h,5),l,u,h/2-5,-4200-c%3*300,!1)}this.bats=[]}nubes(t){const e=Xu(),n=new Dt(this.paleta.nubes),s=new vl({map:e,color:n,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),a=new qn(99);for(let r=0;r<14;r++){const o=new eu(s);o.position.set(a.entre(-4e3,4e3),a.entre(700,1400),a.entre(-7e3,-4500)),o.scale.set(a.entre(1400,2600),a.entre(160,320),1),o.material.rotation=0,this.escena.add(o)}}ponBaterias(t){for(;this.bats.length<t.baterias.length;){const e=$x(),n=t.baterias[this.bats.length];if(e.raiz.position.set(n.x,n.y-2.5,n.z),e.raiz.traverse(s=>{s.castShadow=!0,s.receiveShadow=!0}),this.escena.add(e.raiz),this.bats.push(e),this.gAltaMar.visible&&!Kx(n.x,n.z)){const s=jx();s.position.set(n.x,0,n.z),this.escena.add(s),this.lanchas.push(s)}}}efectos(t){this.miraPaso=this.bocas&&t.eventos.some(e=>e.k==="disparo")?t.puntoDeMira(820):null;for(const e of t.eventos)this.efecto(e,t);if(this.refl&&this.reflOn&&(this.refl.paso(t.aviones,t.t),t.tick%2===0)){for(const e of this.refl.hazes)if(e.atrapado>=0){const n=t.aviones.find(s=>s.id===e.atrapado);n&&this.luz.emite({x:n.p.x,y:n.p.y,z:n.p.z,tam:n.tipo==="bombardero"?16:10,dur:.07,r:.55,g:.62,b:.75,a:.5})}}if(t.tick%3===0){for(const e of t.aviones){if(e.estado==="cae"||e.estado==="fuera")continue;const[n,s]=this.puntas(e);this.estelas.muestra(e.id*2,n.x,n.y,n.z),this.estelas.muestra(e.id*2+1,s.x,s.y,s.z)}this.estelas.poda()}for(const e of t.aviones)e.estado==="cae"?(this.luz.emite({x:e.p.x,y:e.p.y,z:e.p.z,tam:4+this.rng.sig()*4,crece:6,dur:.35,r:3,g:1.3,b:.35,vx:e.v.x*.3,vy:e.v.y*.3,vz:e.v.z*.3}),this.rng.sig()<.6&&this.humo.emite({x:e.p.x,y:e.p.y,z:e.p.z,tam:3,crece:5,dur:3.5,r:.06,g:.06,b:.06,a:.85,vy:2,roce:1})):e.humo>.3&&this.rng.sig()<e.humo&&this.humo.emite({x:e.p.x,y:e.p.y,z:e.p.z,tam:1.8,crece:3,dur:2.2,r:.25,g:.25,b:.25,a:.6,roce:1});t.barcos.forEach((e,n)=>{const s=this.barcos[n];if(!s)return;const a=e.hundido?Math.max(0,1-(t.t-e.tHundido)/12)*3:(1-e.vida/100)*3,r=s.userData.corte??0,o=Math.sin(e.rumbo),l=Math.cos(e.rumbo),c=e.hundido?Wu(t.t-e.tHundido,n):null;for(let u=0;u<a;u++)if(this.rng.sig()<.2){const h=(this.rng.sig()-.5)*e.largo*.6,d=e.x+o*h,f=e.z+l*h,p=4+(c?iM(c,h,r):s.position.y);if(p<.5)continue;this.luz.emite({x:d,y:p,z:f,tam:2.5+this.rng.sig()*2,crece:2,dur:.6,r:2,g:.75,b:.2,a:.7,vy:6}),this.humo.emite({x:d,y:p+2,z:f,tam:4,crece:5*this.humoNegro,dur:6,r:.07,g:.065,b:.06,a:.6*this.humoNegro,vy:9,vx:2.5,roce:.2})}if(c&&c.grieta>.02){const u=e.x+o*r,h=e.z+l*r,d=()=>this.rng.sig()-.5;this.rng.sig()<.7*c.grieta&&this.humo.emite({x:u+d()*e.ancho*1.4,y:.8,z:h+d()*6,vx:d()*10,vy:8+this.rng.sig()*14,vz:d()*10,tam:2.5,crece:4,dur:1.6,r:.9,g:.93,b:.95,a:.8,grav:14,roce:.6}),this.rng.sig()<.35*c.grieta&&this.humo.emite({x:u+d()*4,y:2,z:h+d()*4,vy:6,tam:5,crece:7,dur:4,r:.75,g:.76,b:.78,a:.45,roce:.3})}}),this.restos.lista.length&&this.pasoRestos(),this.humo.actualiza(Ft),this.luz.actualiza(Ft),this.bocaLuz.actualiza(Ft),this.ondas.actualiza(Ft)}pasoRestos(){this.restos.paso(Ft,t=>{for(let e=0;e<4;e++)this.humo.emite({x:t.x+(this.rng.sig()-.5)*2,y:.8,z:t.z+(this.rng.sig()-.5)*2,vy:7+this.rng.sig()*7,tam:1+t.sx*.3,crece:2,dur:1,r:.85,g:.9,b:.92,a:.7,grav:20})});for(const t of this.restos.lista){if(!qu.ardiendo(t))continue;const e=1-t.vida/t.arde;this.rng.sig()<.85&&this.luz.emite({x:t.x,y:t.y,z:t.z,tam:(1.4+t.sx*.5)*(.5+e),crece:2.5,dur:.35,r:3,g:1.2,b:.3,a:.85}),this.rng.sig()<.35&&this.humo.emite({x:t.x,y:t.y,z:t.z,tam:1.4+t.sx*.35,crece:3.5,dur:1.8,r:.07,g:.065,b:.06,a:.7*this.humoNegro,vy:1.5,roce:1})}}revienta(t,e){const{x:n,y:s,z:a}=t;this.luz.emite({x:n,y:s,z:a,tam:e*.22,crece:e*.5,dur:.1,r:6,g:5,b:3.6,a:1}),this.ondas.emite({x:n,y:s,z:a,tam:e*.08,crece:e*2.6,dur:.38,r:2.2,g:1.5,b:.9,a:.55*this.contencion}),this.restos.lanza(t)}puntas(t){const e=Math.hypot(t.v.x,t.v.z)||1,n=-t.v.z/e,s=t.v.x/e,a=PM[t.tipo]*Zu;return[{x:t.p.x-n*a,y:t.p.y-.3,z:t.p.z-s*a},{x:t.p.x+n*a,y:t.p.y-.3,z:t.p.z+s*a}]}pinta(t,e,n,s=0){const a=s;this.ponBaterias(t);const r={bombardero:0,caza:0,picado:0};for(const _ of t.aviones){const T=this.aviones[_.tipo],y=r[_.tipo]++;if(y>=T.instanceMatrix.count)continue;this.o.position.set(_.p.x+_.v.x*a,_.p.y+_.v.y*a,_.p.z+_.v.z*a),this.v3.set(this.o.position.x+_.v.x,this.o.position.y+_.v.y,this.o.position.z+_.v.z),this.o.lookAt(this.v3);const v=_.estado==="cae"?_.giro*_.fase*1.6:_.tipo==="caza"?-_.v.x*.012:Math.sin(_.fase*.7+_.id)*.05;this.o.rotateZ(v),this.o.scale.setScalar(Zu),this.o.updateMatrix(),T.setMatrixAt(y,this.o.matrix),this.helices[_.tipo].setMatrixAt(y,this.o.matrix)}for(const _ of Object.keys(r)){const T=Math.min(r[_],this.aviones[_].instanceMatrix.count);this.aviones[_].count=T,this.aviones[_].instanceMatrix.needsUpdate=!0,this.helices[_].count=T,this.helices[_].instanceMatrix.needsUpdate=!0}this.matHelice.uniforms.uT.value=t.t+a;let o=0;for(const _ of t.bombas){if(o>=200)break;this.o.position.set(_.p.x+_.v.x*a,_.p.y+_.v.y*a,_.p.z+_.v.z*a),this.v3.set(this.o.position.x+_.v.x,this.o.position.y+_.v.y,this.o.position.z+_.v.z),this.o.lookAt(this.v3),this.o.updateMatrix(),this.bombas.setMatrixAt(o++,this.o.matrix)}if(this.bombas.count=o,this.bombas.instanceMatrix.needsUpdate=!0,this.traz.pon(t.balas,t.granadas,a),this.refl&&this.haces&&this.reflOn&&this.haces.pon(this.refl.hazes),this.nBeng&&this.luzBeng){const _=CM(t.t+a,this.nBeng);let T=0,y=0,v=0,E=0;this.gBeng.forEach((N,C)=>{const D=_[C];if(N.visible=!!D&&D.brillo>0,!D)return;const B=1+.08*Math.sin(t.t*23+C*2.1)+.05*Math.sin(t.t*37+C);N.position.set(D.x,D.y,D.z),N.scale.setScalar(70*B*(.4+.6*D.brillo)),N.material.opacity=D.brillo,T+=D.x*D.brillo,y+=D.y*D.brillo,v+=D.z*D.brillo,E+=D.brillo}),E>0&&(this.luzBeng.position.set(T/E,y/E,v/E),this.luzBeng.intensity=LM*E/this.nBeng)}t.barcos.forEach((_,T)=>{const y=this.barcos[T];if(!y)return;const{proa:v,popa:E}=y.userData;if(_.hundido){const N=t.t-_.tHundido,C=Wu(N,T);y.position.y=C.y,y.rotation.z=C.rz,y.rotation.x=C.rx,v.rotation.set(-C.proa,C.giro,C.giro*1.2),E.rotation.set(C.popa,-C.giro,-C.giro*1.4),y.visible=N<nM}else y.position.y=Math.sin(t.t*.8+T)*.25,y.rotation.z=Math.sin(t.t*.6+T*2)*.012,y.rotation.x=0,v.rotation.set(0,0,0),E.rotation.set(0,0,0),y.visible=!0});const l=t.puntoDeMira(820);t.baterias.forEach((_,T)=>{const y=this.bats[T];!y||!l||(y.torre.rotation.y=Math.atan2(l.x-_.x,l.z-_.z),y.canones.rotation.x=-Math.atan2(l.y-_.y,Math.hypot(l.x-_.x,l.z-_.z)))}),this.bocas&&this.bats.forEach((_,T)=>{_.canones.children[0].position.z=-AM(t.t+a-(this.tDisparo[T]??-9))}),this.luzBoca&&(this.luzBoca.intensity=900*this.pulsoBoca*this.contencion,this.pulsoBoca*=Math.exp(-e*28));const c=In;let u=c.x,h=c.y,d=c.z,f=0,p=110,x=-300;if(this.modoCam!=="juego"&&(u+=Math.sin(n*.11)*14,h+=Math.sin(n*.17)*5,d-=Math.min(30,n*1.2),f+=Math.sin(n*.09+1)*40,p+=Math.sin(n*.13)*12),(this.modoCam==="barco"||this.modoCam==="acerca")&&t.barcos[this.barcoCam]){const _=Al(t.barcos[this.barcoCam],n,md),T=this.modoCam==="acerca"?gd(n):1;u+=(_.pos.x+Math.sin(n*.11)*4-u)*T,h+=(_.pos.y+Math.sin(n*.17)*1.5-h)*T,d+=(_.pos.z-d)*T,f+=(_.mira.x+Math.sin(n*.09+1)*10-f)*T,p+=(_.mira.y+Math.sin(n*.13)*4-p)*T,x+=(_.mira.z-x)*T}if(this.modoCam==="sigue"){this.seguido=rM(t.aviones,this.seguido,{x:u,y:h,z:d});const _=this.seguido>=0?t.aviones.find(y=>y.id===this.seguido):void 0;if(this.pesoSigue===0&&(this.camPos.set(u,h,d),this.camMira.set(f,p,x)),_){const y=oM({x:u,y:h,z:d},{x:f,y:p,z:x},_.p);this.camPos.lerp(this.v3.set(y.pos.x,y.pos.y,y.pos.z),So(e,3)),this.camMira.lerp(this.v3.set(y.mira.x,y.mira.y,y.mira.z),So(e,4))}this.pesoSigue+=((_?1:0)-this.pesoSigue)*So(e,_?2.2:1.2),this.pesoSigue<.001&&!_&&(this.pesoSigue=0);const T=this.pesoSigue;u+=(this.camPos.x-u)*T,h+=(this.camPos.y-h)*T,d+=(this.camPos.z-d)*T,f+=(this.camMira.x-f)*T,p+=(this.camMira.y-p)*T,x+=(this.camMira.z-x)*T}const g=62-9*this.lento;if(Math.abs(this.cam.fov-g)>.001&&(this.cam.fov=g,this.cam.updateProjectionMatrix()),this.foco&&this.lento>0){const _=this.lento*.3;f+=(this.foco.x-f)*_,p+=(this.foco.y-p)*_,x+=(this.foco.z-x)*_}this.sacudida=Math.max(0,this.sacudida-e*2.2);const m=this.sacudida*this.sacudida*3;this.cam.position.set(u+(this.rng.sig()-.5)*m,h+(this.rng.sig()-.5)*m,d),this.cam.lookAt(f,p,x),this.tDestello=Math.max(0,this.tDestello-e),this.destello.intensity=this.tDestello>0?2500*this.tDestello*(1-.6*this.lento)*this.contencion:0,this.mar.uniforms.uT.value=t.t+a,this.mar.uniforms.uCam.value.copy(this.cam.position),this.mar.uniforms.uFl.value.set(this.destello.position.x,this.destello.position.y,this.destello.position.z,Math.min(1.5,this.tDestello/.12)),t.barcos.forEach((_,T)=>{const y=_.hundido?Math.max(0,1-(t.t-_.tHundido)/12):1-_.vida/100;this.mar.uniforms.uFu.value[T].set(_.x,_.z,y>.05?y:0)});let w=0;for(const _ of this.restos.lista){if(w>=this.mRestos.instanceMatrix.count)break;this.o.position.set(_.x+_.vx*a,_.y+_.vy*a,_.z+_.vz*a),this.o.quaternion.setFromAxisAngle(this.eje.set(_.ex,_.ey,_.ez),_.ang+_.giro*a),this.o.scale.set(_.sx,_.sy,_.sz),this.o.updateMatrix(),this.mRestos.setMatrixAt(w++,this.o.matrix)}this.o.quaternion.identity(),this.o.scale.setScalar(1),this.mRestos.count=w,this.mRestos.instanceMatrix.needsUpdate=!0,this.porId.clear();for(const _ of t.aviones)this.porId.set(_.id,_);this.estelas.pinta(this.cam.position,.35,.38,_=>{const T=this.porId.get(_>>1);return!T||T.estado==="cae"?null:this.puntas(T)[_&1]}),this.comp?this.comp.render():this.renderer.render(this.escena,this.cam)}luzEn(t,e){this.destello.position.set(t.x,t.y+5,t.z),this.tDestello=Math.max(this.tDestello,.12*e)}efecto(t,e){const n=()=>this.rng.sig()-.5,s=this.humo,a=this.luz;switch(t.k){case"disparo":{const r=e.baterias[t.b];if(!r)break;if(this.bocas){this.fogonazo(t.b,e);break}a.emite({x:r.x+n()*2,y:r.y+3,z:r.z-4,tam:1.3,dur:.05,r:2.2,g:1.3,b:.5}),this.rng.sig()<.25&&s.emite({x:r.x,y:r.y+3,z:r.z-2,tam:2,crece:4,dur:1.4,r:.55,g:.53,b:.5,a:.35,vy:3});break}case"pesada":{const r=e.baterias[t.b];if(!r)break;a.emite({x:r.x,y:r.y+4,z:r.z-5,tam:3,dur:.08,r:3,g:1.8,b:.7}),s.emite({x:r.x,y:r.y+4,z:r.z-4,tam:4,crece:6,dur:2.5,r:.6,g:.58,b:.55,a:.5,vy:4});break}case"estallido":{const{x:r,y:o,z:l}=t.p;this.brillos[this.sigBrillo++%this.brillos.length].set(r,o,l,e.t),a.emite({x:r,y:o,z:l,tam:t.r*.4,crece:t.r*.5,dur:.14,r:2.6,g:1.7,b:.8});for(let c=0;c<6;c++)a.emite({x:r,y:o,z:l,vx:n()*120,vy:n()*120,vz:n()*120,tam:.9,dur:.35,r:5,g:2.5,b:.8,roce:3});for(let c=0;c<6;c++)s.emite({x:r+n()*t.r*.5,y:o+n()*t.r*.4,z:l+n()*t.r*.5,vx:n()*6,vy:n()*6,vz:n()*6,tam:t.r*.22,crece:t.r*.1,dur:5+this.rng.sig()*3,r:.05,g:.05,b:.055,a:.9,roce:.6});break}case"tocado":for(let r=0;r<4;r++)a.emite({x:t.p.x,y:t.p.y,z:t.p.z,vx:n()*50,vy:n()*50,vz:n()*50,tam:.8,dur:.25,r:5,g:3.5,b:1.5});break;case"derribo":{const{x:r,y:o,z:l}=t.p,c=t.tipo==="bombardero"?1.5:1;for(let u=0;u<9;u++)a.emite({x:r+n()*6,y:o+n()*6,z:l+n()*6,vx:n()*30,vy:n()*30,vz:n()*30,tam:(5+this.rng.sig()*4)*c,crece:9,dur:.65,r:2.2,g:.95,b:.25,a:.7,roce:2});for(let u=0;u<8;u++)s.emite({x:r+n()*8,y:o+n()*8,z:l+n()*8,vx:n()*14,vy:n()*14,vz:n()*14,tam:6*c,crece:7,dur:6,r:.05,g:.045,b:.04,a:.9,roce:.7});for(let u=0;u<14;u++)a.emite({x:r,y:o,z:l,vx:n()*90,vy:n()*90+20,vz:n()*90,tam:.9,dur:1.4,r:4,g:2,b:.6,grav:30,roce:.8});if(this.luzEn(t.p,1.5),this.sacudida=Math.max(this.sacudida,.35),this.explosiones){const u=e.aviones.find(h=>h.id===t.avion);this.revienta({x:r,y:o,z:l,vx:u?.v.x,vy:u?.v.y,vz:u?.v.z,n:bo[t.tipo],fuerza:30*c,tam:4*c,ardiendo:.85},40*c)}break}case"choque":case"impacto":{const{x:r,z:o}=t.p,l=t.k==="impacto"||t.barco>=0,c=this.contencion;if(l){for(let u=0;u<Math.round(12*c);u++)a.emite({x:r+n()*10,y:4+this.rng.sig()*10,z:o+n()*10,vx:n()*30,vy:10+this.rng.sig()*40,vz:n()*30,tam:6+this.rng.sig()*5,crece:10,dur:.8,r:2,g:.8,b:.2,a:.5*c,roce:2});for(let u=0;u<10;u++)s.emite({x:r+n()*10,y:6+this.rng.sig()*12,z:o+n()*10,vy:10+this.rng.sig()*15,tam:9,crece:9*this.humoNegro,dur:8,r:.05,g:.045,b:.04,a:.92*this.humoNegro,roce:.4});for(let u=0;u<18;u++)a.emite({x:r,y:5,z:o,vx:n()*70,vy:20+this.rng.sig()*60,vz:n()*70,tam:1,dur:2,r:4,g:2,b:.5,grav:35,roce:.4});this.luzEn(t.p,2),this.sacudida=Math.max(this.sacudida,.8),this.explosiones&&this.revienta({x:r,y:6,z:o,n:Math.round(bo.impacto*c),fuerza:38,tam:2.4,ardiendo:.5,arriba:!0},70*c)}else this.columna(r,o,c);break}case"agua":this.columna(t.p.x,t.p.z,1.2*this.contencion),this.sacudida=Math.max(this.sacudida,.25);break;case"ametralla":{const r=e.barcos[t.barco];for(let o=0;o<16;o++){const l=n()*r.largo,c=r.x+Math.sin(r.rumbo)*l+n()*14,u=r.z+Math.cos(r.rumbo)*l+n()*14;s.emite({x:c,y:1,z:u,vy:12+this.rng.sig()*8,tam:1.4,crece:2,dur:1,r:.8,g:.85,b:.88,a:.7,grav:25}),this.rng.sig()<.4&&a.emite({x:c,y:4,z:u,tam:1.2,dur:.12,r:5,g:3,b:1})}break}case"hundido":{const r=e.barcos[t.barco];for(let u=0;u<20;u++)a.emite({x:r.x+n()*30,y:6+this.rng.sig()*20,z:r.z+n()*30,vy:10+this.rng.sig()*50,vx:n()*40,vz:n()*40,tam:9+this.rng.sig()*7,crece:12,dur:1.3,r:2,g:.75,b:.2,a:.45,roce:1.5});const o=this.barcos[t.barco]?.userData.corte??0,l=r.x+Math.sin(r.rumbo)*o,c=r.z+Math.cos(r.rumbo)*o;for(let u=0;u<14;u++)a.emite({x:l+n()*8,y:4+this.rng.sig()*8,z:c+n()*8,vx:n()*50,vy:20+this.rng.sig()*60,vz:n()*50,tam:7+this.rng.sig()*6,crece:14,dur:1.1,r:2.4,g:.9,b:.25,a:.55,roce:1.8});for(let u=0;u<12;u++)s.emite({x:l+n()*10,y:8+this.rng.sig()*10,z:c+n()*10,vy:14+this.rng.sig()*16,tam:10,crece:10*this.humoNegro,dur:9,r:.05,g:.045,b:.04,a:.92*this.humoNegro,roce:.4});this.columna(l,c,1.6),this.luzEn({x:l,y:10,z:c},3),this.sacudida=1.2,this.explosiones&&this.revienta({x:l,y:8,z:c,n:bo.hundido,fuerza:46,tam:3.2,ardiendo:.6,arriba:!0},110);break}}}fogonazo(t,e){const n=e.baterias[t];if(this.rng.sig(),this.rng.sig(),this.rng.sig()<.25&&this.rng.sig(),!this.miraPaso)return;const s=this.ladoBat[t]=-(this.ladoBat[t]||-1),a=EM(n,this.miraPaso,s),r=this.rngBoca.sig(),o=wM(a,r,this.modoCam==="juego"?1:1.25);for(const l of o.luz)this.bocaLuz.emite({...l,rot:this.rngBoca.sig()*6.28});if(r<.6)for(const l of o.gas)this.humo.emite({...l,rot:this.rngBoca.sig()*6.28});this.tDisparo[t]=e.t,this.luzBoca&&(this.luzBoca.position.set(a.p.x,a.p.y+1.5,a.p.z),this.pulsoBoca=.7+.3*r)}columna(t,e,n){for(let s=0;s<22*n;s++){const a=this.rng.sig()*5*n,r=this.rng.sig()*6.28;this.humo.emite({x:t+Math.cos(r)*a,y:1,z:e+Math.sin(r)*a,vx:Math.cos(r)*4,vz:Math.sin(r)*4,vy:(25+this.rng.sig()*30)*n,tam:3+this.rng.sig()*3,crece:4,dur:2.6,r:.86,g:.9,b:.92,a:.85,grav:22,roce:.3})}for(let s=0;s<10;s++){const a=s/10*6.28;this.humo.emite({x:t,y:.8,z:e,vx:Math.cos(a)*16*n,vz:Math.sin(a)*16*n,tam:3,crece:3,dur:2,r:.8,g:.85,b:.88,a:.6,roce:1.2})}}}class IM{constructor(t=1e3/45,e=90,n=2){this.limiteMs=t,this.bloque=e,this.espera=n}muestras=[];espera;mediana=0;anota(t){if(!(t>0)||t>250||(this.muestras.push(t),this.muestras.length<this.bloque))return!1;const e=this.muestras.sort((s,a)=>s-a),n=this.mediana=e[e.length>>1];return this.muestras=[],this.espera>0?(this.espera--,!1):n>this.limiteMs?(this.espera=1,!0):!1}reinicia(){this.muestras=[]}}function NM(i,t){return t<0?0:Math.max(0,Math.min(.1,(i-t)/1e3))}const UM={BASE_URL:"/zenit-dev/flak-line/"},wl={ligera:["ac_tiro","ac_tiro2"],pesada:["canon_p1","canon_p2","canon_m1"],estallido:["canon_lejos1","canon_lejos2","canon_lejos3","expl_2"],tocado:["tocado_1","tocado_2","tocado_3"],derribo:["expl_1","expl_3"],chatarra:["chatarra_1","chatarra_2","chatarra_3"],pasada:["avion_pasa1"],choque:["agua_3"],suelta:["silbido"],agua:["agua_1","agua_2"],columna:["agua_cae"],impacto:["expl_g","expl_1"],ametralla:["mg_1","mg_2","mg_3"],hundido:["crujido"],sirena:["sirena"],campana:["campana"],clic:["clic"],motores:["motores"],picado:["avion"],fuego:["fuego"],mar:["mar"]},OM=[...new Set(Object.values(wl).flat())];function FM(){return UM?.BASE_URL+"sonidos/"}const ju=new Map;function zM(i){let t=ju.get(i);return t||(t=(typeof fetch=="function"?fetch(i):Promise.reject(new Error("sin fetch"))).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),ju.set(i,t)),t}function BM(i,t){return new Promise((e,n)=>{const s=i.decodeAudioData(t,e,n);s&&typeof s.catch=="function"&&s.catch(n)})}class GM{constructor(t,e=FM()){this.ctx=t,this.base=e}bufs=new Map;ultimo=new Map;fallos=[];async carga(){return await Promise.all(OM.map(async t=>{try{const e=await zM(this.base+t+".ogg");if(!e){this.fallos.push(t);return}this.bufs.set(t,await BM(this.ctx,e.slice(0)))}catch{this.fallos.push(t)}})),this.bufs.size}get cargadas(){return this.bufs.size}tiene(t){return wl[t].some(e=>this.bufs.has(e))}elige(t,e){const n=wl[t].filter(a=>this.bufs.has(a));if(!n.length)return null;let s=Math.min(n.length-1,Math.floor(e()*n.length));return n.length>1&&s===this.ultimo.get(t)&&(s=(s+1)%n.length),this.ultimo.set(t,s),this.bufs.get(n[s])}}const HM={ligera:.5,pesada:1.35,estallido:.75,tocado:.15,derribo:1,choque:1,suelta:1,agua:.65,impacto:1.2,ametralla:.75,hundido:.45,oleada:.35,mejora:.2,fin:.22,derrota:.18},ja={motores:2,picado:6,fuego:3,mar:2},kM=758;class Sd{constructor(t,e=Math.random){this.aleatorio=e,this.ctx=t;const n=t.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=6,n.attack.value=.003,n.release.value=.3;const s=t.createWaveShaper(),a=new Float32Array(2048);for(let g=0;g<2048;g++){const m=(g/1023.5-1)*1.6;a[g]=Math.abs(m)<.7?m:Math.sign(m)*(.7+.26*Math.tanh((Math.abs(m)-.7)/.26))}s.curve=a,n.connect(s),s.connect(t.destination);const r=t.createBiquadFilter();r.type="highpass",r.frequency.value=70,r.Q.value=.7;const o=t.createBiquadFilter();o.type="lowshelf",o.frequency.value=180,o.gain.value=-6;const l=t.createBiquadFilter();l.type="peaking",l.frequency.value=1800,l.Q.value=.8,l.gain.value=4,r.connect(o),o.connect(l),l.connect(n),this.maestro=t.createGain(),this.maestro.gain.value=.8,this.maestro.connect(r);const c=t.createWaveShaper(),u=new Float32Array(1024);for(let g=0;g<1024;g++){const m=g/511.5-1;u[g]=Math.tanh(m*2.4)/Math.tanh(2.4)}c.curve=u,c.oversample="2x",this.golpes=t.createGain(),this.golpes.gain.value=.85,this.golpes.connect(c),c.connect(this.maestro),this.limpio=t.createGain(),this.limpio.gain.value=.85,this.limpio.connect(this.maestro);const h=t.sampleRate*2;this.ruido=t.createBuffer(1,h,t.sampleRate);const d=this.ruido.getChannelData(0);for(let g=0;g<h;g++)d[g]=this.aleatorio()*2-1;const f=Math.floor(t.sampleRate*2.4),p=t.createBuffer(2,f,t.sampleRate);for(let g=0;g<2;g++){const m=p.getChannelData(g);let b=0;for(let w=0;w<f;w++){const _=w/f;b+=(this.aleatorio()*2-1-b)*(.4-.3*_),m[w]=b*Math.pow(1-_,2.4)}}this.rev=t.createConvolver(),this.rev.buffer=p;const x=t.createGain();x.gain.value=.5,this.rev.connect(x),x.connect(this.maestro)}ctx;maestro;golpes;limpio;rev;ruido;amb;banco=null;get muestras(){return this.banco?.cargadas??0}set volumen(t){this.maestro.gain.setTargetAtTime(t*.8,this.ctx.currentTime,.05)}iniciaAmbiente(){if(this.amb)return;const t=this.ctx,e=[],n=[],s=(T,y,v,E)=>{const N=t.createBufferSource();N.buffer=this.ruido,N.loop=!0;const C=t.createBiquadFilter();return C.type=T,C.frequency.value=y,C.Q.value=v,N.connect(C),C.connect(E),N.start(0,this.aleatorio()*1.5),e.push(N),C},a=(T,y,v,E="sine")=>{const N=t.createOscillator();N.type=E,N.frequency.value=T;const C=t.createGain();C.gain.value=y,N.connect(C),C.connect(v),N.start(),e.push(N)},r=T=>{const y=t.createGain();return y.connect(T),n.push(y),y},o=t.createGain();o.gain.value=.05,o.connect(this.maestro);const l=s("lowpass",520,.7,r(o));a(.09,180,l.frequency);const c=t.createStereoPanner();c.connect(this.maestro);const u=t.createGain();u.gain.value=0,u.connect(c);const h=t.createBiquadFilter();h.type="lowpass",h.frequency.value=520,h.Q.value=.9,h.connect(r(u));const d=T=>{const y=t.createOscillator();y.type="sawtooth",y.frequency.value=T;const v=t.createGain();return v.gain.value=.28,y.connect(v),v.connect(h),y.start(),e.push(y),y},f=d(62),p=d(62*1.019),x=d(62*2.007);s("bandpass",380,.8,h),a(.37,60,h.frequency);const g=t.createGain();g.gain.value=0,g.connect(this.maestro);const m=t.createOscillator();m.type="triangle",m.frequency.value=420;const b=t.createBiquadFilter();b.type="bandpass",b.Q.value=3,b.frequency.value=900,m.connect(b),b.connect(r(g)),m.start(),e.push(m),a(5.5,9,m.frequency);const w=t.createGain();w.gain.value=0,w.connect(this.maestro);const _=t.createGain();_.gain.value=.6,_.connect(r(w)),s("bandpass",2200,.6,_),s("lowpass",300,.8,_),a(7.3,.4,_.gain,"square"),this.amb={motores:u,motPan:c,o1:f,o2:p,o3:x,picado:g,picOsc:m,fuego:w,mar:o,sint:n,fuentes:e},this.banco?.cargadas&&this.fondosGrabados()}async cargaMuestras(t){const e=new GM(this.ctx,t),n=await e.carga();return this.banco=n?e:null,n&&this.fondosGrabados(),n}fondosGrabados(){const t=this.amb,e=this.banco;if(!t||!e||t.lazoMot||t.lazoPic)return;const n=this.ctx,s=(h,d,f)=>{const p=e.elige(h,this.aleatorio);if(!p)return;const x=n.createBufferSource();x.buffer=p,x.loop=!0;const g=n.createGain();return g.gain.value=f,x.connect(g),g.connect(d),x.start(n.currentTime,this.aleatorio()*p.duration),x},[a,r,o,l]=t.sint;t.lazoMot=s("motores",t.motores,ja.motores),t.lazoPic=s("picado",t.picado,ja.picado);const c=s("fuego",t.fuego,ja.fuego),u=s("mar",t.mar,ja.mar);if(u&&(a.gain.value=0),t.lazoMot&&(r.gain.value=0),t.lazoPic&&(o.gain.value=0),c&&(l.gain.value=0),u&&t.lazoMot&&t.lazoPic&&c)for(const h of t.fuentes)try{h.stop()}catch{}}ambiente(t,e=this.ctx.currentTime){const n=this.amb;if(!n)return;const s=e;n.motores.gain.setTargetAtTime(t.motores*.22,s,.25),n.motPan.pan.setTargetAtTime(t.motoresPan*.7,s,.4),n.o1.frequency.setTargetAtTime(t.motoresHz,s,.8),n.o2.frequency.setTargetAtTime(t.motoresHz*1.019,s,.8),n.o3.frequency.setTargetAtTime(t.motoresHz*2.007,s,.8),n.picado.gain.setTargetAtTime(t.picado*.09,s,.1),n.picOsc.frequency.setTargetAtTime(t.picadoHz,s,.15),n.fuego.gain.setTargetAtTime(t.fuego*.07,s,.5),n.lazoMot?.playbackRate.setTargetAtTime(.92+(t.motoresHz-62)/30*.22,s,.8),n.lazoPic?.playbackRate.setTargetAtTime(.95+Math.max(0,t.picadoHz-420)/900*.75,s,.15)}toca(t,e=this.ctx.currentTime){const n=e+t.retardo+.005;if(this.banco&&this.tocaGrabado(t,n))return;const s=(a,r)=>a+(r-a)*this.aleatorio();switch(t.k){case"ligera":{const a=this.salida(t,.55,.12);this.rafaga(a,n,.07,"bandpass",s(1900,2400),700,.8,.9,.001),this.golpe(a,n,.1,s(170,190),90,.35),this.golpeArm(a,n,.09,s(320,360),150,.4);break}case"pesada":{const a=this.salida(t,.85,.3);this.rafaga(a,n,.04,"bandpass",3200,900,.5,.9,.001),this.rafaga(a,n,.55,"lowpass",2e3,160,.7,1,.003),this.golpeArm(a,n,.35,260,100,.8),this.golpe(a,n,.6,110,50,.3);break}case"estallido":{const a=Math.min(1,t.extra/50),r=this.salida(t,.75+.25*a,.6);this.rafaga(r,n,.03,"highpass",3800,2600,.5,.8,6e-4),this.rafaga(r,n,.45+.3*a,"lowpass",s(1500,1900),120,.7,.95,.002),this.golpeArm(r,n,.25,s(170,200),60,.55),this.rafaga(r,n+.28,.7,"lowpass",650,140,.6,.18,.05);break}case"tocado":{const a=this.salida(t,.35,.05);this.rafaga(a,n,.05,"bandpass",s(3e3,4200),2e3,4,.6,5e-4);break}case"derribo":{const a=t.extra,r=this.salida(t,.8+.2*a,.55);this.golpe(r,n,1+a,100,40,.5),this.golpeArm(r,n,.4,210,70,.55),this.rafaga(r,n,.2,"bandpass",3600,700,.5,.8,.001),this.rafaga(r,n,1.4+a,"lowpass",1500,90,.5,.75,.008),this.tono(r,n+.1,1.8,"sawtooth",260+80*a,70,.12,900);break}case"choque":{const a=this.salida(t,t.extra?1:.7,.5);this.golpe(a,n,1.2,90,36,.5),this.rafaga(a,n,1.3,"lowpass",1100,80,.7,.7,.01),this.rafaga(a,n+.05,1.2,"bandpass",500,1600,.8,.35,.2);break}case"suelta":{const a=this.salida(t,.4,.15),r=Math.min(4,Math.max(1.2,t.extra));this.tono(a,n,r,"sine",s(1500,1800),s(420,520),.16,0,r*.4),this.rafaga(a,n,r,"bandpass",2400,900,6,.05,r*.5);break}case"agua":{const a=this.salida(t,.75,.35);this.golpe(a,n,.8,100,40,.45),this.golpeArm(a,n,.15,230,90,.35),this.rafaga(a,n+.01,.9,"bandpass",400,1700,.8,.5,.08),this.rafaga(a,n+.5,1,"highpass",1300,2800,.4,.2,.3);break}case"impacto":{const a=this.salida(t,1.1,.6);this.golpe(a,n,2,90,32,.6),this.golpeArm(a,n,.5,160,50,.7),this.rafaga(a,n,.3,"bandpass",3600,700,.5,.9,.001),this.rafaga(a,n,2.4,"lowpass",1300,70,.5,.85,.01);for(let r=0;r<6;r++)this.rafaga(a,n+.2+this.aleatorio()*1.2,.05,"highpass",2600,3400,.6,.18,.002);this.tono(a,n+.03,1.6,"sine",110,100,.25);break}case"ametralla":{const a=this.salida(t,.5,.15);for(let r=0;r<7;r++){const o=n+r*.055;this.rafaga(a,o,.03,"bandpass",s(3e3,3600),1600,.9,.7,8e-4),this.golpe(a,o,.05,200,90,.3)}break}case"hundido":{const a=this.salida(t,.9,.6);this.rafaga(a,n,3,"bandpass",170,60,8,.9,.3),this.rafaga(a,n+.6,3.6,"lowpass",600,90,1,.55,1),this.tono(a,n,3.5,"sawtooth",58,34,.18,220,.8);break}case"oleada":this.sirena(n);break;case"mejora":this.campana(n,[660,990]);break;case"fin":this.campana(n,[523,659,784,1046]);break;case"derrota":this.campana(n,[392,330,262],.32);break}}clic(){const t=this.ctx.currentTime+.005;if(this.banco?.tiene("clic")){this.muestra("clic",this.maestro,t,.5);return}this.tono(this.maestro,t,.06,"triangle",1400,900,.08)}tocaGrabado(t,e){const n=this.banco,s=(l,c)=>l+(c-l)*this.aleatorio(),a=HM[t.k],o={ligera:"ligera",pesada:"pesada",estallido:"estallido",tocado:"tocado",derribo:"derribo",choque:"choque",suelta:"suelta",agua:"agua",impacto:"impacto",ametralla:"ametralla",hundido:"hundido",oleada:"sirena",mejora:"campana",fin:"campana",derrota:"campana"}[t.k];if(!o||!n.tiene(o))return!1;switch(t.k){case"ligera":this.muestra("ligera",this.salida(t,.55*a,.12,this.limpio),e,1,s(.93,1.07));break;case"pesada":this.muestra("pesada",this.salida(t,.85*a,.3,this.limpio),e,1,s(.92,1.05));break;case"estallido":{const l=Math.min(1,t.extra/50);this.muestra("estallido",this.salida(t,(.75+.25*l)*a,.6,this.limpio),e,1,s(.9,1.1)*(1.1-.15*l));break}case"tocado":this.muestra("tocado",this.salida(t,.35*a,.05,this.limpio),e,1,s(.9,1.15));break;case"derribo":{const l=t.extra,c=this.salida(t,(.8+.2*l)*a,.55,this.limpio);this.muestra("derribo",c,e,1,s(.9,1.05)-.1*l),this.muestra("chatarra",c,e+s(.12,.3),.45,s(.85,1.1)),this.muestra("pasada",c,e+.05,.4,[1.05,.55],2.2,8);break}case"choque":{const l=this.salida(t,(t.extra?1:.7)*a,.5,this.limpio);this.muestra("choque",l,e,1,s(.85,1)),t.extra&&this.muestra("chatarra",l,e+.05,.6,s(.8,.95));break}case"suelta":{const l=Math.min(4,Math.max(1.2,t.extra));this.muestra("suelta",this.salida(t,.4*a,.15,this.limpio),e,1,[1.25,.8],l);break}case"agua":{const l=this.salida(t,.75*a,.35,this.limpio);this.muestra("agua",l,e,1,s(.85,1.05)),this.muestra("columna",l,e+.45,.55,s(.9,1.05));break}case"impacto":{const l=this.salida(t,1.1*a,.6,this.limpio);this.muestra("impacto",l,e,1,s(.92,1.02)),this.muestra("chatarra",l,e+s(.15,.35),.55,s(.8,1)),this.muestra("chatarra",l,e+s(.6,1.1),.35,s(.7,.9));break}case"ametralla":this.muestra("ametralla",this.salida(t,.5*a,.15,this.limpio),e,1,s(.95,1.08));break;case"hundido":{const l=this.salida(t,.9*a,.6,this.limpio);this.muestra("hundido",l,e,1,s(.85,.95),5),this.muestra("columna",l,e+.7,.7,.7);break}case"oleada":{const l=this.ctx.createGain();l.gain.value=.5,l.connect(this.rev);const c=this.ctx.createGain();c.gain.value=a,c.connect(this.maestro),c.connect(l),this.muestra("sirena",c,e,1);break}case"mejora":this.campanaGrabada(e,[660,990],a);break;case"fin":this.campanaGrabada(e,[523,659,784,1046],a);break;case"derrota":this.campanaGrabada(e,[784,660,524],a,.32);break}return!0}muestra(t,e,n,s=1,a=1,r=0,o=0){const l=this.banco?.elige(t,this.aleatorio);if(!l)return;const c=this.ctx,u=c.createBufferSource(),h=c.createGain();u.buffer=l,h.gain.value=s,Array.isArray(a)?(u.playbackRate.setValueAtTime(a[0],n),u.playbackRate.linearRampToValueAtTime(a[1],n+(r||l.duration/((a[0]+a[1])/2)))):u.playbackRate.value=a,u.connect(h),h.connect(e),u.start(n,Math.min(o,l.duration*.9)),r>0&&(h.gain.setValueAtTime(s,n+Math.max(0,r-.25)),h.gain.linearRampToValueAtTime(1e-4,n+r),u.stop(n+r+.02))}campanaGrabada(t,e,n,s=.14){const a=this.ctx.createGain();a.gain.value=.3,a.connect(this.rev);const r=this.ctx.createGain();r.gain.value=n,r.connect(this.maestro),r.connect(a),e.forEach((o,l)=>this.muestra("campana",r,t+l*s,1,o/kM))}salida(t,e,n,s=this.golpes){const a=this.ctx,r=a.createGain(),o=a.createBiquadFilter(),l=a.createStereoPanner();o.type="lowpass",o.frequency.value=Math.max(700,16e3*Math.exp(-t.d/700));const c=e/(1+(t.d/260)**1.1);r.gain.value=c,l.pan.value=t.pan*.8,o.connect(r),r.connect(l),l.connect(s);const u=a.createGain();return u.gain.value=c*n*(1+t.d/600),r.connect(u),u.connect(this.rev),o}env(t,e,n,s,a){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),e+s),t.gain.exponentialRampToValueAtTime(1e-4,e+a)}rafaga(t,e,n,s,a,r,o,l,c=.004){const u=this.ctx,h=u.createBufferSource();h.buffer=this.ruido,h.loop=!0;const d=u.createBiquadFilter();d.type=s,d.Q.value=o,d.frequency.setValueAtTime(a,e),d.frequency.exponentialRampToValueAtTime(Math.max(20,r),e+n);const f=u.createGain();this.env(f,e,l,c,n),h.connect(d),d.connect(f),f.connect(t),h.start(e,this.aleatorio()*1.5),h.stop(e+n+.05)}golpe(t,e,n,s,a,r){const o=this.ctx,l=o.createOscillator();l.frequency.setValueAtTime(s,e),l.frequency.exponentialRampToValueAtTime(a,e+n*.6);const c=o.createGain();this.env(c,e,r,.005,n),l.connect(c),c.connect(t),l.start(e),l.stop(e+n+.05)}golpeArm(t,e,n,s,a,r){const o=this.ctx,l=o.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(s,e),l.frequency.exponentialRampToValueAtTime(a,e+n*.7);const c=o.createBiquadFilter();c.type="lowpass",c.frequency.value=1400;const u=o.createGain();this.env(u,e,r,.004,n),l.connect(c),c.connect(u),u.connect(t),l.start(e),l.stop(e+n+.05)}tono(t,e,n,s,a,r,o,l=0,c=.01){const u=this.ctx,h=u.createOscillator();h.type=s,h.frequency.setValueAtTime(a,e),h.frequency.exponentialRampToValueAtTime(r,e+n);const d=u.createGain();if(this.env(d,e,o,c,n),l>0){const f=u.createBiquadFilter();f.type="lowpass",f.frequency.value=l,h.connect(f),f.connect(d)}else h.connect(d);d.connect(t),h.start(e),h.stop(e+n+.05)}sirena(t){const e=this.ctx,n=e.createOscillator(),s=e.createOscillator();n.type="sawtooth",s.type="square";for(const[l,c]of[[n,1],[s,1.5]])l.frequency.setValueAtTime(180*c,t),l.frequency.exponentialRampToValueAtTime(520*c,t+.6),l.frequency.exponentialRampToValueAtTime(260*c,t+1.3);const a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=900,a.Q.value=.8;const r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.09,t+.25),r.gain.setValueAtTime(.09,t+.9),r.gain.exponentialRampToValueAtTime(1e-4,t+1.35);const o=e.createGain();o.gain.value=.5,n.connect(a),s.connect(a),a.connect(r),r.connect(this.maestro),r.connect(o),o.connect(this.rev),n.start(t),s.start(t),n.stop(t+1.4),s.stop(t+1.4)}campana(t,e,n=.14){e.forEach((s,a)=>{const r=t+a*n;for(const[o,l]of[[1,.12],[2.01,.04],[3.02,.02]])this.tono(this.maestro,r,.9,"sine",s*o,s*o*.995,l,0,.005)})}}const VM=1100,WM={ligera:70,pesada:120,estallido:70,tocado:90,derribo:60,choque:120,suelta:260,agua:150,impacto:0,ametralla:200,hundido:0,oleada:0,mejora:0,fin:0,derrota:0},XM=24,qM={ligera:.18,pesada:.9,estallido:1.1,tocado:.08,derribo:2.2,choque:1.8,suelta:4,agua:1.2,impacto:2.6,ametralla:.5,hundido:4.5,oleada:1.2,mejora:.6,fin:2.5,derrota:2.5},YM=new Set(["impacto","hundido","oleada","fin","derrota","derribo"]);function bd(i,t=In){const e=i.x-t.x,n=Math.hypot(e,i.y-t.y,i.z-t.z);return{d:n,pan:Math.max(-1,Math.min(1,e/Math.max(60,n)*1.6))}}class yd{ultimo=new Map;fin=[];activas(t){return this.fin=this.fin.filter(e=>e>t),this.fin.length}paso(t,e,n){const s=[];for(const a of t){const r=this.traduce(a,e);if(!r)continue;const o=n*1e3,l=this.ultimo.get(r.k)??-1e9,c=YM.has(r.k);!c&&o-l<WM[r.k]||!c&&this.activas(n)>=XM||(this.ultimo.set(r.k,o),this.fin.push(n+r.retardo+qM[r.k]),s.push(r))}return s}traduce(t,e){const n=(a,r,o=0)=>{const l=bd(r);return{k:a,d:l.d,pan:l.pan,retardo:l.d/VM,extra:o}},s=a=>({k:a,d:0,pan:0,retardo:0,extra:0});switch(t.k){case"disparo":{const a=e.baterias[t.b];return a?n("ligera",a):null}case"pesada":{const a=e.baterias[t.b];return a?n("pesada",a):null}case"estallido":return n("estallido",t.p,t.r);case"tocado":return n("tocado",t.p);case"derribo":return n("derribo",t.p,t.tipo==="bombardero"?1:.5);case"choque":return n("choque",t.p,t.barco>=0?1:0);case"suelta":return n("suelta",t.p,Math.sqrt(2*Math.max(1,t.p.y)/9.8));case"agua":return n("agua",t.p);case"impacto":return n("impacto",t.p);case"ametralla":return n("ametralla",t.p);case"hundido":{const a=e.barcos[t.barco];return a?n("hundido",{x:a.x,y:0,z:a.z}):null}case"oleada":return s("oleada");case"mejora":return s("mejora");case"racha":return s("mejora");case"fin":return s(t.victoria?"fin":"derrota")}}}function $M(i){let t=0,e=0,n=0,s=0,a=0,r=0;for(const l of i.aviones){if(l.estado==="fuera")continue;const{d:c,pan:u}=bd(l.p),h=1/(1+(c/450)**2);if(l.estado==="cae"){t+=h*.4;continue}if(t+=h*(l.tipo==="bombardero"?1:.7),e+=h*u,s++,l.tipo==="caza"&&n++,l.estado==="picando"){const d=Math.min(1,h*2.2);d>a&&(a=d,r=420+Math.max(0,900-l.p.y*2.2))}}const o=i.barcos.reduce((l,c)=>l+(c.hundido?0:c.fuegos),0);return{motores:Math.min(1,t/3.2),motoresHz:62+Math.min(1,s?n/s:0)*30,motoresPan:t>0?Math.max(-1,Math.min(1,e/t)):0,picado:a,picadoHz:a>0?r:420,fuego:Math.min(1,o/6)}}const JM=new Set(["=volumen","clic","iniciaAmbiente","cargaMuestras"]);class ZM{llamadas=[];t0=performance.now();anota(t,e){this.llamadas.push({t:(performance.now()-this.t0)/1e3,m:t,a:JSON.parse(JSON.stringify(e))})}sustituto(){const t={state:"running",currentTime:0,suspend:async()=>{},resume:async()=>{}};return new Proxy({},{get:(e,n)=>n==="ctx"?t:n==="muestras"?0:n==="then"?void 0:typeof n=="string"?(...s)=>(this.anota(n,s),Promise.resolve(0)):void 0,set:(e,n,s)=>(typeof n=="string"&&this.anota("="+n,[s]),!0)})}}function KM(i){const t=i.length,e=i.getChannelData(0),n=i.getChannelData(i.numberOfChannels>1?1:0),s=i.sampleRate,a=new DataView(new ArrayBuffer(44+t*4)),r=(c,u)=>{for(let h=0;h<u.length;h++)a.setUint8(c+h,u.charCodeAt(h))};r(0,"RIFF"),a.setUint32(4,36+t*4,!0),r(8,"WAVE"),r(12,"fmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,2,!0),a.setUint32(24,s,!0),a.setUint32(28,s*4,!0),a.setUint16(32,4,!0),a.setUint16(34,16,!0),r(36,"data"),a.setUint32(40,t*4,!0);for(let c=0,u=44;c<t;c++,u+=4)a.setInt16(u,Math.max(-1,Math.min(1,e[c]))*32767,!0),a.setInt16(u+2,Math.max(-1,Math.min(1,n[c]))*32767,!0);const o=new Uint8Array(a.buffer);let l="";for(let c=0;c<o.length;c+=32768)l+=String.fromCharCode(...o.subarray(c,c+32768));return btoa(l)}const Ed={llamadas:0,muestras:0,segundos:0};async function jM(i,t,e=1,n,s=48e3){const a=new OfflineAudioContext(2,Math.max(1,Math.ceil(t*s)),s),r=new Sd(a);r.volumen=1,r.iniciaAmbiente(),Object.assign(Ed,{llamadas:i.length,muestras:await r.cargaMuestras(n),segundos:t});const o=r,l=u=>{JM.has(u.m)||(u.m.startsWith("=")?o[u.m.slice(1)]=u.a[0]:typeof o[u.m]=="function"&&o[u.m].apply(r,u.a))},c=new Map;for(const u of i){const h=Math.round(u.t*e*s/128);h*128>=a.length||(c.get(h)??c.set(h,[]).get(h)).push(u)}for(const[u,h]of c)u===0?h.forEach(l):a.suspend(u*128/s).then(()=>(h.forEach(l),a.resume()));return a.startRendering()}async function QM(i,t,e=1,n,s=48e3){return KM(await jM(i,t,e,n,s))}const Ti=(i,t,e,n,s,a,r=.9)=>({t:i,tipo:t,x:e,y:n,z:s,vel:r,objetivo:a,fase:0}),tS=[{titulo:"DRAG TO AIM",texto:"Keep your finger under the bomber",aviones:[Ti(.4,"bombardero",-70,190,-620,1,.85)],derribos:1,intentos:3,lectura:2.5},{titulo:"HEAVY FLAK",texto:"It bursts where you aim: catch the formation",aviones:[Ti(.3,"bombardero",90,210,-700,2),Ti(.3,"bombardero",56,210,-730,2),Ti(.3,"bombardero",124,210,-730,2)],derribos:2,intentos:1,lectura:2.5},{titulo:"LOW FIGHTERS",texto:"They strafe the ships: get them early",aviones:[Ti(.3,"caza",-160,120,-760,0,.8),Ti(1.6,"caza",150,110,-780,2,.8)],derribos:1,intentos:1,lectura:2.5},{titulo:"BOMBS SINK SHIPS",texto:"Hit bombers before they drop. Lose all 3 ships, lose the port",aviones:[Ti(0,"picado",30,300,-210,1,1)],derribos:0,intentos:1,lectura:4.2}];class eS{constructor(t,e=tS){this.sim=t,this.pasos=e}paso=0;tPaso=0;intento=1;terminado=!1;derribosAlEmpezar=0;lanzado=!1;tCumplido=-1;avanza(t){if(this.terminado)return!1;const e=this.pasos[this.paso],n=this.sim;if(this.lanzado||(this.lanzado=!0,this.derribosAlEmpezar=n.derribos,n.encola(e.aviones)),this.tPaso+=t,this.tPaso<e.lectura)return!1;const s=n.derribos-this.derribosAlEmpezar,a=n.pendientes===0;return e.aviones.length&&s<e.derribos&&!a?!1:e.aviones.length&&s<e.derribos&&this.intento<e.intentos?(this.intento++,this.lanzado=!1,this.tPaso=0,this.tCumplido=-1,!0):e.aviones.length&&s>=e.derribos&&(this.tCumplido<0&&(this.tCumplido=this.tPaso),this.tPaso<this.tCumplido+1)?!1:(this.tCumplido=-1,this.paso++,this.tPaso=0,this.intento=1,this.lanzado=!1,this.paso>=this.pasos.length&&(this.terminado=!0),!0)}get estado(){const t=Math.min(this.paso,this.pasos.length-1),e=this.pasos[t],n=Math.min(e.derribos,this.sim.derribos-this.derribosAlEmpezar);return{paso:t,titulo:e.titulo,texto:e.texto,terminado:this.terminado,progreso:e.derribos>0?`${n}/${e.derribos}`:`${t+1}/${this.pasos.length}`}}}const Ao=10,nS=.4,Qu=.76,To=6;function iS(i){const t=i>1?[1]:[];for(let e=0;e<i;e++)(e!==1||i<=1)&&t.push(e);return t}const sS=(i,t)=>i.x<t.x+t.w&&t.x<i.x+i.w&&i.y<t.y+t.h&&t.y<i.y+i.h;function aS(i,t,e,n){const s=i.map(()=>null),a=[],r=n.h*nS,o=n.h*Qu-e;for(const l of iS(i.length)){const c=i[l],u=t[l]??0;if(!c||u<=0||c.y<0||c.y>n.h||c.x<-n.w*.5||c.x>n.w*1.5)continue;const h=Math.min(Math.max(c.x-u/2,To),Math.max(To,n.w-To-u));let d=Math.min(Math.max(c.y-Ao-e,r),Math.max(r,o));for(let x=0;x<3&&a.some(g=>sS(g,{x:h,y:d,w:u,h:e}));x++)d-=e+4;const f={x:h,y:d,w:u,h:e};a.push(f);const p=Math.max(0,Math.round(Math.min(c.y,n.h*Qu+Ao)-Ao-(d+e)));s[l]={x:Math.round(h),y:Math.round(d),flecha:Math.round(Math.min(Math.max(c.x-h,8),u-8)),linea:p}}return s}const Qa={factor:.3,antes:.35,despues:.9,rampa:.35};class th{tramos=[];factor;constructor(t){const e=Math.min(1,Math.max(.05,t.factor??Qa.factor)),n=Math.max(0,t.antes??Qa.antes),s=Math.max(0,t.despues??Qa.despues),a=Math.max(0,t.rampa??Qa.rampa);this.factor=e;const r=a*(1+e)/2,o=Math.max(0,t.t-n-r),l=o+r,c=Math.max(0,t.t+s-l)/e,u=(h,d,f)=>{const p=this.tramos[this.tramos.length-1],x=p?p.r1:0,g=p?p.s0+(p.f0+p.f1)/2*(p.r1-p.r0):0;this.tramos.push({r0:x,r1:x+h,s0:g,f0:d,f1:f})};u(o,1,1),u(a,1,e),u(c,e,e),u(a,e,1)}factorEn(t){for(const e of this.tramos)if(t<e.r1)return t<=e.r0?e.f0:e.f0+(e.f1-e.f0)*(t-e.r0)/(e.r1-e.r0);return 1}sim(t){if(t<=0)return t;for(const n of this.tramos){if(t>n.r1)continue;const s=t-n.r0,a=n.r1-n.r0,r=a>0?n.f0+(n.f1-n.f0)*s/a:n.f0;return n.s0+(n.f0+r)/2*s}const e=this.tramos[this.tramos.length-1];return e.s0+(e.f0+e.f1)/2*(e.r1-e.r0)+(t-e.r1)}real(t){if(t<=0)return t;let e=0,n=t/this.factor+1;for(let s=0;s<60;s++){const a=(e+n)/2;this.sim(a)<t?e=a:n=a}return(e+n)/2}get alargue(){const t=this.tramos[this.tramos.length-1];return t.r1-(t.s0+(t.f0+t.f1)/2*(t.r1-t.r0))}}const rS={bombardero:3,picado:2,caza:1},dc={x:0,y:110,z:-300},Ad=(i,t)=>Math.atan2(t.y-i.y,Math.hypot(t.x-i.x,t.z-i.z))*180/Math.PI,oS=Ad(In,dc);function lS(i,t,e={pos:In,mira:dc}){const{pos:n,mira:s}=e,a=s.x-n.x,r=s.z-n.z,o=Math.hypot(a,r)||1,l=a/o,c=r/o,u=t.x-n.x,h=t.z-n.z,d=u*l+h*c;if(d<60)return-1;const f=Math.abs(u*c-h*l)/d;if(f>.3)return-1;const p=Math.atan2(t.y-n.y,d)*180/Math.PI,x=Ad(n,s);if(p>34+x-oS||p<x-29)return-1;const g=Math.max(0,1-d/1400);return rS[i]+g*3+(.3-f)*4+(t.y<260?1:0)}function cS(i,t){if(i!=="barco"&&i!=="acerca")return;const e=t.barcos[t.opc.ultimo>=0?t.opc.ultimo:1];return i==="barco"?n=>Al(e,n):n=>gd(n)<.5?{pos:In,mira:dc}:Al(e,n)}function Td(i,t,e=1.5,n=10.5,s){const a=i(),r=typeof s=="string"?cS(s,a):s,o=()=>{a.rayo=a.pilotoAutomatico(),a.estado==="mejora"&&a.elegirMejora(0),a.paso()},l=Math.round(t/Ft);for(let u=0;u<l;u++)o(),a.eventos.length=0;let c=null;for(let u=1;u<=Math.round(n/Ft);u++){o();const h=u*Ft;if(h>=e)for(const d of a.eventos){if(d.k!=="derribo")continue;const f=lS(d.tipo,d.p,r?.(h)),p=f+(h-e)*.3;f>0&&(!c||p>=c.nota)&&(c={t:+h.toFixed(4),tipo:d.tipo,p:{...d.p},nota:+p.toFixed(2)})}a.eventos.length=0}return c}const cr=["auto","en","es"],wd={"menu.lema":"HOLD THE HARBOUR","menu.raid":"TODAY'S RAID","menu.sinfin":"ENDLESS","menu.tuto":"HOW TO PLAY","menu.noche":"☾ NIGHT","menu.info":"Raid #{n} · {b} bombers · Best {m}","menu.sinfinInfo":"Best wave {o} · {r}","aria.sonido":"Sound","aria.noche":"Night raid","aria.ajustes":"Settings","hud.tuto":"TRAINING {n}/4","hud.oleada":"WAVE {n}","hud.oleadaDe":"WAVE {n}/{t}",pista:"DRAG TO AIM",saltar:"SKIP ›","aviso.raid":"RAID #{n}","aviso.oleada":"WAVE {n}","aviso.sinfin":"ENDLESS · WAVE 1","aviso.rango":"WAVE {n} · {r}","aviso.hundido":"{barco} SUNK","mejoras.titulo":"Choose an upgrade","fin.ganado":"RAID REPELLED","fin.perdido":"PORT LOST","fin.oleada":"WAVE {n}","fin.datos":"{d} planes down · {v}/3 ships afloat","fin.puntos":"Score {p} · Best {m}","fin.sinfinDatos":"{d} planes down · Score {p}","fin.sinfinMejor":"Best wave {o} · Best score {p}","fin.record":"NEW BEST","fin.racha":"🔥 {n}-day streak","fin.ascenso":"PROMOTED: {r}","fin.siguiente":"Reach wave {o} for {r}","fin.otra":"AGAIN","fin.menu":"MENU","aj.titulo":"SETTINGS","aj.calidad":"GRAPHICS","aj.sonido":"SOUND","aj.vibra":"VIBRATION","aj.noche":"NIGHT RAIDS","aj.idioma":"LANGUAGE","aj.hoja":"SERVICE RECORD","aj.cerrar":"CLOSE","aj.si":"ON","aj.no":"OFF","aj.na":"N/A","aj.auto":"AUTO","aj.alta":"HIGH","aj.media":"MEDIUM","aj.baja":"LOW","aj.en":"ENGLISH","aj.es":"ESPAÑOL","hoja.partidas":"raids","hoja.victorias":"won","hoja.derribos":"planes down","hoja.racha":"day streak","hoja.mejorRacha":"best streak","hoja.oleada":"best endless wave","hoja.rango":"endless rank","hoja.raid":"Raid #{n}","hoja.aguanto":"✓ held","hoja.cayo":"✗ lost","hoja.vacia":"No daily raids yet.","mejora.radar":"Radar","mejora.radar.t":"Heavy flak fires 80% faster","mejora.canon":"Bigger gun","mejora.canon.t":"Flak bursts 50% wider and 80% deadlier","mejora.globos":"Barrage balloons","mejora.globos.t":"Cables over every ship: low planes crash, bombs scatter","mejora.cadencia":"Fast feed","mejora.cadencia.t":"Tracer guns fire 50% faster","mejora.bateria":"Extra battery","mejora.bateria.t":"One more gun on the quay","mejora.bateria.tMar":"One more gun on a launch","mejora.reparar":"Repair crews","mejora.reparar.t":"Ships recover 60 hull and fires go out","mejora.doble":"Twin mounts","mejora.doble.t":"Every tracer gun fires two streams","mejora.espoleta":"Proximity fuze","mejora.espoleta.t":"Heavy shells burst next to any plane they pass","mejora.salva":"Triple salvo","mejora.salva.t":"Heavy flak fires three shells at once","mejora.nivel":"LV {n}","aviso.racha":"🔥 FRENZY ×{n}","fin.rachaMax":"Best streak ×{n}","rango.0":"Recruit","rango.1":"Gunner","rango.2":"Sergeant","rango.3":"Lieutenant","rango.4":"Captain","rango.5":"Major","rango.6":"Colonel","rango.7":"Admiral","tuto.0":"DRAG TO AIM","tuto.0.t":"Keep your finger under the bomber","tuto.1":"HEAVY FLAK","tuto.1.t":"It bursts where you aim: catch the formation","tuto.2":"LOW FIGHTERS","tuto.2.t":"They strafe the ships: get them early","tuto.3":"BOMBS SINK SHIPS","tuto.3.t":"Hit bombers before they drop. Lose all 3 ships, lose the port","cine.ultimo":"LAST SHIP","cine.derribos":"PLANES DOWN","cine.hundido":"SUNK","menu.batallas":"REAL BATTLES","menu.batallasInfo":"{g}/{n} held","bat.titulo":"REAL BATTLES","bat.lema":"Real air raids, real ships. Can you do better than history?","bat.defender":"DEFEND","bat.volver":"BACK","bat.mejor":"Best {p}","bat.ganada":"HELD","bat.historia":"WHAT REALLY HAPPENED","bat.pearl.t":"PEARL HARBOR","bat.pearl.l":"Hawaii · 7 Dec 1941 · 7:48 a.m.","bat.pearl.i":"353 Japanese carrier planes attack the US Pacific Fleet at anchor, in two waves. Keep Arizona, Nevada and West Virginia afloat.","bat.pearl.h":"Arizona blew up and sank: 1,177 of her crew died. Nevada was the only battleship to get under way; badly hit, she was run aground so she would not sink in deep water. West Virginia sank at her mooring; she was raised and was back in battle at Surigao Strait in 1944.","bat.forcez.t":"PRINCE OF WALES & REPULSE","bat.forcez.l":"South China Sea · 10 Dec 1941 · 11:13 a.m.","bat.forcez.i":"88 Japanese bombers and torpedo planes, with no fighter escort, attack Force Z at sea. Keep the battleship Prince of Wales, the battlecruiser Repulse and the destroyer Express afloat.","bat.forcez.h":"Repulse sank at 12:33 p.m. and Prince of Wales at 1:18 p.m.; 840 British sailors died, among them Admiral Tom Phillips. The Japanese lost 4 aircraft. The destroyers Electra, Vampire and Express rescued the survivors; Express took off the men of Prince of Wales.","bat.taranto.t":"THE RAID ON TARANTO","bat.taranto.l":"Taranto, Italy · 11 Nov 1940 · 11:00 p.m.","bat.taranto.i":"21 Swordfish biplanes from HMS Illustrious attack the Italian fleet at anchor by the light of their own flares. Keep the battleships Littorio, Conte di Cavour and Caio Duilio afloat.","bat.taranto.h":"Littorio took three torpedoes and Caio Duilio one; both were run aground and repaired, in about four and seven months. Conte di Cavour settled on the bottom and never fully returned to service. 59 Italians died; the British lost 2 aircraft. The Japanese navy studied the raid while planning Pearl Harbor.","bat.darwin.t":"BOMBING OF DARWIN","bat.darwin.l":"Australia · 19 Feb 1942 · 9:58 a.m.","bat.darwin.i":"188 planes from four Japanese carriers strike the harbour, and 54 land-based bombers follow at midday. Defend the destroyer Peary and the ships Neptuna and Zealandia.","bat.darwin.h":"Peary went down with 88 of her crew. Neptuna, loaded with explosives and ammunition, blew up at the main wharf, and Zealandia sank too. It was the largest single attack ever made by a foreign power on Australia.","bat.pedestal.t":"OPERATION PEDESTAL","bat.pedestal.l":"Mediterranean · August 1942","bat.pedestal.i":"Malta is running out of fuel. The tanker Ohio carries what it needs, with the destroyers Penn and Bramham at her side. Get her into Grand Harbour.","bat.pedestal.h":"Ohio was torpedoed by a submarine, shaken by near misses, hit by bombs and by a shot-down dive bomber that crashed into her side. On 15 August, the feast of Santa Marija, she was towed into Grand Harbour with destroyers lashed alongside. Her fuel reached Malta.","bat.bari.t":"AIR RAID ON BARI","bat.bari.l":"Italy · 2 Dec 1943 · 7:25 p.m.","bat.bari.i":"105 German bombers hit the crowded Allied harbour after dark. Defend the Liberty ships John Harvey, John L. Motley and Joseph Wheeler.","bat.bari.h":"Between 27 and 29 ships were sunk, depending on the source, the three Liberty ships among them. John Harvey was secretly carrying 2,000 mustard gas bombs.","bat.laffey.t":"THE SHIP THAT WOULD NOT DIE","bat.laffey.l":"Okinawa · 16 Apr 1945 · 8:30 a.m.","bat.laffey.i":"Radar picket station 1. Some 50 Japanese planes, many of them kamikazes, go for the destroyer Laffey and the gunboats LCS-51 and LCS-116.","bat.laffey.h":"Laffey was hit by six kamikazes and four bombs. 32 of her crew died and 71 were wounded, but she stayed afloat. Today she is a museum ship at Patriots Point, South Carolina.","bat.yamato.t":"YAMATO'S LAST SORTIE","bat.yamato.l":"East China Sea · 7 Apr 1945 · 12:34 p.m.","bat.yamato.i":"Operation Ten-Go: 386 US carrier planes are launched against the Japanese force heading for Okinawa. Yamato carries 162 anti-aircraft guns. Keep Yamato, the cruiser Yahagi and the destroyer Yukikaze afloat.","bat.yamato.h":"Yamato was hit by at least 11 torpedoes and 6 bombs; she capsized and blew up at 2:23 p.m. Yahagi and four destroyers were sunk too, and between 3,700 and 4,250 Japanese sailors died. Yukikaze survived with only strafing damage. The fleet's guns shot down 10 US planes."},uS={"menu.lema":"DEFIENDE EL PUERTO","menu.raid":"RAID DE HOY","menu.sinfin":"SIN FIN","menu.tuto":"CÓMO SE JUEGA","menu.noche":"☾ NOCHE","menu.info":"Raid n.º {n} · {b} bombarderos · Récord {m}","menu.sinfinInfo":"Mejor oleada {o} · {r}","aria.sonido":"Sonido","aria.noche":"Raid nocturno","aria.ajustes":"Ajustes","hud.tuto":"ENTRENAMIENTO {n}/4","hud.oleada":"OLEADA {n}","hud.oleadaDe":"OLEADA {n}/{t}",pista:"ARRASTRA PARA APUNTAR",saltar:"SALTAR ›","aviso.raid":"RAID N.º {n}","aviso.oleada":"OLEADA {n}","aviso.sinfin":"SIN FIN · OLEADA 1","aviso.rango":"OLEADA {n} · {r}","aviso.hundido":"{barco} HUNDIDO","mejoras.titulo":"Elige una mejora","fin.ganado":"RAID REPELIDO","fin.perdido":"PUERTO PERDIDO","fin.oleada":"OLEADA {n}","fin.datos":"{d} aviones derribados · {v}/3 barcos a flote","fin.puntos":"Puntos {p} · Récord {m}","fin.sinfinDatos":"{d} aviones derribados · Puntos {p}","fin.sinfinMejor":"Mejor oleada {o} · Récord {p}","fin.record":"NUEVO RÉCORD","fin.racha":"🔥 Racha de {n} días","fin.ascenso":"ASCENSO: {r}","fin.siguiente":"Llega a la oleada {o} para ser {r}","fin.otra":"OTRA VEZ","fin.menu":"MENÚ","aj.titulo":"AJUSTES","aj.calidad":"GRÁFICOS","aj.sonido":"SONIDO","aj.vibra":"VIBRACIÓN","aj.noche":"RAIDS NOCTURNOS","aj.idioma":"IDIOMA","aj.hoja":"HOJA DE SERVICIO","aj.cerrar":"CERRAR","aj.si":"SÍ","aj.no":"NO","aj.na":"NO HAY","aj.auto":"AUTO","aj.alta":"ALTA","aj.media":"MEDIA","aj.baja":"BAJA","aj.en":"ENGLISH","aj.es":"ESPAÑOL","hoja.partidas":"raids","hoja.victorias":"ganados","hoja.derribos":"derribos","hoja.racha":"días seguidos","hoja.mejorRacha":"mejor racha","hoja.oleada":"oleada sin fin","hoja.rango":"rango sin fin","hoja.raid":"Raid n.º {n}","hoja.aguanto":"✓ resistió","hoja.cayo":"✗ cayó","hoja.vacia":"Aún no has jugado ningún raid del día.","mejora.radar":"Radar","mejora.radar.t":"La artillería pesada dispara un 80 % más rápido","mejora.canon":"Cañón más gordo","mejora.canon.t":"Metralla un 50 % más ancha y un 80 % más letal","mejora.globos":"Globos de barrera","mejora.globos.t":"Cables sobre cada barco: los aviones bajos chocan y las bombas se desvían","mejora.cadencia":"Carga rápida","mejora.cadencia.t":"Las trazadoras disparan un 50 % más rápido","mejora.bateria":"Batería extra","mejora.bateria.t":"Un cañón más en el muelle","mejora.bateria.tMar":"Un cañón más en una lancha","mejora.reparar":"Reparaciones","mejora.reparar.t":"Los barcos recuperan 60 de casco y se apagan los fuegos","mejora.doble":"Montaje doble","mejora.doble.t":"Cada cañón ligero dispara dos chorros de trazadoras","mejora.espoleta":"Espoleta de proximidad","mejora.espoleta.t":"Las granadas estallan al pasar junto a un avión","mejora.salva":"Salva triple","mejora.salva.t":"La artillería pesada dispara tres granadas a la vez","mejora.nivel":"NV {n}","aviso.racha":"🔥 FRENESÍ ×{n}","fin.rachaMax":"Mejor racha ×{n}","rango.0":"Recluta","rango.1":"Artillero","rango.2":"Sargento","rango.3":"Teniente","rango.4":"Capitán","rango.5":"Comandante","rango.6":"Coronel","rango.7":"Almirante","tuto.0":"ARRASTRA PARA APUNTAR","tuto.0.t":"Mantén el dedo bajo el bombardero","tuto.1":"ARTILLERÍA PESADA","tuto.1.t":"Estalla donde apuntas: pilla a la formación","tuto.2":"CAZAS RASANTES","tuto.2.t":"Ametrallan los barcos: derríbalos pronto","tuto.3":"LAS BOMBAS HUNDEN BARCOS","tuto.3.t":"Derriba los bombarderos antes de que suelten. Sin barcos, cae el puerto","cine.ultimo":"ÚLTIMO BARCO","cine.derribos":"DERRIBADOS","cine.hundido":"HUNDIDO","menu.batallas":"BATALLAS REALES","menu.batallasInfo":"{g}/{n} resistidas","bat.titulo":"BATALLAS REALES","bat.lema":"Ataques aéreos reales, barcos reales. ¿Lo harás mejor que la historia?","bat.defender":"DEFENDER","bat.volver":"VOLVER","bat.mejor":"Récord {p}","bat.ganada":"RESISTIDA","bat.historia":"LO QUE PASÓ DE VERDAD","bat.pearl.t":"PEARL HARBOR","bat.pearl.l":"Hawái · 7 dic 1941 · 7:48","bat.pearl.i":"353 aviones de los portaaviones japoneses atacan en dos oleadas a la Flota del Pacífico fondeada. Mantén a flote el Arizona, el Nevada y el West Virginia.","bat.pearl.h":"El Arizona estalló y se hundió: murieron 1.177 de sus tripulantes. El Nevada fue el único acorazado que logró zarpar; muy tocado, lo vararon para que no se hundiera en aguas profundas. El West Virginia se hundió en su amarre; lo reflotaron y volvió a combatir en el estrecho de Surigao en 1944.","bat.forcez.t":"PRINCE OF WALES Y REPULSE","bat.forcez.l":"Mar de China Meridional · 10 dic 1941 · 11:13","bat.forcez.i":"88 bombarderos y torpederos japoneses, sin cazas de escolta, atacan a la Fuerza Z en alta mar. Mantén a flote el acorazado Prince of Wales, el crucero de batalla Repulse y el destructor Express.","bat.forcez.h":"El Repulse se hundió a las 12:33 y el Prince of Wales a las 13:18; murieron 840 marinos británicos, entre ellos el almirante Tom Phillips. Los japoneses perdieron 4 aviones. Los destructores Electra, Vampire y Express rescataron a los supervivientes; el Express recogió a los del Prince of Wales.","bat.taranto.t":"EL ATAQUE A TARENTO","bat.taranto.l":"Tarento, Italia · 11 nov 1940 · 23:00","bat.taranto.i":"21 biplanos Swordfish del portaaviones Illustrious atacan de noche a la flota italiana fondeada, a la luz de sus propias bengalas. Mantén a flote los acorazados Littorio, Conte di Cavour y Caio Duilio.","bat.taranto.h":"Al Littorio lo alcanzaron tres torpedos y al Caio Duilio uno; los dos se vararon y se repararon, en unos cuatro y siete meses. El Conte di Cavour se posó en el fondo y nunca volvió del todo al servicio. Murieron 59 italianos; los británicos perdieron 2 aviones. La marina japonesa estudió el ataque al preparar Pearl Harbor.","bat.darwin.t":"BOMBARDEO DE DARWIN","bat.darwin.l":"Australia · 19 feb 1942 · 9:58","bat.darwin.i":"188 aviones de cuatro portaaviones japoneses atacan el puerto y a mediodía llegan 54 bombarderos desde tierra. Defiende el destructor Peary y los buques Neptuna y Zealandia.","bat.darwin.h":"El Peary se hundió con 88 de sus tripulantes. El Neptuna, cargado de explosivos y munición, estalló en el muelle principal, y el Zealandia también se fue a pique. Fue el mayor ataque que una potencia extranjera ha lanzado nunca contra Australia.","bat.pedestal.t":"OPERACIÓN PEDESTAL","bat.pedestal.l":"Mediterráneo · agosto de 1942","bat.pedestal.i":"Malta se queda sin combustible. El petrolero Ohio lleva lo que necesita, escoltado por los destructores Penn y Bramham. Llévalo hasta el Grand Harbour.","bat.pedestal.h":"Al Ohio lo torpedeó un submarino, lo zarandearon las bombas que caían cerca y lo alcanzaron bombas y un bombardero en picado derribado que se estrelló contra su costado. El 15 de agosto, día de Santa Marija, entró remolcado en el Grand Harbour con destructores amarrados a sus costados. Su combustible llegó a Malta.","bat.bari.t":"ATAQUE AÉREO A BARI","bat.bari.l":"Italia · 2 dic 1943 · 19:25","bat.bari.i":"105 bombarderos alemanes atacan de noche el puerto aliado, lleno de barcos. Defiende los Liberty John Harvey, John L. Motley y Joseph Wheeler.","bat.bari.h":"Se hundieron entre 27 y 29 barcos, según la fuente, y entre ellos los tres Liberty. El John Harvey llevaba en secreto 2.000 bombas de gas mostaza.","bat.laffey.t":"EL BARCO QUE NO QUISO MORIR","bat.laffey.l":"Okinawa · 16 abr 1945 · 8:30","bat.laffey.i":"Piquete de radar n.º 1. Unos 50 aviones japoneses, muchos de ellos kamikazes, van a por el destructor Laffey y las cañoneras LCS-51 y LCS-116.","bat.laffey.h":"Al Laffey lo alcanzaron seis kamikazes y cuatro bombas. Murieron 32 tripulantes y 71 resultaron heridos, pero siguió a flote. Hoy es un barco museo en Patriots Point (Carolina del Sur).","bat.yamato.t":"LA ÚLTIMA SALIDA DEL YAMATO","bat.yamato.l":"Mar de China Oriental · 7 abr 1945 · 12:34","bat.yamato.i":"Operación Ten-Go: 386 aviones de los portaaviones de EE. UU. despegan contra la flota japonesa que va hacia Okinawa. El Yamato lleva 162 cañones antiaéreos. Mantén a flote el Yamato, el crucero Yahagi y el destructor Yukikaze.","bat.yamato.h":"Al Yamato lo alcanzaron al menos 11 torpedos y 6 bombas; volcó y estalló a las 14:23. También se hundieron el Yahagi y cuatro destructores, y murieron entre 3.700 y 4.250 marinos japoneses. El Yukikaze sobrevivió solo con daños de ametralladora. Los cañones de la flota derribaron 10 aviones estadounidenses."},hS={en:wd,es:uS};function dS(i){for(const t of i??[]){const e=String(t).toLowerCase().split(/[-_]/)[0];if(e==="es"||e==="en")return e}return"en"}function fS(i){return i.lang==="es"||i.lang==="en"?i.lang:i.cine?"en":i.ajuste==="auto"?dS(i.movil):i.ajuste}function pS(i){return cr[(cr.indexOf(i)+1)%cr.length]}let fc="en";function mS(i){fc=i}function pc(){return fc}function Ct(i,t={},e=fc){return(hS[e][i]??wd[i]??i).replace(/\{(\w+)\}/g,(s,a)=>a in t?String(t[a]):s)}function gS(i,t){return i==="bateria"&&t?"mejora.bateria.tMar":`mejora.${i}.t`}const ur=["auto","alta","media","baja"],vS={calidad:"auto",sonido:!0,vibracion:!0,noche:!1,idioma:"auto"},Rd="flak.ajustes",Cd="flak.progreso";function hr(i,t){try{return i?i.getItem(t):null}catch{return null}}function dr(i,t,e){try{return i?(i.setItem(t,e),!0):!1}catch{return!1}}function Pd(i){if(!i)return null;try{return JSON.parse(i)}catch{return null}}function _S(i){const t={...vS},e=Pd(hr(i,Rd));return e&&typeof e=="object"?(ur.includes(e.calidad)&&(t.calidad=e.calidad),typeof e.sonido=="boolean"&&(t.sonido=e.sonido),typeof e.vibracion=="boolean"&&(t.vibracion=e.vibracion),typeof e.noche=="boolean"&&(t.noche=e.noche),cr.includes(e.idioma)&&(t.idioma=e.idioma),t):(hr(i,"flak.sonido")==="0"&&(t.sonido=!1),hr(i,"flak.noche")==="1"&&(t.noche=!0),t)}function Nr(i,t){const e=dr(i,Rd,JSON.stringify(t));return dr(i,"flak.sonido",t.sonido?"1":"0"),dr(i,"flak.noche",t.noche?"1":"0"),e}function xS(i){return ur[(ur.indexOf(i)+1)%ur.length]}function MS(i,t,e){return i!=="auto"?i:t?e<=4?"baja":"media":"alta"}const SS=60;function bS(){return{partidas:0,victorias:0,derribos:0,hundidos:0,racha:0,mejorRacha:0,ultimoDia:0,raids:{},sinFin:{partidas:0,oleada:0,puntos:0}}}const Mn=i=>typeof i=="number"&&isFinite(i)&&i>=0?Math.floor(i):0;function yS(i){const t=bS(),e=Pd(hr(i,Cd));if(!e||typeof e!="object")return t;for(const n of["partidas","victorias","derribos","hundidos","racha","mejorRacha","ultimoDia"])t[n]=Mn(e[n]);if(e.raids&&typeof e.raids=="object")for(const[n,s]of Object.entries(e.raids))!/^\d{8}$/.test(n)||!s||typeof s!="object"||(t.raids[n]={mejor:Mn(s.mejor),victoria:s.victoria===!0,derribos:Mn(s.derribos)});return e.sinFin&&typeof e.sinFin=="object"&&(t.sinFin={partidas:Mn(e.sinFin.partidas),oleada:Mn(e.sinFin.oleada),puntos:Mn(e.sinFin.puntos)}),t}function Ld(i,t){return dr(i,Cd,JSON.stringify(t))}function Rl(i){const t=Math.floor(i/1e4),e=Math.floor(i/100)%100,n=i%100;if(t<2e3||t>2999||e<1||e>12||n<1||n>31)return NaN;const s=Date.UTC(t,e-1,n,12);return new Date(s).getUTCDate()===n?s:NaN}function Dd(i,t){const e=Rl(i),n=Rl(t);return Math.round((n-e)/864e5)}function Id(i,t){const e={...i,raids:{...i.raids},sinFin:{...i.sinFin}};e.partidas++,t.victoria&&e.victorias++,e.derribos+=Mn(t.derribos),e.hundidos+=Mn(t.hundidos);let n=!1;if(t.sinFin!==void 0){const s=Mn(t.sinFin),a=Mn(t.puntos),r=e.sinFin;return n=s>r.oleada||a>r.puntos,r.partidas++,r.oleada=Math.max(r.oleada,s),r.puntos=Math.max(r.puntos,a),{progreso:e,record:n}}if(t.delDia&&!isNaN(Rl(t.semilla))){const s=String(t.semilla),a=e.raids[s];n=!a||t.puntos>a.mejor,e.raids[s]={mejor:Math.max(a?.mejor??0,Mn(t.puntos)),victoria:(a?.victoria??!1)||t.victoria,derribos:Math.max(a?.derribos??0,Mn(t.derribos))};const r=e.ultimoDia?Dd(e.ultimoDia,t.semilla):NaN;r===0||(r===1?e.racha++:r<0||(e.racha=1)),r<0||(e.ultimoDia=t.semilla),e.mejorRacha=Math.max(e.mejorRacha,e.racha);const o=Object.keys(e.raids).sort();for(const l of o.slice(0,Math.max(0,o.length-SS)))delete e.raids[l]}return{progreso:e,record:n}}function Nd(i,t){if(!i.ultimoDia)return 0;const e=Dd(i.ultimoDia,t);return e===0||e===1?i.racha:0}function ES(i,t=7){return Object.keys(i.raids).sort().reverse().slice(0,t).map(e=>({semilla:+e,...i.raids[e]}))}const $s=[{oleada:0,nombre:"Recruit"},{oleada:3,nombre:"Gunner"},{oleada:5,nombre:"Sergeant"},{oleada:7,nombre:"Lieutenant"},{oleada:9,nombre:"Captain"},{oleada:12,nombre:"Major"},{oleada:15,nombre:"Colonel"},{oleada:20,nombre:"Admiral"}];function ua(i){let t=0;for(;t+1<$s.length&&i>=$s[t+1].oleada;)t++;return{nombre:$s[t].nombre,nivel:t,siguiente:$s[t+1]??null}}function AS(i){switch(i.k){case"impacto":return{patron:35,prio:1};case"choque":return{patron:60,prio:2};case"hundido":return{patron:[70,50,140],prio:3};case"fin":return{patron:i.victoria?[40,70,40,70,40]:260,prio:4};default:return null}}class mc{constructor(t=.25){this.hueco=t}hasta=-1/0;prio=0;paso(t,e){let n=null;for(const a of t){const r=AS(a);r&&(!n||r.prio>n.prio)&&(n=r)}if(!n||e<this.hasta&&n.prio<=this.prio)return null;const s=Array.isArray(n.patron)?n.patron.reduce((a,r)=>a+r,0):n.patron;return this.hasta=e+Math.max(this.hueco,s/1e3),this.prio=n.prio,n.patron}}const Mt=i=>document.querySelector(i),Pe=od(),li=(i,t)=>Pe.has(i)&&Pe.get(i)!==""&&!isNaN(+Pe.get(i))?+Pe.get(i):t,vi=Pe.get("cine")==="1",We=(()=>{try{return vi?null:window.localStorage}catch{return null}})(),he=_S(We);let Ze=yS(We);const Ud=Pe.get("q")in xd,Od=Ud?Pe.get("q"):MS(he.calidad,navigator.maxTouchPoints>0,navigator.hardwareConcurrency||4),vn=sh();function Fd(){mS(fS({cine:vi,lang:Pe.get("lang"),ajuste:he.idioma,movil:navigator.languages?.length?navigator.languages:[navigator.language]})),document.documentElement.lang=pc(),document.querySelectorAll("[data-t]").forEach(i=>{i.textContent=Ct(i.dataset.t)}),document.querySelectorAll("[data-t-aria]").forEach(i=>i.setAttribute("aria-label",Ct(i.dataset.tAria)))}Fd();const ha=i=>Ct(`rango.${i}`),Cl=vi?Kn(Pe.get("batalla")):null,Er=Cl?Mf(Cl,Pe.has("luzb")?li("luzb",-1):null):null,Ur=Er?Er.semilla:li("semilla",vn),TS=4,zd=!vi&&he.noche?TS:Ur,Pl="flak.batallaPendiente",Ar=(()=>{if(vi)return null;try{const i=sessionStorage.getItem(Pl);return sessionStorage.removeItem(Pl),Kn(i)}catch{return null}})(),gc=Ar?Ar.luz:Er?Er.luz:li("luz",zd),ye=new DM(Mt("#lienzo"),Od,gc);let st,Ce=vi?"cine":"menu",Ll=0,ln=null,wi=null,gs=0,Tr=0,Ke=null,Cn=null,Bd=0,Dl=0,Bi=!1,pi=null,Ci=bf(We),Te=null,Gd=new yd,wS=0;function Or(){return vi?Pe.get("sonido")==="1":he.sonido}function Hd(){if(Te||!Or())return;const i=window.AudioContext||window.webkitAudioContext;if(!i)return;const t=new Sd(new i);Te=t,t.iniciaAmbiente(),ma(),t.ctx.resume(),t.cargaMuestras()}let Qs=null;function eh(){return Te&&!Qs&&Te.ctx.suspend?.(),Qs=new ZM,Te=Qs.sustituto(),!0}async function nh(i,t=1){return Qs?QM(Qs.llamadas,i,t):null}Object.assign(window,{__zenitGrabaSonido:eh,__zenitAudio:nh,__wtGrabaSonido:eh,__wtAudio:nh});function ma(){Te&&(Te.volumen=Ce==="juego"?1:.35)}function kd(){const i=Or();Mt("#b-sonido").textContent=i?"🔊":"🔇",Mt("#b-sonido").setAttribute("aria-pressed",String(i))}function Vd(){he.sonido=!Or(),Nr(We,he),he.sonido?(Hd(),Te&&Te.ctx.resume()):Te&&Te.ctx.suspend(),kd(),ga()}const ta=typeof navigator.vibrate=="function";let vc=new mc;function RS(i){const t=vc.paso(i,st.t);if(t&&he.vibracion&&ta)try{navigator.vibrate(t)}catch{}}document.addEventListener("pointerdown",Hd,{capture:!0});const CS=.5,PS=140;function Gi(i={}){const t={...i,semilla:Kn(i.batalla)?.semilla??i.semilla},e=t.ultimo??-1,n=t.hundeEn??(e>=0?(t.t0??0)-2:0),s={semilla:t.semilla??Ur,oleada:t.oleada,masivo:t.masivo,dios:t.dios,oleadas:t.oleadas,guion:t.guion,baterias:t.baterias,sinBombas:t.sinBombas,ultimo:e,hundeEn:n,ayuda:t.ayuda,batalla:t.batalla,arsenal:t.arsenal};st=new Co(s),ln=null,wi=null,gs=0,Tr=0,t.lento&&Ce==="cine"&&(t.lento===!0?(wi=Td(()=>new Co(s),t.t0??0,void 0,void 0,t.cam),wi&&(ln=new th({t:wi.t}))):ln=new th(t.lento)),ye.foco=wi?wi.p:null,document.body.classList.toggle("ultimo",e>=0&&Ce==="cine"),cn["#ultimo-i"]="",e>=0&&(Mt("#ultimo-n").textContent=st.barcos[e].nombre.toUpperCase()),document.body.classList.toggle("contador",!!t.contador&&Ce==="cine"),Dl=0,cn["#contador-n"]="",Cn=null,ye.prepara(st),ye.modoCam=t.cam??(Ce==="juego"?"juego":"cine"),ye.barcoCam=e>=0?e:1;const a=!!t.batalla&&Ce==="cine";ye.contencion=e>=0||a?.5:1,ye.humoNegro=a?CS:1,ye.luz.cerca=a?PS:0,ye.bloomK=a?Kn(t.batalla)?.bloom??1:1,US(a&&t.nombres!==!1),Ll=0,fs=-1,os=0,Gd=new yd;const r=Math.round((t.t0??0)/Ft);for(let o=0;o<r;o++)st.rayo=st.pilotoAutomatico(),st.estado==="mejora"&&st.elegirMejora(0),st.paso(),o>r-600&&ye.efectos(st),st.eventos.length=0;return Dl=st.derribos,st}function LS(){return{semilla:Ur,oleada:li("oleada",3),masivo:li("masivo",0),dios:Pe.get("dios")==="1",t0:li("t0",11),baterias:li("baterias",2),contador:Pe.get("contador")==="1",sinBombas:Pe.get("bombas")==="0",ultimo:li("ultimo",-1),cam:Pe.get("cam")==="juego"?"juego":Pe.get("cam")==="sigue"?"sigue":Pe.get("cam")==="barco"?"barco":Pe.get("cam")==="acerca"?"acerca":"cine",oleadas:Pe.get("dios")==="1"?0:void 0,lento:Pe.get("lento")==="1",batalla:Cl?.id,nombres:Pe.get("nombres")!=="0"}}const Wd=70,Ts=ye.renderer.domElement;Ts.style.touchAction="none";Ts.addEventListener("pointerdown",i=>{Ce==="juego"&&!Ke&&(Ke={x:i.clientX,y:i.clientY,id:i.pointerId},Ts.setPointerCapture(i.pointerId),DS())});function DS(){document.body.classList.remove("pista");try{We?.setItem("flak.pista","1")}catch{}}function _c(){let i=!1;try{i=We?.getItem("flak.pista")==="1"}catch{}document.body.classList.toggle("pista",!i)}Ts.addEventListener("pointermove",i=>{Ke&&i.pointerId===Ke.id&&(Ke.x=i.clientX,Ke.y=i.clientY)});const Xd=i=>{Ke&&i.pointerId===Ke.id&&(Ke=null)};Ts.addEventListener("pointerup",Xd);Ts.addEventListener("pointercancel",Xd);const cn={};function Xn(i,t,e=!1){return cn[i]===t?!1:(cn[i]=t,e?Mt(i).innerHTML=t:Mt(i).textContent=t,!0)}function IS(){const i=Mt("#guia");i.offsetHeight>0&&(Mt("#b-saltar").style.top=`${i.offsetTop+i.offsetHeight+8}px`)}const NS=16;let qd=!1,Yd=[],$d=0;function US(i){qd=i,document.body.classList.toggle("nombres",i);const t=Array.from(document.querySelectorAll("#nombres .nb"));t.forEach((e,n)=>{const s=st.barcos[n];e.querySelector("b").textContent=s?s.nombre.toUpperCase():"",e.classList.remove("hundido"),e.style.visibility="hidden",cn[`nb${n}`]=""}),Yd=t.map((e,n)=>i&&st.barcos[n]?e.offsetWidth:0),$d=i&&t[0]?t[0].offsetHeight:0}function OS(){const i=st.barcos.map(e=>ye.pantalla({x:e.x,y:NS,z:e.z})),t=aS(i,Yd,$d,{w:innerWidth,h:innerHeight});document.querySelectorAll("#nombres .nb").forEach((e,n)=>{const s=t[n],a=!!st.barcos[n]?.hundido,r=s?`${s.x},${s.y},${s.flecha},${s.linea},${a?1:0}`:"";if(cn[`nb${n}`]!==r){if(cn[`nb${n}`]=r,!s){e.style.visibility="hidden";return}e.style.visibility="visible",e.style.transform=`translate(${s.x}px, ${s.y}px)`,e.style.setProperty("--f",`${s.flecha}px`),e.style.setProperty("--l",`${s.linea}px`),e.classList.toggle("hundido",a)}})}function FS(){if(Ce==="cine"&&document.body.classList.contains("contador")&&Xn("#contador-n",String(st.derribos-Dl)),Ce==="cine"&&st.opc.ultimo>=0){const n=Math.round(st.barcos[st.opc.ultimo].vida),s=`${n}%`;if(cn["#ultimo-i"]!==s){cn["#ultimo-i"]=s;const a=Mt("#ultimo-i");a.style.width=s,a.classList.toggle("rojo",n<=30)}}if(Ce==="cine"&&qd&&OS(),Ce!=="juego")return;if(Cn){const n=Cn.estado;Xn("#ola",Ct("hud.tuto",{n:n.paso+1})),Xn("#guia-t",Ct(`tuto.${n.paso}`));const s=Xn("#guia-x",Ct(`tuto.${n.paso}.t`));Xn("#guia-n",n.progreso),s&&IS()}else Xn("#ola",Bi?Ct("hud.oleada",{n:st.oleada}):Ct("hud.oleadaDe",{n:st.oleada,t:st.opc.oleadas}));Xn("#puntos",String(st.puntos)),Xn("#arsenal",GS(),!0);const i=st.frenesi?"1":"";cn.frenesi!==i&&(cn.frenesi=i,document.body.classList.toggle("frenesi",!!i)),Xn("#barcos",st.barcos.map(n=>`<div class="barco ${n.hundido?"hundido":""}"><span>${n.nombre}</span><i style="width:${Math.round(n.vida)}%"></i></div>`).join(""),!0);const t=Mt("#mira"),e=Ke?`translate(${Math.round(Ke.x)}px, ${Math.round(Ke.y-Wd)}px)`:"";cn.mira!==e&&(cn.mira=e,e?(t.style.display="block",t.style.transform=e):t.style.display="none")}const fr=new IM;function zS(i){if(Ce==="cine"||document.hidden||Ud||he.calidad!=="auto"||!fr.anota(i))return;const t=fr.mediana>1e3/28;!ye.aligera(t)&&t&&(fr.limiteMs=1/0)}function BS(i){let t=0;for(let e=1;e<=i;e++)t+=ch(e);return t}function GS(){const i=[];for(const t of st.mejoras)i.includes(t)||i.push(t);return i.map(t=>{const e=st.nivel(t);return`<span>${Fl[t].icono}${e>1?`<sub>×${e}</sub>`:""}</span>`}).join("")}function ds(i,t=1600){const e=Mt("#aviso");e.textContent=i,e.classList.remove("ver"),e.offsetWidth,e.classList.add("ver"),setTimeout(()=>e.classList.remove("ver"),t)}function HS(){const i=Mt("#mejoras");i.innerHTML=`<h2>${Ct("mejoras.titulo")}</h2>`+st.ofertas.map((t,e)=>{const n=Fl[t],s=st.nivel(t)+1,a=oh.includes(t)&&s>1?` <em>${Ct("mejora.nivel",{n:s})}</em>`:"";return`<button data-i="${e}"><b>${n.icono}</b><strong>${Ct(`mejora.${t}`)}${a}</strong><small>${Ct(gS(t,!!pi?.altaMar))}</small></button>`}).join(""),i.querySelectorAll("button").forEach(t=>t.addEventListener("click",()=>{st.elegirMejora(+t.dataset.i),i.classList.remove("ver")})),i.classList.add("ver")}function Il(i){let t=0;try{t=+(We?.getItem("flak.mejor."+i)||0)||0}catch{}return Math.max(Ze.raids[String(i)]?.mejor??0,t)}function kS(){const i=st.oleada,t=Ze.sinFin.oleada,e=ua(t),n=Id(Ze,{semilla:st.opc.semilla,puntos:st.puntos,victoria:!1,derribos:st.derribos,hundidos:3-st.vivos,delDia:!1,sinFin:i});Ze=n.progreso,Ld(We,Ze);const s=ua(Ze.sinFin.oleada),a=s.nivel>e.nivel,r=ha(s.nivel).toUpperCase();Mt("#fin-titulo").textContent=Ct("fin.oleada",{n:i}),Mt("#fin-datos").innerHTML=Ct("fin.sinfinDatos",{d:st.derribos,p:`<b>${st.puntos}</b>`})+"<br>"+Ct("fin.sinfinMejor",{o:Ze.sinFin.oleada,p:Ze.sinFin.puntos})+(n.record&&t>0?`<br><span class="nuevo">${Ct("fin.record")}</span>`:"")+`<br><span class="rango">${a?Ct("fin.ascenso",{r}):r}</span>`+(s.siguiente?`<br><small>${Ct("fin.siguiente",{o:s.siguiente.oleada,r:ha(s.nivel+1)})}</small>`:""),document.body.classList.remove("pista"),Mt("#fin").classList.add("ver")}function VS(i){const t=yf(Ci,i.id,st.puntos,st.victoria);Ci=t.progreso,Ef(We,Ci),Mt("#fin-titulo").textContent=Ct(st.victoria?"fin.ganado":"fin.perdido"),Mt("#fin-datos").innerHTML=`<b>${Ct(`bat.${i.id}.t`)}</b><br>`+Ct("fin.datos",{d:st.derribos,v:st.vivos})+"<br>"+Ct("fin.puntos",{p:`<b>${st.puntos}</b>`,m:Ci[i.id].mejor})+(t.record?`<br><span class="nuevo">${Ct("fin.record")}</span>`:""),Mt("#fin-hist").innerHTML=`<b>${Ct("bat.historia")}</b>${Ct(`bat.${i.id}.h`)}`,document.body.classList.remove("pista"),Mt("#fin").classList.add("ver")}function WS(){if(Mt("#fin-hist").innerHTML="",pi){VS(pi);return}if(Bi){kS();return}const i=st.opc.semilla,t=i===vn,e=Il(i);Ze=Id(Ze,{semilla:i,puntos:st.puntos,victoria:st.victoria,derribos:st.derribos,hundidos:3-st.vivos,delDia:t}).progreso,Ld(We,Ze);try{st.puntos>e&&We?.setItem("flak.mejor."+i,String(st.puntos))}catch{}const s=st.puntos>e&&st.puntos>0,a=t?Ze.racha:0;Mt("#fin-titulo").textContent=Ct(st.victoria?"fin.ganado":"fin.perdido"),Mt("#fin-datos").innerHTML=Ct("fin.datos",{d:st.derribos,v:st.vivos})+"<br>"+Ct("fin.puntos",{p:`<b>${st.puntos}</b>`,m:Il(i)})+(st.rachaMax>=3?`<br>${Ct("fin.rachaMax",{n:st.rachaMax})}`:"")+(s?`<br><span class="nuevo">${Ct("fin.record")}</span>`:"")+(a>1?`<br><span class="racha">${Ct("fin.racha",{n:a})}</span>`:""),document.body.classList.remove("pista"),Mt("#fin").classList.add("ver")}const ih=i=>Ct(`aj.${i}`),wo=i=>Ct(i?"aj.si":"aj.no");function ga(){const i=(n,s,a)=>{const r=Mt(n);r.querySelector("b").textContent=s,a!==void 0&&r.setAttribute("aria-pressed",String(a))};i("#a-calidad",ih(he.calidad)+(he.calidad==="auto"?` · ${ih(ye.calidad)}`:"")),i("#a-sonido",wo(he.sonido),he.sonido),i("#a-vibra",ta?wo(he.vibracion):Ct("aj.na"),he.vibracion&&ta),Mt("#a-vibra").disabled=!ta,i("#a-noche",wo(he.noche),he.noche),i("#a-idioma",he.idioma==="auto"?`${Ct("aj.auto")} · ${pc().toUpperCase()}`:Ct(`aj.${he.idioma}`));const t=Ze,e=ES(t,7);Mt("#a-hoja").innerHTML=`<div class="cifras"><span><b>${t.partidas}</b>${Ct("hoja.partidas")}</span><span><b>${t.victorias}</b>${Ct("hoja.victorias")}</span><span><b>${t.derribos}</b>${Ct("hoja.derribos")}</span><span><b>${Nd(t,vn)}</b>${Ct("hoja.racha")}</span><span><b>${t.mejorRacha}</b>${Ct("hoja.mejorRacha")}</span><span><b>${t.sinFin.oleada}</b>${Ct("hoja.oleada")}</span><span class="ancha"><b>${ha(ua(t.sinFin.oleada).nivel)}</b>${Ct("hoja.rango")}</span></div>`+(e.length?`<ol>${e.map(n=>`<li><span>${qS(n.semilla)}</span><span>${Ct(n.victoria?"hoja.aguanto":"hoja.cayo")}</span><b>${n.mejor}</b></li>`).join("")}</ol>`:`<p>${Ct("hoja.vacia")}</p>`)}function XS(i){return new Date(Math.floor(i/1e4),Math.floor(i/100)%100-1,i%100)}function qS(i){const t=Rr(XS(i));return t>=1?Ct("hoja.raid",{n:t}):`${i%100}/${Math.floor(i/100)%100}/${Math.floor(i/1e4)}`}function YS(){ga(),Mt("#ajustes").classList.add("ver")}function Jd(){Mt("#ajustes").classList.remove("ver")}function Zd(i){i(),Nr(We,he)?location.reload():ga()}function Nl(){Ce="menu",document.body.dataset.modo="menu",ma(),Mt("#fin").classList.remove("ver"),Mt("#mejoras").classList.remove("ver"),Kd(),Gi({semilla:vn,oleada:2,t0:9,cam:"cine",oleadas:0,dios:!0})}function Kd(){const i=Nd(Ze,vn);Mt("#raid").textContent=Ct("menu.info",{n:Rr(),b:rh(vn,Ro)+BS(Ro),m:Il(vn)})+(i>0?` · 🔥 ${i}`:"");const t=Pi.filter(n=>Ci[n.id]?.partidas);Mt("#batallas-i").textContent=t.length?Ct("menu.batallasInfo",{g:Pi.filter(n=>Ci[n.id]?.ganada).length,n:Pi.length}):"";const e=Ze.sinFin;Mt("#sinfin-i").textContent=e.partidas?Ct("menu.sinfinInfo",{o:e.oleada,r:ha(ua(e.oleada).nivel)}):""}function ws(i,t=!1){Ce="juego",document.body.dataset.modo="juego",ma(),Mt("#fin").classList.remove("ver"),document.body.classList.remove("tuto"),Bi=t,pi=null,Gi({semilla:i,cam:"juego",oleadas:t?0:Ro,ayuda:1,arsenal:!0}),vc=new mc,_c(),ds(t?Ct("aviso.sinfin"):i===vn?Ct("aviso.raid",{n:Rr()}):Ct("aviso.oleada",{n:1}))}function wr(i){Ce="juego",document.body.dataset.modo="juego",ma(),Mt("#fin").classList.remove("ver"),Mt("#brief").classList.remove("ver"),Mt("#batallas").classList.remove("ver"),document.body.classList.remove("tuto"),Bi=!1,pi=i,Gi({semilla:i.semilla,batalla:i.id,cam:"juego",ayuda:1,arsenal:!0}),vc=new mc,_c(),ds(Ct(`bat.${i.id}.t`),2200)}function jd(i){if(ca(i.luz)===ca(gc)){wr(i);return}try{sessionStorage.setItem(Pl,i.id),location.reload()}catch{wr(i)}}function Qd(){Mt("#bat-lista").innerHTML=Pi.map(i=>{const t=Ci[i.id];return`<button class="opcion bat" data-id="${i.id}"><span><strong>${Ct(`bat.${i.id}.t`)}</strong><small>${Ct(`bat.${i.id}.l`)}</small></span><b>${t?.ganada?`✓ ${Ct("bat.ganada")}<br>`:""}${t?.mejor?Ct("bat.mejor",{p:t.mejor}):""}</b></button>`}).join(""),Mt("#bat-lista").querySelectorAll(".bat").forEach(i=>i.addEventListener("click",()=>tf(Kn(i.dataset.id)))),Mt("#batallas").classList.add("ver")}let Ul=null;function tf(i){Ul=i,Mt("#brief-l").textContent=Ct(`bat.${i.id}.l`),Mt("#brief-t").textContent=Ct(`bat.${i.id}.t`),Mt("#brief-i").textContent=Ct(`bat.${i.id}.i`),Mt("#batallas").classList.remove("ver"),Mt("#brief").classList.add("ver")}Mt("#b-batallas").addEventListener("click",Qd);Mt("#bat-cerrar").addEventListener("click",()=>Mt("#batallas").classList.remove("ver"));Mt("#batallas").addEventListener("click",i=>{i.target===Mt("#batallas")&&Mt("#batallas").classList.remove("ver")});Mt("#brief-ir").addEventListener("click",()=>{Ul&&jd(Ul)});Mt("#brief-no").addEventListener("click",()=>{Mt("#brief").classList.remove("ver"),Qd()});function $S(){try{return We?We.getItem("flak.tutorial")==="1":!0}catch{return!0}}function xc(i){Ce="juego",document.body.dataset.modo="juego",ma(),Mt("#fin").classList.remove("ver"),Gi({semilla:1,cam:"juego",guion:!0,dios:!0,oleadas:0}),Cn=new eS(st),Bd=i,document.body.classList.add("tuto"),_c(),cn["#guia-t"]="",Mt("#guia").classList.remove("cambia"),Mt("#guia").offsetWidth,Mt("#guia").classList.add("cambia")}function ef(){try{We?.setItem("flak.tutorial","1")}catch{}document.body.classList.remove("tuto"),Ke=null,ws(Bd)}Mt("#b-raid").addEventListener("click",()=>$S()?ws(vn):xc(vn));Mt("#b-tuto").addEventListener("click",()=>xc(vn));Mt("#b-saltar").addEventListener("click",i=>{i.stopPropagation(),Cn&&ef()});const nf=()=>1e8+(Math.random()*19e8|0);Mt("#b-libre").addEventListener("click",()=>ws(nf(),!0));Mt("#b-otra").addEventListener("click",()=>pi?wr(pi):Bi?ws(nf(),!0):ws(st.opc.semilla));Mt("#b-menu").addEventListener("click",()=>ca(gc)!==ca(zd)?location.reload():Nl());Mt("#b-sonido").addEventListener("click",Vd);kd();Mt("#b-noche").setAttribute("aria-pressed",String(ye.paleta.nombre==="night"));const sf=()=>Zd(()=>{he.noche=!he.noche});Mt("#b-noche").addEventListener("click",sf);Mt("#b-ajustes").addEventListener("click",YS);Mt("#a-cerrar").addEventListener("click",Jd);Mt("#ajustes").addEventListener("click",i=>{i.target===Mt("#ajustes")&&Jd()});Mt("#a-calidad").addEventListener("click",()=>Zd(()=>{he.calidad=xS(he.calidad)}));Mt("#a-sonido").addEventListener("click",Vd);Mt("#a-vibra").addEventListener("click",()=>{if(he.vibracion=!he.vibracion,Nr(We,he),ga(),he.vibracion&&ta)try{navigator.vibrate(40)}catch{}});Mt("#a-noche").addEventListener("click",sf);Mt("#a-idioma").addEventListener("click",()=>{he.idioma=pS(he.idioma),Nr(We,he),Fd(),ga(),Kd()});document.addEventListener("click",i=>{i.target.closest("button")&&Te?.clic()});const JS=new Set($s.map(i=>i.oleada).filter(i=>i>0));let fs=-1,os=0;function af(i){requestAnimationFrame(af),fs>=0&&zS(i-fs);const t=NM(i,fs);fs=i;const e=ln?ln.factorEn(gs):1;ln?(gs+=t,os=ln.sim(gs)-Tr*Ft):os+=t,Ll+=t*e;let n=0;for(;os>=Ft-1e-9&&n<6;){os-=Ft,n++,Tr++,Ce==="juego"?st.rayo=Ke?ye.rayo(Ke.x,Ke.y-Wd):null:st.rayo=st.pilotoAutomatico(),Ce!=="juego"&&st.estado==="mejora"&&st.elegirMejora(0);const s=st.estado;if(st.paso(),Cn&&Ce==="juego"){if(Cn.avanza(Ft)){const a=Mt("#guia");a.classList.remove("cambia"),a.offsetWidth,a.classList.add("cambia"),Te?.clic()}if(Cn.terminado){ye.efectos(st),st.eventos.length=0,ef();break}}else if(Ce==="juego"){for(const a of st.eventos)a.k==="oleada"&&a.n>1&&ds(Ct("aviso.oleada",{n:a.n})),a.k==="hundido"&&ds(Ct("aviso.hundido",{barco:st.barcos[a.barco].nombre.toUpperCase()}),1400),a.k==="racha"&&ds(Ct("aviso.racha",{n:a.n}),1400);if(RS(st.eventos),Bi){for(const a of st.eventos)if(a.k==="oleada"&&a.n>1){const r=ua(a.n);JS.has(a.n)&&ds(Ct("aviso.rango",{n:a.n,r:ha(r.nivel).toUpperCase()}),1800)}}s==="jugando"&&st.estado==="mejora"&&HS(),s!=="fin"&&st.estado==="fin"&&setTimeout(WS,1800)}else st.estado==="fin"&&Ce==="menu"&&Gi({semilla:vn,oleada:2,t0:9,cam:"cine",oleadas:0,dios:!0});if(ye.efectos(st),Te)for(const a of Gd.paso(st.eventos,st,st.t))Te.toca(a);st.eventos.length=0}Te&&!(wS++&3)&&Te.ambiente($M(st)),ye.lento=ln&&ln.factor<1?(1-e)/(1-ln.factor):0,ye.pinta(st,t*e,Ll,ln?Math.min(Ft,Math.max(0,os)):0),FS()}window.flak={reiniciar:i=>(window.__zcongelar?.(),Ce="cine",document.body.dataset.modo="cine",Gi({cam:"cine",...i})),get sim(){return st},get lento(){return ln?{remate:wi,tReal:gs,factor:ln.factorEn(gs),alargue:ln.alargue,simT:Tr*Ft}:null},remate:i=>Td(()=>new Co({...i,semilla:i.semilla??Ur,ultimo:i.ultimo??-1,hundeEn:i.hundeEn??((i.ultimo??-1)>=0?(i.t0??0)-2:0)}),i.t0??0,void 0,void 0,i.cam),tutorial:()=>(xc(vn),Cn.estado),get pasoTutorial(){return Cn?Cn.estado:null},sinFin:i=>(ws(i,!0),st),estado:()=>({sinFin:Bi,t:st.t,oleada:st.oleada,derribos:st.derribos,aviones:st.aviones.length,barcos:st.barcos.map(i=>Math.round(i.vida)),estado:st.estado}),bombarderosDelRaid:rh,numeroDeRaid:Rr,semillaDelDia:sh,BATALLAS:Pi,briefing:i=>{const t=Kn(i);return t&&tf(t),!!t},batalla:i=>{const t=Kn(i);return t&&jd(t),!!t},get batallaActual(){return pi?.id??null},sonidoToma:async i=>{const t=await ff(()=>import("./offline-Cltfdcs_.js"),[]),e=await t.renderizaToma(i),n=t.aWav(e);let s="";for(let a=0;a<n.length;a+=32768)s+=String.fromCharCode(...n.subarray(a,a+32768));return{wav:btoa(s),...t.medidas(e)}},pantalla:i=>ye.pantalla(i),get sonido(){return Te?Te.ctx.state:"sin crear"},get muestras(){return Te?Te.muestras:0},get ultimoAudio(){return{...Ed}},get calidad(){return{calidad:Od,dpr:ye.renderer.getPixelRatio(),bloom:!!ye.comp,sombras:ye.renderer.shadowMap.enabled}},get ajustes(){return{...he}},get progreso(){return Ze},get idioma(){return pc()}};document.addEventListener("visibilitychange",()=>{if(fs=-1,fr.reinicia(),Te){const i=Te.ctx;document.hidden?i.suspend():Or()&&i.resume()}});vi?(document.body.dataset.modo="cine",Gi(LS())):Ar?(Nl(),wr(Ar)):Nl();document.body.classList.add("listo");requestAnimationFrame(af);export{Sd as A,th as C,Ft as D,yd as P,qn as R,Co as S,$M as a,Td as b,Kn as c};
