import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import StockTicker from './components/StockTicker';
import MarketMoodPage from './pages/MarketMoodPage';
import HighLowChartsPage from './pages/HighLowChartsPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<StockTicker />} />
          <Route path="/market-mood" element={<MarketMoodPage />} />
          <Route path="/high-low" element={<HighLowChartsPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

