import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { UserConfigExport, defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import svgr from 'vite-plugin-svgr';
import dynamicImport from 'vite-plugin-dynamic-import';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// vfile@6 uses package.json "imports" (#minpath, etc.) — not resolved by Vite 3 / Rollup 2
const vfileLib = path.resolve(__dirname, 'node_modules/vfile/lib');

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const HOST = env.VITE_BACKEND

  let config: UserConfigExport = {
    plugins: [react(), tsconfigPaths(), svgr(), dynamicImport()],
    assetsInclude: ['**/*.md'],
    resolve: {
      alias: {
        '#minpath': path.join(vfileLib, 'minpath.browser.js'),
        '#minproc': path.join(vfileLib, 'minproc.browser.js'),
        '#minurl': path.join(vfileLib, 'minurl.browser.js'),
      },
    },
  }

  if (mode === 'development') {
    config = {
      ...config, 
      server: {
        proxy: {
          '/api': {
            target: HOST,
            changeOrigin: true,
            secure: false,
          },
        },
      }
    }
  }

  return config;
});
