# Bubblelines - Polygon Options & Stocks Dashboard

A React-based dashboard for visualizing stock and options data from Polygon.io API with interactive charts using ECharts.

## Features

- 📊 Interactive bubble charts for options visualization
- 🔍 Real-time ticker search
- 📈 Options data aggregation and display
- 🔌 WebSocket support for live data streaming
- 🎨 Beautiful gradient visualizations
- 🛡️ Error boundary for graceful error handling

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Polygon.io API key ([Get one here](https://polygon.io/dashboard/api-keys))
- Python 3.8+ (for backend scripts)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bubblelines
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Polygon.io API key:
   ```env
   VITE_POLYGON_API_KEY=your_polygon_api_key_here
   ```

4. **Install Python dependencies (optional, for backend scripts)**
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   pip install polygon-api-client boto3 pandas
   ```

## Running the Application

### Development Mode

Start the Vite development server:
```bash
npm run dev
```

The application will be available at `http://127.0.0.1:5173`

### Production Build

Build the application for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Linting

Run ESLint to check code quality:
```bash
npm run lint
```

### Storybook

Run Storybook for component development:
```bash
npm run storybook
```

## Backend Services

### WebSocket Server (Node.js)

The WebSocket server connects to Polygon.io and streams real-time market data:

```bash
cd backend
node server.js
```

**Environment variables required:**
- `POLYGON_API_KEY`: Your Polygon.io API key
- `WS_URL` (optional): WebSocket URL (defaults to delayed feed)

### Python Scripts

#### Get Options Data
Stream real-time options data:
```bash
cd backend
python get_options.py
```

#### Historical Stock Data
Download historical stock data from Polygon's flat files:
```bash
cd backend
python histor_stocks.py
```

**Environment variables required:**
- `AWS_ACCESS_KEY_ID`: Your AWS access key for Polygon flat files
- `AWS_SECRET_ACCESS_KEY`: Your AWS secret key

## Project Structure

```
bubblelines/
├── src/
│   ├── api/
│   │   └── axiosConfig.js       # Axios instance with interceptors
│   ├── components/
│   │   └── ErrorBoundary.jsx    # Error boundary component
│   ├── App.jsx                  # Main application component
│   ├── BubbleAreaChart.jsx      # Bubble area chart component
│   ├── OptionsChart.jsx         # Options bubble chart
│   ├── OptionsData.jsx          # Options data fetcher
│   ├── OptionsWebSocketData.jsx # WebSocket data component
│   ├── TickersSearch.jsx        # Ticker search component
│   └── main.jsx                 # Application entry point
├── backend/
│   ├── server.js                # Node.js WebSocket server
│   ├── get_options.py           # Python options data script
│   └── histor_stocks.py         # Python historical data script
├── .env                         # Environment variables (not in git)
├── .env.example                 # Example environment variables
├── .gitignore                   # Git ignore rules
├── package.json                 # Node.js dependencies
└── vite.config.js               # Vite configuration
```

## Components

### OptionsChart
Displays options data as interactive bubble charts with PUT/CALL visualization.

### TickersSearch
Real-time ticker search with debouncing. Search for stocks and view details.

### OptionsData
Fetches and displays historical options data for a specific ticker and date range.

**Props:**
- `optionTicker` (string): Option ticker symbol
- `fromDate` (string): Start date (YYYY-MM-DD)
- `toDate` (string): End date (YYYY-MM-DD)

### OptionsWebSocketData
Connects to Polygon WebSocket for real-time options data streaming.

**Props:**
- `wsUrl` (string): WebSocket URL (defaults to delayed feed)

### BubbleAreaChart
Displays a combination of line chart with area fill and bubble overlays.

## Configuration

### Vite Configuration
The application uses Vite with React SWC plugin for fast development. Configuration is in `vite.config.js`.

### ESLint Configuration
ESLint is configured with React-specific rules. See `eslint.config.js` for details.

## API Integration

This application integrates with Polygon.io API:

- **REST API**: For historical data and ticker search
- **WebSocket API**: For real-time streaming data

All API requests automatically include your API key from environment variables.

## Security Notes

⚠️ **IMPORTANT**: Never commit your `.env` file or expose your API keys in code.

- API keys are loaded from environment variables
- The `.env` file is excluded from git via `.gitignore`
- Use `.env.example` as a template for required variables

## Troubleshooting

### API Key Issues
If you see "API key not set" errors:
1. Ensure `.env` file exists in the `bubblelines` directory
2. Verify the key is prefixed with `VITE_` (e.g., `VITE_POLYGON_API_KEY`)
3. Restart the development server after changing `.env`

### WebSocket Connection Issues
If WebSocket connections fail:
1. Check your API key is valid
2. Verify you're using the correct WebSocket URL
3. Check browser console for detailed error messages

### Build Issues
If the build fails:
1. Clear node_modules: `rm -rf node_modules && npm install`
2. Clear Vite cache: `rm -rf node_modules/.vite`
3. Ensure all dependencies are installed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting: `npm run lint`
5. Submit a pull request

## License

[Add your license here]

## Support

For issues and questions:
- Check the [Polygon.io documentation](https://polygon.io/docs)
- Open an issue on GitHub
- Contact support

## Acknowledgments

- [Polygon.io](https://polygon.io) for market data API
- [ECharts](https://echarts.apache.org/) for visualization library
- [Vite](https://vitejs.dev/) for build tooling
- [React](https://react.dev/) for UI framework
