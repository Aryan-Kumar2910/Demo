import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import UserDashboard from './pages/UserDashboard';
import KabadiwalaDashboard from './pages/KabadiwalaDashboard';
import ArtisanDashboard from './pages/ArtisanDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Marketplace from './pages/Marketplace';
import './App.css';
import Leaderboard from './pages/Leaderboard'; 

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path="/dashboard/user" element={<UserDashboard />} />
      <Route path="/dashboard/kabadiwala" element={<KabadiwalaDashboard />} />
      <Route path="/dashboard/artisan" element={<ArtisanDashboard />} />
      <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
    </Routes>
  );
}

export default App;