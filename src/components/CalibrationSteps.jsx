import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, XCircle, Play, RotateCcw, 
  Workflow, Database, Cpu, Check, AlertTriangle, ShieldCheck,
  ChevronLeft, Info, HelpCircle
} from 'lucide-react';

const steps = [
  {
    title: "שלב א': סיווג לקטגוריות",
    content: "מיפוי סוגי המשימות או השימושים המרכזיים. חלוקה לקטגוריות מאפשרת לאגד בעיות סביב מכנים משותפים כדי להגיע לתיקון הפרומפט והקונפיגורציה. לדוגמה בצ'טבוט: תרגום, ניסוח מחדש, סיכום."
  },
  {
    title: "שלב ב': הכנת גולדן דאטה סט",
    content: "סט בדיקות קטן ומייצג (30-50 דוגמאות) המשמש 'אמת מידה'. חובה לכלול תרחישים תקינים לצד מקרי קצה (Edge Cases) ושגיאות מכוונות."
  },
  {
    title: "שלב ג': הרצה ודירוג",
    content: "דירוג התוצאות בהתאם לשלושה מדדי זהב: נכונות/רלוונטיות, שלמות, ואמינות (ללא הזיות). הרצת השאלות מהדאטה סט לבדיקת המערכת."
  },
  {
    title: "שלב ד': ניתוח תוצאות והסקת מסקנות",
    content: "בחינה של הקטגוריות בהן יש ריבוי כשלים. האם קיימת בעיה בפרומפט? במידע? או האם המודל מתאים? (RCA)."
  },
  {
    title: "שלב ה': תיקון והרצה חוזרת",
    content: "השלב המעשי - עדכון פרומפטים, שינוי פרמטרים או מאגר מידע. חובה להריץ מחדש את אותו הסט ולוודא שהבעיה נפתרה מבלי לפגוע באזורים אחרים (רגרסיה)."
  }
];

const dos = [
  "להתחיל בכיול על מדגם קטן (Golden Dataset)",
  "לנתח כשלים לפי קטגוריות ולזהות את שורש הבעיה",
  "להוסיף כל כשל משמעותי שמתגלה ל-Golden Dataset",
  "לבצע בדיקות רגרסיה לפני כל שינוי",
  "לדרג תשובות לפי נכונות, שלמות ואמינות",
  "לבדוק התאמה למשימה שהוגדרה",
  "בבדיקת סוכנים: לבדוק את מסלול קבלת ההחלטות (Trajectory) ולא רק את הפלט הסופי",
  "בבדיקת סוכנים: להגדיר מגבלת צעדים (Max Steps) קשיחה למניעת לולאות חזרתיות"
];

const donts = [
  "לא לקפוץ ישר לבדיקה בהיקף רחב",
  "לא להסתפק בציון ממוצע כללי",
  "לא להתייחס ל-Golden Dataset כאל מסמך סטטי",
  "לא לבדוק רק לפני העלייה הראשונה לאוויר",
  "לא לסווג תשובות רק כ'נכון' או 'לא נכון'",
  "לא לבדוק האם המודל יודע הכל או חכם כאדם",
  "בבדיקת סוכנים: לא להניח שכל הכלים תמיד יחזירו תשובה תקינה (לבדוק התאוששות משגיאות)",
  "בבדיקת סוכנים: לא להזניח בדיקת עמידה במגבלות שיחה וקונטקסט לאורך זמן"
];

