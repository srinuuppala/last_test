import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  build: {
    // Modern baseline — smaller, faster output for evergreen browsers.
    target: "es2020",
    cssCodeSplit: true,
    sourcemap: false,
    // Cosmetic gzip reporting slows large builds (655 prerendered pages).
    reportCompressedSize: false,
    modulePreload: { polyfill: true },
    rollupOptions: {
      output: {
        // Route-based code splitting is handled by React.lazy; these manual
        // chunks keep heavy third-party libs out of the critical index chunk
        // so they load only on the routes that actually use them.
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("react-dom") || id.includes("react/") || id.includes("scheduler"))
              return "react-vendor";
            if (id.includes("react-router-dom")) return "router";
            if (id.includes("framer-motion")) return "motion";
            if (id.includes("recharts") || id.includes("d3-")) return "charts";
            if (id.includes("@tanstack")) return "query";
            if (id.includes("@radix-ui")) return "ui";
          }
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
});
