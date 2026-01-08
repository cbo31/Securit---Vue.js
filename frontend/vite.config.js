import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server : {
    port: 8080,
    open: true,
    host: true,
    proxy: {
      '/check_login' : {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      "/check_email" : {
        target: 'http://localhost:3001',
        changeOrigin: true,
      }, 
      '/check_register_verify' : {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/check_name_pwd' : {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    }
  }
})
