import { defineConfig, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from "path"
import fs from "fs"

const SITE_URL = "https://danysentiana.github.io/"

/**
 * GitHub Pages has no server-side routing, so every page needs its own copy of
 * index.html. 404.html lets the app show its own "not found" page.
 * Also writes sitemap.xml, the list of pages for search engines.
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
      const html = fs.readFileSync(index, "utf8")

      const write = (page: string, content: string) => {
        const file = path.join(outDir, page)
        fs.mkdirSync(path.dirname(file), { recursive: true })
        fs.writeFileSync(file, content)
      }

      // Titles and descriptions for search results and shared links.
      const withMeta = (url: string, title: string, description: string) => {
        const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")
        const meta = (page: string, key: string, value: string) =>
          page.replace(new RegExp(`(${key}" content=")[^"]*`), (_, start) => start + escape(value))

        let page = html.replace(/<title>.*?<\/title>/, () => `<title>${escape(title)} | Dany Sentiana</title>`)
        page = meta(page, 'name="description', description)
        page = meta(page, 'property="og:title', `${title} | Dany Sentiana`)
        page = meta(page, 'property="og:description', description)
        page = meta(page, 'property="og:url', url)
        return page.replace(/(rel="canonical" href=")[^"]*/, (_, start) => start + url)
      }

      write("404.html", html)
      const projectsUrl = `${SITE_URL}projects/`
      const pages = [SITE_URL, projectsUrl]
      write("projects/index.html", withMeta(projectsUrl, "Projects", "Payment, HR, lending, and operations systems, with case studies."))

      const entries = projects.matchAll(/^ {4}id: (\d+),\n {4}title: "(.*)",\n {4}category: .*\n {4}description: "(.*)",$/gm)
      for (const [, id, title, description] of entries) {
        // Same rule as hasDetailPage: the other projects redirect to the projects page.
        const details = projects.split(`\n    id: ${id},\n`)[1].split("\n    details: {")[1].split("\n    },")[0]
        const hasPage = /^ {6}(description|caseStudies):/m.test(details)
        const url = hasPage ? `${projectsUrl}${id}/` : projectsUrl
        if (hasPage) pages.push(url)
        write(`projects/${id}/index.html`, withMeta(url, title, description))
      }

      const urls = pages.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")
      write(
        "sitemap.xml",
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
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
