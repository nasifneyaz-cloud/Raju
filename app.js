(function(){
"use strict";window.__ok=1;
var d=document,root=d.documentElement,C=window.RAJU_CONTACT||{},B=d.body.dataset;
var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
function $(i){return d.getElementById(i)}
function all(s){return Array.prototype.slice.call(d.querySelectorAll(s))}
root.classList.add("js");

/* contact: buttons stay off unless a valid number is configured */
function clean(n){n=String(n||"").replace(/[\s-]/g,"");return /^\+\d{10,15}$/.test(n)?n.slice(1):""}
var ph=clean(C.phone),wa=clean(C.whatsapp);
if(!$("dock2")&&!$("waform")){}else{if(ph){all("[data-call]").forEach(function(a){a.href="tel:+"+ph;a.hidden=false});var k=$("dock2");if(k){k.href="tel:+"+ph;k.textContent="Call"}}
if(wa){all("[data-wa]").forEach(function(a){a.href="https://wa.me/"+wa;a.hidden=false});if($("waform"))$("waform").hidden=false}
if((ph||wa)&&$("needs"))$("needs").hidden=true;}
var form=$("waform");
if(form&&wa)form.addEventListener("submit",function(e){e.preventDefault();var i=$("wi"),n=$("wn"),er=$("wi-e");
 if(!i.value.trim()){er.textContent="Please tell us what you are looking for.";i.setAttribute("aria-invalid","true");i.focus();return}
 er.textContent="";i.removeAttribute("aria-invalid");
 var t="Hello Raju Store, "+(n.value.trim()?"this is "+n.value.trim()+". ":"")+"I would like to ask about: "+i.value.trim();
 location.href="https://wa.me/"+wa+"?text="+encodeURIComponent(t)});

/* open/closed badge, listed hours 9:00 to 22:00 IST */
function ist(){var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",weekday:"long",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(new Date()),o={};p.forEach(function(x){o[x.type]=x.value});return{d:o.weekday,m:(+o.hour%24)*60+ +o.minute}}
function badge(){try{var t=ist(),open=t.m>=+B.o&&t.m<+B.c;all(".ob").forEach(function(b){b.className="badge ob"+(open?"":" closed");b.lastChild.textContent=open?"Open now · listed till "+B.ct:"Closed · listed to open "+B.ot});all("tr[data-d]").forEach(function(r){r.className=r.getAttribute("data-d")===t.d?"today":""})}catch(e){}}
badge();setInterval(badge,60000);

/* mobile menu */
var btn=$("mbtn"),nav=$("mnav"),isOpen=false;
function menu(o){isOpen=o;nav.classList.toggle("open",o);btn.setAttribute("aria-expanded",String(o));btn.setAttribute("aria-label",o?"Close menu":"Open menu")}
btn.addEventListener("click",function(){menu(!isOpen)});
nav.addEventListener("click",function(e){if(e.target.closest("a"))menu(false)});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&isOpen){menu(false);btn.focus()}});
d.addEventListener("click",function(e){if(isOpen&&!e.target.closest("header"))menu(false)});
matchMedia("(min-width:860px)").addEventListener("change",function(e){if(e.matches)menu(false)});

/* motion */

all(".rv").forEach(function(el){var sibs=Array.prototype.filter.call(el.parentNode.children,function(x){return x.classList.contains("rv")});el.style.setProperty("--d",(sibs.indexOf(el)%4)*.08+"s")});
var svgs=all("svg.dr");
if(!rm&&"IntersectionObserver" in window)svgs.forEach(function(s){all_shapes(s).forEach(function(el){try{var L=el.getTotalLength();el.style.strokeDasharray=L;el.style.strokeDashoffset=L}catch(e){}})});
function all_shapes(s){return Array.prototype.slice.call(s.querySelectorAll("path,rect,circle"))}
function drawIn(s){all_shapes(s).forEach(function(el){el.style.transition="stroke-dashoffset 1.2s cubic-bezier(.2,.75,.25,1)";el.style.strokeDashoffset="0"})}
function countUp(el){var to=+el.getAttribute("data-count"),dec=+el.getAttribute("data-dec")||0,t0=performance.now(),fin=el.textContent;function f(t){var p=Math.min((t-t0)/1500,1),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);else el.textContent=fin}requestAnimationFrame(f)}
if("IntersectionObserver" in window&&!rm){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;io.unobserve(t);if(t.classList.contains("rv"))t.classList.add("in");if(t.tagName==="svg")drawIn(t);if(t.hasAttribute("data-count"))countUp(t)})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
 all(".rv,svg.dr,[data-count]").forEach(function(el){io.observe(el)});
}else{all(".rv").forEach(function(el){el.classList.add("in")})}

/* scroll progress + gentle hero drift (one rAF-throttled listener) */
var prog=$("prog"),top=$("top"),tick=false;
function onScroll(){tick=false;var y=window.scrollY||0,m=root.scrollHeight-innerHeight;prog.style.transform="scaleX("+(m>0?Math.min(y/m,1):0)+")";if(y<900)top.style.setProperty("--sy",y)}
if(!rm){addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll()}

/* pointer-only touches: spotlight and magnetic buttons (skipped on touch devices) */
if(fine&&!rm){
 top.addEventListener("pointermove",function(e){var r=top.getBoundingClientRect();top.style.setProperty("--x",(e.clientX-r.left)+"px");top.style.setProperty("--y",(e.clientY-r.top)+"px")});
 all(".btn").forEach(function(b){b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+(e.clientX-r.left-r.width/2)*.2+"px,"+(e.clientY-r.top-r.height/2)*.3+"px)"});b.addEventListener("pointerleave",function(){b.style.transform=""})});
}
})();