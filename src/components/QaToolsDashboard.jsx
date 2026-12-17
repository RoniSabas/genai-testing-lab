import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, Sliders, Activity, CheckSquare, FileText, 
  RefreshCw, AlertTriangle, Trash2, Plus, Download, 
  TrendingUp, Target, ShieldAlert, Award, Copy, Check 
} from 'lucide-react';

const rcaData = [
  {
    id: "rca-1",
    symptom: "הזיות והמצאת עובדות (Hallucinations)",
    rca: "המודל 'יצירתי' מדי (טמפרטורה גבוהה) או שהפרומפט אינו מגביל אותו בצורה קשיחה למקורות המידע המסופקים בהקשר.",
    solution: "1. שינוי פרמטרים: הורדת ערך הטמפרטורה (Temperature) ל-0.0 או 0.1.\n2. עדכון הפרומפט: הוספת הנחיית שלילה מחמירה: 'ענה אך ורק על בסיס המידע שסופק. אם התשובה אינה קיימת, ציין זאת במפורש ואל תמציא עובדות'.",
    beforePrompt: "ענה על שאלת המשתמש: {question}\n\n[הגדרות: Temperature = 0.7]",
    afterPrompt: "ענה על שאלת המשתמש אך ורק על בסיס המידע שסופק בהקשר (Context). אם התשובה אינה מופיעה בהקשר, רשום 'איני יודע' ואל תנסה להמציא מידע או עובדות.\n\n[הגדרות: Temperature = 0.1]"
  },
  {
    id: "rca-2",
    symptom: "תשובות ארוכות או קצרות מדי (Response Length)",
    rca: "הפרומפט כללי מדי ואינו מגדיר את אורך התשובה הרצוי או את מבנה הפלט המבוקש.",
    solution: "עדכון הפרומפט: הוספת הנחיה כמותית ומפורשת לאורך, כגון: 'ענה בפסקה אחת בלבד', 'סכם ב-3 נקודות' או הגדרת מגבלת מילים מקסימלית.",
    beforePrompt: "סכם את תנאי הפטור מעמלות עבור המשתמש.",
    afterPrompt: "סכם את תנאי הפטור מעמלות ב-2 משפטים קצרים וממוקדים בלבד. אל תפרט מעבר לכך."
  },
  {
    id: "rca-3",
    symptom: "תשובות לא רלוונטיות או לא ממוקדות (Irrelevant Answers)",
    rca: "המודל לא הבין את כוונת המשתמש, או שבמערכת RAG מנגנון החיפוש והשליפה שלף מידע לא רלוונטי מהקונטקסט.",
    solution: "1. עדכון פרומפט: הוספת דוגמאות (Few-shot prompting) המדגימות את הפלט הרצוי.\n2. במערכת RAG: כיול מנגנון ה-Embedding, הקטנת גודל ה-Chunks (למשל ל-300 תווים), או הוספת שלב Reranker.",
    beforePrompt: "ענה על השאלה הבאה: {question}",
    afterPrompt: "ענה על השאלה בצורה עניינית. להלן דוגמה לפורמט תשובה מצופה:\nשאלה: מתי סניף רעננה נפתח?\nתשובה: סניף רעננה נפתח בשנת 2024 בכתובת אחוזה 100."
  },
  {
    id: "rca-4",
    symptom: "תשובות סותרות באותו נושא (Contradictory Data)",
    rca: "קיימות סתירות פנימיות במסמכי המקור של מאגר הידע (למשל, שני מסמכים שונים המגדירים תנאים שונים לאותו השירות).",
    solution: "שיפור בסיס הידע: איתור ותיקון המידע הסותר במסמכי המקור. המודל אינו מסוגל להכריע באופן עצמאי איזו גרסת מידע היא הנכונה.",
    beforePrompt: "ענה על פי מסמכי הידע: {question}\n\n[הערה: מאגר המידע מכיל מסמך מ-2023 ומסמך מ-2025 המציגים נתונים סותרים]",
    afterPrompt: "[פעולת מנהל הידע: ניקוי מסמכים ישנים/סותרים ממאגר הידע ואיחודם למסמך מקור יחיד ומעודכן]"
  },
  {
    id: "rca-5",
    symptom: "כשל עקבי בסוג קלט מסוים (למשל: כתב יד / סריקות נמוכות)",
    rca: "המודל שבו נעשה שימוש אינו בעל יכולות OCR מספקות, או שהטכנולוגיה הנוכחית מוגבלת בעיבוד תמונה כזו.",
    solution: "1. החלפת מודל: שדרוג למודל מולטי-מודאלי מתקדם יותר (למשל מעבר לגרסה מתקדמת יותר עם יכולות OCR מובנות).\n2. תיאום ציפיות: הגדרת מגבלת המערכת והצגת הודעת שגיאה מובנית למשתמש.",
    beforePrompt: "חלץ את השדות הבאים מתוך קובץ התמונה הבא: {invoice_image}",
    afterPrompt: "1. שדרוג המודל לגרסת פרומפט תומכת OCR.\n2. הוספת תנאי מערכתי: במידה והאלגוריתם מזהה כתב יד, החזר הודעה מובנית: 'המערכת אינה תומכת במסמכים שנכתבו בכתב יד'."
  },
  {
    id: "rca-6",
    symptom: "המודל מתעלם מהנחיות מורכבות בפרומפט (Instruction Overload)",
    rca: "הפרומפט עמוס מדי, מכיל סתירות פנימיות, או שהוראות רבות מוזנות יחד במקשה אחת, דבר המקשה על המודל ליישר קו.",
    solution: "1. פישוט הפרומפט: פיצול ההוראות לשלבים ברורים או שימוש בטכניקות 'שרשרת מחשבה' (Chain of Thought).\n2. החלפת מודל: מעבר למודל חזק יותר בעל הבנת היגיון גבוהה.",
    beforePrompt: "חלץ את הסכום, בדוק אם הוא פטור, סכם את החשבונית ב-3 מילים, תרגם לאנגלית ושלח.",
    afterPrompt: "בוא נחשוב צעד אחר צעד:\n1. חלץ את הסכום הכולל מהמסמך.\n2. בדוק אם הסכום עומד בכללי הפטור.\n3. סכם את החשבונית באנגלית באופן תמציתי."
  },
  {
    id: "rca-7",
    symptom: "תשובות כלליות מדי, ללא פירוט (General Answers)",
    rca: "הפרמטרים מעודדים תשובות 'בטוחות' ושטחיות, או שהפרומפט לא דורש העמקה.",
    solution: "1. שינוי פרמטרים: העלאה מתונה של ה-Temperature כדי לעודד יצירתיות ופירוט.\n2. עדכון הפרומפט: הוספת דרישה מפורשת לפירוט והבאת דוגמאות.",
    beforePrompt: "סכם את הסיבות לירידה בביקוש.",
    afterPrompt: "פרט בהרחבה את הסיבות המרכזיות לירידה בביקוש, תוך הצגת דוגמאות מתוך מסמכי המקור.\n\n[הגדרה: Temperature = 0.5]"
  }
];

