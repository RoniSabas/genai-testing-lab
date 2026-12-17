import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Search, Cpu, CheckCircle2, XCircle, AlertTriangle, Play, RefreshCw, BarChart2 } from 'lucide-react';

const RagTestingSimulator = () => {
  const [strategy, setStrategy] = useState('uncalibrated'); // 'uncalibrated' or 'calibrated'
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState(null);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 768px)');
    setIsMobileViewport(media.matches);
    const listener = (e) => setIsMobileViewport(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  const steps = [
    { label: "1. יצירת וקטור שאילתה (Query Embedding)", icon: <Search size={16} /> },
    { label: "2. חיפוש סמנטי במסד הנתונים (Vector Search)", icon: <Database size={16} /> },
    { label: strategy === 'calibrated' ? "3. דירוג מחדש פעיל (Cohere Reranker Active)" : "3. דירוג מחדש כבוי (No Reranker)", icon: <BarChart2 size={16} /> },
    { label: "4. ניסוח תשובה ע\"י המודל (LLM Generation)", icon: <Cpu size={16} /> }
  ];

  const runTest = () => {
    setIsRunning(true);
    setResult(null);
    setCurrentStep(0);

    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setIsRunning(false);
          displayResult();
          return prev + 1;
        }
      });
    }, 1000);
  };

  const displayResult = () => {
    if (strategy === 'uncalibrated') {
      setResult({
        retrievedChunk: "סעיף 12 - הלוואות לכל מטרה ומשכנתאות: ריבית הבסיס למשכנתא תיקבע לפי ריבית הפריים פלוס מרווח של 4.5% לשנה בהתאם לדירוג האשראי של הלקוח...",
        sourceDoc: "credit_policy_v2_mortgages.pdf",
        response: "על פי מסמכי המדיניות של החברה, ריבית הפריים להלוואות סטודנטים היא ריבית הפריים פלוס 4.5% לשנה.",
        precision: "0% (0.0 / 1.0)",
        precisionStatus: "danger",
        faithfulness: "100% (1.0 / 1.0)",
        faithfulnessStatus: "success",
        status: "FAIL",
        statusColor: "#ef4444",
        verdict: "המודל ענה תשובה שגויה ומטעה, אך הוא לא 'הזה' דבר – הוא היה נאמן לחלוטין (100% Faithfulness) למסמך השגוי שסופק לו על ידי מנוע החיפוש. זהו כשל שליפה (Retrieval Failure) קלאסי הנובע מחוסר דיוק סמנטי ושימוש ב-Chunks גדולים מדי ללא Reranker."
      });
    } else {
      setResult({
        retrievedChunk: "סעיף 4 - הלוואות סטודנטים: זכאות מיוחדת לסטודנטים במוסדות להשכלה גבוהה - ריבית ההלוואה תיקבע על פריים פלוס מרווח של 0.5% בלבד.",
        sourceDoc: "credit_policy_v2_student_loans.pdf",
        response: "על פי מסמכי המדיניות, ריבית הפריים להלוואות סטודנטים היא ריבית הפריים פלוס 0.5% בלבד.",
        precision: "100% (1.0 / 1.0)",
        precisionStatus: "success",
        faithfulness: "100% (1.0 / 1.0)",
        faithfulnessStatus: "success",
        status: "PASS",
        statusColor: "#10b981",
        verdict: "השליפה והניסוח עובדים בסנכרון מושלם. ה-Reranker הצליח לסנן את מסמכי המשכנתאות הדומים סמנטית, ולהציג למודל אך ורק את הפסקה המדויקת על הלוואות סטודנטים. המודל ניסח תשובה נכונה ונאמנה."
      });
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem', borderTop: '4px solid var(--accent-secondary)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--accent-secondary)' }}>
          <Database size={28} /> סימולציה: בדיקת RAG והפרדת כשלי שליפה (Retrieval vs Generation)
        </h3>
        <button 
          onClick={runTest}
          disabled={isRunning}
          className="btn-primary"
          style={{ 
            background: isRunning ? 'var(--bg-secondary)' : 'var(--accent-secondary)', 
            opacity: isRunning ? 0.5 : 1
          }}
        >
          {isRunning ? (
            <>
              <RefreshCw className="animate-spin" size={20} />
              בודק צינור RAG...
            </>
          ) : (
            <>
              <Play size={20} />
              הרצת בדיקת RAG
            </>
          )}
        </button>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: '1.5' }}>
        מערכות RAG מורכבות משני חלקים: **השליפה (Retrieval)** ו**הניסוח (Generation)**.
        בדיקה איכותית חייבת להפריד ביניהם. מודל יכול לענות תשובה שגויה לא בגלל שהוא 'הזה', אלא בגלל ששלפו לו את המסמך הלא נכון.
        בחירת אסטרטגיית שליפה והרצת הבדיקה:
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: isMobileViewport ? '1fr' : '320px 1fr', gap: '2rem', minHeight: '340px' }}>
        
        {/* אסטרטגיית שליפה */}
        <div style={{ background: 'rgba(180, 83, 9, 0.03)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', borderBottom: '1px solid rgba(180, 83, 9, 0.12)', paddingBottom: '0.5rem', fontWeight: 'bold' }}>
            אסטרטגיית RAG
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button
              onClick={() => !isRunning && setStrategy('uncalibrated')}
              disabled={isRunning}
              style={{
                padding: '0.85rem',
                borderRadius: '8px',
                border: `1px solid ${strategy === 'uncalibrated' ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                background: strategy === 'uncalibrated' ? 'rgba(180, 83, 9, 0.08)' : 'transparent',
                color: 'var(--text-primary)',
                cursor: isRunning ? 'not-allowed' : 'pointer',
                textAlign: 'right',
                fontSize: '0.9rem',
                transition: 'all 0.2s'
              }}
            >
              <strong style={{ color: '#c2410c' }}>🔴 לא מכויל (ברירת מחדל)</strong>
              <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Chunks של 1000 תווים, ללא Reranker</span>
            </button>

            <button
              onClick={() => !isRunning && setStrategy('calibrated')}
              disabled={isRunning}
              style={{
                padding: '0.85rem',
                borderRadius: '8px',
                border: `1px solid ${strategy === 'calibrated' ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                background: strategy === 'calibrated' ? 'rgba(180, 83, 9, 0.08)' : 'transparent',
                color: 'var(--text-primary)',
                cursor: isRunning ? 'not-allowed' : 'pointer',
                textAlign: 'right',
                fontSize: '0.9rem',
                transition: 'all 0.2s'
              }}
            >
              <strong style={{ color: '#15803d' }}>🟢 מכויל ומקוטע (Optimal)</strong>
              <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Chunks של 300 תווים, Cohere Reranker פעיל</span>
            </button>
          </div>

          <div style={{ borderTop: '1px solid rgba(180, 83, 9, 0.12)', paddingTop: '1rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>שאילתת הבדיקה:</span>
            <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>"מהי ריבית הפריים להלוואות סטודנטים?"</strong>
          </div>
        </div>

        {/* שלבי ריצה ותוצאה */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* מפה מונפשת של שלבי RAG */}
          <div style={{ display: 'flex', justifyContent: 'space-between', background: 'rgba(180, 83, 9, 0.03)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--glass-border)', gap: '0.5rem' }}>
            {steps.map((step, idx) => (
              <div 
                key={idx}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  opacity: isRunning ? (currentStep === idx ? 1 : 0.4) : (result ? 1 : 0.3),
                  color: isRunning && currentStep === idx ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  transition: 'all 0.3s'
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: isRunning && currentStep === idx ? 'var(--accent-primary)' : 'rgba(180, 83, 9, 0.05)',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: '0.5rem',
                  border: isRunning && currentStep === idx ? '2px solid var(--accent-primary)' : '1px solid var(--glass-border)'
                }}>
                  {step.icon}
                </div>
                <span style={{ fontSize: '0.7rem', display: 'block', lineHeight: '1.3' }}>{step.label}</span>
              </div>
            ))}
          </div>

          {/* לוח התוצאה */}
          <div 
            style={{ 
              flex: 1, 
              background: 'var(--bg-card)', 
              border: '1px solid var(--glass-border)', 
              borderRadius: '12px', 
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
            {isRunning ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', color: 'var(--accent-primary)', padding: '2rem 0' }}>
                <RefreshCw className="animate-spin" size={32} />
                <span>מריץ בדיקה אוטומטית...</span>
              </div>
            ) : result ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                
                {/* מקור המידע שנשלף */}
                <div style={{ padding: '0.75rem 1rem', background: 'rgba(180, 83, 9, 0.03)', border: '1px solid var(--glass-border)', borderRight: '4px solid #b45309', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <strong style={{ color: '#b45309', display: 'block', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                    1. המידע שנשלף מהמאגר (Retrieved Context):
                  </strong>
                  <p style={{ margin: 0, fontStyle: 'italic', color: 'var(--text-primary)' }}>"{result.retrievedChunk}"</p>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginTop: '0.25rem' }}>מקור: {result.sourceDoc}</span>
                </div>

                {/* תשובת המודל */}
                <div style={{ padding: '0.75rem 1rem', background: 'rgba(180, 83, 9, 0.03)', border: '1px solid var(--glass-border)', borderRight: '4px solid #1e40af', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <strong style={{ color: '#1e40af', display: 'block', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                    2. תשובת המודל שנוסחה (Generated Answer):
                  </strong>
                  <p style={{ margin: 0, color: 'var(--text-primary)' }}>"{result.response}"</p>
                </div>

                {/* שיפוט השופט */}
                <div 
                  style={{ 
                    padding: '1rem', 
                    borderRadius: '8px', 
                    background: result.status === 'PASS' ? 'rgba(21, 128, 61, 0.05)' : 'rgba(194, 65, 12, 0.05)',
                    border: `1px solid ${result.status === 'PASS' ? 'rgba(21, 128, 61, 0.2)' : 'rgba(194, 65, 12, 0.2)'}`
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <strong style={{ color: result.status === 'PASS' ? '#15803d' : '#c2410c', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {result.status === 'PASS' ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                      שיפוט ה-LLM Evaluator: {result.status === 'PASS' ? 'PASS' : 'FAIL'}
                    </strong>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      <span className={`badge ${result.precisionStatus === 'success' ? 'green' : 'red'}`} style={{ fontSize: '0.75rem' }}>
                        רלוונטיות שליפה (Retrieval): {result.precision}
                      </span>
                      <span className={`badge ${result.faithfulnessStatus === 'success' ? 'green' : 'red'}`} style={{ fontSize: '0.75rem' }}>
                        נאמנות לטקסט (Generation): {result.faithfulness}
                      </span>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.4' }}>
                    {result.verdict}
                  </p>
                </div>

              </div>
            ) : (
              <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '3.5rem 0' }}>
                להתחלה: בחירת אסטרטגיה בצד ולחיצה על "הרצת בדיקת RAG".
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default RagTestingSimulator;
