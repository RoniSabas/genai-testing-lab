import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Database, Cpu, MessageSquare, CheckCircle2, 
  Wrench, Workflow, Award, Compass, Play, RefreshCw, AlertTriangle, ShieldCheck,
  Search, BookOpen, ChevronLeft, ShieldAlert, Key, Sparkles, Scale, Gauge, HelpCircle, HardDrive,
  ClipboardList, CheckSquare, Clock, Coins, Shield
} from 'lucide-react';

const TokenVisualizer = () => {
  const tokens = ["The", " quick", " brown", " fox", " jumps", " over", " 13", " dogs", "."];
  const colors = ['#fca5a5', '#fcd34d', '#86efac', '#93c5fd', '#c4b5fd', '#f9a8d4', '#fdba74', '#99f6e4', '#e9d5ff'];
  
  return (
    <div style={{ marginTop: '1.25rem', padding: '1.25rem', background: 'rgba(180, 83, 9, 0.03)', borderRadius: '10px', border: '1px solid var(--glass-border)' }}>
      <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.75rem', fontWeight: '500' }}>איך המודל קורא טקסט (פירוק לטוקנים):</div>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', direction: 'ltr' }}>
        {tokens.map((tok, i) => (
          <motion.span 
            key={i} 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            style={{
              background: colors[i % colors.length], 
              padding: '4px 8px', 
              borderRadius: '6px', 
              color: '#000', 
              fontFamily: 'monospace',
              fontWeight: 'bold',
              fontSize: '0.9rem',
              border: '1px solid rgba(0,0,0,0.15)',
              boxShadow: '0 2px 4px rgba(0,0,0,0.15)'
            }}
          >
            {tok}
          </motion.span>
        ))}
      </div>
    </div>
  );
};

