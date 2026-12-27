// Points every page at the CDN copy of css, js, fonts, images and videos from one commit.
// GitHub Pages is slow or stalls on some networks, and the CDN (jsDelivr) is not.
// Usage: commit the changed assets, run `npm run pin`, then commit the pages and push both together.
import { execSync } from "node:child_process"
import { readFileSync, readdirSync, writeFileSync } from "node:fs"

const commit = process.argv[2] || execSync("git rev-parse HEAD").toString().trim()
const cdn = `https://cdn.jsdelivr.net/gh/atharwreck/atharwreck.github.io@${commit}`
const pages = [...readdirSync("."), ...readdirSync("work").map(f => "work/" + f)].filter(f => f.endsWith(".html"))

// If the CDN fails, load the same file from this site instead.
const fallback = `<script data-fallback>addEventListener("error",e=>{const t=e.target,k=t.tagName==="LINK"?"href":"src",u=t.getAttribute?.(k)||"",l=u.replace(/^https:\\/\\/cdn\\.jsdelivr\\.net\\/gh\\/[^/]+\\/[^/]+(?=\\/)/,"");if(t.tagName==="VIDEO"||l===u)return;if(t.tagName==="SCRIPT"){const s=document.createElement("script");s.type="module";s.src=l;document.head.append(s);return}if(t.srcset)t.removeAttribute("srcset");t.setAttribute(k,l)},true)</script>\n`

for (const page of pages) {
  let html = readFileSync(page, "utf8")
  html = html
    .replace(/https:\/\/cdn\.jsdelivr\.net\/gh\/[^/]+\/[^/]+(?=\/)/g, "")
    .replace(/<script data-fallback>.*?<\/script>\n/s, "")
    .replace(/(["'(,;\s])(\/(?:images|videos|fonts|css|js)\/)/g, (_, before, path) => before + cdn + path)
    .replace(/<meta charset="utf-8">\n/, m => m + fallback)
    .replace(/(<script type="module") (?:crossorigin )?(src=)/g, "$1 $2")
  writeFileSync(page, html)
}
console.log(`${pages.length} pages now use assets from ${commit}`)
