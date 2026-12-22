import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import handler from './api/move.js';

function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use('/api/move', (req, res) => {
        let raw = '';
        req.on('data', (chunk) => (raw += chunk));
        req.on('end', () => {
          try {
            req.body = raw ? JSON.parse(raw) : {};
          } catch {
            req.body = {};
          }
          res.status = (code) => {
            res.statusCode = code;
            return res;
          };
          res.json = (data) => {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(data));
          };
          handler(req, res);
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApi()],
});
