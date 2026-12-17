import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, ShieldAlert } from 'lucide-react';

// מאגר ידע סגור ורחב של מושגי בדיקות AI (מענה ללא צורך ב-API חיצוני)
const knowledgeBase = [
  {
    keywords: ["rag", "ראג", "שליפה", "retrieval"],
    text: "מערכות RAG (Retrieval-Augmented Generation) משלבות מודל שפה עם שליפת נתונים ממאגר מידע סגור. בבדיקות RAG אנו מפרידים ומודדים בנפרד שני מדדי זהב: \n1. דיוק השליפה (Retrieval Precision/Recall) - האם מנוע החיפוש הציג את המסמך הנכון.\n2. נאמנות הניסוח (Faithfulness) - האם המודל סיכם במדויק רק את המידע שקיבל מבלי להזות."
  },
  {
    keywords: ["הזיה", "הזיות", "hallucination"],
    text: "הזיה (Hallucination) היא הפקת מידע שגוי, שקרי או מומצא ע\"י המודל בצורה משכנעת. בדיקת הזיות נעשית לרוב על ידי השוואה של פלט המודל למסמכי המקור בעזרת מודל שופט (LLM-as-a-Judge). דרכי מניעה: כיול טמפרטורה ל-0.0, שימוש ב-RAG, והנחיות קשיחות לסירוב בטוח ('אם המידע לא קיים, השב שאינך יודע')."
  },
  {
    keywords: ["golden", "גולדן", "דאטה סט", "dataset"],
    text: "גולדן דאטה סט (Golden Dataset) הוא הלב של בדיקות ה-AI. זהו קובץ בדיקות (לרוב 30-50 שאלות מפתח) המייצג קטגוריות שימוש שונות, מקרי קצה ושגיאות מכוונות. הוא נבנה ידנית במאמץ משותף של QA ומנהלי מוצר ומשמש כעוגן קבוע לכיול ולזיהוי רגרסיה."
  },
  {
    keywords: ["temperature", "טמפרטורה"],
    text: "טמפרטורה (0.0 עד 1.0) מגדירה את מידת האקראיות ויצירתיות המודל. בבדיקת מערכות עובדתיות ונהלים (כמו RAG פיננסי או סוכנים) חובה לכייל את הטמפרטורה ל-0.0 כדי להבטיח עקביות ודיוק מוחלטים. טמפרטורה גבוהה מתאימה רק למשימות כתיבה יצירתית וסיעור מוחות."
  },
  {
    keywords: ["judge", "שופט", "evaluator", "eval"],
    text: "שיטת LLM-as-a-Judge משתמשת במודל שפה חזק ומכויל (כגון Gemini 3 Pro, Claude 4.5 Sonnet או NVIDIA Nemotron) כדי להעריך אוטומטית פלטים של מודל נבדק. השופט מדרג את הפלט לפי קריטריונים מוגדרים (כמו נאמנות, רלוונטיות ושלמות) ומספק נימוק לוגי לציון. זהו הבסיס לאוטומציה של בדיקות תוכן מורכבות."
  },
  {
    keywords: ["agent", "סוכן", "סוכנים", "trajectory", "מסלול", "agentic"],
    text: "בדיקת סוכנים (Agents) מורכבת יותר מצ'טבוט רגיל כי לסוכן יש חופש פעולה רב-שלבי. בבדיקות סוכנים אנו בוחנים את מסלול קבלת ההחלטות (Trajectory) - אילו כלים הופעלו ובאיזה סדר, מונעים לולאות אינסופיות (Loop Cutoff) ומודדים עמידה במגבלות שיחה לאורך זמן."
  },
  {
    keywords: ["tool", "כלי", "כלים", "function", "פונקציה", "call"],
    text: "Function Calling (שימוש בכלים) היא יכולת הסוכן לזהות מתי נדרש מידע חיצוני, לפנות ל-API או מסד נתונים, ולחלץ פרמטרים מדויקים כ-JSON. בדיקת כלים מוודאת חילוץ פרמטרים תקין (סוגי נתונים, תאריכים) ויכולת התאוששות במקרה שהכלי מחזיר שגיאה (Error Recovery)."
  },
  {
    keywords: ["calibration", "כיול"],
    text: "כיול הוא תהליך מעגלי בן 5 שלבים לשיפור מתמיד של איכות המערכת: \nא' - סיווג לקטגוריות.\nב' - הכנת גולדן דאטה סט.\nג' - הרצה ודירוג ציונים.\nד' - ניתוח תוצאות (RCA).\nה' - תיקון פרומפטים והרצה חוזרת (רגרסיה)."
  },
  {
    keywords: ["רגרסיה", "regression"],
    text: "בדיקות רגרסיה בבינה מלאכותית מוודאות ששינוי בקוד, עדכון מודל הבסיס או עדכון פרומפט לא פגעו ביכולות קודמות של המערכת. הדרך היחידה לבצע בדיקה זו היא להריץ את ה-Golden Dataset המלא מחדש ולהשוות את הציונים לגרסה הקודמת."
  },
  {
    keywords: ["אבטחה", "סייבר", "cyber", "security", "jailbreak", "injection", "הזרק"],
    text: "⚠️ שימו לב: נושאי אבטחת מידע, סייבר, בדיקות חדירות (Penetration Testing), פריצת מודלים (Jailbreaking) והזרקות פרומפטים (Prompt Injection) הוגדרו באופן רשמי כ-Out of Scope לפרויקט זה ואינם נבדקים במערכת."
  },
  {
    keywords: ["שלום", "היי", "אהלן", "בוקר טוב", "ערב טוב", "hi", "hello"],
    text: "שלום! אני סוכן הידע המלווה של המדריך. אשמח לענות על כל שאלה בנושאי בדיקות GenAI, RAG, סוכנים תבוניים, MCP, Guardrails, כיול מודלים, גולדן דאטה סט ושופט אוטומטי."
  },
  {
    keywords: ["mcp", "model context protocol", "פרוטוקול"],
    text: "MCP (Model Context Protocol) הוא התקן הפתוח לחיבור סוכני AI לכלים, מאגרי נתונים ושרתים חיצוניים. בבדיקות אוטומציה ל-MCP אנו מאמתים תקינות סכמות (JSON Schema), גילוי כלים (Tool Discovery), הרשאות והתאוששות משגיאות."
  },
  {
    keywords: ["nemo", "guardrails", "מעקות", "נימו", "nvidia"],
    text: "NVIDIA NeMo Guardrails מאפשר להגדיר גבולות גזרה דטרמיניסטיים וסמנטיים (Input/Output Rails) סביב מודלי שפה וסוכנים — כדי למנוע הזיות, חריגות נושא ודליפות מידע בזמן ריצה, ולבדוק אותם אוטומטית ב-CI/CD."
  },
  {
    keywords: ["ci/cd", "cicd", "promptfoo", "deepeval", "ragas", "אוטומציה"],
    text: "אוטומציית AI מודרנית משלבת שערי איכות (Eval Gates) ב-CI/CD בעזרת כלים כמו Promptfoo, DeepEval ו-RAGAS: כל שינוי בפרומפט או במודל מריץ אוטומטית את ה-Golden Dataset וחוסם מיזוג (PR) אם מדדי ה-Faithfulness או הדיוק יורדים מתחת לסף שנקבע."
  }
];

