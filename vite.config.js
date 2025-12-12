import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
   base: '/6021_PutriMifta_P7',
   plugins: [react(), tailwindcss()],
});                          