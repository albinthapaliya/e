import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import HeritagePage from './pages/HeritagePage';

const App: React.FC = () => {
  return (
    <Router>
      <div className="font-sans text-nepal-dark antialiased">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/heritage" element={<HeritagePage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;