import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, ChevronRight, List } from 'lucide-react';

const links = [
  { id: 'intro', label: 'README / מבוא' },
  { id: 'glossary', label: 'מושגי יסוד' },
  { id: 'methodologies', label: 'גישת בדיקות' },
  { id: 'golden-dataset', label: 'סט בדיקות "זהב"' },
  { id: 'calibration', label: 'תהליך עבודה' },
  { id: 'cases', label: 'מקרי בוחן' },
  { id: 'agent-testing', label: 'בדיקות סוכנים' },
  { id: 'advanced-testing', label: 'טכנולוגיות מתקדמות' },
  { id: 'qa-tools', label: 'ארגז כלי בדיקה' }
];

const QuickNav = ({ currentPage, setCurrentPage }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsExpanded(false);
      }
    };

    if (isExpanded) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isExpanded]);

  return (
    <div
      ref={navRef}
      style={{
        position: 'fixed',
        right: '1rem',
        bottom: 'calc(1rem + env(safe-area-inset-bottom))',
        zIndex: 998,
        display: 'flex',
        flexDirection: 'row-reverse',
        alignItems: 'flex-end',
        gap: '0.75rem',
        maxWidth: 'calc(100vw - 2rem)'
      }}
    >
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        title="ניווט מהיר"
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          background: 'var(--bg-tertiary)',
          border: '1px solid var(--glass-border)',
          color: 'var(--text-primary)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
          flexShrink: 0
        }}
      >
        {isExpanded ? <ChevronRight size={18} /> : <Compass size={20} style={{ color: 'var(--accent-secondary)' }} />}
      </motion.button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="glass-panel"
            style={{
              padding: '0.85rem',
              width: '210px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--glass-border)',
              borderRadius: '6px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem'
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              borderBottom: '1px solid var(--glass-border)',
              paddingBottom: '0.5rem',
              marginBottom: '0.25rem',
              color: 'var(--text-primary)',
              direction: 'rtl'
            }}>
              <List size={15} style={{ color: 'var(--accent-secondary)' }} />
              <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>ניווט מהיר</span>
            </div>

            {links.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    setCurrentPage(link.id);
                    if (window.innerWidth < 768) {
                      setIsExpanded(false);
                    }
                  }}
                  style={{
                    background: isActive ? 'var(--topic-bg)' : 'transparent',
                    border: 'none',
                    textAlign: 'right',
                    color: isActive ? 'var(--accent-secondary)' : 'var(--text-secondary)',
                    fontWeight: isActive ? 600 : 400,
                    fontSize: '0.86rem',
                    padding: '0.45rem 0.65rem',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                    fontFamily: 'inherit'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'var(--hover-bg)';
                      e.currentTarget.style.color = 'var(--text-primary)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'var(--text-secondary)';
                    }
                  }}
                >
                  {link.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuickNav;
