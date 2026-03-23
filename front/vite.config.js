import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
	plugins: [react(), tailwindcss()],
	server: {
		proxy: {
			'/auth': {
				target: 'http://localhost:3001',
				changeOrigin: true,
			},
			'/users': {
				target: 'http://localhost:3001',
				changeOrigin: true,
			},
			'/accounts': {
				target: 'http://localhost:3001',
				changeOrigin: true,
			},
			'/categories': {
				target: 'http://localhost:3001',
				changeOrigin: true,
			},
			'/transactions': {
				target: 'http://localhost:3001',
				changeOrigin: true,
			},
			'/home': {
				target: 'http://localhost:3001',
				changeOrigin: true,
			},
			'/transaction-form-data': {
				target: 'http://localhost:3001',
				changeOrigin: true,
			},
			'/account-form-data': {
				target: 'http://localhost:3001',
				changeOrigin: true,
			},
			'/category-form-data': {
				target: 'http://localhost:3001',
				changeOrigin: true,
			},
		},
	},
});
