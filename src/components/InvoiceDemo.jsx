import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scan, FileJson, PlayCircle, CheckCircle2 } from 'lucide-react';

const InvoiceDemo = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 768px)');
    setIsMobileViewport(media.matches);
    const listener = (e) => setIsMobileViewport(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  const startScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setScanStep(0);
    
    // סימולציה שלבי סריקה וחילוץ מידע
    setTimeout(() => setScanStep(1), 1000); // מזהה ספק
    setTimeout(() => setScanStep(2), 2500); // מזהה תאריך
    setTimeout(() => setScanStep(3), 4000); // מזהה סכום כולל
    setTimeout(() => {
      setScanStep(4);
      setIsScanning(false);
    }, 5500); // סיום
  };

  return (
    <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem', borderTop: '4px solid var(--accent-secondary)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h3 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--accent-secondary)' }}>
          <Scan size={28} /> סימולציה: חילוץ נתונים מחשבונית
        </h3>
        <button 
          onClick={startScan}
          disabled={isScanning}
          className="btn-primary"
          style={{ background: isScanning ? 'var(--bg-secondary)' : '#3b82f6', opacity: isScanning ? 0.5 : 1 }}
        >
          <PlayCircle size={20} /> {scanStep === 4 ? "הרצה חוזרת" : "הפעלת חילוץ נתונים"}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isMobileViewport ? '1fr' : '1fr 1fr', gap: '2rem', minHeight: '350px' }}>
        
        {/* צד ימין: מסמך המקור */}
        <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '2rem', position: 'relative', color: '#333', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.05)' }}>
          <div style={{ position: 'absolute', top: '1rem', left: '1rem', opacity: 0.5 }}>
            <Scan size={40} color="#94a3b8" />
          </div>
          
          <div style={{ textAlign: 'center', marginBottom: '2rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '1rem' }}>
            <h4 style={{ fontSize: '1.5rem', margin: 0, color: '#1e293b' }}>חברת שירותי ענן בע"מ</h4>
            <p style={{ margin: 0, color: '#64748b' }}>חשבונית מס / קבלה</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative' }}>
            {/* סורק מונפש */}
            <AnimatePresence>
              {isScanning && (
                <motion.div
                  initial={{ top: '0%' }}
                  animate={{ top: '100%' }}
                  transition={{ duration: 4.5, ease: "linear" }}
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: 'rgba(59, 130, 246, 0.8)',
                    boxShadow: '0 0 10px rgba(59, 130, 246, 0.8)',
                    zIndex: 10
                  }}
                />
              )}
            </AnimatePresence>

            {/* שדות המסמך עם הדגשה */}
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <strong>לכבוד:</strong> תוכנה ופיתוח תל אביב<br/>
                <motion.span 
                  animate={{ backgroundColor: scanStep >= 1 ? 'rgba(59, 130, 246, 0.2)' : 'transparent', padding: '2px 4px', borderRadius: '4px' }}
                  transition={{ duration: 0.5 }}
                >
                  <strong>ח.פ עוסק:</strong> 512345678
                </motion.span>
              </div>
              <div style={{ textAlign: 'left' }}>
                <motion.span 
                  animate={{ backgroundColor: scanStep >= 2 ? 'rgba(16, 185, 129, 0.2)' : 'transparent', padding: '2px 4px', borderRadius: '4px' }}
                  transition={{ duration: 0.5 }}
                >
                  <strong>תאריך:</strong> 28/06/2026
                </motion.span><br/>
                <strong>מס' חשבונית:</strong> 104592
              </div>
            </div>

            <div style={{ border: '1px solid #cbd5e1', borderRadius: '8px', padding: '1rem', marginTop: '1rem' }}>
              <table style={{ width: '100%', textAlign: 'right' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #cbd5e1' }}>
                    <th>תיאור</th>
                    <th>כמות</th>
                    <th>מחיר</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ paddingTop: '0.5rem' }}>שירותי שרת ענן חודשיים</td>
                    <td style={{ paddingTop: '0.5rem' }}>1</td>
                    <td style={{ paddingTop: '0.5rem' }}>₪4,500</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ textAlign: 'left', marginTop: '1rem', fontSize: '1.25rem' }}>
              <motion.div
                animate={{ backgroundColor: scanStep >= 3 ? 'rgba(245, 158, 11, 0.2)' : 'transparent', display: 'inline-block', padding: '4px 8px', borderRadius: '4px' }}
                transition={{ duration: 0.5 }}
              >
                <strong>סה"כ לתשלום:</strong> ₪5,265
              </motion.div>
            </div>
          </div>
        </div>

        {/* צד שמאל: פלט ה-JSON שחולץ */}
        <div style={{ background: '#161412', borderRadius: '12px', padding: '2rem', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#94a3b8' }}>
            <FileJson size={20} />
            <span style={{ fontFamily: 'monospace', letterSpacing: '1px' }}>Extracted_Data.json</span>
            {scanStep === 4 && <CheckCircle2 size={18} color="#10b981" style={{ marginLeft: 'auto' }} />}
          </div>
          
          <pre style={{ margin: 0, color: '#a5b4fc', fontFamily: 'monospace', fontSize: '1.1rem', whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
            {scanStep === 0 && (
              <em style={{ color: '#8e8c89', fontStyle: 'italic', display: 'block', marginBottom: '0.5rem' }}>
                // לחיצה על "הפעלת חילוץ נתונים" תתחיל את הסימולציה...
              </em>
            )}
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: scanStep >= 1 ? 1 : 0 }} style={{ color: '#a5b4fc' }}>{`{\n`}</motion.span>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: scanStep >= 1 ? 1 : 0 }} style={{ color: '#a5b4fc' }}>{`  "vendor_id": "512345678",\n`}</motion.span>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: scanStep >= 2 ? 1 : 0 }} style={{ color: '#a5b4fc' }}>{`  "invoice_date": "2026-06-28",\n`}</motion.span>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: scanStep >= 3 ? 1 : 0 }} style={{ color: '#a5b4fc' }}>{`  "total_amount": 5265.00,\n`}</motion.span>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: scanStep >= 3 ? 1 : 0 }} style={{ color: '#a5b4fc' }}>{`  "currency": "ILS"\n`}</motion.span>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: scanStep >= 3 ? 1 : 0 }} style={{ color: '#a5b4fc' }}>{`}`}</motion.span>
          </pre>

          {isScanning && scanStep < 4 && (
            <motion.div 
              animate={{ opacity: [0.5, 1, 0.5] }} 
              transition={{ repeat: Infinity, duration: 1 }}
              style={{ marginTop: 'auto', color: '#3b82f6', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <div style={{ width: '8px', height: '8px', background: '#3b82f6', borderRadius: '50%' }}></div>
              מעבד נתונים מהמודל...
            </motion.div>
          )}
        </div>

      </div>
    </div>
  );
};

export default InvoiceDemo;
