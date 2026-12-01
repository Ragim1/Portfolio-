import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'copy-static-site-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const scriptSrc = path.resolve(__dirname, 'script.js');
          const assetsSrc = path.resolve(__dirname, 'assets');
          if (fs.existsSync(distDir)) {
            if (fs.existsSync(scriptSrc)) {
              fs.copyFileSync(scriptSrc, path.resolve(distDir, 'script.js'));
            }
            if (fs.existsSync(assetsSrc)) {
              fs.cpSync(assetsSrc, path.resolve(distDir, 'assets'), {
                recursive: true,
                force: true,
              });
            }
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
