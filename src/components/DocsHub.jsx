import React, { useState } from 'react';
import { BookOpen, FlaskConical, Workflow, Layers, Cpu } from 'lucide-react';
import Glossary from './Glossary';
import Methodologies from './Methodologies';
import CalibrationSteps from './CalibrationSteps';
import CaseStudies from './CaseStudies';
import AdvancedTesting from './AdvancedTesting';

const docSections = [
  { id: 'methodologies', label: 'גישת בדיקות', icon: <FlaskConical size={15} /> },
  { id: 'calibration', label: 'תהליך כיול (5 שלבים)', icon: <Workflow size={15} /> },
  { id: 'cases', label: 'מקרי בוחן', icon: <Layers size={15} /> },
  { id: 'advanced-testing', label: 'טכנולוגיות מתקדמות', icon: <Cpu size={15} /> },
  { id: 'glossary', label: 'מילון מונחים', icon: <BookOpen size={15} /> }
];

const DocsHub = () => {
  const [activeDoc, setActiveDoc] = useState('methodologies');

  const renderSection = () => {
    switch (activeDoc) {
      case 'methodologies':
        return <Methodologies />;
      case 'calibration':
        return <CalibrationSteps />;
      case 'cases':
        return <CaseStudies />;
      case 'advanced-testing':
        return <AdvancedTesting />;
      case 'glossary':
        return <Glossary />;
      default:
        return <Methodologies />;
    }
  };

  return (
    <section className="section container" style={{ direction: 'rtl' }}>
      <div
        className="glass-panel"
        style={{
          padding: '0.75rem 1rem',
          marginBottom: '1.25rem',
          background: 'var(--bg-secondary)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          overflowX: 'auto',
          whiteSpace: 'nowrap'
        }}
      >
        <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600, marginLeft: '0.5rem', flexShrink: 0 }}>
          Docs /
        </span>
        {docSections.map((sec) => {
          const isActive = activeDoc === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveDoc(sec.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.4rem 0.75rem',
                borderRadius: '6px',
                border: `1px solid ${isActive ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                background: isActive ? 'var(--topic-bg)' : 'var(--bg-primary)',
                color: isActive ? 'var(--accent-secondary)' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 500,
                fontSize: '0.84rem',
                cursor: 'pointer',
                fontFamily: 'inherit',
                flexShrink: 0
              }}
            >
              {sec.icon}
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      <div>{renderSection()}</div>
    </section>
  );
};

export default DocsHub;
