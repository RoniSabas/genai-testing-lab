import { test, expect } from '@playwright/test';

/**
 * בדיקות ניווט: האתר הוא אפליקציית עמוד-יחיד (SPA) בלי ראוטינג אמיתי,
 * כך שכל "דף" הוא תוכן שמוחלף בתוך אותו עמוד. לכן כל בדיקה מוודאת
 * שהכותרת הייחודית של היעד מופיעה, במקום לבדוק שינוי כתובת (URL).
 */

const navbarTabs = [
  { label: 'Golden Dataset', heading: 'גיליון סט בדיקות "זהב": הלב הפועם של בדיקות ה-AI' },
  { label: 'Agents & MCP', heading: 'הערכה ובדיקות של סוכני בינה מלאכותית (AI Agents)' },
  { label: 'CI/CD & Evals', heading: 'ארגז כלי בדיקה ומחשבונים' },
  { label: 'Docs & Cases', heading: 'למה בדיקות AI שונות?' },
];

test.describe('ניווט בסרגל העליון (Navbar)', () => {
  for (const { label, heading } of navbarTabs) {
    test(`לחיצה על "${label}" מציגה את הדף הנכון`, async ({ page }) => {
      await page.goto('/');

      // הניווט ממוקד לסרגל העליון (header), כי בדף הבית יש גם כפתורי קיצור
      // עם חלק מאותם שמות (למשל "Golden Dataset"), ובלעדי המיקוד הבדיקה דו-משמעית.
      const navbar = page.getByRole('banner');
      await navbar.getByRole('button', { name: label, exact: true }).click();
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();

      // חזרה לדף הבית, כדי לוודא שהניווט חוזרי ולא רק חד-כיווני
      await navbar.getByRole('button', { name: 'Overview', exact: true }).click();
      await expect(
        page.getByRole('heading', { name: 'לומדים ומתרגלים איך בודקים GenAI & AI Agents' })
      ).toBeVisible();
    });
  }
});

test.describe('ניווט מכרטיסי המעבדות בדף הבית', () => {
  const labCards = [
    { title: 'Golden Dataset & Ground Truth', heading: 'גיליון סט בדיקות "זהב": הלב הפועם של בדיקות ה-AI' },
    { title: 'Agents, ReAct & MCP Simulator', heading: 'הערכה ובדיקות של סוכני בינה מלאכותית (AI Agents)' },
    { title: 'CI/CD Evals & Model Comparison', heading: 'ארגז כלי בדיקה ומחשבונים' },
    { title: 'מתודולוגיה, כיול ומקרי בוחן', heading: 'למה בדיקות AI שונות?' },
  ];

  for (const { title, heading } of labCards) {
    test(`כרטיס "${title}" פותח את המעבדה הנכונה`, async ({ page }) => {
      await page.goto('/');

      await page.getByRole('heading', { name: title }).click();
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    });
  }
});
