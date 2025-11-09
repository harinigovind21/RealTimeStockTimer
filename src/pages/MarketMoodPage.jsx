import React, { useState, useEffect } from 'react';
import { getInitialStocks, generateStockUpdate } from '../services/stockData';
import './MarketMoodPage.css';

const MarketMoodPage = () => {
  const [stocks, setStocks] = useState(getInitialStocks());
  const [isPaused, setIsPaused] = useState(false);
  const [moodHistory, setMoodHistory] = useState([]);

  // Calculate market mood
  const calculateMood = (stockList) => {
    if (!stockList || stockList.length === 0) {
      return { score: 50, label: 'Neutral', sentiment: 'neutral', details: {} };
    }

    const totalStocks = stockList.length;
    const gainers = stockList.filter(s => s.change >= 0).length;
    const losers = stockList.filter(s => s.change < 0).length;
    
    // Calculate average change percentage
    const avgChange = stockList.reduce((sum, stock) => sum + stock.changePercent, 0) / totalStocks;
    
    // Calculate max and min changes
    const changes = stockList.map(s => s.changePercent);
    const maxChange = Math.max(...changes);
    const minChange = Math.min(...changes);
    
    // Calculate score: 0-100 (0 = very bearish, 100 = very bullish)
    const gainerRatio = (gainers / totalStocks) * 100;
    const changeScore = Math.min(100, Math.max(0, 50 + (avgChange * 10)));
    
    const score = Math.round((gainerRatio * 0.6) + (changeScore * 0.4));
    
    let label, sentiment;
    if (score >= 70) {
      label = 'Bullish';
      sentiment = 'bullish';
    } else if (score >= 40) {
      label = 'Neutral';
      sentiment = 'neutral';
    } else {
      label = 'Bearish';
      sentiment = 'bearish';
    }

    return { 
      score, 
      label, 
      sentiment,
      details: {
        gainers,
        losers,
        totalStocks,
        avgChange: avgChange.toFixed(2),
        maxChange: maxChange.toFixed(2),
        minChange: minChange.toFixed(2),
        gainerRatio: ((gainers / totalStocks) * 100).toFixed(1)
      }
    };
  };

  // Update stock prices in real-time
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setStocks(prevStocks => {
        const updatedStocks = prevStocks.map(stock => generateStockUpdate(stock));
        return updatedStocks;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isPaused]);

  // Track mood history
  useEffect(() => {
    const mood = calculateMood(stocks);
    setMoodHistory(prev => {
      const newHistory = [...prev, { ...mood, timestamp: new Date() }];
      // Keep only last 20 entries
      return newHistory.slice(-20);
    });
  }, [stocks]);

  const currentMood = calculateMood(stocks);

  return (
    <div className="market-mood-page">
      <div className="mood-page-header">
        <h1 className="mood-page-title">Market Mood Analysis</h1>
        <button
          className={`pause-btn ${isPaused ? 'paused' : ''}`}
          onClick={() => setIsPaused(!isPaused)}
        >
          {isPaused ? '▶️ Resume' : '⏸️ Pause'}
        </button>
      </div>

      <div className="mood-content">
        {/* Main Mood Indicator */}
        <div className="mood-main-card">
          <div className="mood-main-header">
            <h2>Current Market Mood</h2>
            <span className={`mood-badge-large ${currentMood.sentiment}`}>
              {currentMood.label}
            </span>
          </div>
          
          <div className="mood-score-large">
            <div className="score-circle">
              <svg className="score-svg" viewBox="0 0 120 120">
                <circle
                  className="score-bg"
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="#f3f4f6"
                  strokeWidth="8"
                />
                <circle
                  className={`score-progress ${currentMood.sentiment}`}
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 54}`}
                  strokeDashoffset={`${2 * Math.PI * 54 * (1 - currentMood.score / 100)}`}
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"
                />
              </svg>
              <div className="score-text">
                <span className="score-number">{currentMood.score}</span>
                <span className="score-label">/ 100</span>
              </div>
            </div>
          </div>

          <div className="mood-details-grid">
            <div className="detail-item">
              <span className="detail-label">Gainers</span>
              <span className="detail-value positive">{currentMood.details.gainers}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Losers</span>
              <span className="detail-value negative">{currentMood.details.losers}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Avg Change</span>
              <span className={`detail-value ${currentMood.details.avgChange >= 0 ? 'positive' : 'negative'}`}>
                {currentMood.details.avgChange >= 0 ? '+' : ''}{currentMood.details.avgChange}%
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Gainer Ratio</span>
              <span className="detail-value">{currentMood.details.gainerRatio}%</span>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="mood-stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <div className="stat-label">Best Performer</div>
              <div className="stat-value">
                {stocks.length > 0 && (() => {
                  const best = [...stocks].sort((a, b) => b.changePercent - a.changePercent)[0];
                  return `${best.symbol} (+${best.changePercent.toFixed(2)}%)`;
                })()}
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📉</div>
            <div className="stat-content">
              <div className="stat-label">Worst Performer</div>
              <div className="stat-value">
                {stocks.length > 0 && (() => {
                  const worst = [...stocks].sort((a, b) => a.changePercent - b.changePercent)[0];
                  return `${worst.symbol} (${worst.changePercent.toFixed(2)}%)`;
                })()}
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <div className="stat-label">Max Change</div>
              <div className="stat-value positive">
                +{currentMood.details.maxChange}%
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📉</div>
            <div className="stat-content">
              <div className="stat-label">Min Change</div>
              <div className="stat-value negative">
                {currentMood.details.minChange}%
              </div>
            </div>
          </div>
        </div>

        {/* Mood History Chart */}
        {moodHistory.length > 0 && (
          <div className="mood-history-card">
            <h3>Mood Trend (Last 20 Updates)</h3>
            <div className="history-chart">
              {moodHistory.map((mood, index) => (
                <div
                  key={index}
                  className="history-bar"
                  style={{
                    height: `${mood.score}%`,
                    backgroundColor: mood.sentiment === 'bullish' ? '#10b981' : 
                                   mood.sentiment === 'bearish' ? '#ef4444' : '#6b7280'
                  }}
                  title={`Score: ${mood.score} - ${mood.label}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketMoodPage;

