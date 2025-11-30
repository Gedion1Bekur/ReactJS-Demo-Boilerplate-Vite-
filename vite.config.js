import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dotenv from "dotenv"


dotenv.config()
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
 define: {
  'process.env.VITE_STORYBLOK_ACCESS_TOKEN':JSON.stringify(
    process.env.VITE_STORYBLOK_ACCESS_TOKEN
  )
 }
})