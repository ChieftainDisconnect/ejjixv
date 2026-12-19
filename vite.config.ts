// free signals: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from 'vite';
export default defineConfig({ server: { port: 5173, proxy: { '/api': 'http://127.0.0.1:8787' } } });
