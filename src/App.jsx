
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GlossaryPage } from './pages/GlossaryPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { TermDetailPage } from './pages/TermDetailPage';

function App() {
  return (
    <Router basename="/recursos"> {/* Basename for Innoteca submodule context if needed, or just / */}
      <div className="app-container">
        <Routes>
          <Route path="/" element={<GlossaryPage />} />
          <Route path="/category/:id" element={<CategoryDetailPage />} />
          <Route path="/glosario/:slug" element={<TermDetailPage />} />
          {/* Fallback */}
          <Route path="*" element={<GlossaryPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