const defaultRefusal = "אני סוכן מומחה המוגדר לענות אך ורק על מושגים הקשורים לבדיקות AI ו-GenAI (כמו RAG, כיול, סוכנים, גולדן דאטה סט, שופט אוטומטי ואבטחה). שאלתך אינה בטווח הידע שלי. נסו לשאול אותי למשל: 'איך מונעים הזיות?' או 'מה זה Function Calling?'.";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "שלום! אני סוכן מומחה לבדיקות AI ו-GenAI. אשמח לענות על כל שאלה בנושאי כיול, RAG, סוכנים, מדדי איכות ושופט אוטומטי. (שימו לב: אני מוגדר לענות על נושאים אלו בלבד!).", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = { id: Date.now(), text: inputValue, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputValue.toLowerCase().trim();
    setInputValue('');
    setIsTyping(true);

    // חיפוש תשובה מתאימה במאגר המידע הלוקאלי (Offline)
    let responseText = defaultRefusal;
    
    // ניתוח מילות מפתח ממוקד
    for (const item of knowledgeBase) {
      if (item.keywords.some(kw => currentInput.includes(kw))) {
        responseText = item.text;
        break;
      }
    }

    // הדמיית השהיית חשיבה של ה-AI
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { id: Date.now() + 1, text: responseText, sender: 'bot' }]);
    }, 800);
  };

  return (
    <>
      {/* כפתור פתיחת הצ'אט */}
      <motion.button
        className="glass-panel animate-pulse-glow"
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: 'calc(1rem + env(safe-area-inset-bottom))',
          left: '1rem',
          width: '54px',
          height: '54px',
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          zIndex: 999,
          display: isOpen ? 'none' : 'flex'
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <MessageCircle size={28} />
      </motion.button>

      {/* חלון הצ'אט */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            style={{
              position: 'fixed',
              bottom: 'calc(1rem + env(safe-area-inset-bottom))',
              left: '0.75rem',
              width: 'min(360px, calc(100vw - 1.5rem))',
              height: 'min(520px, 75dvh)',
              background: 'var(--bg-secondary)',
              borderRadius: '6px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
              border: '1px solid var(--glass-border)',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}
          >
            {/* Header */}
            <div style={{ 
              padding: '0.85rem 1rem', 
              background: 'var(--bg-primary)',
              borderBottom: '1px solid var(--glass-border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Bot style={{ color: 'var(--accent-secondary)' }} size={20} />
                <div>
                  <h3 style={{ fontSize: '1rem', margin: 0, color: 'var(--text-primary)', fontWeight: 'bold' }}>סוכן מומחה לבדיקות AI</h3>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>מענה לא מקוון וממוקד</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--bg-secondary)' }}>
              {messages.map(msg => (
                <div 
                  key={msg.id} 
                  style={{ 
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '85%',
                    padding: '0.85rem 1.1rem',
                    borderRadius: '16px',
                    background: msg.sender === 'user' ? 'var(--accent-primary)' : 'var(--bg-card)',
                    border: msg.sender === 'bot' ? '1px solid var(--glass-border)' : 'none',
                    color: msg.sender === 'user' ? 'white' : 'var(--text-primary)',
                    fontSize: '0.92rem',
                    lineHeight: '1.5',
                    whiteSpace: 'pre-line',
                    borderBottomRightRadius: msg.sender === 'user' ? '4px' : '16px',
                    borderBottomLeftRadius: msg.sender === 'bot' ? '4px' : '16px',
                    boxShadow: '0 2px 8px rgba(180, 83, 9, 0.08)'
                  }}
                >
                  {msg.text}
                </div>
              ))}
              {isTyping && (
                <div style={{ alignSelf: 'flex-start', background: 'var(--bg-card)', padding: '0.6rem 1.1rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                    style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}
                  >
                    חושב ומחפש במאגר...
                  </motion.div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div style={{ padding: '0.85rem', borderTop: '1px solid var(--glass-border)', background: 'var(--bg-primary)' }}>
              <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="שאלו משהו על בדיקות GenAI/סוכנים..."
                  style={{
                    flex: 1,
                    padding: '0.75rem 0.9rem',
                    fontSize: '0.9rem'
                  }}
                />
                <button 
                  type="submit"
                  disabled={!inputValue.trim()}
                  style={{
                    background: 'var(--accent-primary)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    width: '45px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
                    opacity: inputValue.trim() ? 1 : 0.5,
                    transition: 'all 0.2s'
                  }}
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
