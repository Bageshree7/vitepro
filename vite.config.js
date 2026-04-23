import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
const repoName = process.env.GH_PAGES_REPO || process.env.GITHUB_REPOSITORY?.split('/')?.pop() || ''

export default defineConfig({
  base: process.env.NODE_ENV === 'production' && repoName ? `/${repoName}/` : '/',
  plugins: [react()],
})


// server:{
//    port:2005
//  }