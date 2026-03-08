import React, { useState, useEffect } from 'react';
import axios from 'axios';

function OptionsData() {
  const [optionsData, setOptionsData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
/**
 * Fetches the options data from Polygon API and updates the state accordingly.
 * On successful API call, sets `optionsData` to the results array and `error` to null.
 * On error, sets `error` to the error object and `optionsData` to null.
 * Sets `loading` to true while waiting for the API call to complete and false when done.
 */
    const fetchOptionsData = async () => {
      setLoading(true);
      setError(null);
      try {
        const apiKey = 'kV6pjIifN6xz1IQTYd27kq8TYDfy66wU';
        //process.env.REACT_APP_POLYGON_API_KEY; // Use environment variable!
        const optionTicker = 'O:SPY251219C00650000'; // Option Ticker from the URL
        const multiplier = 1;
        const timespan = 'day';
        const fromDate = '2025-02-24'; // From date from the URL
        const toDate = '2025-02-25';   // To date from the URL

        const apiUrl = `https://api.polygon.io/v2/aggs/ticker/${optionTicker}/range/${multiplier}/${timespan}/${fromDate}/${toDate}?apiKey=${apiKey}`;

        const response = await axios.get(apiUrl);
        if (response.data.status === 'OK') {
          setOptionsData(response.data.results);
        } else {
          setError(new Error(`API returned status: ${response.data.status}`));
        }
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOptionsData();
  }, []);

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
      <h2>Daily Aggregated Data for {optionsData[0]?.T || 'Option'}</h2>
      <p>Option Ticker: {optionsData[0]?.ticker}</p>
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

export default OptionsData;