import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GoldenDatasetTable from './components/GoldenDatasetTable';
import Chatbot from './components/Chatbot';
import AgentTestingDemo from './components/AgentTestingDemo';
import Footer from './components/Footer';
import QaToolsDashboard from './components/QaToolsDashboard';
import DocsHub from './components/DocsHub';

function App() {
  const [currentPage, setCurrentPage] = useState('intro');
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('roni_testlab_brilliant_theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('roni_testlab_brilliant_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'intro':
        return <Hero setCurrentPage={setCurrentPage} />;
      case 'golden-dataset':
        return <GoldenDatasetTable />;
      case 'agent-testing':
        return <AgentTestingDemo />;
      case 'qa-tools':
        return <QaToolsDashboard />;
      case 'docs':
        return <DocsHub />;
      default:
        return <Hero setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main style={{ flex: 1, minHeight: '60vh', display: 'flex', flexDirection: 'column' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            style={{ width: '100%' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Chatbot />

      <Footer />
    </div>
  );
}

export default App;
