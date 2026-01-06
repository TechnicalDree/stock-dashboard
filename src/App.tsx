import { useState, useEffect } from 'react';
import { StockData } from './types';
import { fetchStockQuote } from './services/stockService';
import { StockTable } from './components/StockTable';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorAlert } from './components/ErrorAlert';
import { SearchBar } from './components/SearchBar';
import { StockChartModal } from './components/StockChartModal';

const DEFAULT_STOCKS = ['AAPL', 'GOOGL', 'MSFT'];

function App() {
  const [stocks, setStocks] = useState<StockData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchedSymbols, setSearchedSymbols] = useState<Set<string>>(
    new Set(DEFAULT_STOCKS)
  );
  const [selectedStock, setSelectedStock] = useState<StockData | null>(null);

  const loadStocks = async (symbols: string[]) => {
    setLoading(true);
    setError(null);
    setStocks([]); // Clear existing stocks

    const successfulStocks: StockData[] = [];
    const failedSymbols: string[] = [];

    // Load stocks sequentially to show progress and respect rate limits
    for (const symbol of symbols) {
      try {
        const stockData = await fetchStockQuote(symbol);
        successfulStocks.push(stockData);
        setStocks([...successfulStocks]); // Update UI after each successful fetch
      } catch (err) {
        console.error(`Failed to fetch ${symbol}:`, err);
        failedSymbols.push(symbol);
        setError(
          `Failed to load: ${failedSymbols.join(', ')}. ${
            err instanceof Error ? err.message : 'Unknown error'
          }`
        );
      }
    }

    setLoading(false);

    if (failedSymbols.length > 0 && successfulStocks.length === 0) {
      setError(
        `Failed to load all stocks: ${failedSymbols.join(', ')}. Please check your API key and rate limits.`
      );
    } else if (failedSymbols.length > 0) {
      setError(
        `Some stocks failed to load: ${failedSymbols.join(', ')}`
      );
    }
  };

  useEffect(() => {
    loadStocks(DEFAULT_STOCKS);
  }, []);

  const handleAddStock = async (symbol: string) => {
    if (searchedSymbols.has(symbol)) {
      setError(`${symbol} is already in the list`);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const stockData = await fetchStockQuote(symbol);
      setStocks((prev) => [...prev, stockData]);
      setSearchedSymbols((prev) => new Set([...prev, symbol]));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : `Failed to fetch data for ${symbol}`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    loadStocks(Array.from(searchedSymbols));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Stock Price Dashboard
          </h1>
        </header>

        <div className="mb-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-md">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                <strong>Live Data:</strong> Stocks load sequentially (~12 seconds each) to respect Alpha Vantage's 5 requests/min limit. Please be patient while data loads.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <SearchBar onSearch={handleAddStock} disabled={loading} />
        </div>

        {error && (
          <div className="mb-6">
            <ErrorAlert message={error} onRetry={handleRetry} />
          </div>
        )}

        <div className="bg-white rounded-lg shadow-xl p-6">
          <div className="mb-4 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-700">
              Stock Quotes
            </h2>
            <button
              onClick={handleRetry}
              disabled={loading}
              className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Loading...' : 'Refresh All'}
            </button>
          </div>

          {loading && stocks.length === 0 ? (
            <LoadingSpinner />
          ) : stocks.length > 0 ? (
            <StockTable stocks={stocks} onStockClick={setSelectedStock} />
          ) : (
            <div className="text-center py-8 text-gray-500">
              No stock data loaded. Click "Refresh All" to try again.
            </div>
          )}
        </div>

        {selectedStock && (
          <StockChartModal
            stock={selectedStock}
            onClose={() => setSelectedStock(null)}
          />
        )}

        <footer className="mt-8 text-center text-gray-600 text-sm">
          <p>
            Data provided by{' '}
            <a
              href="https://www.alphavantage.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Alpha Vantage
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
