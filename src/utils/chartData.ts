import { StockData } from '../types';

export interface HistoricalDataPoint {
  date: string;
  price: number;
}

// Generate simulated historical data for the past 30 days
export const generateHistoricalData = (stock: StockData): HistoricalDataPoint[] => {
  const data: HistoricalDataPoint[] = [];
  const today = new Date();
  const currentPrice = stock.price;

  // Calculate a reasonable starting price based on current change
  const dailyVolatility = Math.abs(stock.changePercent) / 100;
  let price = currentPrice;

  // Generate 30 days of historical data
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    // Add some realistic price movement
    const randomChange = (Math.random() - 0.5) * 2 * dailyVolatility * price;
    price = Math.max(price + randomChange, price * 0.5); // Prevent negative prices

    // If it's today, use the actual current price
    if (i === 0) {
      price = currentPrice;
    }

    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: parseFloat(price.toFixed(2)),
    });
  }

  return data;
};
