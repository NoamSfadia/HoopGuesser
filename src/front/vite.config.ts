import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
//connects the front to back - basically lets run front and redirects traffic to back
//use only for dev rn - need to update to a proper load balancer in prod - prob nginx
// 
export default defineConfig({
  root: path.resolve(__dirname, "src/front"),
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:4000",
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: path.resolve(__dirname, "dist/front"),
    emptyOutDir: true,
  },
});