const CalibrationSteps = () => {
  const [activeStep, setActiveStep] = useState(0); 
  const [maxStepReached, setMaxStepReached] = useState(0); 
  const [viewedStep, setViewedStep] = useState(null); 
  const [healthIndex, setHealthIndex] = useState(72);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState([]);
  
  const [isMobile, setIsMobile] = useState(false);
  const [activeSection, setActiveSection] = useState('simulator-section');

  // זיהוי רספונסיביות
  useEffect(() => {
    const media = window.matchMedia('(max-width: 992px)');
    setIsMobile(media.matches);
    const listener = (e) => setIsMobile(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  // Scroll Spy
  useEffect(() => {
    if (isMobile) return;

    const handleScroll = () => {
      const sections = ['simulator-section', 'dos-donts-section'];
      let currentSection = '';
      
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            currentSection = sectionId;
          }
        }
      }
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile]);

  const runStep = (stepNumber) => {
    setIsRunning(true);
    setViewedStep(null); 
    
    setTimeout(() => {
      setIsRunning(false);
      setActiveStep(stepNumber);
      setMaxStepReached(prev => Math.max(prev, stepNumber));
      
      switch(stepNumber) {
        case 1:
          setHealthIndex(78);
          setLogs(prev => [...prev, {
            stepNum: 1,
            name: "סיווג לקטגוריות",
            parameters: "Temp = 0.7 (Baseline)",
            score: "3.2 / 5.0",
            hallucinations: "8/45",
            status: "Baseline",
            statusColor: "#b45309",
            desc: "מיפוי 3 קטגוריות כשל: מסמכים מודפסים, כתב יד, וסריקה נמוכה."
          }]);
          break;
        case 2:
          setHealthIndex(84);
          setLogs(prev => [...prev, {
            stepNum: 2,
            name: "הכנת גולדן דאטה סט",
            parameters: "Temp = 0.7",
            score: "3.2 / 5.0",
            hallucinations: "8/45",
            status: "מערך נטען",
            statusColor: "#d97706",
            desc: "יצירת קובץ גולדן קבוע המכיל 45 מקרי בוחן ומקרי קצה מייצגים."
          }]);
          break;
        case 3:
          setHealthIndex(88);
          setLogs(prev => [...prev, {
            stepNum: 3,
            name: "הרצה ודירוג",
            parameters: "Temp = 0.7",
            score: "3.2 / 5.0",
            hallucinations: "8/45",
            status: "בדיקה הושלמה",
            statusColor: "#3b82f6",
            desc: "הרצת קו בסיס (Baseline) וחישוב ציונים לכל תשובה."
          }]);
          break;
        case 4:
          setHealthIndex(92);
          setLogs(prev => [...prev, {
            stepNum: 4,
            name: "ניתוח RCA והסקה",
            parameters: "Temp = 0.1, Prompt v1.2",
            score: "4.1 / 5.0",
            hallucinations: "1/45",
            status: "שיפור (+28%)",
            statusColor: "#6366f1",
            desc: "הורדת טמפרטורה ל-0.1 והוספת הנחיית שלילה מחמירה לפרומפט."
          }]);
          break;
        case 5:
          setHealthIndex(98);
          setLogs(prev => [...prev, {
            stepNum: 5,
            name: "תיקון והרצה חוזרת",
            parameters: "Temp = 0.0, Reranker = On",
            score: "4.8 / 5.0",
            hallucinations: "0/45",
            status: "הצלחה מלאה",
            statusColor: "#10b981",
            desc: "צמצום Chunks והפעלת Reranker לפתרון כשלי RAG. הרצה חוזרת תקינה."
          }]);
          break;
        default:
          break;
      }
    }, 1000);
  };

  const resetSimulator = () => {
    setActiveStep(0);
    setMaxStepReached(0);
    setHealthIndex(72);
    setLogs([]);
    setViewedStep(null);
  };

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const outlineItems = [
    { id: 'simulator-section', label: 'סימולטור כיול', icon: <Play size={14} /> },
    { id: 'dos-donts-section', label: 'מה כן ומה לא', icon: <CheckCircle2 size={14} /> }
  ];

  const gridTemplate = isMobile ? '1fr' : '240px 1fr';

  return (
    <section className="section container" style={{ direction: 'rtl' }}>
      
      {/* כותרת מתודית מעוצבת */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <span className="badge" style={{ background: 'rgba(180, 83, 9, 0.08)', color: 'var(--accent-primary)', border: '1px solid rgba(180, 83, 9, 0.2)', marginBottom: '0.75rem' }}>
          כיול ושיפור ביצועים
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 5.5vw, 3.2rem)', marginBottom: '1rem', lineHeight: '1.25' }}>
          תהליך הכיול: <span className="text-gradient">Calibration Workflow</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '750px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
          השיטה המעגלית והשיטתית להערכת איכות, זיהוי כשלים, כוונון פרמטרים ומדידה חוזרת עד להגעה לתוצאה האופטימלית.
        </p>
      </div>

      {/* Split Screen with Side Outline */}
      <div style={{ display: 'grid', gridTemplateColumns: gridTemplate, gap: '2.5rem' }}>
        
        {/* Main Content Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4.5rem', gridColumn: isMobile ? 'span 1' : '2' }}>
          
          {/* 1. Simulator */}
          <div id="simulator-section" style={{ scrollMarginTop: '100px' }}>
            <div className="glass-panel" style={{ padding: '2rem', width: '100%', borderTop: '4px solid var(--accent-primary)', transform: 'none' }}>
              
              {/* כותרת הדשבורד ומד הבריאות */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.25rem', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.3rem', margin: 0, color: 'white' }}>סימולטור כיול אינטראקטיבי</h3>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>העבירי את המערכת את 5 שלבי הכיול כדי להביא אותה לדיוק מירבי</span>
                </div>

                {/* מד איכות (Health Index) */}
                <div style={{ textAlign: 'left', width: '220px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>מדד איכות ה-AI:</span>
                    <strong style={{ color: healthIndex >= 95 ? '#34d399' : healthIndex >= 85 ? '#f59e0b' : '#ef4444' }}>{healthIndex}%</strong>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                    <motion.div 
                      animate={{ width: `${healthIndex}%` }}
                      transition={{ duration: 0.5 }}
                      style={{ 
                        height: '100%', 
                        background: healthIndex >= 95 
                          ? 'linear-gradient(to right, #3b82f6, #10b981)' 
                          : healthIndex >= 85 
                          ? 'linear-gradient(to right, #ef4444, #f59e0b)' 
                          : '#ef4444' 
                      }} 
                    />
                  </div>
                </div>
              </div>

              {/* שלבי ההתקדמות הוויזואליים - לחיצים לשלבים שכבר פתוחים */}
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(5, minmax(56px, 1fr))' : 'repeat(5, 1fr)', gap: isMobile ? '0.25rem' : '0.5rem', marginBottom: '2.5rem', position: 'relative', overflowX: 'auto' }}>
                <div style={{ position: 'absolute', top: '16px', left: '10%', right: '10%', height: '2px', background: 'rgba(255,255,255,0.08)', zIndex: 0 }} />
                
                {[1, 2, 3, 4, 5].map((num) => {
                  const isCompleted = activeStep >= num;
                  const isActive = activeStep === num;
                  const isUnlocked = num <= Math.max(activeStep, maxStepReached) && activeStep > 0;
                  const isBeingViewed = viewedStep === num;
                  const isHighlighted = viewedStep !== null ? isBeingViewed : activeStep === num;
                  
                  return (
                    <div 
                      key={num} 
                      onClick={() => isUnlocked && setViewedStep(num === activeStep ? null : num)}
                      style={{ 
                        display: 'flex', 
                        flexDirection: 'column', 
                        alignItems: 'center', 
                        zIndex: 1, 
                        textAlign: 'center',
                        cursor: isUnlocked ? 'pointer' : 'default'
                      }}
                    >
                      <motion.div 
                        whileHover={isUnlocked ? { scale: 1.15 } : {}}
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          background: isHighlighted 
                            ? 'rgba(96, 165, 250, 0.3)'
                            : isCompleted && !isBeingViewed
                            ? '#10b981' 
                            : activeStep === num 
                            ? 'var(--accent-primary)' 
                            : 'var(--bg-secondary)',
                          border: `2px solid ${
                            isHighlighted
                              ? '#60a5fa'
                              : isCompleted 
                              ? '#10b981' 
                              : activeStep === num
                              ? 'var(--accent-primary)' 
                              : 'rgba(255,255,255,0.15)'
                          }`,
                          color: 'white',
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          fontWeight: 'bold',
                          fontSize: '0.9rem',
                          boxShadow: isHighlighted ? 'var(--glow-primary)' : 'none',
                          transition: 'all 0.3s'
                        }}
                      >
                        {isCompleted && !isHighlighted ? <Check size={16} /> : num}
                      </motion.div>
                      <span style={{ fontSize: '0.72rem', color: isHighlighted ? '#60a5fa' : 'var(--text-secondary)', marginTop: '0.5rem', display: isMobile ? 'none' : 'block' }}>
                        {steps[num - 1].title.split(': ')[1]}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* תוכן השלב הנוכחי */}
              <div style={{ background: 'rgba(180, 83, 9, 0.03)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '2rem', textAlign: 'center', minHeight: '180px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <AnimatePresence mode="wait">
                  {viewedStep !== null ? (
                    <motion.div key={`view-${viewedStep}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      <span className="badge" style={{ background: 'rgba(180, 83, 9, 0.15)', color: 'var(--accent-primary)', marginBottom: '0.75rem' }}>🔍 עיון בשלב {viewedStep}</span>
                      <h4 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>{steps[viewedStep - 1].title}</h4>
                      <p style={{ color: 'var(--text-secondary)', margin: '0 auto 1.5rem auto', maxWidth: '500px', fontSize: '0.92rem', lineHeight: '1.5' }}>
                        {steps[viewedStep - 1].content}
                      </p>
                      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <button type="button" onClick={() => setViewedStep(null)} className="btn-primary" style={{ fontSize: '0.88rem' }}>
                          חזרה לשלב הנוכחי (שלב {activeStep === 5 ? "סיום" : activeStep})
                        </button>
                        {activeStep === 5 && (
                          <button type="button" onClick={resetSimulator} className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem' }}>
                            <RotateCcw size={14} /> איפוס הסימולטור
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ) : (
                    <>
                      {activeStep === 0 && (
                        <motion.div key="step-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <h4 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: '#ef4444' }}>מערכת לא מכוילת (Uncalibrated)</h4>
                          <p style={{ color: 'var(--text-secondary)', margin: '0 auto 1.5rem auto', maxWidth: '500px', fontSize: '0.92rem', lineHeight: '1.5' }}>
                            המערכת מפיקה הזיות, שליפות שגויות ולא יציבה. יש לבצע סיווג לקטגוריות כשל כדי להתחיל בתהליך הכיול.
                          </p>
                          <button type="button" onClick={() => runStep(1)} className="btn-primary" style={{ background: 'var(--accent-primary)' }}>
                            התחלת תהליך כיול <Play size={16} style={{ marginRight: '6px' }} />
                          </button>
                        </motion.div>
                      )}

                      {activeStep === 1 && (
                        <motion.div key="step-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <h4 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'white' }}>שלב א': סיווג לקטגוריות</h4>
                          <p style={{ color: 'var(--text-secondary)', margin: '0 auto 1.5rem auto', maxWidth: '500px', fontSize: '0.92rem', lineHeight: '1.5' }}>
                            מיפינו את סוגי המשימות והשאלות המרכזיות. חלוקה זו תאפשר לנו לאגד את הבעיות סביב מכנים משותפים. בשלב הבא, נכין את סט הבדיקות (Golden Dataset).
                          </p>
                          <button type="button" onClick={() => runStep(2)} className="btn-primary">
                            מעבר לשלב ב': הכנת גולדן דאטה סט
                          </button>
                        </motion.div>
                      )}

                      {activeStep === 2 && (
                        <motion.div key="step-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <h4 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'white' }}>שלב ב': הכנת גולדן דאטה סט</h4>
                          <p style={{ color: 'var(--text-secondary)', margin: '0 auto 1.5rem auto', maxWidth: '500px', fontSize: '0.92rem', lineHeight: '1.5' }}>
                            הכנו סט בדיקות מבוקר של 45 שאלות מפתח ומקרי קצה, כולל תשובות זהב מצופות. כעת, נריץ את הסט ונבדוק את ביצועי המודל הנוכחיים.
                          </p>
                          <button type="button" onClick={() => runStep(3)} className="btn-primary">
                            מעבר לשלב ג': הרצת בדיקות ודוגמאות
                          </button>
                        </motion.div>
                      )}

                      {activeStep === 3 && (
                        <motion.div key="step-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <h4 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'white' }}>שלב ג': הרצה ודירוג</h4>
                          <p style={{ color: 'var(--text-secondary)', margin: '0 auto 1.5rem auto', maxWidth: '500px', fontSize: '0.92rem', lineHeight: '1.5' }}>
                            הרצנו את הסט במערכת. 32 מקרים עברו בהצלחה, אך 13 מקרים נכשלו (שגיאות הזיה ושליפה). כעת יש לבצע ניתוח מעמיק לסיבת הכשלים.
                          </p>
                          <button type="button" onClick={() => runStep(4)} className="btn-primary">
                            מעבר לשלב ד': ניתוח כשלים (RCA)
                          </button>
                        </motion.div>
                      )}

                      {activeStep === 4 && (
                        <motion.div key="step-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <h4 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'white' }}>שלב ד': ניתוח תוצאות והסקת מסקנות</h4>
                          <p style={{ color: 'var(--text-secondary)', margin: '0 auto 1.5rem auto', maxWidth: '500px', fontSize: '0.92rem', lineHeight: '1.5' }}>
                            ניתוח RCA הראה ש-8 כשלי הזיה נבעו מטמפרטורה גבוהה מדי (0.8), ו-5 כשלי שליפה נבעו מ-Chunks גדולים ללא Reranker. בשלב האחרון, נבצע את התיקון הנדרש ונריץ מחדש.
                          </p>
                          <button type="button" onClick={() => runStep(5)} className="btn-primary" style={{ background: 'var(--accent-tertiary)' }}>
                            מעבר לשלב ה': תיקון והרצה חוזרת
                          </button>
                        </motion.div>
                      )}

                      {activeStep === 5 && (
                        <motion.div key="step-5" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                          <div style={{ color: '#10b981', marginBottom: '0.5rem' }}><ShieldCheck size={40} style={{ margin: '0 auto' }} /></div>
                          <h4 style={{ fontSize: '1.35rem', marginBottom: '0.5rem', color: '#34d399' }}>המערכת כוילה בהצלחה! (98% Health Index)</h4>
                          <p style={{ color: 'var(--text-secondary)', margin: '0 auto 1.5rem auto', maxWidth: '500px', fontSize: '0.92rem', lineHeight: '1.5' }}>
                            נעלנו טמפרטורה ל-0.0, צמצמנו Chunks והפעלנו Reranker. כל 45 מקרי הבדיקה עברו בהצלחה מלאה.
                          </p>
                          <p style={{ color: '#c4b5fd', fontSize: '0.85rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>
                            💡 טיפ: כעת ניתן ללחוץ על כל אחד מהעיגולים (1-5) למעלה כדי לקרוא עליו שוב.
                          </p>
                          <button type="button" onClick={resetSimulator} className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', margin: '0 auto' }}>
                            <RotateCcw size={16} /> איפוס הסימולטור
                          </button>
                        </motion.div>
                      )}
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* יומן ריצת כיול (Calibration Progress Tracker) */}
              {logs.length > 0 && (
                <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 'bold', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '0.5rem', margin: 0 }}>
                    📊 יומן מעקב התקדמות הכיול (Calibration Progress & Audit Trail)
                  </h4>
                  
                  <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', direction: 'rtl', textAlign: 'right' }}>
                      <thead>
                        <tr style={{ background: 'rgba(255, 255, 255, 0.02)', borderBottom: '1px solid var(--glass-border)' }}>
                          <th style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>שלב</th>
                          <th style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>פרמטרים שכוננו</th>
                          <th style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>ציון (0-5)</th>
                          <th style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>הזיות</th>
                          <th style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>סטטוס</th>
                          <th style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>פעולה ושינויים שבוצעו</th>
                        </tr>
                      </thead>
                      <tbody>
                        {logs.map((log, i) => (
                          <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: i % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent' }}>
                            <td style={{ padding: '0.85rem 1rem', fontWeight: 'bold', color: 'white' }}>{log.stepNum}. {log.name}</td>
                            <td style={{ padding: '0.85rem 1rem', fontFamily: 'monospace', color: '#93c5fd' }}>{log.parameters}</td>
                            <td style={{ padding: '0.85rem 1rem', color: 'white', fontWeight: '500' }}>{log.score}</td>
                            <td style={{ padding: '0.85rem 1rem', color: log.hallucinations === "0/45" ? '#10b981' : '#f87171' }}>{log.hallucinations}</td>
                            <td style={{ padding: '0.85rem 1rem' }}>
                              <span style={{ 
                                padding: '0.2rem 0.5rem', 
                                borderRadius: '6px', 
                                fontSize: '0.75rem', 
                                fontWeight: 'bold', 
                                background: `${log.statusColor}20`, 
                                color: log.statusColor,
                                border: `1px solid ${log.statusColor}40`
                              }}>
                                {log.status}
                              </span>
                            </td>
                            <td style={{ padding: '0.85rem 1rem', color: 'var(--text-secondary)' }}>{log.desc}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* 2. Do's and Don'ts */}
          <div id="dos-donts-section" style={{ scrollMarginTop: '100px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '4rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="badge" style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#6ee7b7', border: '1px solid rgba(16, 185, 129, 0.3)', marginBottom: '0.75rem' }}>חוקי אצבע להצלחה</span>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'white' }}>מה כן ומה לא בתהליך הכיול</h2>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
                הנחיות מעשיות וחוקי אצבע לניהול נכון של תהליך הבדיקה והכיול עבור מודלים וסוכנים.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
              <div className="glass-panel" style={{ padding: '2rem', borderTop: '4px solid #10b981', transform: 'none' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={22} /> מה כן (Do)
                </h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', listStyleType: 'none', padding: 0 }}>
                  {dos.map((item, i) => (
                    <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <span style={{ color: '#10b981', marginTop: '2px', fontWeight: 'bold' }}>✓</span>
                      <span style={{ color: 'var(--text-secondary)', lineHeight: '1.5' }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel" style={{ padding: '2rem', borderTop: '4px solid #ef4444', transform: 'none' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <XCircle size={22} /> מה לא (Don't)
                </h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', listStyleType: 'none', padding: 0 }}>
                  {donts.map((item, i) => (
                    <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <span style={{ color: '#ef4444', marginTop: '2px', fontWeight: 'bold' }}>✕</span>
                      <span style={{ color: 'var(--text-secondary)', lineHeight: '1.5' }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>

        {/* Sidebar Navigation */}
        {!isMobile && (
          <div style={{ display: 'block', position: 'sticky', top: '100px', height: 'fit-content', alignSelf: 'start', gridColumn: isMobile ? 'span 1' : '1', gridRow: isMobile ? 'auto' : '1' }}>
            <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', borderBottom: '1px solid rgba(180, 83, 9, 0.12)', paddingBottom: '0.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                תוכן העמוד
              </h4>
              {outlineItems.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    onClick={() => scrollToSection(sec.id)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      textAlign: 'right',
                      color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      fontWeight: isActive ? 'bold' : 'normal',
                      fontSize: '0.85rem',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      backgroundColor: isActive ? 'rgba(180, 83, 9, 0.08)' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      width: '100%'
                    }}
                  >
                    {sec.icon}
                    <span style={{ fontSize: '0.8rem' }}>{sec.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default CalibrationSteps;
