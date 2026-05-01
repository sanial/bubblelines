import './App.css'
import OptionsChart from './OptionsChart'
import TickersSearch from './TickersSearch'

function App(): JSX.Element {
  return (
    <div className="App">
      <h1>Polygon Options & Stocks Dashboard</h1>
      <OptionsChart />
      <TickersSearch />
    </div>
  );
}

export default App;

// Made with Bob
