import{jsx as _jsx,jsxs as _jsxs}from"react/jsx-runtime";import{useEffect,useState}from"react";/*
 * Desktop home views. "grid" (the default) is the normal grid, "scroll" turns it into one endless row.
 * Phones never get this: the CSS starts at 1000px and both instances are hidden on the Phone breakpoint.
 *
 * The endless row is a very wide track, LAPS laps long, that starts in the middle lap. There is one copy of each
 * card, and it always sits in the lap nearest to the screen, so there is no seam. Card positions live in CSS
 * variables on the html element, so they survive React re-rendering the cards.
 */const COUNT=12;const LAPS=60;const GAP=16;const START=COUNT*LAPS/2;const DESKTOP="(min-width: 1000px)";const WORK='[data-framer-name="Work"]';const GRID=WORK+' > [data-framer-name="Project Grid"]';const ARROWS=WORK+' > [data-framer-name="Home Arrows"]';const STORE="home-view";const MOVE="home-row-move";// Kept only for the browser's Back and Forward. A refresh or a link to the home page starts at the first project.
let savedPos=START;try{if(performance.getEntriesByType("navigation")[0]?.type!=="back_forward")sessionStorage.removeItem("home-row-pos");const p=Number(sessionStorage.getItem("home-row-pos"));if(p>0)savedPos=p;}catch{}
window.addEventListener("pagehide",()=>{try{sessionStorage.setItem("home-row-pos",String(START+((savedPos-START)%COUNT)));}catch{}});
const on=selector=>'html[data-home-view="scroll"] '+selector;// The whole page frame around the bar, the home content and the footer.
const PAGE=on("div:has(> footer):has("+GRID+")");const css=`
@media ${DESKTOP} {
    ${on(GRID)} { box-sizing: border-box; width: calc(100% + 80px) !important; margin: 0 -40px; padding: 0 40px !important; grid-template-columns: calc((100% - ${GAP*2}px) / 3) !important; gap: 0 !important; justify-content: start !important; overflow-x: auto; overflow-y: hidden; overscroll-behavior-x: contain; scrollbar-width: none; }
    ${on(GRID)}::-webkit-scrollbar { display: none; }
    ${on(GRID)}::before { content: ""; grid-area: 1 / 1; height: 1px; width: calc(${COUNT*LAPS} * (100% + ${GAP}px)); }
    ${on(GRID)} > * { grid-area: 1 / 1 !important; left: calc(var(--n) * (100% + ${GAP}px)); }
    ${Array.from({length:COUNT},(_,i)=>`${GRID} > :nth-child(${i+1}) { --n: var(--card-${i}, ${i}); }`).join("\n    ")}
    /* The slider fills one screen: bar, row centred above the footer, footer. */
    ${PAGE} { height: auto !important; min-height: 100vh !important; justify-content: flex-start !important; }
    ${on(WORK)} { flex: 1 0 auto !important; gap: 0 !important; padding-top: 32px !important; padding-bottom: 36px !important; }
    ${on(WORK)} > [data-framer-name="Wreck Set Go"] { margin-bottom: 30px; }
    ${on(ARROWS)} { margin: 17px 0 auto; }
    /* The template has an empty spacer above the footer. The home content takes that space instead. */
    ${PAGE} > div:not(:has(${GRID})) { flex: none !important; }
    /* The arrows sit right under the row and move with it. The label above and the arrows below take equal space, so the row stays centred. */
    ${on(GRID)} { margin-block: auto 0; }
    html:not([data-home-view="scroll"]) ${ARROWS} { display: none !important; }
    /* Same distance from the top bar to the label as in the slider. */
    html:not([data-home-view="scroll"]) ${WORK} { padding-top: 32px !important; }
}
@media ${DESKTOP} and (hover: none) {
    ${on(GRID)} { scroll-snap-type: x mandatory; scroll-padding: 0 40px; }
    ${on(GRID)} > * { scroll-snap-align: start; }
}
@media ${DESKTOP} and (max-height: 860px) {
    ${on(WORK)} { padding-top: 20px !important; padding-bottom: 24px !important; }
    html:not([data-home-view="scroll"]) ${WORK} { padding-top: 20px !important; }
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
`;function startRow(){const root=document.documentElement;const desktop=window.matchMedia(DESKTOP);const still=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const laps=[];let pos=savedPos;let goal=0;let raf=0;let idle=0;let row=null;const find=()=>document.querySelector(GRID);// Measured across the whole distance to the first card, because the rounding in one card adds up over half the track.
const step=()=>{const card=row?.firstElementChild;if(!row||!card||!laps[0])return GAP;return(card.getBoundingClientRect().left-row.getBoundingClientRect().left+row.scrollLeft-40)/laps[0];};const place=()=>{savedPos=pos;for(let i=0;i<COUNT;i++){const n=i+COUNT*Math.round((pos+1-i)/COUNT);if(laps[i]!==n)root.style.setProperty("--card-"+i,String(laps[i]=n));}};const stop=()=>{cancelAnimationFrame(raf);raf=0;if(row)row.style.scrollSnapType="";};const layout=()=>{stop();row=find();if(!row||!desktop.matches)return;place();row.scrollLeft=pos*step();};const glide=()=>{if(!row)return;const d=goal-row.scrollLeft;if(Math.abs(d)<1.5||still){row.scrollLeft=goal;stop();return;}row.scrollLeft+=d*.16+Math.sign(d)*.5;raf=requestAnimationFrame(glide);};const go=x=>{if(!row||!desktop.matches)return;goal=x;row.style.scrollSnapType="none";if(!raf)raf=requestAnimationFrame(glide);};const from=()=>raf?goal:row?.scrollLeft||0;const move=n=>go((Math.round(from()/step())+n)*step());const onScroll=e=>{if(!row||e.target!==row||!desktop.matches)return;pos=row.scrollLeft/step();place();window.clearTimeout(idle);// Back to the middle lap once the row is still, so it never runs out.
idle=window.setTimeout(()=>{const lap=Math.round((pos-START)/COUNT);if(raf||!row||Math.abs(lap)<LAPS/4)return;pos-=lap*COUNT;place();row.scrollLeft=pos*step();},250);};// The normal scroll wheel moves the row sideways. Over the footer it scrolls the page as usual.
const onWheel=e=>{if(e.ctrlKey||!desktop.matches||!e.target.closest?.(WORK))return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY))return stop();e.preventDefault();go(from()+e.deltaY*(e.deltaMode===1?32:1));};const onKey=e=>{if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;e.preventDefault();move(e.key==="ArrowRight"?1:-1);};const onMove=e=>move(e.detail);// The page can swap the grid element while it loads, so pick up the new one.
const watch=new MutationObserver(()=>{if(find()!==row)layout();});layout();watch.observe(document.body,{childList:true,subtree:true});document.addEventListener("scroll",onScroll,{capture:true,passive:true});document.addEventListener("wheel",onWheel,{passive:false});document.addEventListener("touchstart",stop,{passive:true});window.addEventListener("keydown",onKey);window.addEventListener("resize",layout);window.addEventListener(MOVE,onMove);return()=>{stop();window.clearTimeout(idle);watch.disconnect();document.removeEventListener("scroll",onScroll,{capture:true});document.removeEventListener("wheel",onWheel);document.removeEventListener("touchstart",stop);window.removeEventListener("keydown",onKey);window.removeEventListener("resize",layout);window.removeEventListener(MOVE,onMove);for(let i=0;i<COUNT;i++)root.style.removeProperty("--card-"+i);};}function Switch({style}){const[view,setView]=useState("grid");useEffect(()=>{try{if(sessionStorage.getItem(STORE)==="scroll")setView("scroll");}catch{}},[]);useEffect(()=>{document.documentElement.setAttribute("data-home-view",view);if(view==="scroll")return startRow();},[view]);const choose=next=>{if(next===view)return;savedPos=START;setView(next);try{sessionStorage.setItem(STORE,next);}catch{}};return /*#__PURE__*/_jsxs("div",{style:style,children:[/*#__PURE__*/_jsx("style",{children:css}),/*#__PURE__*/_jsxs("div",{className:"home-switch",role:"group","aria-label":"Project view",children:[/*#__PURE__*/_jsx("span",{children:"view as:"}),/*#__PURE__*/_jsx("button",{type:"button","aria-pressed":view==="grid",onClick:()=>choose("grid"),children:"grid"}),/*#__PURE__*/_jsx("span",{children:"/"}),/*#__PURE__*/_jsx("button",{type:"button","aria-pressed":view==="scroll",onClick:()=>choose("scroll"),children:"slider"})]})]});}function Arrows({style}){const move=n=>window.dispatchEvent(new CustomEvent(MOVE,{detail:n}));const icon={width:14.5,height:14.5,viewBox:"0 0 18 18",fill:"none",stroke:"currentColor",strokeWidth:2.5};return /*#__PURE__*/_jsxs("div",{className:"home-arrows",style:style,children:[/*#__PURE__*/_jsx("button",{type:"button","aria-label":"Previous project",onClick:()=>move(-1),children:/*#__PURE__*/_jsx("svg",{...icon,children:/*#__PURE__*/_jsx("path",{d:"M17 9H2M8 2 2 9l6 7"})})}),/*#__PURE__*/_jsx("button",{type:"button","aria-label":"Next project",onClick:()=>move(1),children:/*#__PURE__*/_jsx("svg",{...icon,children:/*#__PURE__*/_jsx("path",{d:"M1 9h15M10 2l6 7-6 7"})})})]});}/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */export default function HomeView(props){return props.part==="arrows"?/*#__PURE__*/_jsx(Arrows,{style:props.style}):/*#__PURE__*/_jsx(Switch,{style:props.style});}
