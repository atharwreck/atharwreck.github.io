// Starts the interactive parts of the site. Each one loads only on the pages that use it.
const islands = {
  HomeView: () => import("./components/HomeView.js"),
  CoverHover: () => import("./components/CoverHover.js"),
  Flipbook: () => import("./components/Flipbook.js"),
  PhotoCollage: () => import("./components/PhotoCollage.js"),
  RunGame: () => import("./components/RunGame.js"),
  SongPlayer: () => import("./components/SongPlayer.js"),
}

for (const el of document.querySelectorAll("[data-island]")) {
  Promise.all([import("./mount.js"), islands[el.dataset.island]()]).then(([{ mount }, mod]) =>
    mount(el, mod.default, JSON.parse(el.dataset.props))
  )
}

// Videos download and play only once they are on screen, and pause when they leave it.
// If a download gets stuck, it starts again, alternating between the CDN and this site.
const STUCK_AFTER = 10000
const MAX_RETRIES = 4
const local = url => url.replace(/^https:\/\/cdn\.jsdelivr\.net\/gh\/[^/]+\/[^/]+(?=\/)/, "")
const play = video => video.play().catch(() => {})

function start(video) {
  let retries = 0
  let progressAt = performance.now()
  const progressed = () => (progressAt = performance.now())
  const retry = () => {
    if (retries++ >= MAX_RETRIES) return clearInterval(timer)
    const time = video.currentTime
    video.src = retries % 2 ? local(video.dataset.src) : video.dataset.src
    if (time) video.addEventListener("loadedmetadata", () => (video.currentTime = time), { once: true })
    progressed()
    if (video.dataset.away !== "1") play(video)
  }
  const timer = setInterval(() => {
    // Enough is loaded, or nothing is being asked for: not stuck.
    if (video.paused || video.readyState > 2) return progressed()
    if (performance.now() - progressAt > STUCK_AFTER) retry()
  }, 1000)
  video.addEventListener("progress", progressed)
  video.addEventListener("error", retry)
  video.src = video.dataset.src
  play(video)
}

const watch = new IntersectionObserver(
  entries => {
    for (const { target: video, isIntersecting } of entries) {
      if (isIntersecting) {
        if (!video.src) start(video)
        // A video the visitor paused with its controls stays paused.
        else if (video.dataset.away === "1" || !video.controls) {
          video.dataset.away = ""
          play(video)
        }
      } else if (video.src && !video.paused) {
        video.dataset.away = "1"
        video.pause()
      }
    }
  },
  { rootMargin: "100px" }
)
document.querySelectorAll("video[data-src]").forEach(video => watch.observe(video))
