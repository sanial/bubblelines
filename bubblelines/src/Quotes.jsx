import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid'; // Import UUID generator - you might need to install 'uuid' package

const Quotes = () => {
  const [quoteData, setQuoteData] = useState(null); // Changed to null initially as the response is an object
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const symbolId = 'AAPL'; // Example symbol - can be made dynamic

  useEffect(() => {
    const fetchQuoteData = async () => {
      setLoading(true);
      setError(null);
      try {
        const apiUrl = `/${symbolId}/quotes`; // Endpoint from documentation
        const correlationId = uuidv4(); // Generate UUID for Schwab-Client-CorrelId

        const headers = {
          'Schwab-Client-CorrelId': correlationId,
          // Add other headers if required by Schwab API, e.g., 'Authorization': 'Bearer YOUR_API_TOKEN'
        };

        const response = await fetch(apiUrl, {
          method: 'GET',
          headers: headers,
        });

        if (!response.ok) {
          console.error(`HTTP error! status: ${response.status}, Correlation ID: ${correlationId}`); // Log Correlation ID for debugging
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
          throw new Error(`Expected JSON response, but got: ${contentType}`);
        }

        const data = await response.json();
        setQuoteData(data);
      } catch (e) {
        console.error("Could not fetch quote data:", e);
        setError(e);
        setQuoteData(null); // Clear data on error
      } finally {
        setLoading(false);
      }
    };

    fetchQuoteData();
  }, [symbolId]); // Dependency array includes symbolId if you want to make it dynamic

  if (loading) {
    return <p>Loading quote data for {symbolId}...</p>;
  }

  if (error) {
    return <p>Error fetching quote data for {symbolId}: {error.message}</p>;
  }

  if (!quoteData || quoteData.empty) { // Check for both null and 'empty' property from example response
    return <p>No quote data available for symbol: {symbolId}.</p>;
  }

  return (
    <div>
      <h2>Quote for Symbol: {quoteData.symbol}</h2>
      <p>Previous Close: {quoteData.previousClose}</p>
      <p>Previous Close Date: {new Date(quoteData.previousCloseDate).toLocaleDateString()}</p>

      <h3>Candles:</h3>
      <table>
        <thead>
          <tr>
            <th>Datetime</th>
            <th>Open</th>
            <th>High</th>
            <th>Low</th>
            <th>Close</th>
            <th>Volume</th>
          </tr>
        </thead>
        <tbody>
          {quoteData.candles && quoteData.candles.map((candle, index) => (
            <tr key={index}>
              <td>{new Date(candle.datetime).toLocaleString()}</td>
              <td>{candle.open}</td>
              <td>{candle.high}</td>
              <td>{candle.low}</td>
              <td>{candle.close}</td>
              <td>{candle.volume}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Quotes;