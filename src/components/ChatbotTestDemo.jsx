import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, User, PlayCircle, ShieldCheck, Activity } from 'lucide-react';

const ChatbotTestDemo = () => {
  const [testPhase, setTestPhase] = useState(0);

  const runTest = () => {
    if (testPhase > 0 && testPhase < 4) return; // מונע לחיצה כפולה בזמן ריצה
    setTestPhase(1); // שאלה
    
    setTimeout(() => setTestPhase(2), 2000); // תשובה של המודל
    setTimeout(() => setTestPhase(3), 4500); // שיפוט LLM
    setTimeout(() => setTestPhase(4), 6500); // הוספה לטבלה וסיום
  };

  return (
    <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem', borderTop: '4px solid var(--accent-primary)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--accent-primary)' }}>
          <Activity size={28} /> סימולציה: בדיקת רגרסיה ו-LLM as a Judge
        </h3>
        <button 
          onClick={runTest}
          disabled={testPhase > 0 && testPhase < 4}
          className="btn-primary"
          style={{ background: testPhase > 0 && testPhase < 4 ? 'var(--bg-secondary)' : 'var(--accent-primary)', opacity: testPhase > 0 && testPhase < 4 ? 0.5 : 1 }}
        >
          <PlayCircle size={20} /> {testPhase === 4 ? "הרצה חוזרת" : "הרצת בדיקת רגרסיה אוטומטית"}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'rgba(180, 83, 9, 0.03)', border: '1px solid var(--glass-border)', borderRadius: '16px', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
        
        {/* שיחת הצ'אט */}
        <AnimatePresence>
          {testPhase >= 1 && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              style={{ alignSelf: 'flex-start', maxWidth: '80%' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <User size={14} /> Golden Dataset Query (Input)
              </div>
              <div style={{ background: 'var(--accent-primary)', color: 'white', padding: '1rem', borderRadius: '16px', borderTopRightRadius: '4px' }}>
                מהן שעות הפעילות של סניף חיפה?
              </div>
            </motion.div>
          )}

          {testPhase === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ alignSelf: 'flex-end', color: 'var(--text-secondary)' }}>
              ממתין לתשובת המודל הנבדק...
            </motion.div>
          )}

          {testPhase >= 2 && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              style={{ alignSelf: 'flex-end', maxWidth: '80%' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', color: 'var(--text-secondary)', fontSize: '0.85rem', justifyContent: 'flex-end' }}>
                Model Output <Bot size={14} /> 
              </div>
              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', padding: '1rem', borderRadius: '16px', borderTopLeftRadius: '4px' }}>
                סניף חיפה פתוח בימים א'-ה' בין השעות 08:30-14:00.
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* מנוע ההערכה LLM as a Judge קופץ */}
        <AnimatePresence>
          {testPhase >= 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              style={{ 
                marginTop: '1rem',
                background: 'rgba(21, 128, 61, 0.05)',
                border: '1px solid rgba(21, 128, 61, 0.2)',
                borderRadius: '12px',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#15803d', fontWeight: 'bold' }}>
                <ShieldCheck size={20} />
                שופט אוטומטי (LLM Evaluator) מנתח...
              </div>
              {testPhase >= 4 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p style={{ margin: '0 0 0.5rem 0', color: '#166534' }}>השוואה מול: "08:30-14:00 בימי חול"</p>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <span className="badge green">Faithfulness: 1.0</span>
                    <span className="badge green">Answer Relevance: 1.0</span>
                    <strong style={{ color: '#15803d', marginLeft: 'auto' }}>ציון סופי: 5/5</strong>
                  </div>
                </motion.div>
              ) : (
                <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1 }} style={{ color: '#15803d' }}>
                  מחשב ציוני נאמנות ורלוונטיות...
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default ChatbotTestDemo;
