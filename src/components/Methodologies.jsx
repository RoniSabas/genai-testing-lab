import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Database, AlertTriangle, MessageCircle, CheckSquare, 
  Target, ShieldCheck, Activity, Cpu, Workflow, Info, AlertCircle,
  ChevronLeft, ArrowRightLeft, BookOpen, Gauge, ShieldAlert, RefreshCw
} from 'lucide-react';

// אנימציית מעגל מחזורי ל-Golden Dataset
const GoldenCycleAnimation = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 3);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    { label: "1. קו בסיס (Baseline)", desc: "מדידת ביצועים ראשונית", color: "#1e40af" },
    { label: "2. כיול ושיפור (Calibration)", desc: "עדכון פרומפטים ופרמטרים", color: "#15803d" },
    { label: "3. רגרסיה (Regression)", desc: "מניעת פגיעה ביכולות", color: "#b45309" }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '1.5rem 0', padding: '1rem', background: 'rgba(180, 83, 9, 0.03)', borderRadius: '16px', border: '1px solid var(--glass-border)', width: '100%', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '0.4rem', position: 'relative' }}>
        
        {steps.map((step, idx) => {
          const isActive = activeStep === idx;
          return (
            <React.Fragment key={idx}>
              <motion.div
                animate={{ 
                  scale: isActive ? 1.02 : 1,
                  borderColor: isActive ? step.color : 'var(--glass-border)',
                  boxShadow: isActive ? `0 0 15px ${step.color}15` : 'none'
                }}
                transition={{ duration: 0.4 }}
                style={{
                  padding: '0.65rem 0.75rem',
                  borderRadius: '10px',
                  background: isActive ? 'var(--bg-card)' : 'transparent',
                  border: '1px solid var(--glass-border)',
                  textAlign: 'center',
                  zIndex: 2
                }}
              >
                <div style={{ fontWeight: 'bold', color: isActive ? step.color : 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.15rem' }}>
                  {step.label}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{step.desc}</div>
              </motion.div>
              
              {idx < 2 && (
                <div style={{ color: 'var(--text-secondary)', fontSize: '1rem', zIndex: 1, textAlign: 'center', margin: '0.1rem 0' }}>
                  <motion.span
                    animate={{ opacity: activeStep === idx ? [0.3, 1, 0.3] : 0.3 }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    ⬇
                  </motion.span>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
      
      {/* חץ סגירת מעגל */}
      <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.75rem', justifyContent: 'center' }}>
        <motion.span 
          animate={{ y: activeStep === 2 ? [4, -4, 4] : 0 }} 
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          ⬆
        </motion.span>
        <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>מחזוריות בדיקה וכיול חוזרים לשלב 1</span>
        <motion.span 
          animate={{ y: activeStep === 2 ? [4, -4, 4] : 0 }} 
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          ⬆
        </motion.span>
      </div>
    </div>
  );
};

// אנימציית משתמשים וצ'אטים צפים ל-Production Analysis
const ProductionFeedbackAnimation = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const isPositive = Math.random() > 0.45;
      const newFeedback = {
        id: Date.now(),
        type: isPositive ? '👍' : '👎',
        x: Math.random() * 40 - 20,
        y: Math.random() * 30 - 15
      };
      setFeedbacks(prev => [...prev.slice(-2), newFeedback]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '1.5rem 0', padding: '1rem 1.25rem', background: 'rgba(180, 83, 9, 0.03)', borderRadius: '16px', border: '1px solid var(--glass-border)', height: '140px', position: 'relative', overflow: 'hidden' }}>
      
      {/* משתמשים בצד שמאל */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', zIndex: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(180, 83, 9, 0.08)', border: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '0.8rem' }}>👤</div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>משתמש א'</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(180, 83, 9, 0.08)', border: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '0.8rem' }}>👤</div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>משתמש ב'</span>
        </div>
      </div>

      {/* בועות צ'אט מעופפות באמצע */}
      <div style={{ flex: 1, position: 'relative', height: '100%' }}>
        <AnimatePresence>
          <motion.div
            key="b1"
            initial={{ opacity: 0, x: -40, y: -20 }}
            animate={{ opacity: [0, 1, 1, 0], x: [-40, 20, 40, 70], y: [-20, -10, -20, -25] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            style={{ position: 'absolute', background: 'rgba(56, 189, 248, 0.08)', border: '1px solid rgba(56, 189, 248, 0.3)', padding: '3px 6px', borderRadius: '6px', fontSize: '0.65rem', color: '#0369a1', whiteSpace: 'nowrap' }}
          >
            "מה שעות הפעילות?"
          </motion.div>
          <motion.div
            key="b2"
            initial={{ opacity: 0, x: -40, y: 15 }}
            animate={{ opacity: [0, 1, 1, 0], x: [-40, 15, 35, 70], y: [15, 5, 15, 20] }}
            transition={{ repeat: Infinity, duration: 4, delay: 2, ease: 'easeInOut' }}
            style={{ position: 'absolute', background: 'rgba(129, 140, 248, 0.08)', border: '1px solid rgba(129, 140, 248, 0.3)', padding: '3px 6px', borderRadius: '6px', fontSize: '0.65rem', color: '#4f46e5', whiteSpace: 'nowrap' }}
          >
            "האם זה כולל החזר?"
          </motion.div>
        </AnimatePresence>

        {/* Thumbs up/down מונפשים מעל המחשב */}
        <AnimatePresence>
          {feedbacks.map((fb) => (
            <motion.div
              key={fb.id}
              initial={{ opacity: 0, scale: 0.5, y: 10, x: 60 }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.8], y: [10, -35, -55], x: [60, 60 + fb.x, 60 + fb.x * 1.3] }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
              style={{ position: 'absolute', fontSize: '1.15rem', pointerEvents: 'none', zIndex: 3 }}
            >
              {fb.type}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* מסך/שרת לוגים בצד ימין */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2 }}>
        <motion.div 
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(180, 83, 9, 0.08)', border: '1px solid var(--accent-primary)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.25rem', boxShadow: '0 0 12px rgba(180,83,9,0.15)' }}
        >
          🖥️
        </motion.div>
        <span style={{ fontSize: '0.68rem', color: 'var(--text-primary)', marginTop: '0.4rem', fontWeight: 'bold' }}>לוגים ופידבק</span>
      </div>

    </div>
  );
};

const VisualWorkflow = ({ type }) => {
  const [activeStep, setActiveStep] = useState(0);

  const genaiSteps = [
    {
      title: "1. הזנת שאילתה (Input)",
      icon: <MessageCircle size={20} />,
      desc: "הזנת שאלת המשתמש לתוך מערכת הבדיקות.",
      metrics: "תקינות קלט, זיהוי כוונת משתמש",
      details: "בשלב זה מגדירים את ה-Test Case המורכב משאילתה מייצגת ומקרי קצה (למשל תווים מיוחדים, פרומפט ארוך)."
    },
    {
      title: "2. שליפת מידע (Retrieval)",
      icon: <Database size={20} />,
      desc: "מנוע ה-RAG מאתר ומספק את פסקאות המידע הרלוונטיות ביותר ממאגר הידע.",
      metrics: "Retrieval Precision & Recall",
      details: "בדיקה האם ה-Chunks שנשלפו מכילים את התשובה לשאילתה והאם נשלף מידע עודף ומבלבל."
    },
    {
      title: "3. הפקת תשובה (Generation)",
      icon: <Cpu size={20} />,
      desc: "המודל מעבד את ההקשר ומפיק תשובה סופית.",
      metrics: "Token Consumption, Latency",
      details: "מדידת משאבי הריצה, זמני ההשהיה, ואימות שהפרומפט מנחה את המודל בצורה עקבית ומכוילת."
    },
    {
      title: "4. שיפוט והערכה (Evaluation)",
      icon: <ShieldCheck size={20} />,
      desc: "מודל שופט (LLM-as-a-Judge) מנתח את התשובה מול ההקשר ותשובת הזהב.",
      metrics: "Faithfulness, Answer Relevance",
      details: "חישוב מדדים מבוססי AI: האם התשובה נאמנה אך ורק להקשר (ללא הזיות) והאם היא עונה ישירות על שאלת המשתמש."
    }
  ];

  const agentSteps = [
    {
      title: "1. משימת יעד (Goal)",
      icon: <Target size={20} />,
      desc: "הגדרת היעד הסופי עבור הסוכן (למשל: סגירת כרטיס טיסה).",
      metrics: "הגדרת אילוצים ומגבלות",
      details: "הזנת הוראה מורכבת הדורשת שימוש במספר כלים וקבלת החלטות דינמית."
    },
    {
      title: "2. לולאת ReAct (Thought & Action)",
      icon: <Workflow size={20} />,
      desc: "הסוכן מתכנן ומחליט על צעד הפעולה הבא (Thought -> Action).",
      metrics: "Loop Detection (Max Steps)",
      details: "ניטור זיהוי לולאות חזרתיות ומניעת קריסות או בזבוז משאבים על ידי עצירה אוטונומית."
    },
    {
      title: "3. הפעלת כלים (Tool Calls)",
      icon: <Cpu size={20} />,
      desc: "הסוכן קורא ל-APIs חיצוניים ומחלץ פרמטרים.",
      metrics: "Function Calling Precision, Error Recovery",
      details: "בדיקה שהסוכן קרא לכלי הנכון עם פרמטרים תקינים (JSON), ומוודאים שהוא מתאושש משגיאות שרת."
    },
    {
      title: "4. זיכרון ומצב (State)",
      icon: <Database size={20} />,
      desc: "הסוכן מקבל תצפית מהכלי (Observation) ומעדכן את זיכרון העבודה.",
      metrics: "Memory Retention, State Integrity",
      details: "אימות שמידע היסטורי חשוב נשמר לאורך כל תהליך פתרון המשימה ללא 'שכחה' או סטייה."
    },
    {
      title: "5. שיפוט מסלול (Trajectory Eval)",
      icon: <ShieldCheck size={20} />,
      desc: "הערכה מלאה של נתיב הפעולות שבוצע בעזרת שופט LLM.",
      metrics: "Goal Achievement Rate, Trajectory Similarity",
      details: "מנתחים את מסלול קבלת ההחלטות (Trace) כדי לוודא יעילות, חיסכון בצעדים מיותרים והשגת המטרה הסופית."
    }
  ];

  const currentSteps = type === 'standard' ? genaiSteps : agentSteps;

  return (
    <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${currentSteps.length}, 1fr)`, gap: '1rem', position: 'relative' }}>
        {/* Horizontal Connecting line on desktop */}
        <div style={{ position: 'absolute', top: '24px', left: '10%', right: '10%', height: '2px', background: 'rgba(180, 83, 9, 0.15)', zIndex: 0 }} />

        {currentSteps.map((step, idx) => {
          const isActive = activeStep === idx;
          return (
            <div 
              key={idx} 
              onClick={() => setActiveStep(idx)}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', zIndex: 1, textAlign: 'center' }}
            >
              {/* Step Circle */}
              <motion.div
                animate={{ 
                  scale: isActive ? 1.15 : 1,
                  backgroundColor: isActive ? 'var(--accent-primary)' : 'rgba(255, 255, 255, 0.8)',
                  color: isActive ? 'white' : 'var(--text-secondary)',
                  borderColor: isActive ? 'var(--accent-primary)' : 'var(--glass-border)'
                }}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  border: '1px solid',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  boxShadow: isActive ? 'var(--glow-primary)' : 'none',
                  transition: 'all 0.2s ease'
                }}
              >
                {step.icon}
              </motion.div>
              
              <span style={{ fontSize: '0.82rem', fontWeight: isActive ? 'bold' : 'normal', color: isActive ? 'var(--accent-primary)' : 'var(--text-primary)', marginTop: '0.5rem' }}>
                {step.title.split(".")[0] + "."}
              </span>
            </div>
          );
        })}
      </div>

      {/* Active Step Details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="glass-panel"
          style={{ padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', borderRight: '4px solid var(--accent-primary)', transform: 'none' }}
        >
          <h4 style={{ color: 'var(--accent-primary)', fontWeight: 'bold', fontSize: '1.15rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {currentSteps[activeStep].icon}
            {currentSteps[activeStep].title}
          </h4>
          <p style={{ color: 'var(--text-primary)', fontSize: '0.94rem', marginBottom: '0.75rem', fontWeight: '500' }}>
            {currentSteps[activeStep].desc}
          </p>
          <div style={{ borderTop: '1px solid rgba(180, 83, 9, 0.1)', paddingTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <strong>מה בודקים בפועל:</strong> {currentSteps[activeStep].details}
            </span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <strong>מדדים עיקריים בשלב זה:</strong> <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>{currentSteps[activeStep].metrics}</span>
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const Methodologies = () => {
  const [subTab, setSubTab] = useState('standard'); // 'standard' or 'agentic'
  const [isMobile, setIsMobile] = useState(false);
  const [activeSection, setActiveSection] = useState('why-different-section');

  // זיהוי מובייל לרספונסיביות
  useEffect(() => {
    const media = window.matchMedia('(max-width: 992px)');
    setIsMobile(media.matches);
    const listener = (e) => setIsMobile(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  // ניהול Scroll Spy לסנכרון תוכן העניינים הצידי
  useEffect(() => {
    if (isMobile) return;

    const handleScroll = () => {
      const standardSections = ['why-different-section', 'challenges-grid-section', 'types-section', 'workflow-section'];
      const agenticSections = ['intro-agentic-section', 'goals-section', 'different-agents-section', 'types-agents-section', 'workflow-agentic-section'];
      const sections = subTab === 'standard' ? standardSections : agenticSections;
      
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
  }, [subTab, isMobile]);

  // עדכון סקציה פעילה ברירת מחדל במעבר תת-לשונית
  useEffect(() => {
    setActiveSection(subTab === 'standard' ? 'why-different-section' : 'intro-agentic-section');
  }, [subTab]);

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

  const standardOutline = [
    { id: 'why-different-section', label: 'למה בדיקות AI שונות?', icon: <Info size={14} /> },
    { id: 'challenges-grid-section', label: 'אתגרי מפתח בבדיקות AI', icon: <AlertTriangle size={14} /> },
    { id: 'types-section', label: 'שני סוגי הבדיקות', icon: <CheckSquare size={14} /> },
    { id: 'workflow-section', label: 'Workflow ויזואלי (GenAI)', icon: <Workflow size={14} /> }
  ];

  const agenticOutline = [
    { id: 'intro-agentic-section', label: 'מבוא לסוכנים', icon: <Info size={14} /> },
    { id: 'goals-section', label: 'ארבעת מטרות-העל', icon: <Target size={14} /> },
    { id: 'different-agents-section', label: 'למה בדיקות סוכנים שונות', icon: <Workflow size={14} /> },
    { id: 'types-agents-section', label: 'שני סוגי הבדיקות לסוכנים', icon: <Cpu size={14} /> },
    { id: 'workflow-agentic-section', label: 'Workflow ויזואלי (סוכנים)', icon: <Workflow size={14} /> }
  ];

  const outlineItems = subTab === 'standard' ? standardOutline : agenticOutline;

  const renderStandard = () => (
    <>
      <div id="why-different-section" style={{ scrollMarginTop: '100px', textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>למה בדיקות AI שונות?</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.02rem' }}>
          בתוכנה רגילה קלט מסוים תמיד יוביל לאותו פלט. ב-AI החוקים משתנים והבדיקות דורשות גישה אחרת.
        </p>
      </div>

      <div id="challenges-grid-section" style={{ scrollMarginTop: '100px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
        <motion.div 
          className="glass-panel" 
          whileHover={{ scale: 1.02, x: -2 }}
          style={{ padding: '2rem', borderTop: '3px solid #818cf8', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <AlertTriangle className="text-indigo-600" size={24} />
            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>א-דטרמיניזם והזיות</h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.5' }}>אותה שאלה עשויה לקבל תשובות שונות. המודל עשוי אף להמציא מידע שאינו מבוסס מציאות (Hallucinations).</p>
        </motion.div>

        <motion.div 
          className="glass-panel" 
          whileHover={{ scale: 1.02, x: -2 }}
          style={{ padding: '2rem', borderTop: '3px solid #38bdf8', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <MessageCircle className="text-sky-600" size={24} />
            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>שפה טבעית</h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.5' }}>משתמשים יכולים לשאול מגוון אינסופי של שאלות וניסוחים, בניגוד לקלט מוגדר במערכות רגילות.</p>
        </motion.div>

        <motion.div 
          className="glass-panel" 
          whileHover={{ scale: 1.02, x: -2 }}
          style={{ padding: '2rem', borderTop: '3px solid #34d399', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <CheckSquare className="text-emerald-600" size={24} />
            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>הערכת איכות</h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.5' }}>לפעמים תשובה אינה בהכרח "שגויה", אך היא עלולה להיות חלקית, לא ממוקדת או פשוט לא שימושית.</p>
        </motion.div>

        <motion.div 
          className="glass-panel" 
          whileHover={{ scale: 1.02, x: -2 }}
          style={{ padding: '2rem', borderTop: '3px solid #ef4444', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Activity className="text-red-600" size={24} />
            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>רגישות לשינויים</h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.5' }}>כל שינוי בפרומפט, במודל או במידע עלול להשפיע משמעותית על התוצאות ויוצר למעשה "גרסה חדשה".</p>
        </motion.div>

        {/* 4 האתגרים החדשים */}
        <motion.div 
          className="glass-panel" 
          whileHover={{ scale: 1.02, x: -2 }}
          style={{ padding: '2rem', borderTop: '3px solid #f59e0b', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <RefreshCw className="text-amber-600" size={24} />
            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>עדכונים וסטיית מודל (Model Drift)</h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.5' }}>ספקי המודלים מעדכנים אותם ללא התראה מראש. המודל עלה לשחזור משופר, אך שבר פרומפטים קיימים בארגון.</p>
        </motion.div>

        <motion.div 
          className="glass-panel" 
          whileHover={{ scale: 1.02, x: -2 }}
          style={{ padding: '2rem', borderTop: '3px solid #a78bfa', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Gauge className="text-violet-600" size={24} />
            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>צריכת משאבים וזמני השהיה (Resources & Latency)</h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.5' }}>בדיקת מודלים צורכת כמות משמעותית של משאבים חישוביים (טוקנים) בריצה, וזמן ההמתנה מקשה על בדיקות עומסים מסורתיות.</p>
        </motion.div>

        <motion.div 
          className="glass-panel" 
          whileHover={{ scale: 1.02, x: -2 }}
          style={{ padding: '2rem', borderTop: '3px solid #f43f5e', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <ShieldAlert className="text-rose-600" size={24} />
            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>הזרקות פקודות (Prompt Injection)</h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.5' }}>סכנות אבטחה שבהן משתמשים מנסים לעקוף את הנחיות המערכת (Jailbreak) ולגרום למודל לחשוף נתונים רגישים.</p>
        </motion.div>

        <motion.div 
          className="glass-panel" 
          whileHover={{ scale: 1.02, x: -2 }}
          style={{ padding: '2rem', borderTop: '3px solid #14b8a6', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Workflow className="text-teal-600" size={24} />
            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>ניתוח RCA מורכב בקופסה שחורה</h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.5' }}>קושי לזהות את מקור התקלה. כשמתרחש כשל - קשה לקבוע אם מקורו בשאילתה, בשליפת ה-RAG או בניסוח המודל.</p>
        </motion.div>
      </div>

      <div id="types-section" style={{ scrollMarginTop: '100px', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', borderRadius: '24px', padding: '3rem 2rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.8rem', marginBottom: '2.5rem', color: 'var(--text-primary)' }}>שני סוגי הבדיקות המרכזיים ב-GenAI</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
          {/* 1. Golden Dataset Column with Animation */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span className="badge" style={{ marginBottom: '1rem' }}>1. Golden Dataset</span>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>בדיקה יזומה מבוססת סט מוגדר</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6', fontSize: '0.95rem' }}>
                בסיס סט שאלות שנבנו מראש ומייצגים את השימושים המרכזיים. מטרת הבדיקה למדוד בצורה עקבית, לזהות חולשות ולכייל את המערכת.
              </p>
            </div>
            
            <GoldenCycleAnimation />

            <ul style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingRight: '1.25rem', fontSize: '0.9rem', marginTop: '1rem' }}>
              <li>מדידת קו בסיס (Baseline) וכיול ביצועים</li>
              <li>בדיקות רגרסיה אוטומטיות לאחר כל שינוי פרומפט</li>
              <li>אימות חוזר של מקרי קצה קריטיים שנתגלו בעבר</li>
            </ul>
          </div>

          {/* 2. Production Analysis Column with Animation */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span className="badge blue" style={{ marginBottom: '1rem', background: 'rgba(180, 83, 9, 0.15)', color: 'var(--accent-primary)', border: '1px solid rgba(180, 83, 9, 0.2)' }}>2. Production Analysis</span>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>בדיקה מבוססת שימוש אמיתי</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6', fontSize: '0.95rem' }}>
                מתבססת על מידע שנאסף מהשימוש השוטף בייצור (לוגים ושיחות משתמשים). מאפשרת לזהות תרחישים אמיתיים ולזהות פערים שלא נחזו מראש.
              </p>
            </div>

            <ProductionFeedbackAnimation />

            <ul style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingRight: '1.25rem', fontSize: '0.9rem', marginTop: '1rem' }}>
              <li>ניתוח משוב ישיר ממשתמשים (Thumbs up/down)</li>
              <li>זיהוי כשלי הזיות או תשובות ריקות שלא כוסו בטסטים</li>
              <li>בדיקות בריאות מערכת שוטפות (Periodic Health Checks)</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 4. Workflow Section */}
      <div id="workflow-section" style={{ scrollMarginTop: '100px', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '3rem', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Workflow size={22} className="text-amber-500" />
          זרימת עבודה ויזואלית: בדיקות GenAI/RAG
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
          הקליקי על השלבים השונים כדי לראות את פרטי הבדיקה, מה בודקים בכל שלב, ואילו מדדים מחושבים שם:
        </p>
        <VisualWorkflow type="standard" />
      </div>
    </>
  );

  const renderAgentic = () => (
    <>
      <div id="intro-agentic-section" style={{ scrollMarginTop: '100px', textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>מתודולוגיית בדיקות סוכנים (Agentic AI)</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto', fontSize: '1.02rem' }}>
          סוכנים פועלים באופן אוטונומי ומפעילים כלים (Function Calling). הבדיקה שלהם דורשת התייחסות לכל מסלול הריצה (Trajectory) של קבלת ההחלטות.
        </p>
      </div>

      {/* 1. מבוא לסוכנים */}
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3.5rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Info size={22} /> מבוא: למה אנחנו בודקים סוכני AI?
        </h3>
        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '0.96rem' }}>
          ההסתמכות הגוברת על סוכני בינה מלאכותית (AI Agents) המבצעים פעולות עצמאיות מול מערכות ליבה (שליפת נתונים, עדכונים, חישובים וקריאות לכלים חיצוניים) מחייבת ביצוע בדיקות מקיפות. 
          מכיוון שסוכן פועל באופן אוטונומי, שגיאה בבחירת כלי או בפרמטרים שהוא מעביר עלולה לגרור נזק ישיר למערכת או לחוויית המשתמש. 
          לכן, בדיקת סוכן מתמקדת לא רק בתשובה הסופית שלו, אלא ב**מסלול קבלת ההחלטות והחשיבה שלו (Trajectory Trace)**.
        </p>
      </div>

      {/* 2. ארבעת מטרות העל */}
      <div id="goals-section" style={{ scrollMarginTop: '100px', marginBottom: '4rem' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', textAlign: 'center', color: 'var(--text-primary)' }}>🎯 ארבעת מטרות-העל של בדיקת סוכנים</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          <div className="glass-panel" style={{ padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#b45309', marginBottom: '0.75rem', fontSize: '1.05rem' }}>
              <Target size={18} /> 1. דיוק בכלים (Tool Accuracy)
            </strong>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.5', display: 'block' }}>וידוא שהסוכן בוחר בכלי הנכון עבור המשימה ומחלץ פרמטרים וארגומנטים מדויקים (JSON) מתוך שיחת המשתמש.</span>
          </div>
          <div className="glass-panel" style={{ padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#d97706', marginBottom: '0.75rem', fontSize: '1.05rem' }}>
              <Workflow size={18} /> 2. מניעת לולאות (Loop Prevention)
            </strong>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.5', display: 'block' }}>זיהוי ומניעת מצבים שבהם הסוכן נכנס ללולאת חשיבה חזרתית או מנסה לקרוא לאותו כלי נכשל שוב ושוב ללא עצירה.</span>
          </div>
          <div className="glass-panel" style={{ padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#166534', marginBottom: '0.75rem', fontSize: '1.05rem' }}>
              <Activity size={18} /> 3. חוסן והתאוששות (Resilience)
            </strong>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.5', display: 'block' }}>אימות יכולת הסוכן לזהות שגיאות רשת או קריסה של כלים חיצוניים (APIs) ולעבור בצורה אוטונומית לערוצי גיבוי.</span>
          </div>
          <div className="glass-panel" style={{ padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#c2410c', marginBottom: '0.75rem', fontSize: '1.05rem' }}>
              <CheckSquare size={18} /> 4. עמידה במגבלות (Constraints)
            </strong>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.5', display: 'block' }}>וידוא שהסוכן דבק במגבלות שיחה, מגבלות צעדים, פורמט, או סדר פעולות שהוגדרו לו לאורך שיחה מרובת שלבים.</span>
          </div>
        </div>
      </div>

      {/* 3. למה בדיקות סוכנים שונות */}
      <div id="different-agents-section" style={{ scrollMarginTop: '100px', padding: '2rem', marginBottom: '3.5rem', borderRight: '4px solid var(--accent-primary)', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>למה בדיקות סוכנים שונות מבדיקות GenAI רגילות?</h3>
        <ul style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '1.25rem', listStyleType: 'none', padding: 0, fontSize: '0.94rem' }}>
          <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
            <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>•</span>
            <span>
              <strong>בדיקת מסלול (Trajectory) מול פלט סופי:</strong> ב-GenAI רגיל בודקים רק את הטקסט שיוצא. בסוכנים, המודל יכול להגיע לתשובה נכונה אך להשתמש בכלים שגויים, יקרים או לבצע פעולות מיותרות בדרך. הבדיקה חייבת לנתח את כל לולאת קבלת ההחלטות.
            </span>
          </li>
          <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
            <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>•</span>
            <span>
              <strong>תלות הדוקה בסביבה (Environment Dependency):</strong> סוכנים קוראים וכותבים למערכות חיות. הבדיקות דורשות סימולציה (Mocks) של APIs ומסדי נתונים כדי לבדוק כיצד הסוכן מתמודד עם תקלות, זמני תגובה אטיים ונתונים חסרים.
            </span>
          </li>
          <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
            <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>•</span>
            <span>
              <strong>דינמיות וחופש פעולה:</strong> לסוכן יש דרגות חופש רבות יותר מאשר לבוט RAG פשוט. הוא קובע את סדר הצעדים שלו עצמאית, דבר שמגדיל דרמטית את שטח הפנים של מקרי הקצה והטעויות האפשריות.
            </span>
          </li>
        </ul>
      </div>

      {/* 4. שני סוגי הבדיקות לסוכנים */}
      <div id="types-agents-section" style={{ scrollMarginTop: '100px', marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', textAlign: 'center', color: 'var(--text-primary)' }}>שני סוגי הבדיקות המרכזיים לסוכנים</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          <div className="glass-panel" style={{ padding: '2rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}>
            <span className="badge" style={{ marginBottom: '1rem' }}>1. Tool & Skill Unit Testing</span>
            <h4 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>בדיקה מבודדת של כלים וסקילים</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6' }}>
              לפני שבודקים את הסוכן כמכלול, מבצעים בדיקות יחידה מבודדות לכל פונקציה וכלי שהוא מפעיל. בודקים כיצד הכלי מגיב לפרמטרים לא תקינים ומוודאים שהוא מחזיר הודעות שגיאה ברורות ומובנות (שהסוכן יוכל להבין ולפעול לפיהן).
            </p>
          </div>
          <div className="glass-panel" style={{ padding: '2rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}>
            <span className="badge blue" style={{ marginBottom: '1rem', background: 'rgba(180, 83, 9, 0.15)', color: 'var(--accent-primary)', border: '1px solid rgba(180, 83, 9, 0.25)' }}>2. Automated Trajectory Evaluation</span>
            <h4 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>הערכת מסלול אוטומטית בהיקף רחב</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6' }}>
              סימולציה של מאות משימות משתמש והרצתן מול הסוכן. משתמשים ב-**LLM-as-a-Judge** המנתח את לוג הריצה (Execution Trace) ומעניק ציונים מתודיים על בחירת הכלים, דיוק הפרמטרים, יעילות הצעדים והשגת היעד הסופי.
            </p>
          </div>
        </div>
      </div>

      {/* 5. Workflow Section */}
      <div id="workflow-agentic-section" style={{ scrollMarginTop: '100px', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '3rem', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Workflow size={22} className="text-amber-500" />
          זרימת עבודה ויזואלית: בדיקות סוכנים (Agentic Trajectory)
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
          הקליקי על השלבים השונים כדי לראות את מסלול קבלת ההחלטות (Trajectory) של הסוכן, מה בודקים בכל שלב, ואילו מדדים מחושבים שם:
        </p>
        <VisualWorkflow type="agentic" />
      </div>
    </>
  );

  const gridTemplate = isMobile ? '1fr' : '240px 1fr';

  return (
    <section className="section container" style={{ direction: 'rtl' }}>
      
      {/* בורר תתי-לשוניות פנימי מעוצב ואינטראקטיבי */}
      <div style={{ 
        display: 'flex', 
        flexDirection: isMobile ? 'column' : 'row', 
        justifyContent: 'center', 
        gap: '0.75rem', 
        marginBottom: '2.5rem',
        alignItems: 'stretch'
      }}>
        <button
          type="button"
          onClick={() => setSubTab('standard')}
          style={{
            background: subTab === 'standard' ? 'rgba(180, 83, 9, 0.08)' : 'transparent',
            border: `1px solid ${subTab === 'standard' ? 'var(--accent-primary)' : 'rgba(180, 83, 9, 0.15)'}`,
            color: subTab === 'standard' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            padding: '0.65rem 1.25rem',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '0.95rem',
            fontFamily: 'Assistant',
            fontWeight: 'bold',
            transition: 'all 0.2s ease',
            boxShadow: subTab === 'standard' ? '0 0 15px rgba(180, 83, 9, 0.1)' : 'none'
          }}
        >
          יישומי AI רגילים (GenAI)
        </button>
        <button
          type="button"
          onClick={() => setSubTab('agentic')}
          style={{
            background: subTab === 'agentic' ? 'rgba(180, 83, 9, 0.08)' : 'transparent',
            border: `1px solid ${subTab === 'agentic' ? 'var(--accent-primary)' : 'rgba(180, 83, 9, 0.15)'}`,
            color: subTab === 'agentic' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            padding: '0.65rem 1.25rem',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '0.95rem',
            fontFamily: 'Assistant',
            fontWeight: 'bold',
            transition: 'all 0.2s ease',
            boxShadow: subTab === 'agentic' ? '0 0 15px rgba(180, 83, 9, 0.1)' : 'none'
          }}
        >
          סוכני בינה מלאכותית (Agentic AI)
        </button>
      </div>

      {/* Split Layout: Content + TOC Sidebar */}
      <div style={{ display: 'grid', gridTemplateColumns: gridTemplate, gap: '2.5rem' }}>
        
        {/* Sidebar Navigation */}
        {!isMobile && (
          <div style={{ display: 'block', position: 'sticky', top: '100px', height: 'fit-content', alignSelf: 'start' }}>
            <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', borderBottom: '1px solid rgba(180, 83, 9, 0.12)', paddingBottom: '0.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                תוכן הפרק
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

        {/* Main Content Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4.5rem' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={subTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '4rem' }}
            >
              {subTab === 'standard' ? renderStandard() : renderAgentic()}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* הצהרת Out of Scope קבועה בתחתית שני העמודים */}
      <div 
        className="glass-panel"
        style={{ 
          marginTop: '5rem', 
          padding: '1.5rem', 
          background: 'rgba(194, 65, 12, 0.02)', 
          border: '1px solid rgba(194, 65, 12, 0.2)',
          borderRadius: '16px',
          display: 'flex',
          gap: '1rem',
          alignItems: 'flex-start',
          transform: 'none'
        }}
      >
        <AlertCircle size={24} className="text-amber-700" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <h4 style={{ color: 'var(--accent-danger)', fontWeight: 'bold', marginBottom: '0.25rem', fontSize: '1rem' }}>
            🚫 הצהרת טווח (Out of Scope)
          </h4>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.5', margin: 0 }}>
            שימו לב: פרויקט זה אינו עוסק בבדיקות אבטחת מידע, סייבר, בדיקות עקיפת הנחיות (Jailbreak) או בדיקות Prompt Injection. 
            נושאים אלו נמצאים לחלוטין מחוץ לטווח (Out of scope) של המערכת המפורטת כאן.
          </p>
        </div>
      </div>

    </section>
  );
};

export default Methodologies;
