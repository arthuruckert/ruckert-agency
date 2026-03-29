import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'
import path from 'path'

// Serve a pasta de assets do portfólio em /assets
const ASSETS_DIR = '/Users/ruckert/POTIFOLIO ARTHUR/site/assets'

function serveExternalAssets() {
  const MIME = {
    '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
    '.gif': 'image/gif', '.webp': 'image/webp', '.svg': 'image/svg+xml',
    '.mp4': 'video/mp4', '.mov': 'video/quicktime',
  }

  function copyDir(src, dest) {
    fs.mkdirSync(dest, { recursive: true })
    for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
      const s = path.join(src, entry.name)
      const d = path.join(dest, entry.name)
      entry.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d)
    }
  }

  return {
    name: 'serve-portfolio-assets',
    configureServer(server) {
      server.middlewares.use('/assets', (req, res, next) => {
        const filePath = path.join(ASSETS_DIR, req.url || '')
        try {
          if (fs.statSync(filePath).isFile()) {
            const ext = path.extname(filePath).toLowerCase()
            res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream')
            fs.createReadStream(filePath).pipe(res)
            return
          }
        } catch {}
        next()
      })
    },
    closeBundle() {
      const dest = path.join(process.cwd(), 'dist', 'assets')
      if (fs.existsSync(ASSETS_DIR)) copyDir(ASSETS_DIR, dest)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), serveExternalAssets()],
})