const TempVisualizer = () => {
  const [val, setVal] = useState(0.5);

  const getTemperatureText = (v) => {
    if (v <= 0.2) {
      return {
        text: "הכלב יושב על הדשא.",
        desc: "קבוע ועקבי ב-100%. בכל הרצה המודל יבחר בדיוק באותו הפלט הצפוי ביותר (אידיאלי לשאילתות פיננסיות ונהלים).",
        status: "deterministic",
        color: "#60a5fa"
      };
    } else if (v <= 0.6) {
      return {
        text: "הכלב יושב על השטיח החם בסלון ומחכה שנקרא לו.",
        desc: "הגיוני, תקני ומגוון מעט. המודל בוחר מילים נפוצות אך בונה משפטים זורמים יותר.",
        status: "balanced",
        color: "#10b981"
      };
    } else if (v <= 0.9) {
      return {
        text: "הכלב יושב על קצה המגלשה האדומה בגן השעשועים ומביט בשמיים.",
        desc: "יצירתי ומגוון. מתאים לכתיבה שיווקית, אך פחות מתאים לשליפת מידע מדויק כי הוא עשוי להתפזר.",
        status: "creative",
        color: "#f59e0b"
      };
    } else {
      return {
        text: "הכלב יושב על ענן ורוד ומנסה לבלוע נקניקיות מעופפות שעשויות מגבינה צהובה.",
        desc: "אקראי, לא יציב והזיוני לחלוטין. המודל בוחר במילים בעלות סבירות נמוכה מאוד, מה שגורם להזיה מוחלטת.",
        status: "unstable",
        color: "#ef4444"
      };
    }
  };

  const current = getTemperatureText(val);

  return (
    <div style={{ marginTop: '1.25rem', padding: '1.25rem', background: 'rgba(180, 83, 9, 0.03)', borderRadius: '10px', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '500' }}>
          <span>הנחיה: "הכלב יושב על..."</span>
          <span>טמפרטורה: <strong style={{ color: current.color }}>{val.toFixed(1)}</strong></span>
        </div>
        <input 
          type="range"
          min="0.0"
          max="1.0"
          step="0.1"
          value={val}
          onChange={(e) => setVal(parseFloat(e.target.value))}
          style={{ width: '100%', cursor: 'pointer' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          <span>0.0 (קר ומדויק)</span>
          <span>1.0 (חם ויצירתי)</span>
        </div>
      </div>

      <div style={{ background: 'rgba(0,0,0,0.02)', padding: '1rem', borderRadius: '8px', borderLeft: `3px solid ${current.color}` }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>השלמת המודל (Model Output):</span>
        <p style={{ fontSize: '1.05rem', fontWeight: 'bold', margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>"{current.text}"</p>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.4' }}>{current.desc}</p>
      </div>
    </div>
  );
};

const RagVisualizer = () => {
  return (
    <div style={{ 
      marginTop: '1.25rem', 
      padding: '1.25rem', 
      background: 'rgba(180, 83, 9, 0.03)', 
      borderRadius: '10px', 
      border: '1px solid var(--glass-border)',
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      gap: '0.75rem', 
      direction: 'ltr' 
    }}>
      <div style={{ textAlign: 'center', color: '#60a5fa' }}>
        <MessageSquare size={22} />
        <div style={{ fontSize: '0.75rem', marginTop: '0.25rem', fontWeight: 'bold' }}>User</div>
      </div>
      <motion.div animate={{ opacity: [0.3, 1, 0.3], x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.div>
      <div style={{ textAlign: 'center', color: '#10b981' }}>
        <Database size={22} />
        <div style={{ fontSize: '0.75rem', marginTop: '0.25rem', fontWeight: 'bold' }}>Knowledge</div>
      </div>
      <motion.div animate={{ opacity: [0.3, 1, 0.3], x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}>→</motion.div>
      <div style={{ textAlign: 'center', color: '#f59e0b' }}>
        <Cpu size={22} />
        <div style={{ fontSize: '0.75rem', marginTop: '0.25rem', fontWeight: 'bold' }}>LLM</div>
      </div>
      <motion.div animate={{ opacity: [0.3, 1, 0.3], x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}>→</motion.div>
      <div style={{ textAlign: 'center', color: 'var(--text-primary)' }}>
        <CheckCircle2 size={22} color="#10b981" />
        <div style={{ fontSize: '0.75rem', marginTop: '0.25rem', fontWeight: 'bold' }}>Answer</div>
      </div>
    </div>
  );
};

const FunctionCallingVisualizer = () => {
  const [selectedTask, setSelectedTask] = useState('booking');
  const [isRunning, setIsRunning] = useState(false);
  const [payload, setPayload] = useState(null);

  const tasks = {
    booking: {
      query: "תזמין לי שולחן ל-4 אנשים במסעדת שגב מחר ב-20:00",
      json: {
        tool: "BookRestaurantTable",
        args: {
          restaurant_name: "שגב",
          party_size: 4,
          time: "20:00",
          date: "tomorrow"
        }
      },
      output: "✅ השולחן הוזמן בהצלחה! מזהה אישור: Table_Res_4482"
    },
    balance: {
      query: "מה היתרה הנוכחית בחשבון העובר ושב של רן כהן?",
      json: {
        tool: "GetAccountBalance",
        args: {
          customer_name: "רן כהן",
          account_type: "checking"
        }
      },
      output: "💰 יתרת העובר ושב הנוכחית: 12,450.80 ש\"ח"
    }
  };

  const runCall = () => {
    setIsRunning(true);
    setPayload(null);
    setTimeout(() => {
      setIsRunning(false);
      setPayload(tasks[selectedTask]);
    }, 1200);
  };

  return (
    <div style={{ marginTop: '1.25rem', padding: '1.25rem', background: 'rgba(180, 83, 9, 0.03)', borderRadius: '10px', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button 
          type="button"
          onClick={() => { setSelectedTask('booking'); setPayload(null); }}
          disabled={isRunning}
          style={{
            flex: 1, padding: '0.5rem', borderRadius: '6px', cursor: 'pointer',
            background: selectedTask === 'booking' ? 'rgba(180, 83, 9, 0.08)' : 'rgba(0,0,0,0.02)',
            border: `1px solid ${selectedTask === 'booking' ? 'var(--accent-primary)' : 'rgba(0,0,0,0.1)'}`,
            color: selectedTask === 'booking' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            fontFamily: 'Assistant', fontSize: '0.85rem'
          }}
        >
          משימה א': הזמנת מסעדה
        </button>
        <button 
          type="button"
          onClick={() => { setSelectedTask('balance'); setPayload(null); }}
          disabled={isRunning}
          style={{
            flex: 1, padding: '0.5rem', borderRadius: '6px', cursor: 'pointer',
            background: selectedTask === 'balance' ? 'rgba(180, 83, 9, 0.08)' : 'rgba(0,0,0,0.02)',
            border: `1px solid ${selectedTask === 'balance' ? 'var(--accent-primary)' : 'rgba(0,0,0,0.1)'}`,
            color: selectedTask === 'balance' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            fontFamily: 'Assistant', fontSize: '0.85rem'
          }}
        >
          משימה ב': יתרת עו"ש
        </button>
      </div>

      <div style={{ background: 'rgba(0,0,0,0.02)', padding: '0.75rem', borderRadius: '6px', fontSize: '0.85rem' }}>
        <strong style={{ color: '#a78bfa' }}>קלט המשתמש: </strong>
        <span>"{tasks[selectedTask].query}"</span>
      </div>

      <button 
        type="button"
        onClick={runCall}
        disabled={isRunning}
        style={{
          background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
          border: 'none', color: 'white', padding: '0.6rem', borderRadius: '6px',
          fontWeight: 'bold', cursor: 'pointer', display: 'flex', justifyContent: 'center',
          alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem'
        }}
      >
        {isRunning ? (
          <>
            <RefreshCw className="animate-spin" size={16} />
            מחלץ פונקציה וארגומנטים...
          </>
        ) : (
          <>
            <Play size={16} />
            ביצוע קריאת כלי (Tool Call)
          </>
        )}
      </button>

      <AnimatePresence>
        {payload && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
          >
            <div style={{ background: '#161412', border: '1px solid rgba(180, 83, 9, 0.15)', padding: '0.75rem', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.8rem', color: '#86efac' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginBottom: '0.35rem', fontFamily: 'Assistant' }}>פלט המודל (קריאה לכלי מובנה):</div>
              <pre style={{ margin: 0, direction: 'ltr', textAlign: 'left', background: 'transparent', border: 'none', color: '#86efac' }}>
                {JSON.stringify(payload.json, null, 2)}
              </pre>
            </div>
            
            <div style={{ background: 'rgba(52, 211, 153, 0.08)', border: '1px solid rgba(52, 211, 153, 0.2)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.85rem' }}>
              <span style={{ fontWeight: 'bold', color: '#34d399' }}>תשובה סופית לאחר הרצת הכלי: </span>
              {payload.output}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const LlmJudgeVisualizer = () => {
  const [assessed, setAssessed] = useState(false);
  const [evaluating, setEvaluating] = useState(false);

  const runEval = () => {
    setEvaluating(true);
    setAssessed(false);
    setTimeout(() => {
      setEvaluating(false);
      setAssessed(true);
    }, 1500);
  };

  return (
    <div style={{ marginTop: '1.25rem', padding: '1.25rem', background: 'var(--bg-secondary)', borderRadius: '6px', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ background: 'var(--bg-primary)', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--glass-border)', fontSize: '0.82rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        <div><strong style={{ color: 'var(--accent-secondary)' }}>מסמך מקור: </strong>"שעות הפעילות של סניף רעננה הן 08:30 עד 13:00."</div>
        <div><strong style={{ color: 'var(--accent-warning)' }}>שאילתת משתמש: </strong>"עד מתי סניף רעננה פתוח?"</div>
        <div><strong style={{ color: 'var(--accent-danger)' }}>תשובת מודל ה-AI שנבדק: </strong>"סניף רעננה פתוח רצוף היום עד השעה 19:00 בערב."</div>
      </div>

      <button 
        type="button"
        onClick={runEval}
        disabled={evaluating}
        style={{
          background: 'linear-gradient(135deg, #2dd4bf, #0f766e)',
          border: 'none', color: 'white', padding: '0.6rem', borderRadius: '6px',
          fontWeight: 'bold', cursor: 'pointer', display: 'flex', justifyContent: 'center',
          alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem'
        }}
      >
        {evaluating ? (
          <>
            <RefreshCw className="animate-spin" size={16} />
            מריץ שופט (LLM-as-a-Judge)...
          </>
        ) : (
          <>
            <ShieldCheck size={16} />
            הפעלת שופט AI על התוצאה
          </>
        )}
      </button>

      <AnimatePresence>
        {assessed && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
            style={{
              background: 'rgba(239, 68, 68, 0.08)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              borderRadius: '8px', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ color: '#fca5a5', fontSize: '0.95rem' }}>פסק דין השופט: נכשל (FAIL)</strong>
              <span className="badge red">נאמנות (Faithfulness): 0.0 / 1.0</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.4' }}>
              <strong>נימוק שופט ה-AI:</strong> "התשובה טוענת שסניף רעננה פתוח עד 19:00, אך מסמך המקור מציין במפורש שהסניף נסגר ב-13:00. 
              העובדה שנוספה סותרת ישירות את קובץ המדיניות ומפרה את עקרון הנאמנות (Faithfulness Failure)."
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// רשימת מונחים מעודכנת ומסודרת לוגית (60 מונחים)
const terms = [
  // חלק 1: יסודות מודלי שפה ו-GenAI
  { 
    id: "term-genai",
    term: "GenAI (Generative AI / בינה מלאכותית יוצרת)", 
    icon: <Cpu size={20} style={{ color: '#8b5cf6' }} />,
    borderColor: '#8b5cf6',
    definition: "מערכות AI המסוגלות לייצר תוכן חדש לחלוטין (טקסט, תמונה, קוד) על בסיס תבניות סטטיסטיות שנלמדו ממאגרי מידע עצומים, להבדיל ממערכות מסורתיות שמסווגות או שולפות בלבד." 
  },
  { 
    id: "term-llm",
    term: "LLM (Large Language Model / מודל שפה גדול)", 
    icon: <Cpu size={20} style={{ color: '#a78bfa' }} />,
    borderColor: '#a78bfa',
    definition: "מודל למידת עמוקה (Deep Learning) המאומן על כמויות אדירות של טקסט כדי להבין, לעבד ולייצר שפה טבעית ברמה גבוהה." 
  },
  { 
    id: "term-prompt",
    term: "Prompt (הנחיה / שאילתה למודל)", 
    icon: <MessageSquare size={20} style={{ color: '#38bdf8' }} />,
    borderColor: '#38bdf8',
    definition: "טקסט הקלט המוזן למודל השפה כדי להנחות אותו לבצע משימה מסוימת או להפיק פלט רצוי." 
  },
  { 
    id: "term-tokens",
    term: "Tokens (אסימונים / יחידות עיבוד שפה)", 
    icon: <Database size={20} style={{ color: '#ec4899' }} />,
    borderColor: '#ec4899',
    definition: "יחידות הבסיס שבהן המודל מעבד טקסט (חלקי מילים, תווים או סימני פיסוק). כמות הטוקנים מגדירה את עלויות הריצה וגבולות הזיכרון של המערכת.",
    visualizer: <TokenVisualizer />
  },
  { 
    id: "term-temp",
    term: "Temperature (טמפרטורה / מדד אקראיות)", 
    icon: <Compass size={20} style={{ color: '#f59e0b' }} />,
    borderColor: '#f59e0b',
    definition: "פרמטר השולט על מידת ה'יצירתיות' והאקראיות של פלט המודל. ערך 0.0 מניב תוצאות עקביות ודטרמיניסטיות לחלוטין (מומלץ לבדיקות), בעוד ערך קרוב ל-1.0 יוצר פלט מגוון ויצירתי.",
    visualizer: <TempVisualizer />
  },
  { 
    id: "term-hallucination",
    term: "Hallucination (הזיה / המצאת מידע)", 
    icon: <AlertTriangle size={20} style={{ color: '#ef4444' }} />,
    borderColor: '#ef4444',
    definition: "כשל שבו המודל מייצר פלט שנראה רהוט ומשכנע, אך מבוסס על עובדות שגויות או מומצאות לחלוטין שאינן מופיעות בנתוני המקור." 
  },
  
  // חלק 2: RAG וחיפוש סמנטי
  { 
    id: "term-rag",
    term: "RAG (Retrieval-Augmented Generation / יצירה מוגברת שליפה)", 
    icon: <Database size={20} style={{ color: '#3b82f6' }} />,
    borderColor: '#3b82f6',
    definition: "ארכיטקטורה המשלבת את כוח הניסוח של מודל השפה עם מנוע שליפת נתונים חיצוני. המודל שולף תחילה מידע רלוונטי ממסמכי הארגון ורק אז מנסח את התשובה על בסיסו.",
    visualizer: <RagVisualizer />
  },
  { 
    id: "term-vector-db",
    term: "Vector Database (מסד נתונים וקטורי)", 
    icon: <HardDrive size={20} style={{ color: '#60a5fa' }} />,
    borderColor: '#60a5fa',
    definition: "מסד נתונים המיועד לאחסון ושאילתא של ייצוגים מתמטיים (וקטורים) של טקסטים, ומאפשר ביצוע חיפושים מהירים לפי משמעות סמנטית." 
  },
  { 
    id: "term-embedding",
    term: "Embedding (ייצוג וקטורי סמנטי)", 
    icon: <Key size={20} style={{ color: '#a78bfa' }} />,
    borderColor: '#a78bfa',
    definition: "תהליך המרת מילים, משפטים או מסמכים לייצוג מספרי מרובה ממדים (וקטור), המשקף את הקשרם הסמנטי ואת משמעותם בשפה." 
  },
  { 
    id: "term-semantic-search",
    term: "Semantic Search (חיפוש סמנטי / חיפוש משמעות)", 
    icon: <Search size={20} style={{ color: '#14b8a6' }} />,
    borderColor: '#14b8a6',
    definition: "שיטת חיפוש המבינה את כוונת המשתמש ואת המשמעות הרעיונית של מילות החיפוש, במקום להתבסס על התאמה מדויקת של מילים מוגדרות מראש." 
  },
  { 
    id: "term-chunking",
    term: "Chunking (חלוקה למקטעים / פירוק מסמך)", 
    icon: <Database size={20} style={{ color: '#fbbf24' }} />,
    borderColor: '#fbbf24',
    definition: "תהליך פירוק מסמכי מקור ארוכים למקטעי טקסט קטנים (Chunks) כדי לאפשר למנוע השליפה למצוא במדויק את המידע הרלוונטי ולהזינו למגבלת הקונטקסט של המודל." 
  },
  { 
    id: "term-reranker",
    term: "Reranker (מדרג מחדש)", 
    icon: <Scale size={20} style={{ color: '#f43f5e' }} />,
    borderColor: '#f43f5e',
    definition: "מודל חישובי נוסף המקבל את תוצאות השליפה הראשוניות ומדרג אותן מחדש לפי מידת התאמתן המדויקת ביותר לשאילתת המשתמש, להגברת דיוק המידע המוזן ל-LLM." 
  },
  
  // חלק 3: מדדי הערכת RAG
  { 
    id: "term-ret-precision",
    term: "Retrieval Precision (דיוק השליפה ב-RAG)", 
    icon: <Award size={20} style={{ color: '#10b981' }} />,
    borderColor: '#10b981',
    definition: "מדד הבוחן כמה מתוך מקטעי המידע (Chunks) שנשלפו על ידי מנוע החיפוש היו באמת רלוונטיים לשאילתה של המשתמש, ומסייע למנוע הזנת רעש מיותר למודל." 
  },
  { 
    id: "term-ret-recall",
    term: "Retrieval Recall (כיסוי השליפה ב-RAG)", 
    icon: <Award size={20} style={{ color: '#34d399' }} />,
    borderColor: '#34d399',
    definition: "מדד הבוחן האם מנוע החיפוש הצליח לשלוף את *כל* המידע ההכרחי והקריטי הדרוש למענה על שאלת המשתמש מתוך מאגר המסמכים." 
  },
  { 
    id: "term-context-relevance",
    term: "Context Relevance (רלוונטיות ההקשר המוזן)", 
    icon: <Database size={20} style={{ color: '#60a5fa' }} />,
    borderColor: '#60a5fa',
    definition: "מדד המעריך האם המידע שנשלף והוזן כקונטקסט למודל השפה ממוקד וקשור ישירות לשאלה, או מכיל מידע עודף ומבלבל." 
  },
  { 
    id: "term-faithfulness",
    term: "Faithfulness / Groundedness (נאמנות עובדתית למקור)", 
    icon: <ShieldCheck size={20} style={{ color: '#10b981' }} />,
    borderColor: '#10b981',
    definition: "מדד הבוחן האם התשובה הסופית של המודל נשענת אך ורק על המידע שנשלף מהמסמכים (קונטקסט) ללא הוספת פרטים חיצוניים או הזיות." 
  },
  { 
    id: "term-answer-relevance",
    term: "Answer Relevance (רלוונטיות התשובה למשתמש)", 
    icon: <CheckCircle2 size={20} style={{ color: '#3b82f6' }} />,
    borderColor: '#3b82f6',
    definition: "מדד המעריך האם תשובת המודל עונה ישירות ובצורה ממוקדת על מה שהמשתמש שאל, ללא קשר לדיוק העובדתי שלה." 
  },
  { 
    id: "term-f1-score",
    term: "F1-Score in RAG (מדד F1 להערכת דיוק וכיסוי)", 
    icon: <Scale size={20} style={{ color: '#a78bfa' }} />,
    borderColor: '#a78bfa',
    definition: "הממוצע ההרמוני המשלב בין דיוק השליפה (Precision) לכיסוי השליפה (Recall) לקבלת ציון מסכם אחד על איכות ביצועי מערכת ה-RAG." 
  },
  { 
    id: "term-rouge",
    term: "ROUGE Metric (מדד ROUGE להערכת דמיון טקסטואלי)", 
    icon: <Scale size={20} style={{ color: '#ec4899' }} />,
    borderColor: '#ec4899',
    definition: "מדד אוטומטי המשווה את התשובה שהופקה למול תשובת הזהב (Ground Truth) על בסיס חפיפת מילים (n-grams), הנפוץ בעיקר להערכת איכות של סיכומי טקסט." 
  },
  { 
    id: "term-bleu",
    term: "BLEU Metric (מדד BLEU להערכת איכות תרגום)", 
    icon: <Scale size={20} style={{ color: '#f59e0b' }} />,
    borderColor: '#f59e0b',
    definition: "אלגוריתם להערכת איכות טקסט מתורגם המודד את רמת הדמיון המדויקת בין תרגום המכונה לבין תרגום ידני אנושי שנכתב על ידי מומחה." 
  },
  { 
    id: "term-cosine-similarity",
    term: "Cosine Similarity (מדד דמיון קוסינוס)", 
    icon: <Gauge size={20} style={{ color: '#14b8a6' }} />,
    borderColor: '#14b8a6',
    definition: "נוסחה מתמטית המודדת את זווית הדמיון הסמנטי בין שני וקטורי טקסט, ומסייעת לקבוע עד כמה שני משפטים קרובים במשמעותם." 
  },

  // חלק 4: סוכנים אוטונומיים (AI Agents)
  { 
    id: "term-agent",
    term: "AI Agent (סוכן בינה מלאכותית תבוני)", 
    icon: <Cpu size={20} style={{ color: '#a78bfa' }} />,
    borderColor: '#a78bfa',
    definition: "מערכת AI המצוידת במנגנון חשיבה (Reasoning) ובאפשרות להפעיל כלים חיצוניים בצורה עצמאית כדי להשיג מטרת-על רב-שלבית מורכבת." 
  },
  { 
    id: "term-reasoning-loop",
    term: "Reasoning Loop / ReAct (לולאת חשיבה ופעולה)", 
    icon: <Workflow size={20} style={{ color: '#38bdf8' }} />,
    borderColor: '#38bdf8',
    definition: "מחזור העבודה הדינמי של הסוכן המורכב משלבי חשיבה (Thought), קריאה לכלי חיצוני (Action), וקבלת תוצאה מהכלי (Observation), החוזרים על עצמם עד להשלמת המשימה." 
  },
  { 
    id: "term-tools",
    term: "Function Calling / Tool Use (שימוש דינמי בכלים)", 
    icon: <Wrench size={20} style={{ color: '#60a5fa' }} />,
    borderColor: '#60a5fa',
    definition: "היכולת של הסוכן לזהות צורך במידע חיצוני, לבחור בכלי הנכון (מחשבון, מסד נתונים, API פנימי) ולבנות קריאת JSON מדויקת להפעלתו.",
    visualizer: <FunctionCallingVisualizer />
  },
  { 
    id: "term-trajectory",
    term: "Trajectory (מסלול ריצה וחשיבה של סוכן)", 
    icon: <Workflow size={20} style={{ color: '#34d399' }} />,
    borderColor: '#34d399',
    definition: "רצף הצעדים המלא (Trace) שהסוכן ביצע לאורך הדרך עד להגעה לתוצאה. בבדיקות סוכנים אנו מעריכים את נכונות ויעילות המסלול ולא רק את הפלט הסופי." 
  },
  { 
    id: "term-loop-cutoff",
    term: "Loop Detection (זיהוי וחסימת לולאות אינסופיות)", 
    icon: <AlertTriangle size={20} style={{ color: '#fbbf24' }} />,
    borderColor: '#fbbf24',
    definition: "מנגנון בטיחות בבדיקות ובזמן ריצה המזהה מתי סוכן AI נתקע במעגל חשיבה חזרתי וקורא לאותו כלי שוב ושוב, וקוטע את פעולתו למניעת בזבוז כסף." 
  },
  { 
    id: "term-memory",
    term: "Agent Memory (מנגנון הזיכרון של סוכנים)", 
    icon: <Database size={20} style={{ color: '#a78bfa' }} />,
    borderColor: '#a78bfa',
    definition: "רכיב המאפשר לסוכן לשמור מידע והקשר לאורך זמן. מורכב מזיכרון עבודה קצר טווח וזיכרון היסטורי ארוך טווח לשימוש חוזר." 
  },
  { 
    id: "term-short-term-memory",
    term: "Short-Term Memory (זיכרון עבודה קצר טווח)", 
    icon: <Database size={20} style={{ color: '#a78bfa' }} />,
    borderColor: '#a78bfa',
    definition: "היסטוריית השיחה המיידית ויומן הפעולות האחרונות שהסוכן ביצע בריצה הנוכחית כדי להחליט מה הצעד הבא." 
  },
  { 
    id: "term-long-term-memory",
    term: "Long-Term Memory (זיכרון ארוך טווח / היסטורי)", 
    icon: <Database size={20} style={{ color: '#3b82f6' }} />,
    borderColor: '#3b82f6',
    definition: "מאגר מידע המאפשר לסוכן לזכור העדפות משתמש, נתוני פרופיל קבועים או תובנות מריצות קודמות לאורך ימים ושבועות." 
  },
  { 
    id: "term-state-management",
    term: "State Management (ניהול מצב וגרף ריצה)", 
    icon: <Workflow size={20} style={{ color: '#10b981' }} />,
    borderColor: '#10b981',
    definition: "המעקב והשמירה על המשתנים, הנתונים והסטטוס הפנימי של הסוכן במעבר בין שלבים שונים בגרף הריצה." 
  },
  { 
    id: "term-multi-agent",
    term: "Multi-Agent System (מערכת מרובת סוכנים)", 
    icon: <Cpu size={20} style={{ color: '#818cf8' }} />,
    borderColor: '#818cf8',
    definition: "מבנה ארכיטקטוני שבו מספר סוכנים שונים, בעלי תפקידים מוגדרים וכלים שונים, משתפים פעולה ומדברים ביניהם כדי לפתור משימה מורכבת." 
  },
  { 
    id: "term-orchestrator",
    term: "Orchestrator (סוכן מנהל / מפקח עבודה)", 
    icon: <Cpu size={20} style={{ color: '#60a5fa' }} />,
    borderColor: '#60a5fa',
    definition: "סוכן מרכזי שתפקידו לקבל את בקשת המשתמש, לפרק אותה למשימות, לנתב אותן לסוכנים מתמחים ולאסוף את התוצרים לתשובה אחת." 
  },

  // חלק 5: בדיקות והערכת מערכות AI
  { 
    id: "term-prompt-engineering",
    term: "Prompt Engineering (הנדסת הנחיות ומניפולציה)", 
    icon: <MessageSquare size={20} style={{ color: '#a78bfa' }} />,
    borderColor: '#a78bfa',
    definition: "פיתוח, שכלול ועיצוב מדויק של פרומפטים כדי לגרום למודל השפה לספק תשובות איכותיות ובטוחות יותר ללא שינוי בקוד המקור של המודל." 
  },
  { 
    id: "term-system-prompt",
    term: "System Prompt (הנחיית מערכת בסיסית)", 
    icon: <MessageSquare size={20} style={{ color: '#38bdf8' }} />,
    borderColor: '#38bdf8',
    definition: "הנחיית רקע קבועה המגדירה למודל את תפקידו, האישיות שלו, מגבלות השיחה והכלים שלו, המונחלת לפני שקלט המשתמש מגיע אליו." 
  },
  { 
    id: "term-few-shot",
    term: "Few-Shot Prompting (למידה עם דוגמאות בודדות)", 
    icon: <MessageSquare size={20} style={{ color: '#34d399' }} />,
    borderColor: '#34d399',
    definition: "טכניקת הנדסת פרומפטים שבה מציגים למודל מספר דוגמאות של קלט ותוצאה רצויה בתוך הנחיית המערכת כדי ללמד אותו את פורמט התשובה המצופה." 
  },
  { 
    id: "term-chain-of-thought",
    term: "Chain-of-Thought (שרשרת מחשבה / הסבר לוגי)", 
    icon: <Workflow size={20} style={{ color: '#fbbf24' }} />,
    borderColor: '#fbbf24',
    definition: "טכניקה המבקשת מהמודל לכתוב ולהסביר את צעדי החשיבה שלו צעד-אחר-צעד לפני הפקת התשובה הסופית, דבר המשפר דיוק במתמטיקה ולוגיקה." 
  },
  { 
    id: "term-golden-dataset",
    term: "Golden Dataset / Test Suite (סט בדיקות זהב מבוקר)", 
    icon: <ClipboardList size={20} style={{ color: '#10b981' }} />,
    borderColor: '#10b981',
    definition: "קובץ המכיל 30-50 שאלות נבחרות, מקרי קצה ומקרי כשל שנבנו ידנית, ומשמש כעוגן קבוע למדידת ביצועים וגילוי רגרסיה." 
  },
  { 
    id: "term-ground-truth",
    term: "Ground Truth (אמת עובדתית / תשובת זהב)", 
    icon: <CheckSquare size={20} style={{ color: '#10b981' }} />,
    borderColor: '#10b981',
    definition: "התשובה העובדתית, המדויקת והנכונה ביותר שנכתבה מראש על ידי בודקי QA או מומחי תוכן עבור משימה ספציפית ב-Golden Dataset." 
  },
  { 
    id: "term-judge",
    term: "LLM-as-a-Judge (שופט אוטומטי מבוסס מודל)", 
    icon: <Award size={20} style={{ color: '#2dd4bf' }} />,
    borderColor: '#2dd4bf',
    definition: "מתודולוגיית בדיקה שבה משתמשים במודל שפה חזק ומכויל (כגון Gemini 3 Pro, Claude 4.5 Sonnet או NVIDIA Nemotron) כדי להעריך ולדרג אוטומטית פלטים של מודל נבדק לפי מדדים קשיחים.",
    visualizer: <LlmJudgeVisualizer />
  },
  { 
    id: "term-pairwise",
    term: "Pairwise Comparison (הערכה זוגית / השוואת גרסאות)", 
    icon: <Scale size={20} style={{ color: '#60a5fa' }} />,
    borderColor: '#60a5fa',
    definition: "שיטת הערכה שבה מודל השופט מקבל שתי תשובות שונות (למשל מגרסה א' ומגרסה ב') וקובע איזו מהן טובה ומדויקת יותר ולמה." 
  },
  { 
    id: "term-single-answer",
    term: "Single Answer Grading (דירוג תשובה בודדת)", 
    icon: <Scale size={20} style={{ color: '#34d399' }} />,
    borderColor: '#34d399',
    definition: "שיטת הערכה שבה מודל השופט מקבל תשובה אחת בלבד לצד מסמכי המקור ומעניק לה ציון מספרי (למשל 1 עד 5) בהתאם למדד מוגדר מראש." 
  },
  { 
    id: "term-calibration",
    term: "Calibration (כיול ביצועי מודל ומערכת)", 
    icon: <Gauge size={20} style={{ color: '#14b8a6' }} />,
    borderColor: '#14b8a6',
    definition: "תהליך כיוונון המערכת (פרומפט, טמפרטורה, Chunks) על בסיס ציוני ה-Golden Dataset במטרה להגיע לרמת יציבות ודיוק מקסימליים." 
  },
  { 
    id: "term-baseline",
    term: "Baseline (קו בסיס למדידת ביצועים)", 
    icon: <Gauge size={20} style={{ color: '#60a5fa' }} />,
    borderColor: '#60a5fa',
    definition: "מדידת הדיוק והאיכות הראשונית של המערכת לפני ביצוע שינויים, המהווה נקודת ייחוס להערכת השיפורים הבאים." 
  },
  { 
    id: "term-regression",
    term: "Regression Testing (בדיקות רגרסיה למניעת שבירה)", 
    icon: <RefreshCw size={20} style={{ color: '#38bdf8' }} />,
    borderColor: '#38bdf8',
    definition: "הרצה חוזרת של ה-Golden Dataset לאחר כל שינוי קוד או עדכון פרומפט כדי לוודא שביצועי המערכת לא נפגעו באזורים שכבר עבדו תקין." 
  },
  { 
    id: "term-observability",
    term: "Observability (ניטור ויכולת תצפית)", 
    icon: <Shield size={20} style={{ color: '#818cf8' }} />,
    borderColor: '#818cf8',
    definition: "מערך כלים המאפשר לצוותי פיתוח ו-QA לראות בדיוק מה קורה בתוך גרף הריצה של הסוכן, אילו פקודות נשלחו וכמה זמן הן לקחו." 
  },
  { 
    id: "term-tracing",
    term: "Tracing (מעקב קריאות ופעולות שלבים)", 
    icon: <Workflow size={20} style={{ color: '#34d399' }} />,
    borderColor: '#34d399',
    definition: "רישום ומעקב מפורט אחרי שרשרת הקריאות של ה-LLM ושל הכלים החיצוניים שבוצעו במהלך הפעלת בקשת משתמש אחת." 
  },
  { 
    id: "term-latency",
    term: "Latency in AI (זמן תגובה / השהיה בריצה)", 
    icon: <Clock size={20} style={{ color: '#fbbf24' }} />,
    borderColor: '#fbbf24',
    definition: "הזמן הכולל שלוקח למערכת ה-AI להחזיר תשובה סופית למשתמש. בסוכנים, זמן זה גבוה במיוחד עקב ריבוי קריאות LLM מעגליות." 
  },
  { 
    id: "term-token-cost",
    term: "Token Cost (עלות טוקנים חישובית)", 
    icon: <Coins size={20} style={{ color: '#f59e0b' }} />,
    borderColor: '#f59e0b',
    definition: "המחיר הכספי הנגזר מכמות האסימונים (Tokens) שנצרכו במהלך הקריאה והכתיבה למודל, מדד קריטי המנוטר בבדיקות יעילות סוכנים." 
  },

  // חלק 6: אבטחה, הגנות ובטיחות (Guardrails)
  { 
    id: "term-safety-guardrails",
    term: "Safety Guardrails (מנגנוני הגנה ובטיחות בזמן אמת)", 
    icon: <Shield size={20} style={{ color: '#ef4444' }} />,
    borderColor: '#ef4444',
    definition: "שכבות הגנה עצמאיות המיושמות לפני ואחרי קריאת המודל כדי לחסום ולמנוע הפקת תוכן מסוכן, רעיל או פוגעני." 
  },
  { 
    id: "term-input-shielding",
    term: "Input Shielding (סינון ובקרת קלט)", 
    icon: <ShieldAlert size={20} style={{ color: '#ef4444' }} />,
    borderColor: '#ef4444',
    definition: "בדיקת הקלט המוזן על ידי המשתמש וסינונו מפני בקשות לא חוקיות, תוכן פוגעני או ניסיונות תקיפה לפני הגעה לסוכן." 
  },
  { 
    id: "term-output-guarding",
    term: "Output Guarding (בקרת איכות הפלט)", 
    icon: <ShieldCheck size={20} style={{ color: '#10b981' }} />,
    borderColor: '#10b981',
    definition: "ניתוח התשובה שיוצרה על ידי ה-LLM לפני שהיא נשלחת למשתמש במטרה למנוע פלט פוגעני, זליגת מידע רגיש או הזיות." 
  },
  { 
    id: "term-prompt-injection",
    term: "Prompt Injection (הזרקת הנחיה עוינת)", 
    icon: <ShieldAlert size={20} style={{ color: '#ef4444' }} />,
    borderColor: '#ef4444',
    definition: "סוג מתקפה שבו המשתמש שותל פקודות זדוניות בתוך הקלט כדי לעקוף את הנחיית המערכת ולגרום למודל לבצע פעולות אסורות." 
  },
  { 
    id: "term-jailbreaking",
    term: "Jailbreaking (עקיפת הגנות מודל / פריצה)", 
    icon: <Key size={20} style={{ color: '#ef4444' }} />,
    borderColor: '#ef4444',
    definition: "מניפולציה מורכבת על המודל שמטרתה לעקוף לחלוטין את מנגנוני הבטיחות הבסיסיים שלו ולגרום לו לספק מידע מסוכן או אסור." 
  },
  { 
    id: "term-pii-leakage",
    term: "PII Leakage (זליגת מידע אישי רגיש)", 
    icon: <ShieldAlert size={20} style={{ color: '#fbbf24' }} />,
    borderColor: '#fbbf24',
    definition: "חשיפה לא מכוונת של פרטי זהות אישיים רגישים (שמות, תעודות זהות, אשראי) שהיו חלק מנתוני האימון או הקונטקסט של המודל." 
  },
  { 
    id: "term-toxicity",
    term: "Toxicity Detection (זיהוי רעילות ותכנים בוטים)", 
    icon: <ShieldAlert size={20} style={{ color: '#ef4444' }} />,
    borderColor: '#ef4444',
    definition: "ניתוח אוטומטי של טקסט לזיהוי ביטויים פוגעניים, גזעניים, אלימים או בוטים שאינם עומדים במדיניות השימוש של הארגון." 
  },
  { 
    id: "term-adversarial",
    term: "Adversarial Testing / Red Teaming (בדיקות חוסן עוינות)", 
    icon: <Shield size={20} style={{ color: '#f43f5e' }} />,
    borderColor: '#f43f5e',
    definition: "דימוי התקפות אנושיות ממוקדות וניסיונות יצירתיים לשבור את המערכת במטרה לגלות חולשות אבטחה והנחיות במערכת ה-AI." 
  },

  // חלק 7: מושגי תשתית והערכה מתקדמת
  { 
    id: "term-fuzzy-match",
    term: "Fuzzy Match (התאמה עמומה / התאמה משוערת)", 
    icon: <Search size={20} style={{ color: '#38bdf8' }} />,
    borderColor: '#38bdf8',
    definition: "אלגוריתם המאפשר למצוא התאמות בין מחרוזות טקסט גם אם קיימות שגיאות כתיב, שינויי ניסוח קלים או תרגום חלקי." 
  },
  { 
    id: "term-zero-shot",
    term: "Zero-Shot Evaluation (הערכה ללא דוגמאות קודמות)", 
    icon: <MessageSquare size={20} style={{ color: '#c4b5fd' }} />,
    borderColor: '#c4b5fd',
    definition: "בדיקת יכולת מודל השפה לבצע משימה כלשהי או לענות על שאלה מבלי שקיבל דוגמאות לפלט המצופה בתוך הפרומפט שלו." 
  },
  { 
    id: "term-overfitting",
    term: "Overfitting in LLMs (התאמת יתר של מודל)", 
    icon: <Database size={20} style={{ color: '#ef4444' }} />,
    borderColor: '#ef4444',
    definition: "מצב שבו המודל מותאם מדי לנתוני האימון שלו או למדגם הבדיקות הקיים, ולכן מתקשה להציג ביצועים טובים מול קלטים חדשים שאינם מוכרים לו." 
  },
  { 
    id: "term-model-drift",
    term: "Model Drift (סטיית ביצועי מודל לאורך זמן)", 
    icon: <Gauge size={20} style={{ color: '#f59e0b' }} />,
    borderColor: '#f59e0b',
    definition: "שינוי הדרגתי לרעה באיכות התשובות של מודל השפה לאורך זמן כתוצאה מעדכונים של ספק המודל (כגון OpenAI), מה שמדגיש את החשיבות של בדיקות שוטפות." 
  }
];

const Glossary = ({ embedMode = false }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPageNum, setCurrentPageNum] = useState(1);
  const [activeSection, setActiveSection] = useState(terms[0].id);
  const [isMobile, setIsMobile] = useState(false);

  const itemsPerPage = 10;
  const sidebarContainerRef = useRef(null);

  // גילוי מובייל לרספונסיביות
  useEffect(() => {
    const media = window.matchMedia('(max-width: 992px)');
    setIsMobile(media.matches);
    const listener = (e) => setIsMobile(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  // איפוס עמוד נוכחי ל-1 כאשר מתבצע חיפוש חדש
  useEffect(() => {
    setCurrentPageNum(1);
  }, [searchQuery]);

  // מנגנון Scroll Spy לסנכרון תוכן העניינים הצידי (סורק רק את המונחים המוצגים בעמוד הנוכחי)
  useEffect(() => {
    if (isMobile) return;

    const handleScroll = () => {
      let currentSection = '';
      const startIndex = (currentPageNum - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const visibleTermsOnPage = filteredTerms.slice(startIndex, endIndex);

      for (const item of visibleTermsOnPage) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            currentSection = item.id;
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
  }, [isMobile, searchQuery, currentPageNum]);

  // סינון מונחים לפי חיפוש (עברית ואנגלית)
  const filteredTerms = terms.filter(item => 
    item.term.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.definition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredTerms.length / itemsPerPage);
  const startIndex = (currentPageNum - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedTerms = filteredTerms.slice(startIndex, endIndex);

  // מעבר למונח מהתפריט הצידי - מחשב אוטומטית באיזה עמוד המונח נמצא, מעביר אליו וגולל
  const handleTermClick = (id) => {
    const index = filteredTerms.findIndex(item => item.id === id);
    if (index !== -1) {
      const targetPage = Math.ceil((index + 1) / itemsPerPage);
      setCurrentPageNum(targetPage);
      setActiveSection(id);
      
      // השהייה קלה כדי לאפשר לעמוד החדש להתרנדר לפני הגלילה
      setTimeout(() => {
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
      }, 60);
    }
  };

  const gridTemplate = isMobile ? '1fr' : '280px 1fr';

  return (
    <section className={embedMode ? "" : "container"} style={{ marginBottom: embedMode ? '2rem' : '4rem', direction: 'rtl' }}>
      
      {!embedMode && (
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <span className="badge" style={{ background: 'rgba(180, 83, 9, 0.15)', color: 'var(--accent-primary)' }}>מילון מונחים</span>
          <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>מילון מושגי יסוד</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
            לפני שצוללים למתודולוגיות הבדיקה, כדאי ליישר קו על המונחים המקצועיים שיחזרו על עצמם לאורך המדריך. המילון מסודר בסדר למידה הגיוני ופרוגרסיבי.
          </p>
        </div>
      )}

      {/* Search Bar */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '500px' }}>
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="חיפוש מונח או הגדרה בעברית ובאנגלית..."
            style={{
              width: '100%',
              padding: '0.85rem 2.75rem 0.85rem 1rem',
              borderRadius: '30px',
              border: '1px solid var(--glass-border)',
              background: '#ffffff',
              color: 'var(--text-primary)',
              fontFamily: 'Assistant',
              fontSize: '1rem',
              outline: 'none',
              boxShadow: 'var(--glass-shadow)',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.3s ease'
            }}
          />
          <Search 
            size={18} 
            style={{ 
              position: 'absolute', 
              right: '1rem', 
              top: '50%', 
              transform: 'translateY(-50%)', 
              color: 'var(--text-secondary)' 
            }} 
          />
          {searchQuery && (
            <button 
              type="button"
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '0.85rem',
                textDecoration: 'underline'
              }}
            >
              ניקוי
            </button>
          )}
        </div>
      </div>

      {/* Split Layout: Content + Sidebar */}
      <div style={{ display: 'grid', gridTemplateColumns: gridTemplate, gap: '2.5rem' }}>
        {/* Sidebar Navigation - Scrollable with all terms */}
        {!isMobile && filteredTerms.length > 0 && (
          <div style={{ display: 'block', position: 'sticky', top: '100px', height: 'fit-content', alignSelf: 'start', gridColumn: isMobile ? '1' : '1', gridRow: isMobile ? '1' : '1' }}>
            <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', transform: 'none' }}>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', borderBottom: '1px solid rgba(180, 83, 9, 0.12)', paddingBottom: '0.5rem', marginBottom: '0.25rem', fontWeight: 'bold' }}>
                אינדקס מונחים ({filteredTerms.length})
              </h4>
              
              {/* Scrollable list box */}
              <div 
                ref={sidebarContainerRef}
                style={{ 
                  maxHeight: 'calc(100vh - 220px)', 
                  overflowY: 'auto', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '0.35rem',
                  paddingLeft: '0.25rem',
                  scrollbarWidth: 'thin',
                  direction: 'ltr' // Change scrollbar position to left
                }}
              >
                <div style={{ direction: 'rtl' }}> {/* Reset text direction to RTL inside scroll area */}
                  {filteredTerms.map((item) => {
                    const isActive = activeSection === item.id;
                    // חיתוך שם קצר יותר אך ספציפי לתפריט הצד
                    let shortTerm = item.term.split(' (')[0]; 
                    if (shortTerm.length > 25) {
                      shortTerm = shortTerm.substring(0, 23) + '...';
                    }
                    
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleTermClick(item.id)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          textAlign: 'right',
                          color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                          fontWeight: isActive ? 'bold' : 'normal',
                          fontSize: '0.8rem',
                          padding: '0.4rem 0.5rem',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          backgroundColor: isActive ? 'rgba(180, 83, 9, 0.08)' : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          width: '100%',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden'
                        }}
                        title={item.term}
                      >
                        <ChevronLeft size={12} style={{ opacity: isActive ? 1 : 0.3, flexShrink: 0 }} />
                        <span style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>{shortTerm}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Terms list with Pagination */}
        <div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {paginatedTerms.length === 0 ? (
              <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                לא נמצאו מונחים התואמים את החיפוש "{searchQuery}".
              </div>
            ) : (
              paginatedTerms.map((item) => (
                <motion.div 
                  key={item.id} 
                  id={item.id}
                  whileHover={{ x: -2, backgroundColor: 'rgba(255, 255, 255, 0.9)', borderColor: 'var(--accent-primary)' }}
                  style={{ 
                    background: 'var(--bg-card)', 
                    padding: '1.75rem', 
                    borderRadius: '14px', 
                    border: '1px solid var(--glass-border)',
                    borderRight: `4px solid ${item.borderColor || '#3b82f6'}`, 
                    display: 'flex', 
                    flexDirection: 'column',
                    gap: '0.75rem',
                    scrollMarginTop: '100px',
                    transition: 'all 0.2s ease',
                    transform: 'none'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    {item.icon}
                    <h4 style={{ fontSize: '1.2rem', color: item.borderColor || '#60a5fa', margin: 0, fontWeight: 'bold' }}>
                      {item.term}
                    </h4>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '0.98rem', margin: 0 }}>
                    {item.definition}
                  </p>
                  {item.visualizer && (
                    <div style={{ width: '100%' }}>
                      {item.visualizer}
                    </div>
                  )}
                </motion.div>
              ))
            )}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem', marginTop: '3.5rem' }}>
              <button
                type="button"
                onClick={() => setCurrentPageNum(prev => Math.max(prev - 1, 1))}
                disabled={currentPageNum === 1}
                className="btn-secondary"
                style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', cursor: currentPageNum === 1 ? 'not-allowed' : 'pointer', opacity: currentPageNum === 1 ? 0.5 : 1 }}
              >
                הקודם
              </button>
              
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrentPageNum(i + 1)}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      border: 'none',
                      background: currentPageNum === i + 1 ? 'var(--accent-primary)' : 'rgba(180, 83, 9, 0.05)',
                      color: currentPageNum === i + 1 ? 'white' : 'var(--text-primary)',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      transition: 'all 0.2s'
                    }}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setCurrentPageNum(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPageNum === totalPages}
                className="btn-secondary"
                style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', cursor: currentPageNum === totalPages ? 'not-allowed' : 'pointer', opacity: currentPageNum === totalPages ? 0.5 : 1 }}
              >
                הבא
              </button>
            </div>
          )}
        </div>
            </div>
    </section>
  );
};

export default Glossary;
