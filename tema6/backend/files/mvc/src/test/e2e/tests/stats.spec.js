import { test, expect } from '@playwright/test';

test.describe('Web de estadísticas', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/index.html');
    await page.getByLabel('Usuario').fill('admin');
    await page.getByLabel('Clave').fill('password');
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(page.getByText('Sesión iniciada.')).toBeVisible();
  });

  test('navegación por secciones', async ({ page }) => {
    for (const [link, hash] of [['Nosotros', '#about'], ['Productos', '#products'], ['Estadísticas', '#stats']]) {
      await page.getByRole('link', { name: link }).click();
      await expect(page).toHaveURL(new RegExp(hash));
    }
  });

  test('consultar y borrar un contador', async ({ page }) => {
    await page.getByRole('link', { name: 'Nosotros' }).click();      // crea o incrementa "about"
    await page.getByRole('link', { name: 'Estadísticas' }).click();
    await page.getByLabel('Contador').fill('about');
    // La página crea el contador en segundo plano: se reintenta hasta que el API lo devuelve
    await expect(async () => {
      await page.getByRole('button', { name: 'Valor' }).click();
      await expect(page.locator('#stats-result')).toContainText('El valor de "about" es: ', { timeout: 1000 });
    }).toPass();
    await page.getByRole('button', { name: 'Borrar' }).click();
    await expect(page.locator('#stats-result')).toHaveText('Contador "about" borrado.');
  });
});
