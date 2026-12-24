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
const watch = new IntersectionObserver(
  entries => {
    for (const { target: video, isIntersecting } of entries) {
      if (isIntersecting) {
        if (!video.src) video.src = video.dataset.src
        else if (video.dataset.away !== "1") continue
        video.dataset.away = ""
        video.play().catch(() => {})
      } else if (video.src && !video.paused) {
        video.dataset.away = "1"
        video.pause()
      }
    }
  },
  { rootMargin: "100px" }
)
document.querySelectorAll("video[data-src]").forEach(video => watch.observe(video))
