import React, { useEffect, useState } from 'react';
import './StockCard.css';

const StockCard = ({ stock, isUpdating }) => {
  const [flashClass, setFlashClass] = useState('');
  const isPositive = stock.change >= 0;

  useEffect(() => {
    if (isUpdating) {
      setFlashClass(isPositive ? 'flash-up' : 'flash-down');
      const timer = setTimeout(() => setFlashClass(''), 500);
      return () => clearTimeout(timer);
    }
  }, [stock.price, isUpdating, isPositive]);

  const formatVolume = (volume) => {
    if (volume >= 1000000) {
      return `${(volume / 1000000).toFixed(2)}M`;
    } else if (volume >= 1000) {
      return `${(volume / 1000).toFixed(2)}K`;
    }
    return volume.toString();
  };

  return (
    <div className={`stock-card ${flashClass} ${isPositive ? 'positive' : 'negative'}`}>
      <div className="stock-header">
        <div className="stock-symbol">{stock.symbol}</div>
        <div className={`stock-change ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? '▲' : '▼'} {Math.abs(stock.changePercent).toFixed(2)}%
        </div>
      </div>
      <div className="stock-name">{stock.name}</div>
      <div className="stock-price">${stock.price.toFixed(2)}</div>
      <div className="stock-details">
        <div className={`stock-change-amount ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? '+' : ''}{stock.change.toFixed(2)}
        </div>
        <div className="stock-volume">Vol: {formatVolume(stock.volume)}</div>
      </div>
    </div>
  );
};

export default StockCard;

