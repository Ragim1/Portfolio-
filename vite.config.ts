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
          if (!fs.existsSync(distDir)) {
            return;
          }
          const filesToCopy = [
            'script.js',
            'robots.txt',
            'sitemap.xml',
            'site.webmanifest',
          ];
          for (const filename of filesToCopy) {
            const srcFile = path.resolve(__dirname, filename);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, path.resolve(distDir, filename));
            }
          }
          const assetsSrc = path.resolve(__dirname, 'assets');
          if (fs.existsSync(assetsSrc)) {
            fs.cpSync(assetsSrc, path.resolve(distDir, 'assets'), {
              recursive: true,
              force: true,
            });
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
