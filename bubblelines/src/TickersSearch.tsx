import { useState, useEffect, useCallback } from 'react';
import axiosInstance from './api/axiosConfig';
import { TickersResponse, TickerResult } from './types/polygon';

// Simple debounce helper
function useDebounce(value: string, delay: number): string {
  const [debounced, setDebounced] = useState<string>(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export default function TickersSearch(): JSX.Element {
  const [query, setQuery] = useState<string>('');
  const debouncedQuery = useDebounce(query, 400);
  const [tickers, setTickers] = useState<TickerResult[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTickers = useCallback(async (searchTerm: string): Promise<void> => {
    if (!searchTerm) {
      setTickers([]);
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const resp = await axiosInstance.get<TickersResponse>('/v3/reference/tickers', {
        params: {
          market: 'stocks',
          search: searchTerm,
          active: true,
          order: 'asc',
          limit: 50,
          sort: 'ticker',
        }
      });
      setTickers(resp.data.results || []);
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'An error occurred';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  // Whenever the debounced query changes, fetch new tickers
  useEffect(() => {
    fetchTickers(debouncedQuery.trim());
  }, [debouncedQuery, fetchTickers]);

  return (
    <div style={{ maxWidth: 400, margin: '1rem auto' }}>
      <label htmlFor="ticker-search">Search Tickers:</label>
      <input
        id="ticker-search"
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search: e.g. AAPL"
        style={{ width: '100%', padding: '0.5rem', margin: '0.5rem 0' }}
      />

      {loading && <p>Loading…</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {!loading && !error && tickers.length === 0 && debouncedQuery && (
        <p>No results for &ldquo;{debouncedQuery}&rdquo;</p>
      )}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tickers.map(t => (
          <li key={t.ticker} style={{ padding: '0.25rem 0', borderBottom: '1px solid #eee' }}>
            <strong>{t.ticker}</strong> — {t.name}
            <span style={{ float: 'right', color: '#666' }}>{t.primary_exchange}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Made with Bob