const initialRuns = [
  {
    id: "Run-01",
    date: "14/06/2026 10:30",
    model: "GPT-5 mini",
    promptVersion: "Prompt_v1.0 (בסיסי)",
    kbVersion: "KB_v1.0 (ללא סינון)",
    temp: 0.7,
    testType: "בדיקת דיוק ראשונית",
    tester: "רפי (בודק QA)",
    avgScore: 3.2,
    result: "fail",
    notes: "זוהו 8 כשלי הזיות עקב טמפרטורה גבוהה, ותשובות ארוכות מדי."
  },
  {
    id: "Run-02",
    date: "18/06/2026 14:15",
    model: "GPT-5 mini",
    promptVersion: "Prompt_v1.2 (הגבלת אורך)",
    kbVersion: "KB_v1.0 (ללא סינון)",
    temp: 0.2,
    testType: "בדיקת רגרסיה",
    tester: "שרה (בודקת QA)",
    avgScore: 4.1,
    result: "warning",
    notes: "הורדת טמפרטורה הפחיתה את ההזיות. נוספו מגבלות אורך שעובדות תקין."
  },
  {
    id: "Run-03",
    date: "22/06/2026 11:00",
    model: "Gemini 3 Flash",
    promptVersion: "Prompt_v2.0 (מכויל)",
    kbVersion: "KB_v2.0 (טיוב סתירות)",
    temp: 0.0,
    testType: "בדיקת רגרסיה מלאה",
    tester: "דן (מוביל בדיקות)",
    avgScore: 4.8,
    result: "success",
    notes: "שדרוג המודל וטיוב בסיס הידע פתרו את בעיות השליפה. עומד ביעדים."
  }
];

