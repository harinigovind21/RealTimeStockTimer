// Mock stock data with real-time simulation
const initialStocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 175.50, change: 2.30, changePercent: 1.33, volume: 45234567, todayHigh: 178.20, todayLow: 173.10 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.80, change: -1.20, changePercent: -0.83, volume: 23456789, todayHigh: 145.50, todayLow: 141.20 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.90, change: 5.40, changePercent: 1.45, volume: 34567890, todayHigh: 382.10, todayLow: 373.50 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 145.20, change: 3.10, changePercent: 2.18, volume: 56789012, todayHigh: 147.80, todayLow: 142.10 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.50, change: -4.20, changePercent: -1.66, volume: 78901234, todayHigh: 252.30, todayLow: 245.80 },
  { symbol: 'META', name: 'Meta Platforms Inc.', price: 312.40, change: 7.80, changePercent: 2.56, volume: 45678901, todayHigh: 315.20, todayLow: 304.60 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 485.30, change: 12.50, changePercent: 2.64, volume: 67890123, todayHigh: 490.50, todayLow: 472.80 },
  { symbol: 'JPM', name: 'JPMorgan Chase', price: 156.70, change: -0.90, changePercent: -0.57, volume: 34567890, todayHigh: 158.40, todayLow: 155.20 },
  { symbol: 'V', name: 'Visa Inc.', price: 245.60, change: 2.10, changePercent: 0.86, volume: 23456789, todayHigh: 247.30, todayLow: 243.50 },
  { symbol: 'JNJ', name: 'Johnson & Johnson', price: 162.30, change: -1.40, changePercent: -0.85, volume: 12345678, todayHigh: 164.10, todayLow: 161.20 },
  { symbol: 'WMT', name: 'Walmart Inc.', price: 165.80, change: 1.20, changePercent: 0.73, volume: 23456789, todayHigh: 167.20, todayLow: 164.50 },
  { symbol: 'PG', name: 'Procter & Gamble', price: 152.40, change: -0.60, changePercent: -0.39, volume: 12345678, todayHigh: 153.80, todayLow: 151.20 },
];

// Simulate real-time price updates
export const generateStockUpdate = (stock) => {
  // Random price change between -2% and +2%
  const changePercent = (Math.random() - 0.5) * 4;
  const priceChange = stock.price * (changePercent / 100);
  const newPrice = Math.max(0.01, stock.price + priceChange);
  const newChange = stock.change + priceChange;
  const newChangePercent = ((newPrice - (stock.price - stock.change)) / (stock.price - stock.change)) * 100;
  
  // Update today's high and low
  const newTodayHigh = Math.max(stock.todayHigh || stock.price, newPrice);
  const newTodayLow = Math.min(stock.todayLow || stock.price, newPrice);
  
  // Random volume update
  const volumeChange = Math.floor(Math.random() * 1000000);
  const newVolume = stock.volume + volumeChange;

  return {
    ...stock,
    price: Number(newPrice.toFixed(2)),
    change: Number(newChange.toFixed(2)),
    changePercent: Number(newChangePercent.toFixed(2)),
    volume: newVolume,
    todayHigh: Number(newTodayHigh.toFixed(2)),
    todayLow: Number(newTodayLow.toFixed(2)),
    lastUpdate: new Date(),
  };
};

export const getInitialStocks = () => {
  return initialStocks.map(stock => ({
    ...stock,
    lastUpdate: new Date(),
  }));
};

