import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const spaDir = fileURLToPath(new URL('.', import.meta.url));
const projectDir = path.resolve(spaDir, '../../..');
const jsDir = path.resolve(spaDir, '..');

export default defineConfig({
    root: spaDir,
    envDir: projectDir,
    base: './',
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            '@': jsDir,
        },
    },
    server: {
        host: '127.0.0.1',
        port: 5175,
        strictPort: true,
        fs: {
            allow: [projectDir],
        },
    },
    preview: {
        host: '127.0.0.1',
        port: 5175,
        strictPort: true,
    },
    build: {
        outDir: path.resolve(projectDir, 'dist-spa'),
        emptyOutDir: true,
    },
});
