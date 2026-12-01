import { resolve } from 'path'
import { defineConfig } from 'vite'
import handlebars from 'vite-plugin-handlebars';

export default defineConfig({
    build: {
        // без минификации, чтобы скрипты в dist оставались читаемыми
        minify: false,
        // CSS минифицируем как раньше (иначе minify: false отключает и его)
        cssMinify: 'esbuild',
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                catalog: resolve(__dirname, 'catalog.html'),
                category: resolve(__dirname, 'category.html'),
                product: resolve(__dirname, 'product-show.html'),
                orderThanks: resolve(__dirname, 'order-thanks.html'),
                favorite: resolve(__dirname, 'favorite.html'),
                cart: resolve(__dirname, 'cart.html'),
                favoriteEmpty: resolve(__dirname, 'favorite-empty.html'),
                cartEmpty: resolve(__dirname, 'cart-empty.html'),
                contacts: resolve(__dirname, 'pages/contacts/contacts-page.html'),
                dilevery: resolve(__dirname, 'pages/delivery/delivery-page.html'),
                error: resolve(__dirname, 'pages/error/error-page.html'),
                catalogView: resolve(__dirname, 'pages/catalogView/catalogView-page.html'),
                blog: resolve(__dirname, 'pages/blog/blog-page.html'),
                blogView: resolve(__dirname, 'pages/blog/blogView-page.html'),
            },
            output: {
                entryFileNames: 'assets/[name].js',
                chunkFileNames: 'assets/[name].js',
                // библиотеки из node_modules (swiper, fancybox) — отдельным файлом vendor.js,
                // а не внутри main.js и скриптов страниц
                manualChunks(id) {
                    if (id.includes('node_modules') && !id.endsWith('.css')) {
                        return 'vendor'
                    }
                },
                assetFileNames: (assetInfo) => {
                    if (assetInfo.name.endsWith('.css')) {
                        return 'assets/[name][extname]'
                    }
                    return 'assets/[name][extname]'
                },
            },
        },
    },
    plugins: [
        handlebars({
            partialDirectory: resolve(__dirname, 'partials'),
        }),
    ],
})