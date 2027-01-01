import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { pages } from './src/content.js'

export default defineConfig({
  devtools: { apply: 'serve' },
  plugins: [
    react(),
    {
      name: 'preview-directory-indexes',
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const { pathname, search } = new URL(req.url, 'http://localhost')
          if (pathname !== '/' && Object.hasOwn(pages, pathname)) {
            res.writeHead(308, { Location: pathname + '/' + search })
            return res.end()
          }
          if (pathname === '/index.html' || pathname.endsWith('/index.html')) {
            const directory = pathname.slice(0, -10)
            if (Object.hasOwn(pages, directory.slice(0, -1) || '/')) {
              res.writeHead(308, { Location: directory + search })
              return res.end()
            }
          }
          if (req.headers.accept?.includes('text/html') &&
              !Object.hasOwn(pages, pathname.replace(/\/$/, '') || '/')) {
            res.statusCode = 404
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            return res.end(readFileSync('dist/404.html'))
          }
          next()
        })
      },
    },
  ],
})
