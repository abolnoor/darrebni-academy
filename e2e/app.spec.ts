import { expect, test } from '@playwright/test';

for (const locale of ['ar', 'en'] as const) {
  test.describe(`${locale}`, () => {
    test('catalog search uses the URL and sets the right direction', async ({ page }) => {
      await page.goto(`/${locale}/courses`);
      await expect(page.locator('html')).toHaveAttribute('dir', locale === 'ar' ? 'rtl' : 'ltr');
      await page.getByRole('searchbox').fill('React');
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(/q=React/);
      await expect(page.getByRole('link', { name: /React/ })).toHaveCount(1);
    });
  });
}

test('marking a lesson complete updates progress', async ({ page }) => {
  await page.goto('/en/courses/typescript-deep-dive');
  await expect(page.getByText('0 of 2 completed')).toBeVisible();
  await page.getByLabel('Generics').check();
  await expect(page.getByText('1 of 2 completed')).toBeVisible();
  await page.getByLabel('Generics').uncheck();
  await expect(page.getByText('0 of 2 completed')).toBeVisible();
});

test('admin form validates on the server and creates a course', async ({ page }) => {
  await page.goto('/en/admin/courses/new');
  await page.getByRole('button', { name: 'Create course' }).click();
  await expect(page.getByText('At least 3 characters').first()).toBeVisible();

  const slug = `e2e-${Date.now()}`;
  await page.getByLabel('Slug').fill(slug);
  await page.getByLabel('العنوان (عربي)').fill('دورة تجريبية');
  await page.getByLabel('Title (English)').fill('E2E course');
  await page.getByLabel('الوصف (عربي)').fill('وصف الدورة التجريبية');
  await page.getByLabel('Summary (English)').fill('A course created by a test');
  await page.getByRole('button', { name: 'Create course' }).click();
  await expect(page.getByRole('status')).toContainText('E2E course');

  await page.goto('/en/courses?q=E2E');
  await expect(page.getByRole('link', { name: /E2E course/ })).toBeVisible();
});

test('admin form keeps typed values when one field is invalid', async ({ page }) => {
  await page.goto('/en/admin/courses/new');
  await page.getByLabel('Slug').fill('Bad Slug');
  await page.getByLabel('Title (English)').fill('Kept title');
  await page.getByRole('button', { name: 'Create course' }).click();
  await expect(page.getByText('Use lowercase letters, numbers and dashes')).toBeVisible();
  await expect(page.getByLabel('Title (English)')).toHaveValue('Kept title');
  await expect(page.getByLabel('Slug')).toHaveValue('Bad Slug');
});
