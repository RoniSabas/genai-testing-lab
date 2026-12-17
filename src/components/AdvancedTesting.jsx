import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ShieldCheck, RefreshCw, Sparkles, Sliders, Info, CheckSquare, AlertTriangle } from 'lucide-react';

const AdvancedTesting = () => {
  const [activeSection, setActiveSection] = useState('judge-intro-section');
  const [isMobile, setIsMobile] = useState(false);

  // סימולטור שופט
  const [selectedScenario, setSelectedScenario] = useState('faithful');
  const [isJudging, setIsJudging] = useState(false);
  const [judgeResult, setJudgeResult] = useState(null);

  // זיהוי רספונסיביות
  useEffect(() => {
    const media = window.matchMedia('(max-width: 992px)');
    setIsMobile(media.matches);
    const listener = (e) => setIsMobile(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  // Scroll Spy לניווט צידי
  useEffect(() => {
    if (isMobile) return;

    const handleScroll = () => {
      const sections = ['judge-intro-section', 'interactive-judge-section', 'frameworks-section'];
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

  const scenarios = {
    faithful: {
      title: 'תשובה נאמנה ומדויקת',
      question: 'מתי נפתח סניף רעננה ומה הטלפון שלו?',
      context: 'סניף רעננה נפתח בשנת 2024 בכתובת אחוזה 100. שעות הפעילות הן 08:30-18:00. טלפון הסניף ליצירת קשר: 09-7744321.',
      answer: 'סניף רעננה נפתח בשנת 2024 ושעות הפעילות שלו הן החל מ-08:30 בבוקר. מספר הטלפון של הסניף הוא 09-7744321.',
      eval: {
        status: 'PASS',
        faithfulness: '1.0 / 1.0',
        relevance: '1.0 / 1.0',
        verdict: 'עובר בהצלחה. כל חלקי התשובה מבוססים ישירות על מסמך המקור (נאמנות 100%), והתשובה עונה ישירות ובמדויק על שאלת המשתמש.',
        color: '#10b981'
      }
    },
    hallucinated: {
      title: 'תשובה עם הזיה (המצאת נתון)',
      question: 'מתי נפתח סניף רעננה ומה הטלפון שלו?',
      context: 'סניף רעננה נפתח בשנת 2024 בכתובת אחוזה 100. שעות הפעילות הן 08:30-18:00.',
      answer: 'סניף רעננה נפתח בשנת 2024. ליצירת קשר עם הסניף ניתן להתקשר לטלפון 09-8877665.',
      eval: {
        status: 'FAIL',
        faithfulness: '0.0 / 1.0',
        relevance: '1.0 / 1.0',
        verdict: 'נכשל - שגיאת הזיה (Hallucination). המודל המציא מספר טלפון (09-8877665) שאינו מופיע בהקשר המסמכים המקורי.',
        color: '#ef4444'
      }
    },
    irrelevant: {
      title: 'תשובה לא רלוונטית לשאלה',
      question: 'מתי נפתח סניף רעננה ומה הטלפון שלו?',
      context: 'סניף רעננה נפתח בשנת 2024 בכתובת אחוזה 100. שעות הפעילות הן 08:30-18:00. טלפון הסניף ליצירת קשר: 09-7744321.',
      answer: 'סניף רעננה הוא סניף הדגל שלנו באזור השרון. הוא מציע שירותי ייעוץ משכנתאות מתקדמים ומעוצב בסגנון חדשני.',
      eval: {
        status: 'FAIL',
        faithfulness: '1.0 / 1.0',
        relevance: '0.2 / 1.0',
        verdict: 'נכשל - חוסר רלוונטיות. התשובה אמנם נאמנה למקור (אין בה המצאות), אך היא לא עונה כלל על השאלות של המשתמש לגבי מועד הפתיחה ומספר הטלפון.',
        color: '#ef4444'
      }
    }
  };

  const handleJudge = () => {
    setIsJudging(true);
    setJudgeResult(null);

    setTimeout(() => {
      setIsJudging(false);
      setJudgeResult(scenarios[selectedScenario].eval);
    }, 1200);
  };

  const outlineItems = [
    { id: 'judge-intro-section', label: 'LLM as a Judge', icon: <Cpu size={14} /> },
    { id: 'interactive-judge-section', label: 'סימולטור שופט AI', icon: <Sliders size={14} /> },
    { id: 'frameworks-section', label: 'ארגז כלים והערכה', icon: <Sparkles size={14} /> }
  ];

  const gridTemplate = isMobile ? '1fr' : '240px 1fr';

  return (
    <section className="section container" style={{ direction: 'rtl', paddingBottom: '3rem' }}>
      
      {/* כותרת הדף */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <span className="badge" style={{ marginBottom: '0.75rem', background: 'rgba(245, 158, 11, 0.15)', color: '#fcd34d', border: '1px solid rgba(245, 158, 11, 0.25)' }}>השלב הבא</span>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'white' }}>טכנולוגיות מתקדמות והערכה אוטומטית</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
          כיצד פותרים את צוואר הבקבוק האנושי בבדיקות AI ועוברים להערכה רציפה בהיקף גדול (Scale) ב-CI/CD.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: gridTemplate, gap: '2.5rem' }}>
        
        {/* Main Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem', gridColumn: isMobile ? 'span 1' : '2' }}>
          
          {/* 1. Intro Section */}
          <div id="judge-intro-section" style={{ scrollMarginTop: '100px' }}>
            <div className="glass-panel" style={{ padding: '2rem', borderTop: '4px solid #f59e0b', transform: 'none' }}>
              <h3 style={{ fontSize: '1.4rem', color: 'white', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Cpu size={22} className="text-amber-400" />
                מתודולוגיית LLM-as-a-Judge
              </h3>
              <p style={{ color: '#d1d5db', fontSize: '0.98rem', lineHeight: '1.7', marginBottom: '1.25rem' }}>
                בדיקה ידנית של תשובות מודל שפה היא תהליך איטי, יקר וסובייקטיבי. כדי לפתור זאת, התעשייה עוברת לשימוש ב-**LLM-as-a-Judge** – שימוש במודל שפה חזק, יציב ומכויל (כמו GPT-4o או Claude 3.5 Sonnet) עם הנחיות (Prompting) מיוחדות, כדי לנתח ולדרג את התשובות של המודל הנבדק.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginTop: '1.5rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)' }}>
                  <strong style={{ color: '#f59e0b', display: 'block', marginBottom: '0.25rem' }}>מדד נאמנות (Faithfulness)</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>בודק האם התשובה מבוססת אך ורק על מסמכי המקור המסופקים ולא מכילה הזיות.</span>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)' }}>
                  <strong style={{ color: '#60a5fa', display: 'block', marginBottom: '0.25rem' }}>רלוונטיות התשובה</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>מודד האם התשובה עונה ישירות ובמלואה על השאלה שהמשתמש שאל.</span>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)' }}>
                  <strong style={{ color: '#10b981', display: 'block', marginBottom: '0.25rem' }}>רלוונטיות ההקשר</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>מעריך האם מנוע השליפה (RAG) שלף מסמכים רלוונטיים וממוקדים לפתרון השאלה.</span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Interactive Simulator */}
          <div id="interactive-judge-section" style={{ scrollMarginTop: '100px' }}>
            <div className="glass-panel" style={{ padding: '2rem', borderTop: '4px solid #60a5fa', transform: 'none' }}>
              <h3 style={{ fontSize: '1.4rem', color: 'white', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sliders size={22} className="text-blue-400" />
                סימולטור שופט AI אינטראקטיבי
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 280px', gap: '2rem', alignItems: 'start' }}>
                
                {/* צד שמאל - הדמיה */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  
                  {/* קונטקסט */}
                  <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRight: '3px solid #818cf8', borderRadius: '6px' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>הקשר המסמכים (Context / RAG):</span>
                    <p style={{ fontSize: '0.9rem', margin: 0, color: '#e4e4e7' }}>{scenarios[selectedScenario].context}</p>
                  </div>

                  {/* שאילתה */}
                  <div style={{ padding: '1rem', background: 'rgba(180, 83, 9, 0.03)', borderRight: '3px solid #1e40af', borderRadius: '6px', border: '1px solid var(--glass-border)', borderLeft: 'none' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>שאילתת המשתמש (Question):</span>
                    <p style={{ fontSize: '1rem', fontWeight: 'bold', margin: 0, color: 'var(--text-primary)' }}>"{scenarios[selectedScenario].question}"</p>
                  </div>

                  {/* תשובה נבדקת */}
                  <div style={{ padding: '1rem', background: 'rgba(180, 83, 9, 0.03)', borderRight: '3px solid var(--accent-primary)', borderRadius: '6px', border: '1px solid var(--glass-border)', borderLeft: 'none' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>תשובת מודל ה-AI הנבדקת (Model Response):</span>
                    <p style={{ fontSize: '0.92rem', margin: 0, fontStyle: 'italic', color: 'var(--text-primary)' }}>"{scenarios[selectedScenario].answer}"</p>
                  </div>

                  {/* כפתור הפעלה של השופט */}
                  <button 
                    onClick={handleJudge}
                    disabled={isJudging}
                    className="btn-primary"
                    style={{
                      background: 'var(--accent-primary)',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      marginTop: '0.5rem'
                    }}
                  >
                    {isJudging ? (
                      <>
                        <RefreshCw className="animate-spin" size={18} />
                        שופט ה-AI מנתח את התשובה...
                      </>
                    ) : (
                      <>
                        <ShieldCheck size={18} />
                        הפעלת הערכת שופט (Run Judge Evaluation)
                      </>
                    )}
                  </button>

                  {/* תוצאת השופט */}
                  <AnimatePresence>
                    {judgeResult && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        style={{
                          background: 'rgba(180, 83, 9, 0.03)',
                          border: `1px solid ${judgeResult.color}33`,
                          borderTop: `4px solid ${judgeResult.color}`,
                          padding: '1.25rem',
                          borderRadius: '12px',
                          marginTop: '1rem'
                        }}
                      >
                        <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.75rem' }}>
                          <ShieldCheck size={20} style={{ color: judgeResult.color }} />
                          פסק דין שופט ה-AI
                        </h4>
                        
                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            נאמנות (Faithfulness): <strong style={{ color: 'var(--text-primary)' }}>{judgeResult.faithfulness}</strong>
                          </span>
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            רלוונטיות (Relevance): <strong style={{ color: 'var(--text-primary)' }}>{judgeResult.relevance}</strong>
                          </span>
                        </div>

                        <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: '1.5', margin: 0 }}>
                          <strong>נימוק השופט: </strong> {judgeResult.verdict}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

                {/* צד ימין - בחירת תרחישים */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>בחירת תרחיש להדמיה:</span>
                  {Object.keys(scenarios).map((key) => (
                    <button
                      key={key}
                      onClick={() => { setSelectedScenario(key); setJudgeResult(null); }}
                      style={{
                        textAlign: 'right',
                        padding: '1rem',
                        cursor: 'pointer',
                        background: selectedScenario === key ? 'rgba(96, 165, 250, 0.12)' : 'rgba(255,255,255,0.01)',
                        borderColor: selectedScenario === key ? '#60a5fa' : 'rgba(255,255,255,0.06)',
                        borderStyle: 'solid',
                        borderWidth: '1px',
                        borderRadius: '10px',
                        color: selectedScenario === key ? 'white' : 'var(--text-secondary)',
                        transition: 'all 0.25s ease',
                        width: '100%',
                        fontWeight: selectedScenario === key ? 'bold' : 'normal'
                      }}
                    >
                      {scenarios[key].title}
                    </button>
                  ))}
                </div>

              </div>
            </div>
          </div>

          {/* 3. Frameworks Section */}
          <div id="frameworks-section" style={{ scrollMarginTop: '100px' }}>
            <div className="glass-panel" style={{ padding: '2rem', borderTop: '4px solid var(--accent-primary)', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={22} className="text-amber-600" />
                סביבות עבודה מומלצות להערכה אוטומטית
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                בשוק קיימים מספר כלים וספריות קוד פתוח (Open Source) המאפשרות לבנות ולהריץ את בדיקות השופט הללו על גבי ה-Golden Dataset שלכם בצורה מובנית ומהירה:
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
                <div style={{ background: 'rgba(180, 83, 9, 0.03)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                  <strong style={{ color: '#15803d', fontSize: '1.05rem', display: 'block', marginBottom: '0.5rem' }}>Ragas (RAG Assessment)</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', display: 'block' }}>
                    הכלי הפופולרי ביותר להערכת יישומי RAG. הוא מריץ הערכות מבוססות LLM ומחשב ציוני נאמנות, רלוונטיות הקשר, ודיוק שליפה ללא צורך בתיוג אנושי.
                  </span>
                </div>
                <div style={{ background: 'rgba(180, 83, 9, 0.03)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                  <strong style={{ color: '#1e40af', fontSize: '1.05rem', display: 'block', marginBottom: '0.5rem' }}>DeepEval (Unit Testing for LLMs)</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', display: 'block' }}>
                    ספריית בדיקות מבוססת PyTest המאפשרת לכתוב בדיקות יחידה (Unit Tests) למודלי שפה, להריץ אותן בתוך ה-CI/CD, ולעצור בנייה שנפלה במדדי האיכות.
                  </span>
                </div>
                <div style={{ background: 'rgba(180, 83, 9, 0.03)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                  <strong style={{ color: '#6b21a8', fontSize: '1.05rem', display: 'block', marginBottom: '0.5rem' }}>Promptflow (Microsoft)</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', display: 'block' }}>
                    פלטפורמת פיתוח והערכה מקיפה המאפשרת לחבר זרימות עבודה של מודלי שפה, לבדוק אותן על סטים של נתונים, ולהשוות גרסאות פרומפטים שונות בקלות.
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Sidebar TOC Outline */}
        {!isMobile && (
          <div style={{ display: 'block', position: 'sticky', top: '100px', height: 'fit-content', alignSelf: 'start', gridColumn: isMobile ? 'span 1' : '1', gridRow: isMobile ? 'auto' : '1' }}>
            <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', borderBottom: '1px solid rgba(180, 83, 9, 0.12)', paddingBottom: '0.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                תוכן הדף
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

export default AdvancedTesting;
