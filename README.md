# Cook County Property Tax Analyzer

A web application for analyzing Cook County property taxes with automatic tax rate lookup and income approach calculations.

## Features

- **Automatic Tax Rate Lookup**: Fetches 2024 tax rates based on property neighborhood code
- **Current Assessment Analysis**: Retrieves property assessment data from Cook County
- **Income Approach Analysis**: Calculates property assessments using the income approach
- **Purchase Price Analysis**: Evaluates tax implications of purchase prices
- **Professional Narratives**: Generates formatted analysis reports

## Technology Stack

- **Backend**: Node.js + Express
- **Frontend**: React (via CDN with Babel)
- **Styling**: Tailwind CSS
- **APIs**: Cook County Open Data Portal

## Local Development

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## Deployment to Railway

### Method 1: GitHub Integration (Recommended)

1. Push your code to a GitHub repository

2. Go to [Railway.app](https://railway.app) and sign in

3. Click "New Project" → "Deploy from GitHub repo"

4. Select your repository

5. Railway will automatically detect the Node.js app and deploy it

6. Your app will be live at: `https://[your-project-name].up.railway.app`

### Method 2: Railway CLI

1. Install Railway CLI:
```bash
npm install -g @railway/cli
```

2. Login to Railway:
```bash
railway login
```

3. Initialize and deploy:
```bash
railway init
railway up
```

### Environment Variables (Optional)

No environment variables are required for basic operation. The app uses:
- `PORT`: Automatically set by Railway (default: 3000)
- `NODE_ENV`: Set to 'production' in Railway

## Project Structure

```
.
├── server.js                          # Express backend with API proxies
├── package.json                       # Node.js dependencies
├── railway.json                       # Railway configuration
├── index.html                         # Main HTML file
├── cook_county_tax_analyzer.jsx       # React component
├── README.md                          # This file
├── DEPLOYMENT.md                      # Deployment guide
└── PROJECT_SUMMARY.md                 # Project overview
```

## API Endpoints

### GET /api/assessed-values?pin={PIN}
Proxies requests to Cook County assessed values API
- **Parameters**: `pin` - Property PIN number
- **Returns**: Property assessment data

### GET /api/commercial-valuation?pin={PIN}
Proxies requests to Cook County commercial valuation API
- **Parameters**: `pin` - Property PIN number
- **Returns**: Commercial property valuation data

### GET /api/health
Health check endpoint
- **Returns**: `{ status: 'ok', timestamp: '...' }`

## Usage

1. Enter one or more property PINs (comma-separated for multiple)
2. Select analysis type(s):
   - **Analyze Current Taxes**: Fetches actual assessment and tax data
   - **Perform Income Approach Analysis**: Calculate assessment based on income
3. Fill in required fields for income approach (if selected)
4. Click "Analyze Property"
5. View generated narratives and download/copy results

## Data Sources

- **Tax Rates**: 2024 Cook County tax rates by neighborhood code
- **Equalization Factor**: 3.0355 (fixed for all properties)
- **Assessment Data**: Cook County Assessor Open Data Portal
- **Commercial Valuations**: Cook County commercial valuation database

## Notes

- Tax rates are automatically populated from the 2024 Cook County Tax Rate database
- The equalization factor is fixed at 3.0355 for all calculations
- CORS issues are handled by the Express backend proxy
- Commercial valuation data may not be available for all properties

## Troubleshooting

### "No data found for PIN"
- Verify the PIN is correct and formatted properly (14 digits)
- Ensure the property exists in Cook County

### "Tax rate not found"
- The property's neighborhood code may not be in the 2024 tax rate database
- This is rare but can happen for newly created tax codes

### Deployment Issues
- Ensure Node.js version is 18 or higher
- Check Railway logs: `railway logs`
- Verify all files are committed to git

## License

MIT
