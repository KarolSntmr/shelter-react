import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import AnimalesPage from './pages/AnimalesPage';
import ContactoPage from './pages/ContactoPage';
import './styles/global.css';

function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/animales" element={<AnimalesPage />} />
          <Route path="/contacto" element={<ContactoPage />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;