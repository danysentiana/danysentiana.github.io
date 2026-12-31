import { defineConfig, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from "path"
import fs from "fs"

/**
 * GitHub Pages has no server-side routing, so every page needs its own copy of
 * index.html. 404.html lets the app show its own "not found" page.
 */
const staticRoutes = (): Plugin => {
  let outDir = ""
  return {
    name: "static-routes",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const index = path.join(outDir, "index.html")
      if (!fs.existsSync(index)) return

      const projects = fs.readFileSync(path.resolve(__dirname, "src/data/projects.ts"), "utf8")
      const ids = [...projects.matchAll(/^ {4}id: (\d+),$/gm)].map((match) => match[1])
      const pages = ["404.html", "projects/index.html", ...ids.map((id) => `projects/${id}/index.html`)]

      for (const page of pages) {
        const file = path.join(outDir, page)
        fs.mkdirSync(path.dirname(file), { recursive: true })
        fs.copyFileSync(index, file)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), staticRoutes()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
