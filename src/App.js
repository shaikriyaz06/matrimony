import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StartupPage from './StartupPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Profiles from './pages/Profiles';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<StartupPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profiles" element={<Profiles />} />
            <Route path="/search" element={<Profiles />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
