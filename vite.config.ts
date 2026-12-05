import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// The build is a single self-contained dist/index.html (all JS + CSS inlined),
// so it opens straight from a local folder (file://) with no server and no internet.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
});
