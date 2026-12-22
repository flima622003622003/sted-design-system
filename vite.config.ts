import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))

export default defineConfig({
  // versão do DS exibida no style guide (vem do package.json; muda a cada publicação, ver GOVERNANCA.md)
  define: { __DS_VERSION__: JSON.stringify(pkg.version) },
  plugins: [vue(), tailwindcss()],
  // caminho base do site: '/' no servidor próprio; no GitHub Pages, o workflow define DS_BASE=/<repositório>/
  base: process.env.DS_BASE || '/',
  // porta fixa do style guide (a 5173 costuma estar ocupada pelo Docker); se estiver em uso, avisa em vez de trocar
  server: { port: 5180, strictPort: true },
  preview: { port: 5180, strictPort: true },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
