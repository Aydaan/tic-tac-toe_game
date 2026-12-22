import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import handler from './api/move.js';

// ===== 1. Lokal API =====
// Kompüterdə işləyəndə /api/move ünvanını aktiv edirik
function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use('/api/move', (req, res) => {
        // Sorğunun məlumatını hissə-hissə yığırıq
        let raw = '';
        req.on('data', (chunk) => (raw += chunk));
        req.on('end', () => {
          // Mətni JSON obyektinə çeviririk
          try {
            req.body = raw ? JSON.parse(raw) : {};
          } catch {
            req.body = {};
          }
          // Vercel-dəki kimi res.status və res.json metodlarını əlavə edirik
          res.status = (code) => {
            res.statusCode = code;
            return res;
          };
          res.json = (data) => {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(data));
          };
          // Sorğunu API funksiyasına ötürürük
          handler(req, res);
        });
      });
    },
  };
}

// ===== 2. Vite tənzimləmələri =====
// React və lokal API pluginlərini qoşuruq
export default defineConfig({
  plugins: [react(), localApi()],
});
