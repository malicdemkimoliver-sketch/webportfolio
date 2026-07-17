import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages base path.
// - If deploying to https://USERNAME.github.io/REPOSITORY_NAME/, keep the value below.
// - If deploying to https://USERNAME.github.io/ (a user/organization root site),
//   change base to "/".
export default defineConfig({
  plugins: [react()],
  base: process.env.NODE_ENV === 'production' ? '/webportfolio/' : '/',
})
