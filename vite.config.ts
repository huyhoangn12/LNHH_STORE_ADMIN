import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import inject from "@rollup/plugin-inject";
import tailwindcss from "@tailwindcss/vite";
// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [
      react(),
      tailwindcss(),
      inject({
        $: "jquery",
        jQuery: "jquery",
      }),
    ],
    build: {
      minify: "terser", // Sử dụng Terser để minify
      terserOptions: {
        compress: {
          drop_console: true,
        },
        mangle: true, // Bỏ rút tên biến
      },

      outDir: "dist",
    },
    server: {
      port: parseInt(env.VITE_ADMIN_PORT) || 5173,
    },
  };
});
