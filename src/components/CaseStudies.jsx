import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, MessageSquare, Database, Cpu, ShieldCheck, BarChart2, ChevronLeft, HelpCircle } from 'lucide-react';
import InvoiceDemo from './InvoiceDemo';
import ChatbotTestDemo from './ChatbotTestDemo';
import HallucinationSimulator from './HallucinationSimulator';
import RagTestingSimulator from './RagTestingSimulator';

const CaseStudies = () => {
  const [activeSection, setActiveSection] = useState('cases-list-section');
  const [isMobile, setIsMobile] = useState(false);

  // זיהוי רספונסיביות
  useEffect(() => {
    const media = window.matchMedia('(max-width: 992px)');
    setIsMobile(media.matches);
    const listener = (e) => setIsMobile(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  // מנגנון Scroll Spy
  useEffect(() => {
    if (isMobile) return;

    const handleScroll = () => {
      const sections = ['cases-list-section', 'invoice-sim', 'hallucination-sim', 'rag-sim', 'chatbot-sim'];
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

  const outlineItems = [
    { id: 'cases-list-section', label: 'מקרי בוחן מהשטח', icon: <FileText size={14} /> },
    { id: 'invoice-sim', label: 'סימולטור חשבוניות', icon: <BarChart2 size={14} /> },
    { id: 'hallucination-sim', label: 'סימולטור הזיות', icon: <HelpCircle size={14} /> },
    { id: 'rag-sim', label: 'סימולטור RAG', icon: <Database size={14} /> },
    { id: 'chatbot-sim', label: 'סימולטור צ\'טבוט', icon: <MessageSquare size={14} /> }
  ];

  const gridTemplate = isMobile ? '1fr' : '240px 1fr';

  return (
    <section className="section container" style={{ direction: 'rtl' }}>
      
      {/* כותרת ראשית */}
      <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
        <span className="badge" style={{ marginBottom: '0.75rem' }}>מהשטח</span>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>מקרי בוחן וניתוח כשלים</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
          למידה מניסיון עבר (Best Practices) וכיצד יישמנו כיול ומדדי איכות על מערכות אמיתיות בארגון.
        </p>
      </div>

      {/* Split Layout: Content + Sidebar TOC */}
      <div style={{ display: 'grid', gridTemplateColumns: gridTemplate, gap: '2.5rem' }}>
        
        {/* Main Content Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem', gridColumn: isMobile ? 'span 1' : '2' }}>
          
          {/* 1. Case Studies Grid */}
          <div id="cases-list-section" style={{ scrollMarginTop: '100px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '1.25rem' }}>
              <motion.div whileHover={{ y: -5 }} className="glass-panel" style={{ padding: '2.25rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transform: 'none' }}>
                <div>
                  <div style={{ marginBottom: '1.25rem', color: 'var(--accent-secondary)' }}><FileText size={42} /></div>
                  <h4 style={{ fontSize: '1.35rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>מערכת חילוץ נתונים (חשבוניות)</h4>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6', fontSize: '0.98rem' }}>
                    מערכת שעלתה מדיוק כללי של 95.2% ל-97.64% בזכות כיול. זיהוי פערים ספציפיים בחשבוניות בכתב יד לעומת מודפסות, וכיול ספציפי של פרמטרים כמו מספר עוסק מורשה ומספר חשבונית למניעת עיוותים.
                  </p>
                </div>
                <div style={{ marginTop: 'auto' }}>
                  <div className="badge blue" style={{ background: 'rgba(180, 83, 9, 0.08)', color: 'var(--accent-primary)', border: '1px solid rgba(180, 83, 9, 0.2)' }}>שיפור של 80% בזיהוי שגיאות עו"ש</div>
                </div>
              </motion.div>

              <motion.div whileHover={{ y: -5 }} className="glass-panel" style={{ padding: '2.25rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transform: 'none' }}>
                <div>
                  <div style={{ marginBottom: '1.25rem', color: 'var(--accent-primary)' }}><MessageSquare size={42} /></div>
                  <h4 style={{ fontSize: '1.35rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>צ'טבוט ארגוני חופשי (DCHAT)</h4>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6', fontSize: '0.98rem' }}>
                    ניתוח מעל 6,000 שאלות משתמשים. זיהוי 4 קטגוריות כשל מרכזיות (שליפה מהאינטרנט, שאלות אישיות, ניסוח ותרגום). פתרון באמצעות שדרוג מודל ל-Gemini 2.5, כיול הנחיות מערכת והדרכת משתמשים.
                  </p>
                </div>
                <div style={{ marginTop: 'auto' }}>
                  <div className="badge" style={{ background: 'rgba(180, 83, 9, 0.08)', color: 'var(--accent-primary)', border: '1px solid rgba(180, 83, 9, 0.2)' }}>מענה מספק ל-98.3% מהשאלות</div>
                </div>
              </motion.div>

              <motion.div whileHover={{ y: -5 }} className="glass-panel" style={{ padding: '2.25rem', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transform: 'none' }}>
                <div>
                  <div style={{ marginBottom: '1.25rem', color: '#15803d' }}><Database size={42} /></div>
                  <h4 style={{ fontSize: '1.35rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>מערכת RAG (שאילתות אשראי)</h4>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6', fontSize: '0.98rem' }}>
                    מערכת שסבלה מתשובות שגויות על גובה ריביות עקב שליפת נתונים לא רלוונטיים. הפתרון כלל הפרדת מדד איכות השליפה (Retrieval Precision) מאיכות הניסוח, הקטנת ה-Chunks ל-300 תווים ושילוב Reranker שהעלה את דיוק השליפה מ-78% ל-96.5%.
                  </p>
                </div>
                <div style={{ marginTop: 'auto' }}>
                  <div className="badge green" style={{ background: 'rgba(21, 128, 61, 0.08)', color: '#15803d', borderColor: 'rgba(21, 128, 61, 0.2)' }}>דיוק שליפה של 96.5% לאחר כיול</div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Interactive Simulators Header */}
          <div style={{ borderTop: '1px solid rgba(180, 83, 9, 0.12)', paddingTop: '4rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <span className="badge" style={{ background: 'rgba(180, 83, 9, 0.15)', color: 'var(--accent-primary)', border: '1px solid rgba(180, 83, 9, 0.2)' }}>הדגמות ויזואליות</span>
              <h2 style={{ fontSize: '2.25rem', marginTop: '0.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>סימולטורים והדגמות בדיקה</h2>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '0.98rem' }}>
                סימולציות מונפשות ואינטראקטיביות הממחישות סוגי בדיקות וכיול מודלים הלכה למעשה.
              </p>
            </div>

            {/* Simulators wrapped with IDs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
              <div id="invoice-sim" style={{ scrollMarginTop: '100px' }}>
                <InvoiceDemo />
              </div>
              <div id="hallucination-sim" style={{ scrollMarginTop: '100px' }}>
                <HallucinationSimulator />
              </div>
              <div id="rag-sim" style={{ scrollMarginTop: '100px' }}>
                <RagTestingSimulator />
              </div>
              <div id="chatbot-sim" style={{ scrollMarginTop: '100px' }}>
                <ChatbotTestDemo />
              </div>
            </div>
          </div>

        </div>

        {/* Sidebar Navigation */}
        {!isMobile && (
          <div style={{ display: 'block', position: 'sticky', top: '100px', height: 'fit-content', alignSelf: 'start', gridColumn: isMobile ? 'span 1' : '1', gridRow: isMobile ? 'auto' : '1' }}>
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

      </div>
    </section>
  );
};

export default CaseStudies;
