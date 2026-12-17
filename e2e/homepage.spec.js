import { test, expect } from '@playwright/test';

/**
 * בדיקות עשן (Smoke Tests) לדף הבית של Roni AI TestLab.
 * המטרה: לוודא שהדף נטען כמו שצריך, שהתוכן המרכזי מוצג, ושאין שגיאות בקונסול.
 */

test.describe('דף הבית', () => {
  test('הדף נטען עם הכותרת הנכונה', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Roni AI TestLab');
  });

  test('הכותרת הראשית וה-badge של גרסת הדמו מוצגים', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: 'לומדים ומתרגלים איך בודקים GenAI & AI Agents' })
    ).toBeVisible();

    // מסמן לגולש שהמדדים הם נתוני הדגמה ולא תוצאות ריצה אמיתיות
    await expect(page.getByText('CI Eval Gate: Passing (הדגמה)')).toBeVisible();
    await expect(
      page.getByText('נתוני הדגמה · המדדים יתעדכנו מריצות CI אמיתיות')
    ).toBeVisible();
  });

  test('ארבעת כרטיסי המדדים (KPI) מוצגים', async ({ page }) => {
    await page.goto('/');

    for (const label of ['RAG Faithfulness', 'Agent Trajectory', 'Guardrails Block', 'CI Eval Gate']) {
      await expect(page.getByText(label, { exact: true })).toBeVisible();
    }
  });

  test('ארבעת כרטיסי המעבדות האינטראקטיביות מוצגים עם כפתור פתיחה', async ({ page }) => {
    await page.goto('/');

    const labTitles = [
      'Golden Dataset & Ground Truth',
      'Agents, ReAct & MCP Simulator',
      'CI/CD Evals & Model Comparison',
      'מתודולוגיה, כיול ומקרי בוחן',
    ];

    for (const title of labTitles) {
      await expect(page.getByRole('heading', { name: title })).toBeVisible();
    }

    // יש בדיוק 4 קישורי "פתיחת מעבדה", אחד לכל כרטיס
    await expect(page.getByText('פתיחת מעבדה')).toHaveCount(4);
  });

  test('אין שגיאות בקונסול בטעינת הדף', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    expect(consoleErrors, `שגיאות קונסול שנמצאו:\n${consoleErrors.join('\n')}`).toEqual([]);
  });
});
