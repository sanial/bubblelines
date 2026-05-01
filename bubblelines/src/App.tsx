import './App.css'
import BubbleAreaChart from './BubbleAreaChart'

function App(): JSX.Element {
  return (
    <div className="app-shell">
      <aside className="sidebar-panel">
        <div className="brand-block">
          <div className="brand-title">Bubblelines</div>
          <div className="brand-subtitle">Pro Terminal</div>
        </div>

        <nav className="side-nav" aria-label="Primary">
          <button className="nav-item" type="button">Dashboard</button>
          <button className="nav-item" type="button">Options Chain</button>
          <button className="nav-item active" type="button">Portfolio</button>
          <button className="nav-item" type="button">Analytics</button>
          <button className="nav-item" type="button">Settings</button>
        </nav>

        <div className="sidebar-user">
          <div className="avatar">AR</div>
          <div>
            <div className="user-name">Alex Rivera</div>
            <div className="user-role">Principal Trader</div>
          </div>
        </div>
      </aside>

      <main className="dashboard-area">
        <div className="top-toolbar">
          <input
            className="ticker-search"
            type="search"
            placeholder="Search tickers, greeks, or orders..."
            aria-label="Search"
          />
          <div className="toolbar-actions">
            <button className="icon-button" type="button">N</button>
            <button className="trade-button" type="button">Execute Trade</button>
            <button className="icon-button" type="button">U</button>
          </div>
        </div>

        <div className="content-grid">
          <section className="chart-panel">
            <div className="section-header">
              <div>
                <h1>Portfolio Visualization</h1>
                <p>
                  Bubble size reflects position value. Color indicates 24h P&amp;L performance.
                </p>
              </div>
              <div className="header-actions">
                <button className="secondary-action" type="button">Filter</button>
                <button className="secondary-action" type="button">Export</button>
              </div>
            </div>

            <BubbleAreaChart />
          </section>

          <aside className="insight-column">
            <section className="insight-card">
              <div className="stock-head">
                <div>
                  <h2>MSFT</h2>
                  <p>Microsoft Corp.</p>
                </div>
                <div>
                  <div className="stock-price">$420.55</div>
                  <div className="positive">+1.24%</div>
                </div>
              </div>

              <div className="metric-grid">
                <div>
                  <span>Position Value</span>
                  <strong>$24,500.00</strong>
                </div>
                <div>
                  <span>Total P&amp;L</span>
                  <strong className="positive">+$1,120.40</strong>
                </div>
              </div>

              <div className="greeks-block">
                <h3>Greeks Profile</h3>
                <ul>
                  <li><span>Gamma</span><strong>0.0421</strong></li>
                  <li><span>Vega</span><strong>124.50</strong></li>
                  <li><span>Theta</span><strong className="negative">(42.15)</strong></li>
                  <li><span>Delta</span><strong>0.654</strong></li>
                </ul>
              </div>

              <button className="outline-button" type="button">View Full Contract Details</button>
            </section>

            <section className="insight-card compact">
              <h3>Risk Distribution</h3>
              <div className="risk-row">
                <span>Implied Volatility (IV)</span>
                <strong>34.2%</strong>
              </div>
              <div className="progress-track"><div style={{ width: '34.2%' }} /></div>
              <div className="risk-row">
                <span>Concentration Risk</span>
                <strong>Low</strong>
              </div>
              <div className="progress-track"><div style={{ width: '18%' }} /></div>
              <div className="risk-preview" aria-hidden="true" />
            </section>
          </aside>
        </div>

        <section className="bottom-metrics" aria-label="Portfolio summary">
          <article className="metric-card">
            <span>Total Net Liquidity</span>
            <strong>$142,850.12</strong>
            <p className="positive">+2.4% vs last week</p>
          </article>
          <article className="metric-card">
            <span>Buying Power</span>
            <strong>$58,220.00</strong>
            <p>Standard Margin Account</p>
          </article>
          <article className="metric-card">
            <span>Active Positions</span>
            <strong>14</strong>
            <p>4 high volatility triggers</p>
          </article>
        </section>
      </main>
    </div>
  );
}

export default App;

// Made with Bob
