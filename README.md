# Stock Price Dashboard

A modern, responsive stock price dashboard built with React, TypeScript, and Tailwind CSS. Features real-time stock data from Alpha Vantage API with an intuitive table interface.

## Features

### Core Features
- **Responsive Stock Table**: Displays stock symbol, price, change, and % change
- **Real-time Data**: Fetches live stock quotes from Alpha Vantage API
- **Tailwind CSS Styling**: Modern, clean, and fully responsive design

### Enhanced Features
- **Interactive Charts**: Click any stock to view a 30-day price chart with Chart.js
- **Loading States**: Visual spinner during data fetching
- **Error Handling**: Clear error messages with retry functionality
- **Stock Search**: Add any stock symbol dynamically
- **Sortable Columns**: Click column headers to sort by symbol, price, change, or % change
- **Color-coded Changes**: Green for gains, red for losses
- **Refresh Functionality**: Update all stock data with one click
- **Rate Limit Handling**: Graceful handling of API limitations
- **Modal Interface**: Beautiful popup chart with historical data visualization

## Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Charts**: Chart.js + react-chartjs-2
- **Build Tool**: Vite
- **API**: Alpha Vantage (free tier)
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Configure your Alpha Vantage API key (REQUIRED):
   - Get a free API key at [Alpha Vantage](https://www.alphavantage.co/support/#api-key)
   - Create a `.env` file in the root directory:
   ```bash
   VITE_ALPHA_VANTAGE_API_KEY=your_api_key_here
   ```
   - The app will not work without a valid API key

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

Or deploy via the [Vercel Dashboard](https://vercel.com):
1. Push your code to GitHub
2. Import repository in Vercel
3. Add environment variable `VITE_ALPHA_VANTAGE_API_KEY` (optional)
4. Deploy

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder via [Netlify](https://www.netlify.com/)

Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install -D gh-pages
```

2. Add to `package.json`:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

3. Deploy:
```bash
npm run deploy
```

## Project Structure

```
stock_dashboard/
├── src/
│   ├── components/
│   │   ├── StockTable.tsx       # Main table component with sorting
│   │   ├── SearchBar.tsx        # Stock symbol search input
│   │   ├── LoadingSpinner.tsx   # Loading state component
│   │   └── ErrorAlert.tsx       # Error display component
│   ├── services/
│   │   └── stockService.ts      # Alpha Vantage API integration
│   ├── types.ts                 # TypeScript type definitions
│   ├── App.tsx                  # Main application component
│   ├── main.tsx                 # Application entry point
│   └── index.css                # Tailwind CSS imports
├── public/                      # Static assets
├── index.html                   # HTML template
├── tailwind.config.js           # Tailwind configuration
├── vite.config.ts               # Vite configuration
├── vercel.json                  # Vercel deployment config
└── package.json                 # Dependencies and scripts
```

## Usage

### Features

1. **View Price Charts**: Click any stock row to open an interactive 30-day price chart with historical data

2. **Add New Stocks**: Use the search bar to add any stock symbol

3. **Sort Data**: Click any column header to sort by symbol, price, change, or % change

4. **Refresh Data**: Click "Refresh All" to update all stock prices (be patient, throttled to respect rate limits)

5. **Color Coding**: Green for gains, red for losses

6. **Keyboard Shortcuts**: Press ESC to close the chart modal

### Default Stocks

The dashboard loads 3 popular stocks by default (to respect API rate limits):
- AAPL (Apple)
- GOOGL (Google)
- MSFT (Microsoft)

You can add more stocks using the search bar once the initial stocks have loaded.

## API Rate Limits

The free Alpha Vantage API tier has strict limits:
- **5 requests per minute** (most restrictive)
- 500 requests per day
- No cost for the free tier

### How Rate Limiting Works

To respect these limits, the app:
1. **Throttles requests** to ~12.5 seconds apart (allows 4-5 requests/min safely)
2. **Shows progress** - each stock loads sequentially when refreshing
3. **Clear error messages** - shows specific errors for invalid symbols or rate limit issues
4. **Info banner** - explains the throttling delay

### Best Practices

- Be patient when refreshing multiple stocks (each takes ~12 seconds)
- Limit your watchlist to 5-10 stocks to avoid long wait times
- Avoid clicking "Refresh All" repeatedly
- Add stocks gradually instead of all at once

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Acknowledgments

- Stock data provided by [Alpha Vantage](https://www.alphavantage.co/)
- Built with [Vite](https://vitejs.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
