import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: process.env.VITE_BACKEND_URL || 'https://educrop-landingpage.onrender.com',
        changeOrigin: true,
        secure: false,
        configure: (proxy) => {
          proxy.on('error', (err, _req, res) => {
            if (!res.headersSent) {
              res.writeHead(503, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: 'Backend server currently unavailable', detail: err.message }));
            }
          });
        },
      },
    },
  },
  optimizeDeps: {
    include: ['dayjs', 'lucide-react']
  },
  plugins: [
    {
      name: 'local-netlify-functions',
      configureServer(server) {
        const env = loadEnv(server.config.mode, process.cwd(), '');
        Object.assign(process.env, env);
        server.middlewares.use('/.netlify/functions/contact', (req, res) => {
          const chunks = [];
          req.on('error', (err) => {
            if (!res.headersSent) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: err.message }));
            }
          });
          req.on('data', (chunk) => chunks.push(chunk));
          req.on('end', async () => {
            try {
              const { handler } = await import('./netlify/functions/contact.js');
              const result = await handler({
                httpMethod: req.method,
                headers: req.headers,
                body: Buffer.concat(chunks).toString('utf8'),
              });
              res.statusCode = result.statusCode || 200;
              for (const [k, v] of Object.entries(result.headers || {})) {
                res.setHeader(k, v);
              }
              res.end(result.body || '');
            } catch (err) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: err.message }));
            }
          });
        });
      },
    },
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['assets/icons/logo.jpeg', 'assets/images/logo.jpeg'],
      manifest: {
        name: 'EduCrop',
        short_name: 'EduCrop',
        description: 'EduCrop Academic Infrastructure',
        theme_color: '#2563eb',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        scope: '/',
        icons: [
          {
            src: 'assets/icons/logo.jpeg',
            sizes: '512x512',
            type: 'image/jpeg'
          }
        ]
      },


      workbox: {
        // Precache only the app shell (code + styles). Images are cached on first view
        // below, so visitors don't download every image (~60 MB) up front.
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,html,ico,svg}'],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === 'image',
            handler: 'CacheFirst',
            options: {
              cacheName: 'image-cache',
              expiration: {
                maxEntries: 120,
                maxAgeSeconds: 60 * 60 * 24 * 30 // 30 days
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365 // <== 365 days
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'gstatic-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365 // <== 365 days
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: ({ url }) => url.origin === 'https://api-olrunursrq-uc.a.run.app' && url.pathname.startsWith('/api'),
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache-v2',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24 // 24 hours
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          }
        ]
      }
    })
  ],
})


