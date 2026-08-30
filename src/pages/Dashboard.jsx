// This page is deliberately boring: no heavy dependencies, no large
// assets. It's the "control group" — proof that not every page needs
// to be optimized, because not every page is doing anything expensive.
export default function Dashboard() {
  const stats = [
    { label: 'Visits today', value: 1284 },
    { label: 'Active sessions', value: 132 },
    { label: 'Errors (24h)', value: 0 },
    { label: 'Avg. response time', value: '184ms' },
  ]

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p className="lede">A lightweight summary page. Nothing heavy imported here on purpose.</p>
      <div className="stat-grid">
        {stats.map((s) => (
          <div className="card stat-card" key={s.label}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
