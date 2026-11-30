import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react(),
        VitePWA({
            registerType: 'autoUpdate',
            manifest: {
                name: 'Runesmith\'s Forge',
                base: '/Runesmith-s-Forge/',
                short_name: 'RunesmithsForge',
                description: 'A React app for making Warhammer Fantasy rune builds',
                theme_color: '#ffffff',
                display: 'standalone',
                icons: [
                    {
                        src: 'pwa-192x192.png',
                        sizes: '192x192',
                        type: 'image/png',
                    },
                    {
                        src: 'pwa-512x512.png',
                        sizes: '512x512',
                        type: 'image/png',
                    },
                ],
            },
        })],
    server: {
        watch: {
            ignored: ['**/.vs/**']
        },
        port: 50364,
    }
})
