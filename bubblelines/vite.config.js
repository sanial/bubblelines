import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // build: {
  //   watch: {
  //     // https://rollupjs.org/guide/en/#watch-options
  //   }
  // },
  // server: {
  //   watch: {
  //     usePolling: true,
  //   },
  // },
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
})
