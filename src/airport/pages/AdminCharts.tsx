import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const chartColors = ['#d9b866', '#9c7930', '#6d592e', '#e4d4a3', '#86734d', '#514634', '#b49042']

export default function AdminCharts({ statusData, terminalData }: {
  statusData: { name: string; value: number }[]
  terminalData: { name: string; flights: number }[]
}) {
  return (
    <div className="admin-charts">
      <article className="admin-chart-card">
        <span className="eyebrow-label">FLIGHT STATUS DISTRIBUTION</span>
        <h2>Sample schedule snapshot</h2>
        <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={statusData} dataKey="value" nameKey="name" innerRadius={58} outerRadius={88} paddingAngle={3}>{statusData.map((item, index) => <Cell key={item.name} fill={chartColors[index % chartColors.length]} />)}</Pie><Tooltip contentStyle={{ background: '#181713', border: '1px solid #5d4c29', color: '#f4ecd8' }} /></PieChart></ResponsiveContainer></div>
        <div className="chart-legend">{statusData.map((item, index) => <span key={item.name}><i style={{ backgroundColor: chartColors[index % chartColors.length] }} />{item.name}<strong>{item.value}</strong></span>)}</div>
      </article>
      <article className="admin-chart-card">
        <span className="eyebrow-label">TERMINAL DISTRIBUTION</span>
        <h2>Flights by terminal</h2>
        <div className="chart-area chart-area-tall"><ResponsiveContainer width="100%" height="100%"><BarChart data={terminalData} margin={{ top: 12, right: 12, left: -20, bottom: 0 }}><CartesianGrid stroke="#37352f" strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" tick={{ fill: '#b3ad9c', fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: '#a29c8d', fontSize: 11 }} axisLine={false} tickLine={false} /><Tooltip cursor={{ fill: '#29271f' }} contentStyle={{ background: '#181713', border: '1px solid #5d4c29', color: '#f4ecd8' }} /><Bar dataKey="flights" fill="#d9b866" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div>
        <p>Terminal counts update when you edit this demo schedule.</p>
      </article>
    </div>
  )
}
