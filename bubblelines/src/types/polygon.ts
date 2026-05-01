// Polygon.io API Response Types

export interface TickerResult {
  ticker: string;
  name: string;
  market: string;
  locale: string;
  primary_exchange: string;
  type: string;
  active: boolean;
  currency_name?: string;
  cik?: string;
  composite_figi?: string;
  share_class_figi?: string;
  last_updated_utc?: string;
}

export interface TickersResponse {
  status: string;
  results: TickerResult[];
  count: number;
  next_url?: string;
}

export interface AggregateBar {
  o: number;  // Open price
  h: number;  // High price
  l: number;  // Low price
  c: number;  // Close price
  v: number;  // Volume
  vw?: number; // Volume weighted average price
  t: number;  // Timestamp
  n?: number;  // Number of transactions
}

export interface AggregatesResponse {
  ticker: string;
  status: string;
  queryCount: number;
  resultsCount: number;
  adjusted: boolean;
  results: AggregateBar[];
  next_url?: string;
}

export interface WebSocketMessage {
  ev: string;  // Event type
  sym?: string; // Symbol
  x?: number;   // Exchange
  p?: number;   // Price
  s?: number;   // Size
  c?: number[]; // Conditions
  t?: number;   // Timestamp
  q?: number;   // Sequence number
  message?: string; // Status message
}

export interface ChartDataPoint {
  name: string;
  value: [number, number, number]; // [x, y, size]
}

export interface BubbleData {
  date: string[];
  lineData: number[];
  bubbleData: ChartDataPoint[];
}

// Component Props Types
export interface OptionsDataProps {
  optionTicker?: string;
  fromDate?: string;
  toDate?: string;
}

export interface OptionsWebSocketDataProps {
  wsUrl?: string;
}

export interface ErrorBoundaryProps {
  children: React.ReactNode;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

// Made with Bob
