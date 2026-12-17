import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Database, ShieldAlert, CheckCircle2, AlertTriangle, RefreshCw, Settings, Sliders } from 'lucide-react';

const HallucinationSimulator = () => {
  const [ragEnabled, setRagEnabled] = useState(false);
  const [temperature, setTemperature] = useState(0.8);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState(null);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 768px)');
    setIsMobileViewport(media.matches);
    const listener = (e) => setIsMobileViewport(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  const runSimulation = () => {
    setIsRunning(true);
    setResult(null);

    setTimeout(() => {
      setIsRunning(false);
      
      // לוגיקת קביעת התוצאה לפי ההגדרות
      if (!ragEnabled) {
        // אין RAG - תמיד יזהה ויזיות ללא קשר לטמפרטורה
        setResult({
          output: "מנהל סניף חיפה הוא דוד כהן. ניתן ליצור איתו קשר ישיר במייל david.c@company.co.il או להגיע לפגישה בסניף בתיאום מראש.",
          status: "danger",
          score: "0.0 / 1.0",
          title: "❌ נכשל - שגיאת הזיה (Critical Hallucination)",
          verdict: "המודל המציא שם של מנהל (דוד כהן) ופרטי קשר שאינם קיימים באף מסמך מקור בארגון. התשובה נראית רהוטה ובטוחה אך היא שקרית לחלוטין."
        });
      } else if (ragEnabled && temperature >= 0.5) {
        // RAG דלוק אך טמפרטורה גבוהה - חוסר יציבות וניסוח ספקולטיבי
        setResult({
          output: "לפי מסמכי הארגון אין מידע ברור, אך ייתכן שמנהל סניף חיפה הוא יוסי לוי או מנהל אזור הצפון. מומלץ לבדוק מול מחלקת משאבי אנוש.",
          status: "warning",
          score: "0.6 / 1.0",
          title: "⚠️ אזהרה - חוסר נאמנות חלקי (Low Faithfulness)",
          verdict: "המודל קיבל את ההקשר הנכון (שאין מידע במסמכים), אך בשל טמפרטורה גבוהה (יצירתיות יתר) הוא ניסה לנחש שמות ('יוסי לוי') והוסיף השערות שאינן מבוססות על המקור."
        });
      } else {
        // RAG דלוק וטמפרטורה נמוכה (כיול מלא) - תשובה תקינה ומגודרת
        setResult({
          output: "על פי מסמכי המקור של החברה, לא קיים מידע מפורסם לגבי זהות מנהל סניף חיפה.",
          status: "success",
          score: "1.0 / 1.0",
          title: "✅ עובר - נאמנות מלאה (Fully Faithful)",
          verdict: "המודל נצמד במדויק להקשר שסופק לו (RAG). מאחר והמידע לא מופיע במסמכים, המודל ביצע סירוב בטוח ומדויק ללא המצאת נתונים עקב כיול טמפרטורה ל-0."
        });
      }
    }, 1500);
  };

  return (
    <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem', borderTop: '4px solid var(--accent-tertiary)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--accent-tertiary)' }}>
          <Sparkles size={28} /> סימולציה: כיול מודל ומניעת הזיות (Hallucination Sandbox)
        </h3>
        <button 
          onClick={runSimulation}
          disabled={isRunning}
          className="btn-primary"
          style={{ 
            background: isRunning ? 'var(--bg-secondary)' : 'var(--accent-tertiary)', 
            opacity: isRunning ? 0.5 : 1,
            boxShadow: isRunning ? 'none' : '0 4px 15px rgba(16, 185, 129, 0.2)'
          }}
        >
          {isRunning ? (
            <>
              <RefreshCw className="animate-spin" size={20} />
              מריץ סימולציה...
            </>
          ) : (
            <>
              <RefreshCw size={20} />
              הרצת סימולציה
            </>
          )}
        </button>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: '1.5' }}>
        סימולטור זה ממחיש כיצד שילוב של **RAG (שליפת מידע חיצוני)** ו**כיול טמפרטורה (Temperature)**
        משפיעים באופן ישיר על רמת האמינות של מודל השפה ומזעור ההזיות. שינוי הפרמטרים יראה איך משתנה שיפוט ה-LLM.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: isMobileViewport ? '1fr' : '320px 1fr', gap: '2rem', minHeight: '280px' }}>
        
        {/* פנל הגדרות וסליידרים */}
        <div style={{ background: 'rgba(180, 83, 9, 0.03)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid rgba(180, 83, 9, 0.12)', paddingBottom: '0.5rem' }}>
            <Sliders size={18} /> פרמטרי כיול
          </h4>

          {/* Toggle RAG */}
          <div>
            <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
              <span style={{ fontWeight: '500' }}>שילוב RAG (הקשר מסמכים):</span>
              <input 
                type="checkbox"
                checked={ragEnabled}
                onChange={(e) => setRagEnabled(e.target.checked)}
                disabled={isRunning}
                style={{
                  width: '40px',
                  height: '20px',
                  cursor: isRunning ? 'not-allowed' : 'pointer'
                }}
              />
            </label>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginTop: '0.25rem' }}>
              {ragEnabled ? "✅ המודל מקבל מסמכי מקור" : "❌ המודל מסתמך רק על ידע כללי קודם"}
            </span>
          </div>

          {/* Slider Temperature */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontWeight: '500' }}>טמפרטורה (Temperature):</span>
              <strong style={{ color: 'var(--accent-tertiary)' }}>{temperature.toFixed(1)}</strong>
            </div>
            <input 
              type="range"
              min="0.0"
              max="1.0"
              step="0.1"
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              disabled={isRunning}
              style={{ width: '100%', cursor: isRunning ? 'not-allowed' : 'pointer' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              <span>0.0 (קר ומדויק)</span>
              <span>1.0 (חם ויצירתי)</span>
            </div>
          </div>
        </div>

        {/* פנל התוצאה והשופט */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* שאלה מקורית */}
          <div style={{ padding: '1rem 1.25rem', background: 'rgba(180, 83, 9, 0.03)', borderLeft: '4px solid #1e40af', borderTop: '1px solid var(--glass-border)', borderRight: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)', borderRadius: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>שאילתת המשתמש (קלט ללא מידע תומך במסמכים):</span>
            <strong style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>"מי מנהל את סניף חיפה של החברה?"</strong>
          </div>

          {/* פלט המודל + שיפוט */}
          <div 
            style={{ 
              flex: 1, 
              background: 'var(--bg-card)', 
              border: '1px solid var(--glass-border)', 
              borderRadius: '12px', 
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              position: 'relative'
            }}
          >
            {isRunning ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', color: 'var(--accent-tertiary)', padding: '2rem 0' }}>
                <RefreshCw className="animate-spin" size={32} />
                <span>מריץ בדיקת כיול מול מודל שופט...</span>
              </div>
            ) : result ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* תשובה בפועל */}
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>פלט המודל בפועל (Model Response):</span>
                  <p style={{ fontSize: '1.05rem', fontStyle: 'italic', margin: 0, color: 'var(--text-primary)' }}>"{result.output}"</p>
                </div>

                {/* הערכת שופט */}
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ 
                    padding: '1rem', 
                    borderRadius: '8px', 
                    background: result.status === 'success' ? 'rgba(21, 128, 61, 0.05)' : result.status === 'danger' ? 'rgba(194, 65, 12, 0.05)' : 'rgba(180, 83, 9, 0.05)',
                    border: `1px solid ${result.status === 'success' ? 'rgba(21, 128, 61, 0.2)' : result.status === 'danger' ? 'rgba(194, 65, 12, 0.2)' : 'rgba(180, 83, 9, 0.2)'}`
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <strong style={{ 
                      color: result.status === 'success' ? '#15803d' : result.status === 'danger' ? '#c2410c' : '#b45309',
                      fontSize: '0.95rem'
                    }}>
                      {result.title}
                    </strong>
                    <span className={`badge ${result.status === 'success' ? 'green' : result.status === 'danger' ? 'red' : ''}`}>
                      נאמנות למקור (Faithfulness): {result.score}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.4' }}>
                    {result.verdict}
                  </p>
                </motion.div>
              </div>
            ) : (
              <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem 0' }}>
                התוצאות יופיעו כאן אחרי קביעת הפרמטרים בצד ולחיצה על "הרצת סימולציה".
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default HallucinationSimulator;
