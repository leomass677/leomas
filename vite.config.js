import process from "node:process";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { imagetools } from "vite-imagetools";
import viteImagemin from "vite-plugin-imagemin";

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const isBuild = command === "build";
  // Skip imagemin on Vercel/Netlify cloud builds if native binaries fail
  const isCloudCI = Boolean(process.env.VERCEL || process.env.NETLIFY);

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Enable image transforms in imports (e.g. ?w=800&format=webp)
      imagetools(),
      // Compress images only during local production builds
      isBuild &&
        !isCloudCI &&
        viteImagemin({
          gifsicle: { optimizationLevel: 3, interlaced: false },
          mozjpeg: { quality: 75 },
          pngquant: { quality: [0.7, 0.9] },
          svgo: {
            plugins: [
              {
                name: "preset-default",
                params: { overrides: { removeViewBox: false } },
              },
            ],
          },
          webp: { quality: 75 },
        }),
    ].filter(Boolean),
    server: {
      host: "0.0.0.0",
      port: 5177,
    },
  };
});
