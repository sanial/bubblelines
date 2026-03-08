// src/components/TickersData.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TickersData = () => {
  const [tickers, setTickers] = useState([]);
  const [nextUrl, setNextUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch a page of tickers (initial or next)
  const fetchTickers = async (url = '/v3/reference/tickers') => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        active: true,
        limit: 100,
        order: 'asc',
        sort: 'ticker',
        apiKey: process.env.REACT_APP_POLYGON_API_KEY
      };
      const response = await axios.get(url, { params });
      setTickers(prev => [...prev, ...response.data.results]);
      setNextUrl(response.data.next_url);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchTickers();
  }, []);

  return (
    <div>
      <h2>Tickers List</h2>

      {loading && <p>Loading tickers…</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      <ul>
        {tickers.map(t => (
          <li key={t.ticker}>
            <strong>{t.ticker}</strong> — {t.name} ({t.market})
          </li>
        ))}
      </ul>

      {nextUrl && !loading && (
        <button onClick={() => fetchTickers(nextUrl)}>
          Load More
        </button>
      )}
    </div>
  );
};

export default TickersData;
