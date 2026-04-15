export default function App() {
  const kpis = [
    { label: 'Latest Adjusted Close', value: '$138.85', sub: 'As of 14 Oct 2024' },
    { label: '2024 YTD Return', value: '188.3%', sub: 'Massive year-on-year momentum' },
    { label: '30-Day Return', value: '16.3%', sub: 'Strong recent acceleration' },
    { label: '30-Day Annualised Volatility', value: '51.2%', sub: 'High-growth, high-volatility profile' },
  ];

  const annualPerformance = [
    { year: '2023', start: '$14.31', end: '$49.51', ret: '246.1%', avgVol: '473.6M' },
    { year: '2024', start: '$48.16', end: '$138.85', ret: '188.3%', avgVol: '421.2M' },
  ];

  const trendSignals = [
    { metric: '20-Day Moving Average', value: '$123.78', signal: 'Bullish' },
    { metric: '50-Day Moving Average', value: '$118.93', signal: 'Bullish' },
    { metric: '200-Day Moving Average', value: '$98.66', signal: 'Bullish' },
    { metric: 'Price vs 200DMA', value: '+40.7%', signal: 'Strong Uptrend' },
  ];

  const riskStats = [
    { metric: 'Max Drawdown', value: '-27.0%', note: 'Largest peak-to-trough decline in dataset' },
    { metric: 'Average Last 30D Volume', value: '293.3M', note: 'Sustained strong trading activity' },
    { metric: 'Total Return Since Start', value: '870.6%', note: 'Dataset period: Jan 2023 to Oct 2024' },
    { metric: 'Latest Daily Return', value: '+3.0%', note: 'Latest session closed sharply higher' },
  ];

  const monthlyMomentum = [
    ['May 2024', '+26.9%'],
    ['Jun 2024', '+12.7%'],
    ['Jul 2024', '-5.3%'],
    ['Aug 2024', '+1.1%'],
    ['Sep 2024', '-1.7%'],
    ['Oct 2024', '+17.3%'],
  ];

  const insights = [
    'NVIDIA remains in a structurally bullish trend with price trading above the 20-day, 50-day, and 200-day moving averages.',
    'The stock delivered exceptional momentum across both 2023 and 2024, making it an ideal candidate for a growth-versus-risk storytelling dashboard.',
    'Despite the strong trend, a 27.0% maximum drawdown shows why risk framing matters.',
    'Volume remains elevated, suggesting persistent institutional attention rather than a sleepy low-liquidity rally.',
  ];

  const chartPoints = [14, 18, 22, 26, 31, 36, 43, 49, 56, 63, 74, 82, 91, 98, 105, 112, 121, 129, 139];
  const maxPoint = Math.max(...chartPoints);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.h1}>NVIDIA Market Intelligence Dashboard</h1>
            <p style={styles.subtitle}>
              Investor-focused BI dashboard built from daily OHLCV data to analyse momentum, risk, and performance quality.
            </p>
          </div>
        </div>

        <div style={styles.kpiGrid}>
          {kpis.map((kpi) => (
            <div key={kpi.label} style={styles.card}>
              <div style={styles.cardLabel}>{kpi.label}</div>
              <div style={styles.cardValue}>{kpi.value}</div>
              <div style={styles.cardSub}>{kpi.sub}</div>
            </div>
          ))}
        </div>

        <div style={styles.twoColLarge}>
          <div style={styles.card}>
            <h2 style={styles.h2}>Adjusted Close Trend</h2>
            <p style={styles.smallMuted}>Compressed growth path from Jan 2023 to Oct 2024</p>

            <div style={styles.chartWrap}>
              {chartPoints.map((point, idx) => (
                <div key={idx} style={styles.chartCol}>
                  <div
                    style={{
                      ...styles.chartBar,
                      height: `${(point / maxPoint) * 220}px`,
                    }}
                  />
                </div>
              ))}
            </div>

            <div style={styles.axisRow}>
              <span>Jan 2023</span>
              <span>Oct 2024</span>
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.h2}>Executive Readout</h2>
            <div style={styles.insightList}>
              {insights.map((item, idx) => (
                <div key={idx} style={styles.insightBox}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={styles.twoCol}>
          <div style={styles.card}>
            <h2 style={styles.h2}>Annual Performance</h2>
            <p style={styles.smallMuted}>Year-level return and average volume summary</p>
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.theadRow}>
                    <th style={styles.th}>Year</th>
                    <th style={styles.th}>Start</th>
                    <th style={styles.th}>End</th>
                    <th style={styles.th}>Return</th>
                    <th style={styles.th}>Avg Volume</th>
                  </tr>
                </thead>
                <tbody>
                  {annualPerformance.map((row) => (
                    <tr key={row.year}>
                      <td style={styles.tdStrong}>{row.year}</td>
                      <td style={styles.td}>{row.start}</td>
                      <td style={styles.td}>{row.end}</td>
                      <td style={{ ...styles.td, color: '#10b981', fontWeight: 600 }}>{row.ret}</td>
                      <td style={styles.td}>{row.avgVol}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.h2}>Trend Signals</h2>
            <p style={styles.smallMuted}>Momentum and moving-average diagnostics</p>
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.theadRow}>
                    <th style={styles.th}>Metric</th>
                    <th style={styles.th}>Value</th>
                    <th style={styles.th}>Signal</th>
                  </tr>
                </thead>
                <tbody>
                  {trendSignals.map((row) => (
                    <tr key={row.metric}>
                      <td style={styles.tdStrong}>{row.metric}</td>
                      <td style={styles.td}>{row.value}</td>
                      <td style={{ ...styles.td, color: '#10b981', fontWeight: 600 }}>{row.signal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div style={styles.twoCol}>
          <div style={styles.card}>
            <h2 style={styles.h2}>Risk and Performance Stats</h2>
            <p style={styles.smallMuted}>The part that makes the dashboard look analytical, not decorative</p>
            <div style={styles.statGrid}>
              {riskStats.map((row) => (
                <div key={row.metric} style={styles.statCard}>
                  <div style={styles.cardLabel}>{row.metric}</div>
                  <div style={styles.statValue}>{row.value}</div>
                  <div style={styles.statNote}>{row.note}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.h2}>Recent Monthly Momentum</h2>
            <p style={styles.smallMuted}>A compact performance table for interview storytelling</p>
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.theadRow}>
                    <th style={styles.th}>Month</th>
                    <th style={styles.th}>Return</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyMomentum.map(([month, ret]) => (
                    <tr key={month}>
                      <td style={styles.tdStrong}>{month}</td>
                      <td
                        style={{
                          ...styles.td,
                          color: ret.startsWith('-') ? '#fb7185' : '#10b981',
                          fontWeight: 600,
                        }}
                      >
                        {ret}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div style={styles.card}>
          <h2 style={styles.h2}>Dashboard Scope</h2>
          <div style={styles.scopeGrid}>
            <div style={styles.scopeBox}>
              <div style={styles.scopeTitle}>Page 1</div>
              <div>Executive summary with KPI cards, trend line, and investor insights</div>
            </div>
            <div style={styles.scopeBox}>
              <div style={styles.scopeTitle}>Page 2</div>
              <div>Price action and moving-average intelligence with drawdown overlays</div>
            </div>
            <div style={styles.scopeBox}>
              <div style={styles.scopeTitle}>Page 3</div>
              <div>Risk analytics, monthly performance, and signal interpretation</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#0f172a',
    color: '#f8fafc',
    padding: '24px',
    fontFamily: 'Arial, sans-serif',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '24px',
  },
  h1: {
    fontSize: '32px',
    marginBottom: '8px',
    color: '#f8fafc',
  },
  h2: {
    fontSize: '22px',
    marginBottom: '6px',
    color: '#f8fafc',
  },
  subtitle: {
    color: '#cbd5e1',
    margin: 0,
    lineHeight: 1.5,
  },
  smallMuted: {
    color: '#94a3b8',
    marginTop: 0,
    marginBottom: '12px',
  },
  kpiGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '16px',
    marginBottom: '24px',
  },
  twoColLarge: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '16px',
    marginBottom: '24px',
  },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
    marginBottom: '24px',
  },
  card: {
    background: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '16px',
    padding: '20px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
  },
  cardLabel: {
    fontSize: '14px',
    color: '#cbd5e1',
  },
  cardValue: {
    fontSize: '30px',
    fontWeight: 700,
    marginTop: '8px',
    color: '#f8fafc',
  },
  cardSub: {
    fontSize: '14px',
    color: '#047857',
    marginTop: '8px',
  },
  chartWrap: {
    height: '280px',
    display: 'flex',
    alignItems: 'flex-end',
    gap: '8px',
    marginTop: '20px',
  },
  chartCol: {
    flex: 1,
    display: 'flex',
    alignItems: 'flex-end',
  },
  chartBar: {
    width: '100%',
    background: '#f8fafc',
    borderTopLeftRadius: '8px',
    borderTopRightRadius: '8px',
  },
  axisRow: {
    display: 'flex',
    justifyContent: 'space-between',
    color: '#94a3b8',
    fontSize: '12px',
    marginTop: '8px',
  },
  insightList: {
    marginTop: '16px',
    display: 'grid',
    gap: '12px',
  },
  insightBox: {
    background: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '12px',
    padding: '14px',
    lineHeight: 1.5,
    color: '#e2e8f0',
  },
  tableWrap: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  theadRow: {
    background: '#334155',
  },
  th: {
    textAlign: 'left',
    padding: '12px',
    borderBottom: '1px solid #475569',
    color: '#f8fafc',
  },
  td: {
    textAlign: 'left',
    padding: '12px',
    borderBottom: '1px solid #334155',
    color: '#e2e8f0',
  },
  tdStrong: {
    textAlign: 'left',
    padding: '12px',
    borderBottom: '1px solid #334155',
    fontWeight: 600,
    color: '#f8fafc',
  },
  statGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    marginTop: '12px',
  },
  statCard: {
    background: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '12px',
    padding: '14px',
  },
  statValue: {
    fontSize: '24px',
    fontWeight: 700,
    marginTop: '8px',
    color: '#f8fafc',
  },
  statNote: {
    fontSize: '14px',
    color: '#cbd5e1',
    marginTop: '8px',
    lineHeight: 1.5,
  },
  scopeGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '16px',
    marginTop: '12px',
  },
  scopeBox: {
    background: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '12px',
    padding: '14px',
    lineHeight: 1.5,
    color: '#e2e8f0',
  },
  scopeTitle: {
    fontWeight: 700,
    marginBottom: '8px',
    color: '#f8fafc',
  },
};