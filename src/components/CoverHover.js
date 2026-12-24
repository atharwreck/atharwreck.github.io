import{jsx as _jsx}from"react/jsx-runtime";import{useEffect}from"react";// Label colours per project: [box, text]. Both come from the cover, and the box never matches what is behind it.
const COLORS={dogboy:["#F2EA1A","#0A1FD0"],"echos-above":["#A9D3F0","#4A150E"],radiohead:["#E8352B","#000000"],kaalipeeli:["#F5EB14","#000000"],ikea:["#FFD90F","#0B4EA2"],mahua:["#000000","#FFFFFF"],"the-legendary-frog-bastard":["#000000","#04B52B"],"fck-zines":["#000000","#FFFFFF"],nnode:["#FFFFFF","#000000"],crea:["#0F6F78","#FFEEDD"],sidekick:["#000000","#FF5A1F"],photography:["#B81D1B","#FFE9A8"]};const LINK='a[href*="/work/"]';const COVER=LINK+' [data-framer-name^="Cover ("]';const TITLE_SIZE=32;const CATEGORY_SIZE=18;const INSET=18;const css=radius=>`
${COVER} { clip-path: inset(0 round 0px); transition: clip-path .35s cubic-bezier(.2,.8,.2,1); }
${COVER}[data-hover="on"] { clip-path: inset(0 round ${radius}px); opacity: 1 !important; }
.cover-hover { position: absolute; left: ${INSET}px; bottom: ${INSET}px; z-index: 3; pointer-events: none; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; opacity: 0; transform: translateY(12px); transition: opacity .2s, transform .35s cubic-bezier(.2,.8,.2,1); }
[data-hover="on"] > .cover-hover { opacity: 1; transform: none; }
/* The caption under the cover fades out while the labels show. It keeps its space, so nothing moves. */
${LINK} > [data-framer-name="Meta"] { transition: opacity .2s; }
${LINK}:has([data-hover="on"]) > [data-framer-name="Meta"] { opacity: 0; }
/* Same tight box as the "wreck set go" label. */
.cover-hover span { font-family: BDPlakatt, "Bebas Neue", sans-serif; font-weight: 400; line-height: .405; letter-spacing: .03em; padding: .035em .12em .265em .15em; text-transform: uppercase; white-space: nowrap; }
.cover-hover i { font: 700 .8em/.405 Poppins, sans-serif; }
@media (prefers-reduced-motion: reduce) {
    ${COVER}, .cover-hover, ${LINK} > [data-framer-name="Meta"] { transition: none; }
}`;function label(text){const box=document.createElement("span");// BDPlakatt has no punctuation, so those characters are set in Poppins.
for(const run of text.match(/[a-z0-9 ]+|[^a-z0-9 ]+/gi)||[]){const part=document.createElement(/[a-z0-9 ]/i.test(run)?"b":"i");part.style.fontWeight=part.tagName==="B"?"inherit":"";part.textContent=run;box.appendChild(part);}return box;}function addLabels(link,cover){const layer=document.createElement("div");layer.className="cover-hover";layer.setAttribute("aria-hidden","true");const slug=(link.getAttribute("href")||"").split("/work/")[1]?.split(/[?#/]/)[0]||"";const[box,text]=COLORS[slug]||["#000000","#00993B"];const title=link.querySelector("h2")?.textContent||"";const category=link.querySelector('[data-framer-name="Category"]')?.textContent||"";for(const name of[title,category]){const el=label(name.trim());el.style.background=box;el.style.color=text;layer.appendChild(el);}cover.appendChild(layer);return layer;}// Long names shrink to stay on one line inside the cover.
function fit(cover,layer){const room=cover.offsetWidth-INSET*2;Array.from(layer.children).forEach((child,i)=>{const el=child;const size=i?CATEGORY_SIZE:TITLE_SIZE;el.style.fontSize=size+"px";if(el.offsetWidth>room)el.style.fontSize=size*room/el.offsetWidth+"px";});}/**
 * Trial hover for the home grid: corners round, and the name and category appear as tight labels.
 * One instance covers every project card on the page. Remove the instance to undo it.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */export default function CoverHover(props){const{radius=24,style}=props;useEffect(()=>{let current=null;// Touch screens have no hover, so a tap just opens the project.
const over=e=>{if(e.pointerType==="touch")return;const link=e.target.closest?.(LINK)||null;const cover=link?.querySelector('[data-framer-name^="Cover ("]')||null;if(cover===current)return;current?.removeAttribute("data-hover");current=cover;if(!link||!cover)return;const layer=cover.querySelector(":scope > .cover-hover")||addLabels(link,cover);// Measuring also settles the hidden state, so the first hover animates too.
fit(cover,layer);cover.setAttribute("data-hover","on");};const leave=()=>{current?.removeAttribute("data-hover");current=null;};document.addEventListener("pointerover",over);document.documentElement.addEventListener("pointerleave",leave);return()=>{document.removeEventListener("pointerover",over);document.documentElement.removeEventListener("pointerleave",leave);leave();};},[]);return /*#__PURE__*/_jsx("div",{"aria-hidden":"true",style:{...style,pointerEvents:"none"},children:/*#__PURE__*/_jsx("style",{children:css(radius)})});}
