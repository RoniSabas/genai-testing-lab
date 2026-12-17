# Roni AI TestLab

מעבדה אינטראקטיבית ללמידה ותרגול של בדיקות GenAI ו-AI Agents: בניית Golden Datasets, סימולציית סוכנים ו-MCP, הערכת מודלים והשוואות, ושערי איכות אוטומטיים ב-CI/CD.

🔗 **האתר החי:** https://genai-testing-lab-demo.vercel.app

## מה יש במעבדה

- **Golden Dataset & Ground Truth** — בניית סט בדיקות ייחוס הכולל מקרי קצה, שאלות שליפה וסירוב בטוח.
- **Agents, ReAct & MCP Simulator** — סימולציה חיה של מסלול קבלת החלטות של סוכן, קריאות כלים ו-LLM Judge.
- **CI/CD Evals & Model Comparison** — השוואת ריצות בין מודלים מובילים.
- **מתודולוגיה, כיול ומקרי בוחן** — שלבי כיול מודלים, ניתוח שורש כשל (RCA) ומילון מונחים.

## הרצה מקומית

```bash
npm install
npm run dev
```

האתר ייפתח בכתובת שמוצגת בטרמינל (בדרך כלל `http://localhost:5173`).

פקודות נוספות:

```bash
npm run build    # בנייה לייצור
npm run preview  # תצוגה מקדימה של גרסת הייצור
npm run lint     # בדיקת קוד
```

## טכנולוגיה

React + Vite, עם framer-motion ו-lucide-react.

## פרויקט פורטפוליו

הריפו הזה הוא הבסיס לפרויקט לימוד אוטומציה: בדיקות Playwright/Pytest על האתר, ובהמשך הערכת LLM ב-CI.
