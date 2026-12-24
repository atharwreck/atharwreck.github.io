import { createElement } from "react"
import { createRoot } from "react-dom/client"

export const mount = (el, Component, props) => createRoot(el).render(createElement(Component, props))
