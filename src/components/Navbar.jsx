import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Sun,
  Moon,
  Compass,
  Database,
  Bot,
  Wrench,
  BookOpen,
  ChevronLeft
} from 'lucide-react';

const Navbar = ({ currentPage, setCurrentPage, theme, toggleTheme }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const navScrollRef = useRef(null);

  const checkScroll = () => {
    const el = navScrollRef.current;
    if (el) {
      const scrolledRight = el.scrollLeft;
      const canScroll = el.scrollWidth > el.clientWidth;
      setCanScrollRight(canScroll && scrolledRight === 0);
    }
  };

  useEffect(() => {
    const media = window.matchMedia('(max-width: 960px)');
    setIsMobile(media.matches);
    const listener = (e) => setIsMobile(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    const timer = setTimeout(checkScroll, 100);
    return () => clearTimeout(timer);
  }, [isMobile]);

  const navTabs = [
    { id: 'intro', label: 'Overview', icon: <Compass size={16} /> },
    { id: 'golden-dataset', label: 'Golden Dataset', icon: <Database size={16} /> },
    { id: 'agent-testing', label: 'Agents & MCP', icon: <Bot size={16} /> },
    { id: 'qa-tools', label: 'CI/CD & Evals', icon: <Wrench size={16} /> },
    { id: 'docs', label: 'Docs & Cases', icon: <BookOpen size={16} /> }
  ];

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'var(--nav-bg)',
      backdropFilter: 'blur(10px)',
      borderBottom: '2px solid var(--glass-border)',
      direction: 'rtl'
    }}>
      <div className="container" style={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        justifyContent: 'space-between',
        alignItems: isMobile ? 'stretch' : 'center',
        padding: isMobile ? '0.65rem 1rem' : '0.75rem 1.5rem',
        gap: isMobile ? '0.65rem' : '1.5rem'
      }}>
        {/* Top Row: Brand + Theme Toggle */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
          <div
            onClick={() => setCurrentPage('intro')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', flexShrink: 0 }}
          >
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, var(--accent-green-btn), var(--accent-primary))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 0 var(--accent-green-shadow)'
            }}>
              <Sparkles size={18} color="#ffffff" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
              <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                Roni AI TestLab
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                Interactive GenAI &amp; Agent Eval Lab
              </span>
            </div>
          </div>

          {isMobile && (
            <button
              onClick={toggleTheme}
              className="btn-secondary"
              style={{ padding: '0.4rem 0.65rem', minHeight: '36px', borderRadius: '9999px', fontSize: '0.8rem' }}
              title={theme === 'light' ? 'מצב כהה' : 'מצב בהיר'}
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} style={{ color: '#fbbf24' }} />}
            </button>
          )}
        </div>

        {/* Navigation Pill Tabs */}
        <div style={{ position: 'relative', flex: isMobile ? 'none' : 1, display: 'flex', justifyContent: isMobile ? 'flex-start' : 'center' }}>
          <div
            ref={navScrollRef}
            onScroll={checkScroll}
            style={{
              display: 'flex',
              gap: '0.4rem',
              alignItems: 'center',
              overflowX: 'auto',
              whiteSpace: 'nowrap',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
              paddingBottom: isMobile ? '2px' : 0
            }}
          >
            {navTabs.map((tab) => {
              const isActive = currentPage === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentPage(tab.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    background: isActive ? 'var(--topic-bg)' : 'transparent',
                    border: `2px solid ${isActive ? 'var(--accent-primary)' : 'transparent'}`,
                    color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    fontWeight: isActive ? 700 : 600,
                    fontSize: '0.88rem',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '9999px',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    flexShrink: 0,
                    transition: 'all 0.15s ease'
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
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {isMobile && canScrollRight && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              bottom: 0,
              width: '40px',
              background: 'linear-gradient(to left, transparent, var(--nav-bg))',
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
              paddingLeft: '4px'
            }}>
              <ChevronLeft size={16} style={{ color: 'var(--accent-primary)', animation: 'pulse 1.5s ease-in-out infinite' }} />
            </div>
          )}
        </div>

        {/* Desktop Theme Toggle */}
        {!isMobile && (
          <button
            onClick={toggleTheme}
            className="btn-secondary"
            style={{ padding: '0.4rem 0.85rem', borderRadius: '9999px', fontSize: '0.82rem', flexShrink: 0 }}
            title={theme === 'light' ? 'עבור למצב כהה' : 'עבור למצב בהיר'}
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} style={{ color: '#fbbf24' }} />}
            <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
          </button>
        )}
      </div>
    </header>
  );
};

export default Navbar;
