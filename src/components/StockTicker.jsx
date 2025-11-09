import React, { useState, useEffect, useMemo } from 'react';
import StockCard from './StockCard';
import { getInitialStocks, generateStockUpdate } from '../services/stockData';
import './StockTicker.css';

const StockTicker = () => {
  const [stocks, setStocks] = useState(getInitialStocks());
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // all, gainers, losers
  const [isPaused, setIsPaused] = useState(false);
  const [updatingStocks, setUpdatingStocks] = useState(new Set());

  // Update stock prices in real-time
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setStocks(prevStocks => {
        const updatedStocks = prevStocks.map(stock => {
          const updated = generateStockUpdate(stock);
          setUpdatingStocks(prev => new Set([...prev, stock.symbol]));
          setTimeout(() => {
            setUpdatingStocks(prev => {
              const newSet = new Set(prev);
              newSet.delete(stock.symbol);
              return newSet;
            });
          }, 500);
          return updated;
        });
        return updatedStocks;
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [isPaused]);

  // Filter and search stocks
  const filteredStocks = useMemo(() => {
    let result = stocks;

    // Apply search filter
    if (searchTerm) {
      result = result.filter(
        stock =>
          stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
          stock.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply gainers/losers filter
    if (filter === 'gainers') {
      result = result.filter(stock => stock.change >= 0);
    } else if (filter === 'losers') {
      result = result.filter(stock => stock.change < 0);
    }

    // Sort by change percentage (absolute value)
    return [...result].sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent));
  }, [stocks, searchTerm, filter]);

  const totalGainers = stocks.filter(s => s.change >= 0).length;
  const totalLosers = stocks.filter(s => s.change < 0).length;

  return (
    <div className="stock-ticker-container">
      <div className="ticker-header">
        <div className="header-content">
          <h1 className="ticker-title">
            <span className="title-icon">📈</span>
            Real-Time Stock Ticker
          </h1>
          <div className="market-stats">
            <div className="stat-item gainers">
              <span className="stat-label">Gainers:</span>
              <span className="stat-value">{totalGainers}</span>
            </div>
            <div className="stat-item losers">
              <span className="stat-label">Losers:</span>
              <span className="stat-value">{totalLosers}</span>
            </div>
          </div>
        </div>

        <div className="controls">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search stocks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>

          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`filter-btn ${filter === 'gainers' ? 'active' : ''}`}
              onClick={() => setFilter('gainers')}
            >
              Gainers
            </button>
            <button
              className={`filter-btn ${filter === 'losers' ? 'active' : ''}`}
              onClick={() => setFilter('losers')}
            >
              Losers
            </button>
          </div>

          <button
            className={`pause-btn ${isPaused ? 'paused' : ''}`}
            onClick={() => setIsPaused(!isPaused)}
          >
            {isPaused ? '▶️ Resume' : '⏸️ Pause'}
          </button>
        </div>
      </div>

      <div className="stocks-grid">
        {filteredStocks.length > 0 ? (
          filteredStocks.map((stock) => (
            <StockCard
              key={stock.symbol}
              stock={stock}
              isUpdating={updatingStocks.has(stock.symbol)}
            />
          ))
        ) : (
          <div className="no-results">
            <p>No stocks found matching your criteria</p>
          </div>
        )}
      </div>

      {isPaused && (
        <div className="paused-indicator">
          <div className="paused-badge">⏸️ Updates Paused</div>
        </div>
      )}
    </div>
  );
};

export default StockTicker;

