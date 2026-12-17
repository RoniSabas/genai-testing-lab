// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * תצורת Playwright לבדיקות End-to-End על אתר Roni AI TestLab.
 * כברירת מחדל הבדיקות רצות מול האתר החי ב-Vercel, ולא מול שרת פיתוח מקומי,
 * כדי שיהיה אפשר להריץ אותן גם ב-CI בלי להרים את הפרויקט.
 * אפשר לדרוס את הכתובת עם משתנה הסביבה BASE_URL (למשל כדי לבדוק Preview Deployment).
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI
    ? [['github'], ['html', { outputFolder: 'playwright-report', open: 'never' }]]
    : 'list',

  use: {
    baseURL: process.env.BASE_URL || 'https://genai-testing-lab-demo.vercel.app',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
