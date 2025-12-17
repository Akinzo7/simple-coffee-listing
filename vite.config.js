export default defineConfig({
  plugins: [react(), tailwindcss()],
  
  build: {
    outDir: 'dist',
    sourcemap: false 
  }
})