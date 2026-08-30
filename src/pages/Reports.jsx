// PERF ISSUE (code-splitting demo):
// recharts is a full charting library. It is only used on THIS page,
// but because App.jsx imports Reports eagerly at the top of the file,
// all of recharts ships inside the SAME JavaScript file as Home —
// downloaded and parsed by every visitor, even ones who never click
// "Reports".
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

function generateRevenueData(days) {
  return Array.from({ length: days }, (_, i) => ({
    day: `Day ${i + 1}`,
    revenue: Math.round(1000 + Math.random() * 5000),
    users: Math.round(50 + Math.random() * 400),
  }))
}

const COLORS = ['#8b5cf6', '#facc15', '#22c55e', '#ef4444']

const CHANNEL_DATA = [
  { name: 'Organic', value: 400 },
  { name: 'Paid', value: 300 },
  { name: 'Referral', value: 200 },
  { name: 'Social', value: 150 },
]

export default function Reports() {
  const revenueData = generateRevenueData(90)

  return (
    <div className="page">
      <h1>Reports</h1>
      <p className="lede">
        This page pulls in a full charting library. Most visitors never open it.
      </p>

      <div className="card">
        <h2>Revenue (90 days)</h2>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" tick={false} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#8b5cf6" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h2>Active users (last 14 days)</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={revenueData.slice(0, 14)}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="users" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h2>Acquisition channels</h2>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={CHANNEL_DATA} dataKey="value" nameKey="name" outerRadius={100} label>
              {CHANNEL_DATA.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
