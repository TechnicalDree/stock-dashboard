import { useState } from 'react';
import { StockData } from '../types';

interface StockTableProps {
  stocks: StockData[];
  onStockClick: (stock: StockData) => void;
}

type SortField = 'symbol' | 'price' | 'change' | 'changePercent';
type SortDirection = 'asc' | 'desc';

export const StockTable = ({ stocks, onStockClick }: StockTableProps) => {
  const [sortField, setSortField] = useState<SortField>('symbol');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedStocks = [...stocks].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDirection === 'asc'
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    }

    return 0;
  });

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <span className="text-gray-400">↕</span>;
    }
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  const formatPercent = (percent: number) => {
    return `${percent >= 0 ? '+' : ''}${percent.toFixed(2)}%`;
  };

  const getChangeColor = (value: number) => {
    if (value > 0) return 'text-green-600';
    if (value < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="overflow-x-auto shadow-md rounded-lg">
      <table className="min-w-full bg-white">
        <thead className="bg-gray-100 border-b-2 border-gray-200">
          <tr>
            <th
              className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
              onClick={() => handleSort('symbol')}
            >
              <div className="flex items-center gap-2">
                Symbol
                <span className="text-sm">{getSortIcon('symbol')}</span>
              </div>
            </th>
            <th
              className="px-6 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
              onClick={() => handleSort('price')}
            >
              <div className="flex items-center justify-end gap-2">
                Price
                <span className="text-sm">{getSortIcon('price')}</span>
              </div>
            </th>
            <th
              className="px-6 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
              onClick={() => handleSort('change')}
            >
              <div className="flex items-center justify-end gap-2">
                Change
                <span className="text-sm">{getSortIcon('change')}</span>
              </div>
            </th>
            <th
              className="px-6 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-200 transition-colors"
              onClick={() => handleSort('changePercent')}
            >
              <div className="flex items-center justify-end gap-2">
                % Change
                <span className="text-sm">{getSortIcon('changePercent')}</span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {sortedStocks.map((stock) => (
            <tr
              key={stock.symbol}
              className="hover:bg-blue-50 transition-colors cursor-pointer"
              onClick={() => onStockClick(stock)}
              title={`Click to view ${stock.symbol} chart`}
            >
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  {stock.symbol}
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right">
                <div className="text-sm font-medium text-gray-900">
                  {formatPrice(stock.price)}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right">
                <div className={`text-sm font-medium ${getChangeColor(stock.change)}`}>
                  {stock.change >= 0 ? '+' : ''}
                  {formatPrice(stock.change)}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right">
                <div className={`text-sm font-semibold ${getChangeColor(stock.changePercent)}`}>
                  {formatPercent(stock.changePercent)}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {sortedStocks.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No stock data available
        </div>
      )}
    </div>
  );
};
