import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
function figmaAssetResolver() {
    return {
        name: 'figma-asset-resolver',
        resolveId: function (id) {
            if (id.startsWith('figma:asset/')) {
                var filename = id.replace('figma:asset/', '');
                return path.resolve(__dirname, 'src/assets', filename);
            }
        },
    };
}
export default defineConfig({
    plugins: [
        figmaAssetResolver(),
        react(),
        tailwindcss(),
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src/app'),
        },
    },
});