const QaToolsDashboard = () => {
  const [activeTab, setActiveTab] = useState('rca'); // 'rca' or 'runs'
  const [isMobile, setIsMobile] = useState(false);

  // מדינת RCA
  const [selectedRca, setSelectedRca] = useState(rcaData[0]);
  const [copiedId, setCopiedId] = useState(null);

  // מדינת ריצות
  const [runs, setRuns] = useState(initialRuns);
  const [newRun, setNewRun] = useState({
    model: 'Gemini 2.5 Flash',
    promptVersion: '',
    kbVersion: '',
    temp: 0.1,
    testType: 'בדיקת רגרסיה',
    tester: '',
    avgScore: '',
    result: 'success',
    notes: ''
  });
  const [showAddForm, setShowAddForm] = useState(false);

  // מדינת מחשבון Exit Criteria
  const [targetScore, setTargetScore] = useState(4.2);
  const [maxHallucination, setMaxHallucination] = useState(2.0); // %
  const [minCompleteness, setMinCompleteness] = useState(90); // %
  
  const [actualScore, setActualScore] = useState(4.8); // סנכרון עם הריצה האחרונה v3
  const [actualHallucination, setActualHallucination] = useState(1.5); // %
  const [actualCompleteness, setActualCompleteness] = useState(96); // %

  const [evaluationResult, setEvaluationResult] = useState(null);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 992px)');
    setIsMobile(media.matches);
    const listener = (e) => setIsMobile(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  const handleCopyText = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedId(type);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddRun = (e) => {
    e.preventDefault();
    if (!newRun.promptVersion || !newRun.kbVersion || !newRun.tester || !newRun.avgScore) return;

    const scoreNum = parseFloat(newRun.avgScore);
    if (isNaN(scoreNum) || scoreNum < 0 || scoreNum > 5) return;

    const nextIdNum = runs.length + 1;
    const now = new Date();
    const formattedDate = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newRow = {
      id: `Run-${String(nextIdNum).padStart(2, '0')}`,
      date: formattedDate,
      model: newRun.model,
      promptVersion: newRun.promptVersion,
      kbVersion: newRun.kbVersion,
      temp: parseFloat(newRun.temp),
      testType: newRun.testType,
      tester: newRun.tester,
      avgScore: scoreNum,
      result: newRun.result,
      notes: newRun.notes || 'אין הערות נוספות.'
    };

    setRuns([...runs, newRow]);
    
    // סנכרון ציון אחרון במחשבון קריטריוני יציאה
    setActualScore(scoreNum);

    // איפוס טופס
    setNewRun({
      model: 'Gemini 2.5 Flash',
      promptVersion: '',
      kbVersion: '',
      temp: 0.1,
      testType: 'בדיקת רגרסיה',
      tester: '',
      avgScore: '',
      result: 'success',
      notes: ''
    });
    setShowAddForm(false);
  };

  const handleDeleteRun = (id) => {
    setRuns(runs.filter(r => r.id !== id));
  };

  // חישוב קואורדינטות לגרף ה-SVG
  const generateChartPath = () => {
    if (runs.length === 0) return { path: '', points: [] };
    const width = 600;
    const height = 180;
    const paddingX = 40;
    const paddingY = 25;

    const chartWidth = width - paddingX * 2;
    const chartHeight = height - paddingY * 2;

    const points = runs.map((run, idx) => {
      const x = paddingX + (idx / Math.max(1, runs.length - 1)) * chartWidth;
      // הציון הוא מ-0 עד 5. הפיכת ציר Y (0 למטה, 5 למעלה)
      const y = paddingY + chartHeight - (run.avgScore / 5) * chartHeight;
      return { x, y, run };
    });

    const path = points.reduce((acc, p, idx) => {
      return idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
    }, '');

    return { path, points };
  };

  const { path: chartPath, points: chartPoints } = generateChartPath();

  const handleEvaluateExitCriteria = () => {
    const issues = [];
    if (actualScore < targetScore) {
      issues.push(`הציון הממוצע בפועל (${actualScore}) נמוך מיעד הסף המבוקש (${targetScore}).`);
    }
    if (actualHallucination > maxHallucination) {
      issues.push(`אחוז ההזיות בפועל (${actualHallucination}%) גבוה מהסף המרבי המותר (${maxHallucination}%).`);
    }
    if (actualCompleteness < minCompleteness) {
      issues.push(`אחוז שלמות התשובות בפועל (${actualCompleteness}%) נמוך מסף המינימום (${minCompleteness}%).`);
    }

    setEvaluationResult({
      passed: issues.length === 0,
      issues
    });
  };

  return (
    <section className="section container" style={{ direction: 'rtl', paddingBottom: '4rem' }}>
      
      {/* כותרת הדף */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <span className="badge" style={{ marginBottom: '0.75rem', background: 'rgba(180, 83, 9, 0.15)', color: 'var(--accent-primary)', border: '1px solid rgba(180, 83, 9, 0.25)' }}>כלים מתודיים</span>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>ארגז כלי בדיקה ומחשבונים</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
          טבלאות וכלים פרקטיים שנועדו לסייע במיפוי כשלים, מעקב אחר בדיקות רגרסיה וקביעת מוכנות יישומי GenAI לעלייה לייצור.
        </p>
      </div>

      {/* בורר לשוניות מעוצב */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
        <button
          onClick={() => setActiveTab('rca')}
          style={{
            background: activeTab === 'rca' ? 'rgba(180, 83, 9, 0.08)' : 'transparent',
            border: `1px solid ${activeTab === 'rca' ? 'var(--accent-primary)' : 'rgba(180, 83, 9, 0.15)'}`,
            color: activeTab === 'rca' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            padding: '0.65rem 1.5rem',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '0.95rem',
            fontFamily: 'Assistant',
            fontWeight: 'bold',
            transition: 'all 0.25s ease',
            boxShadow: activeTab === 'rca' ? '0 0 15px rgba(180, 83, 9, 0.1)' : 'none'
          }}
        >
          🔍 מנתח גורמי שורש (RCA)
        </button>
        <button
          onClick={() => setActiveTab('runs')}
          style={{
            background: activeTab === 'runs' ? 'rgba(180, 83, 9, 0.08)' : 'transparent',
            border: `1px solid ${activeTab === 'runs' ? 'var(--accent-primary)' : 'rgba(180, 83, 9, 0.15)'}`,
            color: activeTab === 'runs' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            padding: '0.65rem 1.5rem',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '0.95rem',
            fontFamily: 'Assistant',
            fontWeight: 'bold',
            transition: 'all 0.25s ease',
            boxShadow: activeTab === 'runs' ? '0 0 15px rgba(180, 83, 9, 0.1)' : 'none'
          }}
        >
          📊 מעקב רגרסיה ומוכנות לייצור
        </button>
      </div>

      {/* תצוגת תוכן הלשוניות */}
      <AnimatePresence mode="wait">
        
        {/* לשונית 1: RCA Troubleshooter */}
        {activeTab === 'rca' && (
          <motion.div
            key="rca-tab"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 340px', gap: '2rem', alignItems: 'start' }}
          >
            
            {/* צד שמאל: ניתוח מפורט וקוד לפני/אחרי */}
            <div className="glass-panel" style={{ padding: '2rem', minHeight: '450px', transform: 'none', borderTop: '4px solid var(--accent-primary)' }}>
              <span className="badge" style={{ marginBottom: '1rem', background: 'rgba(180, 83, 9, 0.15)', color: 'var(--accent-primary)' }}>ניתוח טכני</span>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>{selectedRca.symptom}</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(194, 65, 12, 0.03)', borderRight: '3px solid var(--accent-danger)', borderRadius: '6px' }}>
                  <strong style={{ display: 'block', color: 'var(--accent-danger)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>שורש הכשל (Root Cause):</strong>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: '1.6' }}>{selectedRca.rca}</p>
                </div>

                <div style={{ padding: '1rem', background: 'rgba(21, 128, 61, 0.03)', borderRight: '3px solid #15803d', borderRadius: '6px' }}>
                  <strong style={{ display: 'block', color: '#15803d', fontSize: '0.9rem', marginBottom: '0.25rem' }}>הפתרון המוצע (Actionable Fix):</strong>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: '1.6', whiteSpace: 'pre-line' }}>{selectedRca.solution}</p>
                </div>
              </div>

              {/* הדמיית קוד/פרומפט לפני ואחרי */}
              <h4 style={{ fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sliders size={18} className="text-indigo-600" />
                השוואת הגדרות ופרומפטים
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '1.5rem' }}>
                
                {/* לפני */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.78rem', color: '#ef4444', marginBottom: '0.4rem', fontWeight: 'bold' }}>לפני (עם כשל):</span>
                  <div style={{ background: '#161412', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '1rem', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.85rem', color: '#fca5a5', flex: 1, position: 'relative' }}>
                    {selectedRca.beforePrompt}
                  </div>
                </div>

                {/* אחרי */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <span style={{ fontSize: '0.78rem', color: '#10b981', fontWeight: 'bold' }}>אחרי (מכויל):</span>
                    <button 
                      onClick={() => handleCopyText(selectedRca.afterPrompt, 'after')}
                      style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.72rem' }}
                    >
                      {copiedId === 'after' ? <Check size={12} color="#10b981" /> : <Copy size={12} />}
                      {copiedId === 'after' ? "הועתק!" : "העתק פרומפט"}
                    </button>
                  </div>
                  <div style={{ background: '#161412', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.85rem', color: '#6ee7b7', flex: 1 }}>
                    {selectedRca.afterPrompt}
                  </div>
                </div>

              </div>

            </div>

            {/* צד ימין: בחירת סוג הכשל */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold', paddingRight: '0.5rem' }}>בחירת כשל לניתוח:</span>
              {rcaData.map((item) => {
                const isSelected = selectedRca.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedRca(item)}
                    style={{
                      textAlign: 'right',
                      padding: '1rem',
                      cursor: 'pointer',
                      background: isSelected ? 'rgba(180, 83, 9, 0.08)' : 'var(--bg-card)',
                      borderColor: isSelected ? 'var(--accent-primary)' : 'var(--glass-border)',
                      borderStyle: 'solid',
                      borderWidth: '1px',
                      borderRadius: '12px',
                      color: isSelected ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      transition: 'all 0.2s ease',
                      width: '100%',
                      fontWeight: isSelected ? 'bold' : 'normal',
                      boxShadow: isSelected ? '0 4px 12px rgba(180, 83, 9, 0.08)' : 'none'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <AlertTriangle size={16} style={{ color: isSelected ? '#818cf8' : 'var(--text-secondary)', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.88rem', lineHeight: '1.4' }}>{item.symptom}</span>
                    </div>
                  </button>
                );
              })}
            </div>

          </motion.div>
        )}

        {/* לשונית 2: Runs & Exit Criteria */}
        {activeTab === 'runs' && (
          <motion.div
            key="runs-tab"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
          >
            
            {/* גריד של דשבורד הרצות ומחשבון מוכנות */}
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr', gap: '2rem', alignItems: 'start' }}>
              
              {/* 1. גרף שיפור ביצועים ומעקב הרצות */}
              <div className="glass-panel" style={{ padding: '2rem', transform: 'none', borderTop: '4px solid var(--accent-primary)' }}>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <TrendingUp size={20} className="text-sky-600" />
                  גרף שיפור ביצועי ה-AI (Regression Trend)
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                  מעקב חזותי אחר ממוצע ציוני הבדיקות על פני גרסאות פרומפט ומודל שונות (מתוך 5 כוכבי זהב).
                </p>

                {/* תרשים SVG דינמי */}
                {runs.length > 0 ? (
                  <div style={{ width: '100%', overflowX: 'auto', background: 'rgba(180, 83, 9, 0.03)', borderRadius: '10px', padding: '1rem', border: '1px solid var(--glass-border)' }}>
                    <svg viewBox="0 0 600 180" style={{ width: '100%', minWidth: '500px', overflow: 'visible' }}>
                      {/* קווי רשת אופקיים לציון */}
                      {[0, 1, 2, 3, 4, 5].map((yVal) => {
                        const yCoord = 25 + 130 - (yVal / 5) * 130;
                        return (
                          <g key={yVal}>
                            <line x1="40" y1={yCoord} x2="560" y2={yCoord} stroke="rgba(180, 83, 9, 0.1)" strokeDasharray="3,3" />
                            <text x="18" y={yCoord + 4} fill="var(--text-secondary)" fontSize="9" textAnchor="middle" fontFamily="monospace">{yVal}</text>
                          </g>
                        );
                      })}

                      {/* קו המגמה והגרף */}
                      <path
                        d={chartPath}
                        fill="none"
                        stroke="url(#chart-grad)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* הגדרת גרדיאנט לקו */}
                      <defs>
                        <linearGradient id="chart-grad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#38bdf8" />
                          <stop offset="50%" stopColor="#818cf8" />
                          <stop offset="100%" stopColor="#34d399" />
                        </linearGradient>
                      </defs>

                      {/* נקודות על הגרף עם תגיות */}
                      {chartPoints.map((pt, idx) => (
                        <g key={idx}>
                          {/* הילה סביב הנקודה */}
                          <circle cx={pt.x} cy={pt.y} r="8" fill={pt.run.result === 'fail' ? '#ef4444' : pt.run.result === 'warning' ? '#f59e0b' : '#10b981'} opacity="0.2" />
                          {/* הנקודה המרכזית */}
                          <circle cx={pt.x} cy={pt.y} r="4.5" fill={pt.run.result === 'fail' ? '#ef4444' : pt.run.result === 'warning' ? '#f59e0b' : '#10b981'} stroke="white" strokeWidth="1.5" />
                          
                          {/* תגית ציון מעל הנקודה */}
                          <text x={pt.x} y={pt.y - 12} fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">{pt.run.avgScore}</text>
                          
                          {/* תגית מזהה ריצה מתחת לגרף */}
                          <text x={pt.x} y="170" fill="rgba(255,255,255,0.5)" fontSize="9" textAnchor="middle">{pt.run.id}</text>
                        </g>
                      ))}
                    </svg>
                  </div>
                ) : (
                  <div style={{ height: '180px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--text-secondary)' }}>
                    אין נתוני הרצות להצגה בגרף.
                  </div>
                )}
              </div>

              {/* 2. מחשבון קריטריוני יציאה (Exit Criteria Evaluator) */}
              <div className="glass-panel" style={{ padding: '2rem', transform: 'none', borderTop: '4px solid #34d399' }}>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Target size={20} className="text-emerald-600" />
                  מחשבון קריטריוני יציאה (Exit Criteria)
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                  הזינו את ספי האיכות שלכם בהתאם לסיכום עם ההנהלה, והשוו מול תוצאות ההרצה הנוכחית.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                  
                  {/* ספי יעד */}
                  <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: 'bold', display: 'block', marginBottom: '0.75rem', borderBottom: '1px solid rgba(180, 83, 9, 0.12)', paddingBottom: '0.25rem' }}>יעדי הסף המבוקשים:</span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <div>
                        <label style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block' }}>ציון ממוצע יעד (0-5):</label>
                        <input type="number" step="0.1" min="0" max="5" value={targetScore} onChange={(e) => setTargetScore(parseFloat(e.target.value) || 0)} style={{ width: '100%', padding: '0.35rem 0.5rem', fontSize: '0.85rem' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block' }}>שיעור הזיות מירבי מותר (%):</label>
                        <input type="number" step="0.5" min="0" max="100" value={maxHallucination} onChange={(e) => setMaxHallucination(parseFloat(e.target.value) || 0)} style={{ width: '100%', padding: '0.35rem 0.5rem', fontSize: '0.85rem' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block' }}>אחוז שלמות מינימלי (%):</label>
                        <input type="number" step="1" min="0" max="100" value={minCompleteness} onChange={(e) => setMinCompleteness(parseInt(e.target.value) || 0)} style={{ width: '100%', padding: '0.35rem 0.5rem', fontSize: '0.85rem' }} />
                      </div>
                    </div>
                  </div>

                  {/* נתונים בפועל */}
                  <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: 'bold', display: 'block', marginBottom: '0.75rem', borderBottom: '1px solid rgba(180, 83, 9, 0.12)', paddingBottom: '0.25rem' }}>תוצאות בפועל (הרצה אחרונה):</span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <div>
                        <label style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block' }}>ממוצע הרצה בפועל:</label>
                        <input type="number" step="0.1" min="0" max="5" value={actualScore} onChange={(e) => setActualScore(parseFloat(e.target.value) || 0)} style={{ width: '100%', padding: '0.35rem 0.5rem', fontSize: '0.85rem' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block' }}>שיעור הזיות בפועל (%):</label>
                        <input type="number" step="0.5" min="0" max="100" value={actualHallucination} onChange={(e) => setActualHallucination(parseFloat(e.target.value) || 0)} style={{ width: '100%', padding: '0.35rem 0.5rem', fontSize: '0.85rem' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block' }}>אחוז שלמות בפועל (%):</label>
                        <input type="number" step="1" min="0" max="100" value={actualCompleteness} onChange={(e) => setActualCompleteness(parseInt(e.target.value) || 0)} style={{ width: '100%', padding: '0.35rem 0.5rem', fontSize: '0.85rem' }} />
                      </div>
                    </div>
                  </div>

                </div>

                {/* כפתור הפעלה ותוצאות */}
                <button
                  onClick={handleEvaluateExitCriteria}
                  className="btn-primary"
                  style={{ width: '100%', background: '#15803d', justifyContent: 'center', fontSize: '0.92rem' }}
                >
                  <CheckSquare size={16} />
                  הרצת הערכת מוכנות לייצור (Evaluate Production Readiness)
                </button>

                <AnimatePresence>
                  {evaluationResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{
                        marginTop: '1.25rem',
                        padding: '1rem',
                        borderRadius: '8px',
                        background: evaluationResult.passed ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        border: `1px solid ${evaluationResult.passed ? '#10b98133' : '#ef444433'}`,
                        borderRight: `4px solid ${evaluationResult.passed ? '#10b981' : '#ef4444'}`
                      }}
                    >
                      <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.98rem', fontWeight: 'bold', color: 'var(--text-primary)', margin: '0 0 0.5rem 0' }}>
                        {evaluationResult.passed ? (
                          <>
                            <Award size={18} color="#15803d" />
                            <span style={{ color: '#15803d' }}>אישור מעבר לייצור (Pass)</span>
                          </>
                        ) : (
                          <>
                            <ShieldAlert size={18} color="#c2410c" />
                            <span style={{ color: 'var(--accent-danger)' }}>חסימת גרסה - לא מוכן לייצור (Block)</span>
                          </>
                        )}
                      </h4>
                      {evaluationResult.passed ? (
                        <p style={{ margin: 0, fontSize: '0.82rem', color: '#166534', lineHeight: '1.5' }}>
                          הגרסה עומדת בכל יעדי האיכות והרגרסיה שהוגדרו. מומלץ לאשר את הגרסה ולהעלותה לשרת הייצור (Vercel/Cloud).
                        </p>
                      ) : (
                        <ul style={{ margin: 0, paddingRight: '1rem', fontSize: '0.82rem', color: '#c2410c', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                          {evaluationResult.issues.map((iss, i) => (
                            <li key={i}>{iss}</li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

            {/* 3. טבלת הרצות בדיקות ורגרסיה */}
            <div className="glass-panel" style={{ padding: '1.5rem 2rem', transform: 'none', borderTop: '4px solid var(--accent-primary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', gap: '1rem', flexWrap: 'wrap' }}>
                <div>
                  <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', margin: 0 }}>יומן הרצות בדיקות רגרסיה וגרסאות מודל</h3>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>היסטוריית הרצות של Golden Dataset v3.2 ואיכות פלט כוללת</span>
                </div>
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="btn-primary"
                  style={{ background: showAddForm ? 'rgba(180, 83, 9, 0.08)' : 'var(--accent-primary)', border: showAddForm ? '1px solid rgba(180, 83, 9, 0.15)' : 'none', color: showAddForm ? 'var(--text-primary)' : 'white', fontSize: '0.88rem' }}
                >
                  {showAddForm ? "ביטול" : "➕ הוספת הרצת בדיקה חדשה"}
                </button>
              </div>

              {/* טופס הוספת הרצה */}
              <AnimatePresence>
                {showAddForm && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    style={{ overflow: 'hidden', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}
                  >
                    <form onSubmit={handleAddRun} style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '1rem', background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: '10px', border: '1px solid var(--glass-border)' }}>
                      <div>
                        <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>מודל AI:</label>
                        <select value={newRun.model} onChange={(e) => setNewRun({ ...newRun, model: e.target.value })} style={{ width: '100%', padding: '0.5rem' }}>
                          <option value="Gemini 3 Flash">Gemini 3 Flash</option>
                          <option value="Gemini 3 Pro">Gemini 3 Pro</option>
                          <option value="GPT-5 mini">GPT-5 mini</option>
                          <option value="Claude 4.5 Sonnet">Claude 4.5 Sonnet</option>
                          <option value="NVIDIA Nemotron-3">NVIDIA Nemotron-3</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>גרסת פרומפט (Prompt):</label>
                        <input type="text" placeholder="למשל: Prompt_v2.1" value={newRun.promptVersion} onChange={(e) => setNewRun({ ...newRun, promptVersion: e.target.value })} required style={{ width: '100%', padding: '0.5rem' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>גרסת בסיס ידע (KB):</label>
                        <input type="text" placeholder="למשל: KB_v2.0" value={newRun.kbVersion} onChange={(e) => setNewRun({ ...newRun, kbVersion: e.target.value })} required style={{ width: '100%', padding: '0.5rem' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>טמפרטורה (0.0-1.0):</label>
                        <input type="number" step="0.1" min="0" max="1" placeholder="למשל: 0.1" value={newRun.temp} onChange={(e) => setNewRun({ ...newRun, temp: e.target.value })} required style={{ width: '100%', padding: '0.5rem' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>ממוצע ציונים (0.0-5.0):</label>
                        <input type="number" step="0.1" min="0" max="5" placeholder="למשל: 4.6" value={newRun.avgScore} onChange={(e) => setNewRun({ ...newRun, avgScore: e.target.value })} required style={{ width: '100%', padding: '0.5rem' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>שם הבודק (Tester):</label>
                        <input type="text" placeholder="שם מבצע הבדיקה" value={newRun.tester} onChange={(e) => setNewRun({ ...newRun, tester: e.target.value })} required style={{ width: '100%', padding: '0.5rem' }} />
                      </div>
                      <div style={{ gridColumn: isMobile ? 'span 1' : 'span 2' }}>
                        <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>הערות וממצאים:</label>
                        <input type="text" placeholder="סכם ממצאים או שינוי גרסה..." value={newRun.notes} onChange={(e) => setNewRun({ ...newRun, notes: e.target.value })} style={{ width: '100%', padding: '0.5rem' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>תוצאה (Status):</label>
                        <select value={newRun.result} onChange={(e) => setNewRun({ ...newRun, result: e.target.value })} style={{ width: '100%', padding: '0.5rem' }}>
                          <option value="success">עבר בהצלחה (Pass)</option>
                          <option value="warning">דורש שיפור (Warning)</option>
                          <option value="fail">נכשל (Fail)</option>
                        </select>
                      </div>
                      <button type="submit" className="btn-primary" style={{ gridColumn: isMobile ? 'span 1' : 'span 3', background: 'var(--accent-primary)', justifyContent: 'center', marginTop: '0.5rem' }}>
                        <Plus size={16} /> הוספת הרצה ליומן
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* טבלה */}
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'right', minWidth: '850px' }}>
                  <thead>
                    <tr style={{ background: 'rgba(180, 83, 9, 0.04)', borderBottom: '1px solid rgba(180, 83, 9, 0.12)' }}>
                      <th style={{ padding: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>מזהה</th>
                      <th style={{ padding: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>תאריך הרצה</th>
                      <th style={{ padding: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>מודל</th>
                      <th style={{ padding: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>פרומפט</th>
                      <th style={{ padding: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>מאגר ידע</th>
                      <th style={{ padding: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center' }}>טמפ'</th>
                      <th style={{ padding: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>בודק</th>
                      <th style={{ padding: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center' }}>ציון ממוצע</th>
                      <th style={{ padding: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center' }}>תוצאה</th>
                      <th style={{ padding: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>הערות</th>
                      <th style={{ padding: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center' }}>פעולות</th>
                    </tr>
                  </thead>
                  <tbody>
                    {runs.slice().reverse().map((run) => (
                      <tr key={run.id} style={{ borderBottom: '1px solid rgba(180, 83, 9, 0.08)', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(180, 83, 9, 0.03)'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                        <td style={{ padding: '0.75rem', fontSize: '0.82rem', fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{run.id}</td>
                        <td style={{ padding: '0.75rem', fontSize: '0.85rem' }}>{run.date}</td>
                        <td style={{ padding: '0.75rem', fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: '500' }}>{run.model}</td>
                        <td style={{ padding: '0.75rem', fontSize: '0.82rem', fontFamily: 'monospace', color: '#1e40af' }}>{run.promptVersion}</td>
                        <td style={{ padding: '0.75rem', fontSize: '0.82rem', fontFamily: 'monospace', color: '#6b21a8' }}>{run.kbVersion}</td>
                        <td style={{ padding: '0.75rem', fontSize: '0.85rem', textAlign: 'center', fontFamily: 'monospace' }}>{run.temp}</td>
                        <td style={{ padding: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{run.tester}</td>
                        <td style={{ padding: '0.75rem', fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--text-primary)', textAlign: 'center' }}>{run.avgScore}</td>
                        <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                          <span className={`badge ${run.result === 'success' ? 'green' : run.result === 'fail' ? 'red' : ''}`} style={{ fontSize: '0.75rem', padding: '0.15rem 0.5rem' }}>
                            {run.result === 'success' ? 'עבר' : run.result === 'fail' ? 'נכשל' : 'דורש שיפור'}
                          </span>
                        </td>
                        <td style={{ padding: '0.75rem', fontSize: '0.82rem', color: 'var(--text-secondary)', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={run.notes}>{run.notes}</td>
                        <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                          <button
                            onClick={() => handleDeleteRun(run.id)}
                            style={{ background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer', opacity: 0.7 }}
                            onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                            onMouseLeave={(e) => e.currentTarget.style.opacity = 0.7}
                            title="מחיקת הרצה"
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </motion.div>
        )}

      </AnimatePresence>
      
    </section>
  );
};

export default QaToolsDashboard;
