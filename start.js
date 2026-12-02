/* Startseite – the ☆ in a section's label row (next to „Test“ in A1 / B1)
   makes this section the app's welcome page. index.html keeps which one
   (dl:start) and tells each page whether it is the one ({dlStartIs}); a tap
   here asks it to switch ({dlStar}).
   The welcome page opens a part of the section – Karten, Test, Satzbau … –
   by asking the page to tap one of its own buttons ({dlOpen: selector}); the
   page may still be building, so it looks again for a few seconds. */
(function(){
if(parent===window)return;
const say=m=>{try{parent.postMessage(m,location.origin)}catch(e){}};
const css=document.createElement("style");
css.textContent=`.dl-star{touch-action:manipulation;font:inherit;font-size:12.5px;font-weight:800;display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border:1px solid var(--line);border-radius:999px;background:transparent;color:var(--muted);cursor:pointer;line-height:1.3;white-space:nowrap}
.dl-star b{font-size:14px;line-height:1}
.dl-star[aria-pressed="true"]{border-color:var(--a2);color:var(--a2);background:color-mix(in srgb,var(--a2) 12%,transparent)}
.ladder .dl-star{margin-left:auto}
.ladder .tz-entry+.dl-star{margin-left:0}
.dl-star.alone{float:right;margin:2px 0 0 10px}`;
document.head.appendChild(css);
const b=document.createElement("button");b.type="button";b.className="dl-star";
function draw(on){b.setAttribute("aria-pressed",String(on));b.innerHTML=`<b aria-hidden="true">${on?"★":"☆"}</b>Startseite`;
 b.title=on?"Startseite: die App öffnet hier – tippen zum Entfernen":"Als Startseite wählen: die App öffnet beim nächsten Mal hier";b.setAttribute("aria-label",b.title)}
draw(false);
b.onclick=()=>say({dlStar:true});
/* after the page's own scripts, so it stands right of „Test“ */
function place(){const hero=document.querySelector("header.hero");if(!hero)return;const lad=hero.querySelector(".ladder");
 if(lad)lad.appendChild(b);else{b.classList.add("alone");hero.prepend(b)}say({dlStarReady:true})}
if(document.readyState==="loading")addEventListener("DOMContentLoaded",place);else place();
addEventListener("message",e=>{if(e.origin!==location.origin||!e.data)return;
 if("dlStartIs" in e.data)draw(!!e.data.dlStartIs);
 if(e.data.dlOpen){const alts=e.data.dlOpen.split("||"),t0=Date.now();
  /* the first choice that is there: a button is tapped, anything else scrolled to */
  (function tap(){for(const sel of alts){const el=[...document.querySelectorAll(sel)].find(x=>x.getClientRects().length);
    if(el){if(el.matches("button,a"))el.click();else el.scrollIntoView({block:"start",behavior:"smooth"});return}}
   if(Date.now()-t0<4000)setTimeout(tap,150)})()}});
})();
