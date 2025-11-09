import React, { useState, useEffect } from 'react';
import { getInitialStocks, generateStockUpdate } from '../services/stockData';
import './HighLowChartsPage.css';

const HighLowChartsPage = () => {
  const [stocks, setStocks] = useState(getInitialStocks());
  const [isPaused, setIsPaused] = useState(false);

  // Update stock prices in real-time
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setStocks(prevStocks => {
        return prevStocks.map(stock => generateStockUpdate(stock));
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isPaused]);

  // Get top 5 stocks with highest todayHigh
  const top5High = [...stocks]
    .sort((a, b) => (b.todayHigh || b.price) - (a.todayHigh || a.price))
    .slice(0, 5);

  // Get top 5 stocks with lowest todayLow
  const top5Low = [...stocks]
    .sort((a, b) => (a.todayLow || a.price) - (b.todayLow || b.price))
    .slice(0, 5);

  // Calculate max and min values for scaling
  const highValues = top5High.map(s => s.todayHigh || s.price);
  const maxHigh = Math.max(...highValues);
  const minHigh = Math.min(...highValues);
  // Add padding to range to ensure visible variation (5% padding)
  const highRange = maxHigh - minHigh;
  const highPadding = highRange * 0.05 || maxHigh * 0.01;
  const highAdjustedMin = minHigh - highPadding;
  const highAdjustedMax = maxHigh + highPadding;
  const highAdjustedRange = highAdjustedMax - highAdjustedMin || 1;
  
  const lowValues = top5Low.map(s => s.todayLow || s.price);
  const maxLow = Math.max(...lowValues);
  const minLow = Math.min(...lowValues);
  // Add padding to range to ensure visible variation (5% padding)
  const lowRange = maxLow - minLow;
  const lowPadding = lowRange * 0.05 || maxLow * 0.01;
  const lowAdjustedMin = minLow - lowPadding;
  const lowAdjustedMax = maxLow + lowPadding;
  const lowAdjustedRange = lowAdjustedMax - lowAdjustedMin || 1;

  // Sort all stocks by symbol for table display
  const sortedStocks = [...stocks].sort((a, b) => a.symbol.localeCompare(b.symbol));

  return (
    <div className="high-low-charts-page">
      <div className="charts-page-header">
        <h1 className="charts-page-title">Today's High & Low Prices</h1>
        <button
          className={`pause-btn ${isPaused ? 'paused' : ''}`}
          onClick={() => setIsPaused(!isPaused)}
        >
          {isPaused ? '▶️ Resume' : '⏸️ Pause'}
        </button>
      </div>

      <div className="charts-container">
        {/* Today's High Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <div className="header-icon high-icon">📈</div>
            <div>
              <h2 className="chart-title">Top 5 Highest Prices</h2>
              <span className="chart-subtitle">Highest prices reached today</span>
            </div>
          </div>
          <div className="visualization-content">
            {top5High.map((stock, index) => {
              const value = stock.todayHigh || stock.price;
              const maxValue = Math.max(...top5High.map(s => s.todayHigh || s.price));
              const minValue = Math.min(...top5High.map(s => s.todayHigh || s.price));
              const range = maxValue - minValue || 1;
              const percentage = ((value - minValue) / range) * 100;
              const widthPercentages = [100, 85, 70, 55, 40];
              const width = widthPercentages[index] || 40;
              const isAtHigh = Math.abs(stock.price - value) < 0.1;
              const rankIcons = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];
              
              return (
                <div key={stock.symbol} className="stock-visual-item">
                  <div className="stock-rank-badge">{rankIcons[index]}</div>
                  <div className="stock-info-section">
                    <div className="stock-header-row">
                      <span className="stock-symbol-large">{stock.symbol}</span>
                      <span className="stock-name-text">{stock.name}</span>
                    </div>
                    <div className="progress-bar-container">
                      <div 
                        className={`progress-bar high-progress ${isAtHigh ? 'at-high' : ''}`}
                        style={{ width: `${width}%` }}
                      >
                        <span className="progress-value">${value.toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="stock-details-row">
                      <span className="current-price">Current: ${stock.price.toFixed(2)}</span>
                      <span className="high-price">High: ${value.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Today's Low Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <div className="header-icon low-icon">📉</div>
            <div>
              <h2 className="chart-title">Top 5 Lowest Prices</h2>
              <span className="chart-subtitle">Lowest prices reached today</span>
            </div>
          </div>
          <div className="visualization-content">
            {top5Low.map((stock, index) => {
              const value = stock.todayLow || stock.price;
              const maxValue = Math.max(...top5Low.map(s => s.todayLow || s.price));
              const minValue = Math.min(...top5Low.map(s => s.todayLow || s.price));
              const range = maxValue - minValue || 1;
              const percentage = ((value - minValue) / range) * 100;
              const widthPercentages = [100, 85, 70, 55, 40];
              const width = widthPercentages[index] || 40;
              const isAtLow = Math.abs(stock.price - value) < 0.1;
              const rankIcons = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];
              
              return (
                <div key={stock.symbol} className="stock-visual-item">
                  <div className="stock-rank-badge">{rankIcons[index]}</div>
                  <div className="stock-info-section">
                    <div className="stock-header-row">
                      <span className="stock-symbol-large">{stock.symbol}</span>
                      <span className="stock-name-text">{stock.name}</span>
                    </div>
                    <div className="progress-bar-container">
                      <div 
                        className={`progress-bar low-progress ${isAtLow ? 'at-low' : ''}`}
                        style={{ width: `${width}%` }}
                      >
                        <span className="progress-value">${value.toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="stock-details-row">
                      <span className="current-price">Current: ${stock.price.toFixed(2)}</span>
                      <span className="low-price">Low: ${value.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Summary Table */}
      <div className="summary-table-card">
        <h2 className="summary-title">Price Summary</h2>
        <div className="table-container">
          <table className="summary-table">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Current</th>
                <th>Today's High</th>
                <th>Today's Low</th>
                <th>Range</th>
                <th>% from High</th>
                <th>% from Low</th>
              </tr>
            </thead>
            <tbody>
              {sortedStocks.map(stock => {
                const high = stock.todayHigh || stock.price;
                const low = stock.todayLow || stock.price;
                const range = high - low;
                const fromHigh = ((stock.price - high) / high) * 100;
                const fromLow = ((stock.price - low) / low) * 100;
                
                return (
                  <tr key={stock.symbol}>
                    <td className="symbol-cell">{stock.symbol}</td>
                    <td className="price-cell">${stock.price.toFixed(2)}</td>
                    <td className="high-cell">${high.toFixed(2)}</td>
                    <td className="low-cell">${low.toFixed(2)}</td>
                    <td className="range-cell">${range.toFixed(2)}</td>
                    <td className={`percent-cell ${fromHigh >= 0 ? 'positive' : 'negative'}`}>
                      {fromHigh >= 0 ? '+' : ''}{fromHigh.toFixed(2)}%
                    </td>
                    <td className={`percent-cell ${fromLow >= 0 ? 'positive' : 'negative'}`}>
                      {fromLow >= 0 ? '+' : ''}{fromLow.toFixed(2)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HighLowChartsPage;

