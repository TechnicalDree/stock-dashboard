import { StockData, GlobalQuoteResponse } from '../types';

const API_KEY = import.meta.env.VITE_ALPHA_VANTAGE_API_KEY;
const BASE_URL = 'https://www.alphavantage.co/query';

// Check if API key is configured
if (!API_KEY) {
  throw new Error('VITE_ALPHA_VANTAGE_API_KEY is not configured. Please add it to your .env file.');
}

// Alpha Vantage free tier limit: 5 requests per minute, 500 per day
const RATE_LIMIT_DELAY = 12500; // 12.5 seconds between requests (safe margin)

// Simple queue to throttle API requests
let requestQueue: Promise<void> = Promise.resolve();

const throttleRequest = async () => {
  await requestQueue;
  requestQueue = new Promise(resolve => setTimeout(resolve, RATE_LIMIT_DELAY));
};

export const fetchStockQuote = async (symbol: string): Promise<StockData> => {
  // Throttle requests to respect API rate limits
  await throttleRequest();

  const url = `${BASE_URL}?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: Failed to fetch stock data for ${symbol}`);
  }

  const data: GlobalQuoteResponse = await response.json();

  // Check for API rate limit or error messages
  if ('Note' in data) {
    throw new Error(`API rate limit reached. Please wait before making more requests.`);
  }

  if ('Information' in data) {
    throw new Error(`API returned: ${(data as any).Information}`);
  }

  if ('Error Message' in data) {
    throw new Error(`Invalid symbol: ${symbol}`);
  }

  if (!data['Global Quote'] || !data['Global Quote']['01. symbol']) {
    throw new Error(`No data available for ${symbol}. Symbol may be invalid or delisted.`);
  }

  const quote = data['Global Quote'];

  return {
    symbol: quote['01. symbol'],
    price: parseFloat(quote['05. price']),
    change: parseFloat(quote['09. change']),
    changePercent: parseFloat(quote['10. change percent'].replace('%', '')),
  };
};

export const fetchMultipleStocks = async (symbols: string[]): Promise<StockData[]> => {
  const promises = symbols.map(symbol => fetchStockQuote(symbol));
  return Promise.all(promises);
};

// Fetch historical daily data for charts
export const fetchHistoricalData = async (symbol: string): Promise<{ date: string; price: number }[]> => {
  await throttleRequest();

  const url = `${BASE_URL}?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${API_KEY}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: Failed to fetch historical data for ${symbol}`);
  }

  const data = await response.json();

  // Check for API errors
  if ('Note' in data) {
    throw new Error(`API rate limit reached. Please wait before making more requests.`);
  }

  if ('Information' in data) {
    throw new Error(`API returned: ${data.Information}`);
  }

  if ('Error Message' in data) {
    throw new Error(`Invalid symbol: ${symbol}`);
  }

  if (!data['Time Series (Daily)']) {
    throw new Error(`No historical data available for ${symbol}`);
  }

  const timeSeries = data['Time Series (Daily)'];
  const dates = Object.keys(timeSeries).sort();

  // Get last 30 days
  const last30Days = dates.slice(-30);

  return last30Days.map(date => ({
    date,
    price: parseFloat(timeSeries[date]['4. close'])
  }));
};
