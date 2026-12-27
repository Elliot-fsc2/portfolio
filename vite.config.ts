import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { fetchGitHubData } from './api/github.ts'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      {
        // Mirrors api/github.ts during `npm run dev`, so the live card works without the Vercel CLI.
        name: 'portfolio-github-api',
        configureServer(server) {
          server.middlewares.use('/api/github', async (_req, res) => {
            try {
              const data = await fetchGitHubData({
                token: env.GITHUB_TOKEN || process.env.GITHUB_TOKEN,
                login: env.GITHUB_LOGIN || process.env.GITHUB_LOGIN,
              })
              res.setHeader('Content-Type', 'application/json')
              res.setHeader('Cache-Control', 'no-store')
              res.end(JSON.stringify(data))
            } catch (error) {
              console.error('[api/github]', error instanceof Error ? error.message : error)
              res.statusCode = 503
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'GitHub data is not available right now.' }))
            }
          })
        },
      },
    ],
  }
})
