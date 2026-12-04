import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * The hero is a React "island" inside an otherwise static site.
 * `npm run build` emits hero.js + hero.css (+ fonts) into assets/hero/, which is committed,
 * so GitHub Pages keeps serving the repo root with no build step or workflow.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
  // React reads process.env.NODE_ENV; a browser <script> has no `process`
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  // Relative URLs so fonts resolve next to hero.css under any Pages sub-path
  base: './',
  build: {
    outDir: 'assets/hero',
    emptyOutDir: true,
    assetsInlineLimit: 0, // keep fonts as real files so the CSS stays small and cacheable
    cssCodeSplit: false,
    rollupOptions: {
      input: path.resolve(import.meta.dirname, 'src/hero-entry.tsx'),
      output: {
        // Stable file names: index.html references these directly
        entryFileNames: 'hero.js',
        chunkFileNames: 'hero-[name].js',
        assetFileNames: asset => (asset.names[0]?.endsWith('.css') ? 'hero.css' : 'fonts/[name][extname]')
      }
    }
  }
})
