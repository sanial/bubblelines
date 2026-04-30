import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import * as echarts from 'echarts'; 
import ReactECharts from 'echarts-for-react';

import OptionsData from './OptionsData.jsx';
import BubbleChart from './OptionsChart.jsx';
import TestChart from './TestChart.jsx';
import OptionsChart from './OptionsChart.jsx';
// import TickersData from './TickersData.jsx';
import TickersSearch from './TickersSearch.jsx';  
import BubbleAreaChart from './BubbleAreaChart.jsx';
import OptionsWebSocketData from './OptionsWebSocketData.jsx';

//'ws://127.0.0.1:8080'

function App() {
  return (
    <div className="App">
      <h1>Polygon</h1>
      {/* <OptionsWebSocketData /> */}
      {/* <OptionsData /> */}
      <OptionsChart />
      {/* <BubbleAreaChart /> */}
      <TickersSearch />
      {/* <TestChart /> */}
    </div>
    
  );
}

export default App;
