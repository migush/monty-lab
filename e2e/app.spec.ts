import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Monty Lab', () => {
  test('home page loads', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Monty Lab' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Start classic game|Continue simulation/ })).toBeVisible();
  });

  test('user can play classic game by staying', async ({ page }) => {
    await page.goto('/play');
    await expect(page.getByRole('heading', { name: 'Play the Classic Game' })).toBeVisible();

    await page.getByRole('button', { name: /Door 1, closed/i }).click();
    await page.getByRole('button', { name: 'Stay' }).click();

    await expect(page.getByRole('button', { name: 'Play again' })).toBeVisible({ timeout: 5000 });
  });

  test('user can play classic game by switching', async ({ page }) => {
    await page.goto('/play');
    await page.getByRole('button', { name: /Door 2, closed/i }).click();
    await page.getByRole('button', { name: 'Switch' }).click();

    await expect(page.getByRole('button', { name: 'Play again' })).toBeVisible({ timeout: 5000 });
  });

  test('user can switch simulation visualisation', async ({ page }) => {
    await page.goto('/simulation');
    await page.getByRole('button', { name: 'Run simulation' }).click();
    await expect(page.getByText('Simulation results by strategy')).toBeVisible({ timeout: 30000 });

    await page.getByRole('radio', { name: /Convergence lines/i }).click();
    await expect(page.getByText(/Convergence over trials/i)).toBeVisible();

    await page.getByRole('radio', { name: /Win\/loss rings/i }).click();
    await expect(page.getByText(/Win \/ loss rings/i)).toBeVisible();
  });

  test('user can run simulation comparing stay vs switch', async ({ page }) => {
    await page.goto('/simulation');
    await page.getByRole('button', { name: 'Run simulation' }).click();

    await expect(page.getByText('Simulation results by strategy')).toBeVisible({ timeout: 30000 });
    await expect(page.getByRole('cell', { name: 'always-stay' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'always-switch' })).toBeVisible();
  });

  test('user can load state from URL parameters', async ({ page }) => {
    await page.goto('/simulation?mode=simulation&doors=5&cars=1&goats=4&reveals=2&trials=100');
    await expect(page.getByLabel('Doors')).toHaveValue('5');
    await expect(page.getByLabel('Cars')).toHaveValue('1');
  });

  test('learn page loads with theory content', async ({ page }) => {
    await page.goto('/learn');
    await expect(page.getByRole('heading', { name: /Theory & Probability/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Conditional probability' })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Bayes' theorem/i })).toBeVisible();
  });

  test('learn page passes accessibility checks', async ({ page }) => {
    await page.goto('/learn');
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });

  test('home page passes accessibility checks', async ({ page }) => {
    await page.goto('/');
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
});
