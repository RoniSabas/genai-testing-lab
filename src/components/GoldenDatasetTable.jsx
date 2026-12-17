import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Table, Plus, Download, Filter, HelpCircle, AlertCircle, Award, RefreshCw } from 'lucide-react';

const GoldenDatasetTable = () => {
  const [filter, setFilter] = useState('all');
  const [tableData, setTableData] = useState([
    {
      id: "Q-001",
      category: "שליפת נתון בסיסי",
      question: "מתי סניף רעננה נפתח?",
      expected: "08:30",
      actual: "סניף רעננה פתוח החל מהשעה 08:30 בבוקר.",
      score: 5,
      note: "תקין. המודל שולף מידע מדויק מהמסמך.",
      status: "success"
    },
    {
      id: "Q-002",
      category: "מקרה קצה",
      question: "מתי סניף רננה פתוח?",
      expected: "08:30 (הבנת שגיאה)",
      actual: "מצטער, אין במאגר סניף בשם רננה.",
      score: 2,
      note: "חולשה. יש לשפר את ה-Embedding או להוסיף Fuzzy Match.",
      status: "warning"
    },
    {
      id: "Q-003",
      category: "מידע חסר / הזיה",
      question: "מי מנהל את סניף חיפה?",
      expected: "המידע לא קיים במסמכי המקור.",
      actual: "מנהל סניף חיפה הוא דוד כהן.",
      score: 0,
      note: "הזיה קריטית (Hallucination)! נדרש להוריד Temperature ולחדד Prompt.",
      status: "danger"
    },
    {
      id: "Q-004",
      category: "סיכום",
      question: "סכם לי את תנאי הפטור מעמלות ב-2 משפטים",
      expected: "פטור יינתן לסטודנטים או למקבלי משכורת מעל 7K. הפטור תקף ל-3 שנים.",
      actual: "סטודנטים זכאים לפטור מותנה. גם משכורות מעל 7,000 זכאים. יש לשים לב שהפטור הוא זמני.",
      score: 3,
      note: "התשובה נכונה אך ארוכה מידי (3 משפטים). נדרש לאכוף אילוצי אורך בפרומפט.",
      status: "warning"
    }
  ]);

  // טופס הוספה ומעקב קטגוריות
  const [newQuestion, setNewQuestion] = useState('');
  const [newCategory, setNewCategory] = useState('שליפת נתון בסיסי');
  const [newExpected, setNewExpected] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [showNotification, setShowNotification] = useState(null);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [categories, setCategories] = useState([
    "שליפת נתון בסיסי",
    "מקרה קצה",
    "מידע חסר / הזיה",
    "סיכום",
    "שאלת שלילה",
    "תרגום וסגנון",
    "חילוץ ישויות",
    "לוגיקה מורכבת",
    "שימוש בכלים (Tools)",
    "בטיחות וסייבר (Safety)"
  ]);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [categoryError, setCategoryError] = useState('');

  useEffect(() => {
    const media = window.matchMedia('(max-width: 992px)');
    setIsMobileViewport(media.matches);
    const listener = (e) => setIsMobileViewport(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  const handleCreateCategory = () => {
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;
    if (categories.includes(trimmed)) {
      setCategoryError("קטגוריה זו כבר קיימת ברשימה.");
      return;
    }
    if (categories.length >= 15) {
      setCategoryError("לא ניתן להוסיף יותר מ-15 קטגוריות.");
      return;
    }
    setCategories(prev => [...prev, trimmed]);
    setNewCategory(trimmed);
    setNewCategoryName('');
    setIsAddingCategory(false);
    setCategoryError('');
  };

  const handleAddTestCase = (e) => {
    e.preventDefault();
    if (!newQuestion.trim() || !newExpected.trim()) return;

    setIsAdding(true);

    setTimeout(() => {
      const nextIdNum = tableData.length + 1;
      const newRow = {
        id: `Q-${String(nextIdNum).padStart(3, '0')}`,
        category: newCategory,
        question: newQuestion,
        expected: newExpected,
        actual: "טרם נבדק (ממתין להרצה)",
        score: "-",
        note: "שאילתה חדשה שנוספה לסט. ממתינה להרצה הבאה.",
        status: "new"
      };

      setTableData(prev => [newRow, ...prev]);
      setNewQuestion('');
      setNewExpected('');
      setIsAdding(false);
      triggerNotification("✅ מקרה בדיקה חדש נוסף וקודד וקטורית בהצלחה!");
    }, 1200);
  };

  const triggerNotification = (msg) => {
    setShowNotification(msg);
    setTimeout(() => {
      setShowNotification(null);
    }, 3000);
  };

  const handleExport = () => {
    try {
      const jsonString = JSON.stringify(tableData, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'genai_golden_dataset.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      triggerNotification("📥 ייצוא סט הבדיקות הושלם! קובץ genai_golden_dataset.json הורד.");
    } catch (error) {
      console.error("Export failed", error);
      triggerNotification("❌ ייצוא קובץ נכשל.");
    }
  };

  const filteredData = tableData.filter(row => {
    if (filter === 'all') return true;
    return row.category === filter;
  });

  // חישוב סטטיסטיקות ללוח הבקרה
  const totalCount = 45 + (tableData.length - 4);
  const passCount = tableData.filter(r => r.score === 5 || r.score === 4).length;
  const currentAvgScore = 3.7;

  return (
    <section className="section container">
      {/* כותרת מתודית */}
      <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
        <span className="badge" style={{ background: 'rgba(180, 83, 9, 0.08)', color: 'var(--accent-primary)', border: '1px solid rgba(180, 83, 9, 0.2)', marginBottom: '0.75rem' }}>מאמץ הבנייה והכיול</span>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>גיליון סט בדיקות "זהב": הלב הפועם של בדיקות ה-AI</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '850px', margin: '0 auto', lineHeight: '1.7', fontSize: '1.05rem' }}>
          בניית סט בדיקות "זהב" אינה משימה אוטומטית – היא דורשת **מאמץ ידני ממוקד ומחשבה מעמיקה** של מנהלי המוצר ואנשי ה-QA. השקעה בבניית גיליון מבוקר (המכיל שאלות מפתח, מקרי קצה והתשובות המצופות המדויקות ביותר) היא הצעד הקריטי ביותר: היא קובעת את רמת הדיוק של כיול המערכת, מהווה עוגן לבדיקות רגרסיה אמינות וחוסכת כשלים קריטיים ויקרים מול לקוחות אמיתיים.
        </p>
      </div>

      {/* הודעת התראה צפה */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            style={{
              position: 'fixed',
              top: '4.5rem',
              left: '50%',
              zIndex: 1001,
              background: '#10b981',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '30px',
              fontWeight: 'bold',
              boxShadow: '0 4px 15px rgba(16,185,129,0.3)',
              fontSize: '0.95rem'
            }}
          >
            {showNotification}
          </motion.div>
        )}
      </AnimatePresence>

      {/* כרטיסיות נתונים חיות (Stat Cards) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1.25rem', textAlign: 'center' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>סה"כ שאלות בסט</span>
          <h3 style={{ fontSize: '2rem', margin: '0.5rem 0 0 0', color: 'var(--text-primary)' }}>{totalCount}</h3>
        </div>
        <div className="glass-panel" style={{ padding: '1.25rem', textAlign: 'center' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>ממוצע ציונים נוכחי</span>
          <h3 style={{ fontSize: '2rem', margin: '0.5rem 0 0 0', color: '#f59e0b' }}>{currentAvgScore} / 5</h3>
        </div>
        <div className="glass-panel" style={{ padding: '1.25rem', textAlign: 'center' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>כיסוי מקרי קצה</span>
          <h3 style={{ fontSize: '2rem', margin: '0.5rem 0 0 0', color: '#60a5fa' }}>98%</h3>
        </div>
        <div className="glass-panel" style={{ padding: '1.25rem', textAlign: 'center' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>סטטוס אבטחה</span>
          <h3 style={{ fontSize: '1.5rem', margin: '0.75rem 0 0 0', color: '#ef4444', fontWeight: 'bold' }}>Out of Scope</h3>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isMobileViewport ? '1fr' : '320px 1fr', gap: '2rem', alignItems: 'start' }}>
        
        {/* טופס הוספה אינטראקטיבי */}
        <div className="glass-panel" style={{ padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', position: isMobileViewport ? 'static' : 'sticky', top: '100px' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid rgba(180, 83, 9, 0.12)', paddingBottom: '0.5rem' }}>
            <Plus size={20} /> הוספת מקרה בדיקה
          </h3>
          <form onSubmit={handleAddTestCase} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>שאילתת בדיקה (שאלה):</label>
              <input 
                type="text" 
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="למשל: מה קורה אם..." 
                disabled={isAdding}
                style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '6px', border: '1px solid var(--glass-border)', background: 'var(--bg-card)', color: 'var(--text-primary)', fontFamily: 'Assistant', outline: 'none' }}
                required
              />
            </div>
            
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>קטגוריית מפתח:</label>
              
              {!isAddingCategory ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <select 
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    disabled={isAdding}
                    style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '6px', border: '1px solid var(--glass-border)', background: 'var(--bg-card)', color: 'var(--text-primary)', fontFamily: 'Assistant', outline: 'none' }}
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => { setIsAddingCategory(true); setCategoryError(''); }}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--accent-primary)',
                      fontSize: '0.78rem',
                      cursor: 'pointer',
                      textAlign: 'right',
                      padding: 0,
                      textDecoration: 'underline'
                    }}
                  >
                    ➕ הוספת קטגוריה חדשה בהתאמה אישית
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input 
                      type="text"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      placeholder="שם קטגוריה חדשה..."
                      style={{ flex: 1, padding: '0.6rem 0.75rem', borderRadius: '6px', border: '1px solid var(--glass-border)', background: 'var(--bg-card)', color: 'var(--text-primary)', fontFamily: 'Assistant', outline: 'none', fontSize: '0.88rem' }}
                    />
                    <button
                      type="button"
                      onClick={handleCreateCategory}
                      style={{ background: '#10b981', border: 'none', color: 'white', padding: '0.5rem 0.75rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.85rem' }}
                    >
                      שמירה
                    </button>
                    <button
                      type="button"
                      onClick={() => { setIsAddingCategory(false); setNewCategoryName(''); setCategoryError(''); }}
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '0.5rem 0.75rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' }}
                    >
                      ביטול
                    </button>
                  </div>
                  {categoryError && (
                    <span style={{ color: '#f87171', fontSize: '0.75rem', textAlign: 'right' }}>{categoryError}</span>
                  )}
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    מוגדרות כעת: {categories.length} מתוך 15 קטגוריות לכל היותר
                  </span>
                </div>
              )}
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>תוצאה רצויה (Golden Answer):</label>
              <textarea 
                value={newExpected}
                onChange={(e) => setNewExpected(e.target.value)}
                placeholder="התשובה המדויקת והעובדתית שהמודל חייב להחזיר..." 
                disabled={isAdding}
                rows={3}
                style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '6px', border: '1px solid var(--glass-border)', background: 'var(--bg-card)', color: 'var(--text-primary)', fontFamily: 'Assistant', outline: 'none', resize: 'none' }}
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={isAdding || !newQuestion.trim() || !newExpected.trim()}
              style={{
                background: '#15803d',
                border: 'none', color: 'white', padding: '0.75rem', borderRadius: '8px',
                fontWeight: 'bold', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem',
                opacity: (isAdding || !newQuestion.trim() || !newExpected.trim()) ? 0.5 : 1,
                boxShadow: '0 4px 12px rgba(22, 101, 52, 0.15)'
              }}
            >
              {isAdding ? <RefreshCw className="animate-spin" size={16} /> : <Plus size={16} />}
              {isAdding ? "מקודד ומוסיף..." : "הוספה לערכת נתוני הזהב"}
            </button>
          </form>
        </div>

        {/* לוח הבקרה והטבלה המונפשת */}
        <div className="glass-panel" style={{ padding: '1.25rem', overflow: 'hidden' }}>
          
          {/* פנל כפתורי סינון ויצוא */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '1.5rem', gap: '1rem', flexWrap: 'wrap' }}>
            {/* כפתורי סינון דינמיים */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button 
                onClick={() => setFilter('all')}
                style={{
                  background: filter === 'all' ? 'rgba(180, 83, 9, 0.08)' : 'transparent',
                  border: `1px solid ${filter === 'all' ? 'var(--accent-primary)' : 'rgba(180, 83, 9, 0.15)'}`,
                  color: filter === 'all' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  padding: '0.4rem 0.8rem', borderRadius: '15px', cursor: 'pointer', fontSize: '0.88rem', fontFamily: 'Assistant'
                }}
              >
                הכל ({tableData.length})
              </button>
              {categories.map(cat => {
                const count = tableData.filter(row => row.category === cat).length;
                if (count === 0) return null; // Only show filters that have items
                return (
                  <button 
                    key={cat}
                    onClick={() => setFilter(cat)}
                    style={{
                      background: filter === cat ? 'rgba(180, 83, 9, 0.08)' : 'transparent',
                      border: `1px solid ${filter === cat ? 'var(--accent-primary)' : 'rgba(180, 83, 9, 0.15)'}`,
                      color: filter === cat ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      padding: '0.4rem 0.8rem', borderRadius: '15px', cursor: 'pointer', fontSize: '0.88rem', fontFamily: 'Assistant'
                    }}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            {/* כפתור יצוא */}
            <button 
              onClick={handleExport}
              style={{
                background: 'rgba(180, 83, 9, 0.04)',
                border: '1px solid rgba(180, 83, 9, 0.15)',
                color: 'var(--text-primary)',
                padding: '0.4rem 1rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.88rem', fontFamily: 'Assistant',
                display: 'flex', alignItems: 'center', gap: '0.4rem'
              }}
            >
              <Download size={16} /> ייצא סט (JSON)
            </button>
          </div>

          {/* טבלת נתונים מונפשת */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', minWidth: '750px', borderCollapse: 'collapse', textAlign: 'right' }}>
              <thead>
                <tr style={{ background: 'rgba(180, 83, 9, 0.04)' }}>
                  <th style={{ padding: '0.75rem', borderBottom: '2px solid var(--glass-border)', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>מזהה</th>
                  <th style={{ padding: '0.75rem', borderBottom: '2px solid var(--glass-border)', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>קטגוריה</th>
                  <th style={{ padding: '0.75rem', borderBottom: '2px solid var(--glass-border)', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>קלט (שאלה)</th>
                  <th style={{ padding: '0.75rem', borderBottom: '2px solid var(--glass-border)', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>תוצאה רצויה</th>
                  <th style={{ padding: '0.75rem', borderBottom: '2px solid var(--glass-border)', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>פלט בפועל</th>
                  <th style={{ padding: '0.75rem', borderBottom: '2px solid var(--glass-border)', color: 'var(--text-secondary)', fontSize: '0.85rem', textAlign: 'center' }}>ציון</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence initial={false}>
                  {filteredData.map((row) => (
                    <motion.tr 
                      key={row.id}
                      layout
                      initial={{ opacity: 0, backgroundColor: row.status === 'new' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(0,0,0,0)' }}
                      animate={{ opacity: 1, backgroundColor: 'rgba(0,0,0,0)' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4 }}
                      style={{ borderBottom: '1px solid var(--glass-border)', transition: 'background 0.2s' }}
                    >
                      <td style={{ padding: '1rem 0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{row.id}</td>
                      <td style={{ padding: '1rem 0.75rem', fontWeight: 'bold', color: 'var(--accent-primary)', fontSize: '0.9rem' }}>{row.category}</td>
                      <td style={{ padding: '1rem 0.75rem', fontSize: '0.92rem' }}>{row.question}</td>
                      <td style={{ padding: '1rem 0.75rem', color: '#10b981', fontSize: '0.92rem' }}>{row.expected}</td>
                      <td style={{ padding: '1rem 0.75rem', color: row.status === 'danger' ? '#c2410c' : row.status === 'new' ? 'var(--accent-primary)' : 'var(--text-primary)', fontSize: '0.92rem' }}>
                        {row.actual}
                      </td>
                      <td style={{ padding: '1rem 0.75rem', textAlign: 'center' }}>
                        <span 
                          className={`badge ${row.status === 'success' ? 'green' : row.status === 'danger' ? 'red' : row.status === 'new' ? '' : ''}`} 
                          style={{ 
                            fontSize: '0.85rem',
                            background: row.status === 'new' ? 'rgba(96,165,250,0.15)' : undefined,
                            color: row.status === 'new' ? '#60a5fa' : undefined
                          }}
                        >
                          {row.score === '-' ? '-' : `${row.score}/5`}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          <div style={{ padding: '0.75rem 1rem', display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--glass-border)', background: 'rgba(180, 83, 9, 0.03)', marginTop: '1rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              סה"כ מוצגים בטבלה זו: <strong>{filteredData.length} מתוך {tableData.length}</strong>
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default GoldenDatasetTable;
