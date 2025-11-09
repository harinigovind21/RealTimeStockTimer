import React from 'react';
import './MarketMoodIndex.css';

const MarketMoodIndex = ({ stocks }) => {
  // Calculate market mood based on stocks
  const calculateMood = () => {
    if (!stocks || stocks.length === 0) {
      return { score: 50, label: 'Neutral', sentiment: 'neutral' };
    }

    const totalStocks = stocks.length;
    const gainers = stocks.filter(s => s.change >= 0).length;
    const losers = stocks.filter(s => s.change < 0).length;
    
    // Calculate average change percentage
    const avgChange = stocks.reduce((sum, stock) => sum + stock.changePercent, 0) / totalStocks;
    
    // Calculate score: 0-100 (0 = very bearish, 100 = very bullish)
    // Based on: percentage of gainers (50%) + average change normalized (50%)
    const gainerRatio = (gainers / totalStocks) * 100;
    const changeScore = Math.min(100, Math.max(0, 50 + (avgChange * 10))); // Normalize change to 0-100
    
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

    return { score, label, sentiment };
  };

  const { score, label, sentiment } = calculateMood();

  return (
    <div className={`market-mood-index ${sentiment}`}>
      <div className="mood-header">
        <span className="mood-label">Market Mood</span>
        <span className={`mood-status ${sentiment}`}>{label}</span>
      </div>
      <div className="mood-score-container">
        <div className="mood-score-bar">
          <div 
            className={`mood-score-fill ${sentiment}`}
            style={{ width: `${score}%` }}
          />
        </div>
        <span className="mood-score-value">{score}</span>
      </div>
    </div>
  );
};

export default MarketMoodIndex;

