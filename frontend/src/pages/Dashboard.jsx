import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getHistoricalData } from '../services/api';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { AlertCircle, TrendingUp, MapPin } from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const Dashboard = () => {
  const [data, setData] = useState([]);
  const [stats, setStats] = useState({ total: 0, highSeverity: 0 });
  const [timeStats, setTimeStats] = useState({ Morning: 0, Day: 0, Evening: 0, Night: 0 });
  const [commonWeather, setCommonWeather] = useState('—');
  const [commonRoadType, setCommonRoadType] = useState('—');

  useEffect(() => {
    const fetchData = async () => {
      const result = await getHistoricalData();
      setData(result);

      const highSeverity = result.filter(r => r.severity === 'High').length;
      setStats({ total: result.length, highSeverity });

      const timeBuckets = { Morning: 0, Day: 0, Evening: 0, Night: 0 };
      result.forEach((r) => {
        if (timeBuckets[r.timeOfDay]) {
          timeBuckets[r.timeOfDay] += 1;
        }
      });
      setTimeStats(timeBuckets);

      const weatherMap = result.reduce((acc, r) => {
        const key = r.weather || 'Unknown';
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {});
      const topWeather = Object.entries(weatherMap).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';
      setCommonWeather(topWeather);

      const roadMap = result.reduce((acc, r) => {
        const key = r.roadType || 'Unknown';
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {});
      const topRoad = Object.entries(roadMap).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';
      setCommonRoadType(topRoad);
    };
    fetchData();
  }, []);

  const severityData = [
    { name: 'Low', value: data.filter(d => d.severity === 'Low').length },
    { name: 'Medium', value: data.filter(d => d.severity === 'Medium').length },
    { name: 'High', value: data.filter(d => d.severity === 'High').length },
  ];

  const weatherData = [
    { name: 'Clear', accidents: data.filter(d => d.weather === 'Clear').length },
    { name: 'Rain', accidents: data.filter(d => d.weather === 'Rain').length },
    { name: 'Snow', accidents: data.filter(d => d.weather === 'Snow').length },
    { name: 'Fog', accidents: data.filter(d => d.weather === 'Fog').length },
  ];

  const timeOfDayData = [
    { name: 'Morning', accidents: timeStats.Morning },
    { name: 'Day', accidents: timeStats.Day },
    { name: 'Evening', accidents: timeStats.Evening },
    { name: 'Night', accidents: timeStats.Night },
  ];

  const recentIncidents = [...data]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Analytics Overview
        </h1>
        <p className="text-slate-400 mt-1">Live insights from historical accident patterns</p>

        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link
            to="/map"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-colors"
          >
            <MapPin size={16} />
            View hotspot map
          </Link>
          <Link
            to="/predict"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-700 text-slate-200 hover:bg-slate-800/70 transition-colors"
          >
            <AlertCircle size={16} />
            Run risk prediction
          </Link>
        </div>
      </header>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl flex items-center gap-4 transition-transform hover:-translate-y-1 duration-300">
          <div className="p-4 bg-blue-500/20 rounded-xl">
            <TrendingUp className="text-blue-400 animate-pulse" size={28} />
          </div>
          <div>
            <p className="text-sm text-slate-400 font-medium">Total Records</p>
            <p className="text-3xl font-bold text-slate-100">{stats.total}</p>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl flex items-center gap-4 transition-transform hover:-translate-y-1 duration-300">
          <div className="p-4 bg-rose-500/20 rounded-xl">
            <AlertCircle className="text-rose-400" size={28} />
          </div>
          <div>
            <p className="text-sm text-slate-400 font-medium">High Severity Incidents</p>
            <p className="text-3xl font-bold text-rose-400">{stats.highSeverity}</p>
            {stats.total > 0 && (
              <p className="text-xs text-slate-500 mt-1">
                {(stats.highSeverity / stats.total * 100).toFixed(1)}% of all records
              </p>
            )}
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl flex items-center gap-4 transition-transform hover:-translate-y-1 duration-300">
          <div className="p-4 bg-emerald-500/20 rounded-xl">
            <MapPin className="text-emerald-400" size={28} />
          </div>
          <div>
            <p className="text-sm text-slate-400 font-medium">Most common pattern</p>
            <p className="text-sm text-slate-300 mt-1">
              <span className="font-semibold text-emerald-400">{commonWeather}</span> on
              {' '}
              <span className="font-semibold text-emerald-400">{commonRoadType}</span>
            </p>
            <p className="text-[11px] text-slate-500 mt-1">Use this to plan safer routes and alerts.</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-96">
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl flex flex-col">
          <h2 className="text-lg font-semibold text-slate-200 mb-4">Accidents by Weather</h2>
          <div className="flex-1 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weatherData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                />
                <Bar dataKey="accidents" radius={[6, 6, 0, 0]}>
                  {weatherData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl flex flex-col">
          <h2 className="text-lg font-semibold text-slate-200 mb-4">Severity Distribution</h2>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={severityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {severityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            {severityData.map((s, i) => (
              <div key={s.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
                <span className="text-sm text-slate-400">{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl flex flex-col overflow-y-auto">
          <h2 className="text-lg font-semibold text-slate-200 mb-4">Top Accident Causes</h2>
          <div className="space-y-4">
            {Object.entries(
              data.reduce((acc, curr) => {
                acc[curr.cause || 'Unknown'] = (acc[curr.cause || 'Unknown'] || 0) + 1;
                return acc;
              }, {})
            )
              .sort((a, b) => b[1] - a[1])
              .map(([cause, count], index) => (
                <div key={cause} className="flex justify-between items-center bg-slate-900/50 p-3 rounded-xl border border-slate-700/50">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold">{index + 1}</div>
                    <span className="text-slate-300 font-medium">{cause}</span>
                  </div>
                  <span className="text-slate-400 text-sm font-mono">{count} Incidents</span>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Time of day + recent incidents */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl flex flex-col h-80">
          <h2 className="text-lg font-semibold text-slate-200 mb-4">Accidents by Time of Day</h2>
          <div className="flex-1 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timeOfDayData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                />
                <Bar dataKey="accidents" radius={[6, 6, 0, 0]} fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            Use this to decide when to send alerts or advisories.
          </p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl flex flex-col lg:col-span-2 h-80">
          <h2 className="text-lg font-semibold text-slate-200 mb-4">Recent Incidents</h2>
          <div className="space-y-3 overflow-y-auto pr-1">
            {recentIncidents.map((incident) => (
              <div
                key={incident.id}
                className="flex items-start justify-between gap-4 bg-slate-900/50 p-3 rounded-xl border border-slate-700/50"
              >
                <div>
                  <p className="text-slate-200 text-sm font-semibold">
                    #{incident.id} • {incident.roadType} • {incident.weather}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{incident.date} • {incident.timeOfDay}</p>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2">{incident.description}</p>
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-[11px] font-semibold ${incident.severity === 'High'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : incident.severity === 'Medium'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    }`}
                >
                  {incident.severity}
                </span>
              </div>
            ))}
            {recentIncidents.length === 0 && (
              <p className="text-sm text-slate-500">No data available yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
