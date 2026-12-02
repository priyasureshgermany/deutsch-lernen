/* A section page opens one of its own parts when index.html asks: the start
   page's „Test“ taps the section's „Test“ button ({dlOpen: selector}; "a||b":
   the first that is there). The page may still be building, so it looks again
   for a few seconds. */
(function(){
if(parent===window)return;
addEventListener("message",e=>{if(e.origin!==location.origin||!e.data)return;
 if(e.data.dlOpen){const alts=e.data.dlOpen.split("||"),t0=Date.now();
  /* the first choice that is there: a button is tapped, anything else scrolled to */
  (function tap(){for(const sel of alts){const el=[...document.querySelectorAll(sel)].find(x=>x.getClientRects().length);
    if(el){if(el.matches("button,a"))el.click();else el.scrollIntoView({block:"start",behavior:"smooth"});return}}
   if(Date.now()-t0<4000)setTimeout(tap,150)})()}});
})();
