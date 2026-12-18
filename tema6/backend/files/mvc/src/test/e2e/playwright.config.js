import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // Los tests comparten los datos del servidor (los contadores): se ejecutan de uno en uno
  // para que un test no borre lo que otro está consultando
  workers: 1,
  // En la CI se reintenta una vez para distinguir fallos reales de fallos puntuales
  retries: process.env.CI ? 1 : 0,
  // Resultado en la terminal + informe HTML que se abre con `npx playwright show-report`
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    // La aplicación MVC tiene que estar arrancada antes de lanzar los tests
    baseURL: process.env.BASE_URL ?? 'http://localhost:8080',
    // Guarda una traza (capturas, red, consola) cuando un test falla y se reintenta
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
