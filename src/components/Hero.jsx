import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  ShieldCheck,
  Target,
  Activity,
  Database,
  Terminal,
  BookOpen,
  ArrowLeft,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

const Hero = ({ setCurrentPage }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 960px)');
    setIsMobile(media.matches);
    const listener = (e) => setIsMobile(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  const kpis = [
    { label: 'RAG Faithfulness', value: '96.4%', sub: 'RAGAS v0.2+ · סף 90%', color: 'var(--accent-tertiary)', bg: 'rgba(0, 184, 124, 0.08)' },
    { label: 'Agent Trajectory', value: '94.0%', sub: 'MCP Tool-Use Accuracy', color: 'var(--accent-primary)', bg: 'rgba(37, 99, 235, 0.08)' },
    { label: 'Guardrails Block', value: '100%', sub: 'NeMo Input/Output Rails', color: 'var(--accent-purple)', bg: 'rgba(124, 58, 237, 0.08)' },
    { label: 'CI Eval Gate', value: 'PASS', sub: 'Zero Regressions on main', color: 'var(--accent-tertiary)', bg: 'rgba(0, 184, 124, 0.08)' }
  ];

  const interactiveLabs = [
    {
      num: '01',
      title: 'Golden Dataset & Ground Truth',
      desc: 'בניית סט בדיקות ייחוס הכולל מקרי קצה, שאלות שליפה וסירוב בטוח.',
      pageId: 'golden-dataset',
      icon: <Database size={20} style={{ color: 'var(--accent-tertiary)' }} />,
      accent: 'var(--accent-tertiary)',
      badge: 'שלב 1 · נתוני ייחוס'
    },
    {
      num: '02',
      title: 'Agents, ReAct & MCP Simulator',
      desc: 'סימולציה חיה של מסלול קבלת החלטות של סוכן, קריאות כלים ו-LLM Judge.',
      pageId: 'agent-testing',
      icon: <Bot size={20} style={{ color: 'var(--accent-purple)' }} />,
      accent: 'var(--accent-purple)',
      badge: 'שלב 2 · סוכנים'
    },
    {
      num: '03',
      title: 'CI/CD Evals & Model Comparison',
      desc: 'השוואת ריצות בין מודלים מובילים: Gemini, GPT, Claude ו-NVIDIA Nemotron.',
      pageId: 'qa-tools',
      icon: <Terminal size={20} style={{ color: 'var(--accent-primary)' }} />,
      accent: 'var(--accent-primary)',
      badge: 'שלב 3 · אוטומציה'
    },
    {
      num: '04',
      title: 'מתודולוגיה, כיול ומקרי בוחן',
      desc: '5 שלבי כיול מודלים, ניתוח שורש כשל (RCA) ומילון מונחי 2026.',
      pageId: 'docs',
      icon: <BookOpen size={20} style={{ color: 'var(--accent-warning)' }} />,
      accent: 'var(--accent-warning)',
      badge: 'שלב 4 · תיעוד'
    }
  ];

  const pillars = [
    { icon: <Target size={18} style={{ color: 'var(--accent-tertiary)' }} />, title: 'שיפור איכות ודיוק', desc: 'כיול פרומפטים, שליפה וכלים לפי מדדים כמותיים' },
    { icon: <ShieldCheck size={18} style={{ color: 'var(--accent-primary)' }} />, title: 'Guardrails בזמן אמת', desc: 'איתור הזיות, חריגות נושא ודליפות מידע לפני ייצור' },
    { icon: <Activity size={18} style={{ color: 'var(--accent-purple)' }} />, title: 'אוטומציית CI/CD', desc: 'בדיקות רגרסיה אוטומטיות בכל עדכון מודל או פרומפט' },
    { icon: <Bot size={18} style={{ color: 'var(--accent-warning)' }} />, title: 'אימות סוכנים ו-MCP', desc: 'בקרת מסלול החלטות (Trajectory) וסכמות JSON' }
  ];

  return (
    <section className="section container" style={{ paddingBottom: '2.5rem', direction: 'rtl' }}>
      {/* Brilliant-style Hero Welcome Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel"
        style={{
          padding: isMobile ? '1.5rem 1.25rem' : '2.25rem 2.5rem',
          marginBottom: '1.5rem',
          background: 'linear-gradient(135deg, rgba(0, 184, 124, 0.06) 0%, rgba(37, 99, 235, 0.06) 100%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.15rem'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <span className="badge">
            <Sparkles size={13} />
            מעבדה אינטראקטיבית לאוטומציה והערכת AI · גרסת 2026
          </span>
          <span className="badge green">
            <CheckCircle2 size={13} /> CI Eval Gate: Passing (הדגמה)
          </span>
        </div>

        <div>
          <h1 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.5rem)', marginBottom: '0.65rem', lineHeight: 1.2 }}>
            לומדים ומתרגלים איך בודקים <span className="text-gradient">GenAI &amp; AI Agents</span>
          </h1>
          <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
            מעבדה מעשית שהופכת בדיקות בינה מלאכותית לא-דטרמיניסטיות לתהליך הנדסי מדיד: מבניית <strong>Golden Datasets</strong>, דרך סימולציית סוכנים ו-<strong>MCP</strong>, ועד שערי איכות אוטומטיים ב-<strong>CI/CD</strong> עם <strong>NeMo Guardrails</strong>.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', paddingTop: '0.25rem' }}>
          <button className="btn-primary" onClick={() => setCurrentPage('qa-tools')}>
            <Terminal size={16} />
            התחלה בארגז כלי CI/CD
          </button>
          <button className="btn-secondary" onClick={() => setCurrentPage('agent-testing')}>
            <Bot size={16} />
            סימולטור Agents &amp; MCP
          </button>
          <button className="btn-secondary" onClick={() => setCurrentPage('golden-dataset')}>
            <Database size={16} />
            Golden Dataset
          </button>
        </div>
      </motion.div>

      {/* 4 Crisp KPI Cards */}
      <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '0 0 0.5rem' }}>
        נתוני הדגמה · המדדים יתעדכנו מריצות CI אמיתיות
      </p>
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
        gap: '0.9rem',
        marginBottom: '1.75rem'
      }}>
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="glass-panel"
            style={{
              padding: '1rem 1.1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
              background: 'var(--bg-card)'
            }}
          >
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              {kpi.label}
            </span>
            <span style={{ fontSize: '1.6rem', fontWeight: 800, color: kpi.color, lineHeight: 1.15 }}>
              {kpi.value}
            </span>
            <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
              {kpi.sub}
            </span>
          </div>
        ))}
      </div>

      {/* Interactive Learning Path Cards (Brilliant style) */}
      <div style={{ marginBottom: '1.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.9rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h2 style={{ fontSize: '1.3rem', margin: 0 }}>מסלול ההתנסות האינטראקטיבי</h2>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>בחירת מעבדה להתחלה מיידית</span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
          gap: '1rem'
        }}>
          {interactiveLabs.map((lab) => (
            <motion.div
              key={lab.num}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setCurrentPage(lab.pageId)}
              className="glass-panel"
              style={{
                padding: '1.25rem 1.35rem',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65rem',
                borderTop: `4px solid ${lab.accent}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  padding: '0.2rem 0.65rem',
                  borderRadius: '9999px',
                  background: 'var(--bg-secondary)',
                  color: lab.accent,
                  border: '1px solid var(--glass-border)'
                }}>
                  {lab.badge}
                </span>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'var(--bg-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {lab.icon}
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '1.08rem', marginBottom: '0.3rem', color: 'var(--text-primary)' }}>
                  {lab.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.45 }}>
                  {lab.desc}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.84rem', fontWeight: 700, color: lab.accent, marginTop: '0.25rem' }}>
                <span>פתיחת מעבדה</span>
                <ArrowLeft size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 4 Core Pillars */}
      <div className="glass-panel" style={{ padding: isMobile ? '1.15rem' : '1.5rem', background: 'var(--bg-secondary)' }}>
        <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem' }}>4 עמודי התווך של בדיקות AI באוטומציה</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
          gap: '0.85rem'
        }}>
          {pillars.map((p, idx) => (
            <div
              key={idx}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                padding: '0.9rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                {p.icon}
                <strong style={{ fontSize: '0.9rem' }}>{p.title}</strong>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
