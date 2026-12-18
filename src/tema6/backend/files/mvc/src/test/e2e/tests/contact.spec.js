import { test, expect } from '@playwright/test';

test.describe('Formulario de contacto', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact');
  });

  test('al enviar datos correctos muestra feedback positivo', async ({ page }) => {
    // Given ... When ...
    await page.getByLabel('Email').fill('user@email.com');
    await page.getByLabel('Mensaje').fill('Probando Playwright');
    await page.getByRole('button', { name: 'Enviar' }).click();
    // Then ...
    await expect(page.getByText('Gracias user@email.com, tu mensaje ha sido recibido.')).toBeVisible();
  });

  test('al enviar un email incorrecto da feedback sobre el mismo', async ({ page }) => {
    await page.getByLabel('Email').fill('user');
    await page.getByLabel('Mensaje').fill('Probando Playwright');
    await page.getByRole('button', { name: 'Enviar' }).click();
    await expect(page.getByRole('listitem')).toHaveText('El formato del email es incorrecto');
  });
});
