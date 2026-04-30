// src/hooks/useTickers.js
import { useState, useEffect } from 'react';
import axios from 'axios';

export function useTickers(search) {
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!search) {
      setOptions([]);
      return;
    }
    let cancel = false;
    setLoading(true);

    axios.get('https://api.polygon.io/v3/reference/tickers', {
      params: {
        market: 'stocks',
        search,
        active: true,
        order: 'asc',
        sort: 'ticker',
        limit: 20,
        apiKey: 'kV6pjIifN6xz1IQTYd27kq8TYDfy66wU'
      }
    })
    .then(res => {
      if (!cancel) {
        setOptions(
          (res.data.results || []).map(t => ({
            label: `${t.ticker} — ${t.name}`,
            ticker: t.ticker,
            name: t.name,
            exchange: t.primary_exchange,
          }))
        );
      }
    })
    .catch(() => {
      if (!cancel) setOptions([]);
    })
    .finally(() => {
      if (!cancel) setLoading(false);
    });

    return () => { cancel = true; };
  }, [search]);

  return { options, loading };
}

