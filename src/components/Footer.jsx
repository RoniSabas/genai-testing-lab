import React from 'react';
import { Info, GitCommit, Lock } from 'lucide-react';

const Footer = ({ onLock }) => {
  return (
    <footer style={{
      borderTop: '1px solid var(--glass-border)',
      background: 'var(--bg-secondary)',
      padding: '2rem 1rem',
      marginTop: '4rem',
      width: '100%',
      direction: 'rtl'
    }}>
      <div className="container" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
        maxWidth: '960px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          color: 'var(--text-secondary)',
          fontSize: '0.82rem',
          lineHeight: '1.6',
          maxWidth: '780px',
          background: 'var(--bg-primary)',
          padding: '0.75rem 1.25rem',
          borderRadius: '6px',
          border: '1px solid var(--glass-border)'
        }}>
          <Info size={14} style={{ color: 'var(--accent-secondary)', flexShrink: 0 }} />
          <span>
            <strong>הבהרה מקצועית:</strong> התוכן והמתודולוגיות המוצגים במעבדה זו מבוססים על תקני תעשייה עדכניים (2026) להערכת מערכות GenAI, RAG וסוכנים אוטונומיים, כהמלצה מקצועית בלבד.
          </span>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          color: 'var(--text-secondary)',
          fontSize: '0.78rem',
          fontWeight: 500,
          flexWrap: 'wrap'
        }}>
          <span>© 2026 Roni AI TestLab</span>
          <span>•</span>
          <span>רוני סבס אתיה</span>
          <span>•</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontFamily: 'ui-monospace, monospace' }}>
            <GitCommit size={12} style={{ color: 'var(--accent-tertiary)' }} />
            release/2026.12
          </span>

          {onLock && (
            <>
              <span>•</span>
              <button
                onClick={onLock}
                title="נעילת האתר במסך סיסמה"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontSize: '0.78rem',
                  padding: 0,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  fontFamily: 'inherit'
                }}
              >
                <Lock size={11} />
                נעילת מסך
              </button>
            </>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
