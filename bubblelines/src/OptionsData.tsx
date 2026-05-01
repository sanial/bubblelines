import { useState, useEffect } from 'react';
import axiosInstance from './api/axiosConfig';
import { AggregatesResponse, AggregateBar } from './types/polygon';

interface OptionsDataProps {
  optionTicker?: string;
  fromDate?: string;
  toDate?: string;
}

function OptionsData({ optionTicker, fromDate, toDate }: OptionsDataProps): JSX.Element {
  const [optionsData, setOptionsData] = useState<AggregateBar[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    /**
     * Fetches the options data from Polygon API and updates the state accordingly.
     * On successful API call, sets `optionsData` to the results array and `error` to null.
     * On error, sets `error` to the error object and `optionsData` to null.
     * Sets `loading` to true while waiting for the API call to complete and false when done.
     */
    const fetchOptionsData = async (): Promise<void> => {
      setLoading(true);
      setError(null);
      try {
        const multiplier = 1;
        const timespan = 'day';

        const response = await axiosInstance.get<AggregatesResponse>(
          `/v2/aggs/ticker/${optionTicker}/range/${multiplier}/${timespan}/${fromDate}/${toDate}`
        );
        
        if (response.data.status === 'OK') {
          setOptionsData(response.data.results);
        } else {
          setError(new Error(`API returned status: ${response.data.status}`));
        }
      } catch (err) {
        setError(err instanceof Error ? err : new Error('An error occurred'));
      } finally {
        setLoading(false);
      }
    };

    if (optionTicker && fromDate && toDate) {
      fetchOptionsData();
    }
  }, [optionTicker, fromDate, toDate]);

  if (loading) {
    return <p>Loading options data...</p>;
  }

  if (error) {
    return <p>Error fetching options data: {error.message}</p>;
  }

  if (!optionsData || optionsData.length === 0) {
    return <p>No options data available for the specified ticker and date range.</p>;
  }

  return (
    <div>
      <h2>Daily Aggregated Data for {optionTicker}</h2>
      <ul>
        {optionsData.map((dataPoint, index) => (
          <li key={index}>
            <strong>Date:</strong> {new Date(dataPoint.t).toLocaleDateString()}
            <br />
            Open: {dataPoint.o}, High: {dataPoint.h}, Low: {dataPoint.l}, Close: {dataPoint.c}, Volume: {dataPoint.v}
          </li>
        ))}
      </ul>
    </div>
  );
}

OptionsData.defaultProps = {
  optionTicker: 'O:SPY251219C00650000',
  fromDate: '2025-02-24',
  toDate: '2025-02-25',
};

export default OptionsData;

// Made with Bob
