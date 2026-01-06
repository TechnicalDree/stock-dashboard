export interface StockData {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume?: number;
  lastUpdated?: string;
}

export interface StockQuote {
  '01. symbol': string;
  '05. price': string;
  '09. change': string;
  '10. change percent': string;
}

export interface GlobalQuoteResponse {
  'Global Quote': StockQuote;
}
