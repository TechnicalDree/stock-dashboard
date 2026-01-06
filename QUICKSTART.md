# Quick Start Guide

## Run Locally (3 steps)

1. Install dependencies:
```bash
npm install
```

2. Configure API key (REQUIRED):
Create a `.env` file with your Alpha Vantage API key:
```bash
VITE_ALPHA_VANTAGE_API_KEY=your_key_here
```
Get a free key: https://www.alphavantage.co/support/#api-key

3. Start development server:
```bash
npm run dev
```

4. Open http://localhost:5173

## Deploy to Vercel

1. Push to GitHub
2. Import in Vercel
3. Add environment variable: `VITE_ALPHA_VANTAGE_API_KEY`
4. Deploy

Or use CLI:
```bash
npx vercel
```

That's it!
