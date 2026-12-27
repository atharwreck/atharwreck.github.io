import{a as D}from"./chunk-5IC2QNEL.js";import{c as I,d as q}from"./chunk-KZYUGTFA.js";var r=I(D(),1),f=I(q(),1),c=12,S=60,x=16,g=c*S/2,$="(min-width: 1000px)",d='[data-framer-name="Work"]',s=d+' > [data-framer-name="Project Grid"]',W=d+' > [data-framer-name="Home Arrows"]',G="home-view",k="home-row-move",v=g;try{performance.getEntriesByType("navigation")[0]?.type!=="back_forward"&&sessionStorage.removeItem("home-row-pos");let n=Number(sessionStorage.getItem("home-row-pos"));n>0&&(v=n)}catch{}window.addEventListener("pagehide",()=>{try{sessionStorage.setItem("home-row-pos",String(g+(v-g)%c))}catch{}});var i=n=>'html[data-home-view="scroll"] '+n,N=i("div:has(> footer):has("+s+")"),_=`
@media ${$} {
    ${i(s)} { box-sizing: border-box; width: calc(100% + 80px) !important; margin: 0 -40px; padding: 0 40px !important; grid-template-columns: calc((100% - ${x*2}px) / 3) !important; gap: 0 !important; justify-content: start !important; overflow-x: auto; overflow-y: hidden; overscroll-behavior-x: contain; scrollbar-width: none; }
    ${i(s)}::-webkit-scrollbar { display: none; }
    ${i(s)}::before { content: ""; grid-area: 1 / 1; height: 1px; width: calc(${c*S} * (100% + ${x}px)); }
    ${i(s)} > * { grid-area: 1 / 1 !important; left: calc(var(--n) * (100% + ${x}px)); }
    ${Array.from({length:c},(n,o)=>`${s} > :nth-child(${o+1}) { --n: var(--card-${o}, ${o}); }`).join(`
    `)}
    /* The slider fills one screen: bar, row centred above the footer, footer. */
    ${N} { height: auto !important; min-height: 100vh !important; justify-content: flex-start !important; }
    ${i(d)} { flex: 1 0 auto !important; gap: 0 !important; padding-top: 32px !important; padding-bottom: 36px !important; }
    ${i(d)} > [data-framer-name="Wreck Set Go"] { margin-bottom: 30px; }
    ${i(W)} { margin: 17px 0 auto; }
    /* The template has an empty spacer above the footer. The home content takes that space instead. */
    ${N} > div:not(:has(${s})) { flex: none !important; }
    /* The arrows sit right under the row and move with it. The label above and the arrows below take equal space, so the row stays centred. */
    ${i(s)} { margin-block: auto 0; }
    html:not([data-home-view="scroll"]) ${W} { display: none !important; }
    /* Same distance from the top bar to the label as in the slider. */
    html:not([data-home-view="scroll"]) ${d} { padding-top: 32px !important; }
}
@media ${$} and (hover: none) {
    ${i(s)} { scroll-snap-type: x mandatory; scroll-padding: 0 40px; }
    ${i(s)} > * { scroll-snap-align: start; }
}
@media ${$} and (max-height: 860px) {
    ${i(d)} { padding-top: 20px !important; padding-bottom: 24px !important; }
    html:not([data-home-view="scroll"]) ${d} { padding-top: 20px !important; }
}
.home-switch { display: flex; justify-content: flex-end; align-items: center; gap: 6px; width: 100%; height: 100%; color: #000; font: 700 16px/1.1 Poppins, sans-serif; letter-spacing: -.044em; white-space: nowrap; }
.home-switch button { position: relative; border: 0; margin: 0; padding: 0 0 3px; background: none; color: #555; cursor: pointer; font: inherit; letter-spacing: inherit; border-bottom: 2px solid transparent; }
.home-switch button::after { content: ""; position: absolute; inset: -12px -5px; }
.home-switch button:hover { color: #000; }
.home-switch button[aria-pressed="true"] { color: #000; border-bottom-color: #000; }
.home-switch span { padding-bottom: 5px; }
.home-arrows { display: flex; justify-content: flex-end; gap: 10px; }
.home-arrows button { position: relative; width: 34px; height: 34px; padding: 0; border: 0; border-radius: 50%; background: #000; color: #00993B; cursor: pointer; display: grid; place-items: center; }
.home-arrows button::after { content: ""; position: absolute; inset: -8px -5px; }
:is(.home-switch, .home-arrows) button:focus-visible { outline: 3px solid #00993B; outline-offset: 3px; }
`;function z(){let n=document.documentElement,o=window.matchMedia($),m=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=[],a=v,b=0,p=0,E=0,e=null,M=()=>document.querySelector(s),u=()=>{let t=e?.firstElementChild;return!e||!t||!l[0]?x:(t.getBoundingClientRect().left-e.getBoundingClientRect().left+e.scrollLeft-40)/l[0]},L=()=>{v=a;for(let t=0;t<c;t++){let w=t+c*Math.round((a+1-t)/c);l[t]!==w&&n.style.setProperty("--card-"+t,String(l[t]=w))}},h=()=>{cancelAnimationFrame(p),p=0,e&&(e.style.scrollSnapType="")},y=()=>{h(),e=M(),!(!e||!o.matches)&&(L(),e.scrollLeft=a*u())},T=()=>{if(!e)return;let t=b-e.scrollLeft;if(Math.abs(t)<1.5||m){e.scrollLeft=b,h();return}e.scrollLeft+=t*.16+Math.sign(t)*.5,p=requestAnimationFrame(T)},A=t=>{!e||!o.matches||(b=t,e.style.scrollSnapType="none",p||(p=requestAnimationFrame(T)))},j=()=>p?b:e?.scrollLeft||0,P=t=>A((Math.round(j()/u())+t)*u()),R=t=>{!e||t.target!==e||!o.matches||(a=e.scrollLeft/u(),L(),window.clearTimeout(E),E=window.setTimeout(()=>{let w=Math.round((a-g)/c);p||!e||Math.abs(w)<S/4||(a-=w*c,L(),e.scrollLeft=a*u())},250))},C=t=>{if(!(t.ctrlKey||!o.matches||!t.target.closest?.(d))){if(Math.abs(t.deltaX)>Math.abs(t.deltaY))return h();t.preventDefault(),A(j()+t.deltaY*(t.deltaMode===1?32:1))}},K=t=>{t.altKey||t.metaKey||t.ctrlKey||t.shiftKey||t.key!=="ArrowRight"&&t.key!=="ArrowLeft"||(t.preventDefault(),P(t.key==="ArrowRight"?1:-1))},O=t=>P(t.detail),B=new MutationObserver(()=>{M()!==e&&y()});return y(),B.observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("scroll",R,{capture:!0,passive:!0}),document.addEventListener("wheel",C,{passive:!1}),document.addEventListener("touchstart",h,{passive:!0}),window.addEventListener("keydown",K),window.addEventListener("resize",y),window.addEventListener(k,O),()=>{h(),window.clearTimeout(E),B.disconnect(),document.removeEventListener("scroll",R,{capture:!0}),document.removeEventListener("wheel",C),document.removeEventListener("touchstart",h),window.removeEventListener("keydown",K),window.removeEventListener("resize",y),window.removeEventListener(k,O);for(let t=0;t<c;t++)n.style.removeProperty("--card-"+t)}}function F({style:n}){let[o,m]=(0,f.useState)("grid");(0,f.useEffect)(()=>{try{sessionStorage.getItem(G)==="scroll"&&m("scroll")}catch{}},[]),(0,f.useEffect)(()=>{if(document.documentElement.setAttribute("data-home-view",o),o==="scroll")return z()},[o]);let l=a=>{if(a!==o){v=g,m(a);try{sessionStorage.setItem(G,a)}catch{}}};return(0,r.jsxs)("div",{style:n,children:[(0,r.jsx)("style",{children:_}),(0,r.jsxs)("div",{className:"home-switch",role:"group","aria-label":"Project view",children:[(0,r.jsx)("span",{children:"view as:"}),(0,r.jsx)("button",{type:"button","aria-pressed":o==="grid",onClick:()=>l("grid"),children:"grid"}),(0,r.jsx)("span",{children:"/"}),(0,r.jsx)("button",{type:"button","aria-pressed":o==="scroll",onClick:()=>l("scroll"),children:"slider"})]})]})}function H({style:n}){let o=l=>window.dispatchEvent(new CustomEvent(k,{detail:l})),m={width:14.5,height:14.5,viewBox:"0 0 18 18",fill:"none",stroke:"currentColor",strokeWidth:2.5};return(0,r.jsxs)("div",{className:"home-arrows",style:n,children:[(0,r.jsx)("button",{type:"button","aria-label":"Previous project",onClick:()=>o(-1),children:(0,r.jsx)("svg",{...m,children:(0,r.jsx)("path",{d:"M17 9H2M8 2 2 9l6 7"})})}),(0,r.jsx)("button",{type:"button","aria-label":"Next project",onClick:()=>o(1),children:(0,r.jsx)("svg",{...m,children:(0,r.jsx)("path",{d:"M1 9h15M10 2l6 7-6 7"})})})]})}function V(n){return n.part==="arrows"?(0,r.jsx)(H,{style:n.style}):(0,r.jsx)(F,{style:n.style})}export{V as default};
