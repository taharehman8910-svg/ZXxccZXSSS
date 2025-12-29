
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { Expense, Category } from '../types';

interface Props {
  expenses: Expense[];
  total: number;
}

const COLORS = ['#6366f1', '#f97316', '#ec4899', '#8b5cf6', '#10b981', '#3b82f6', '#94a3b8'];

const SummaryDashboard: React.FC<Props> = ({ expenses, total }) => {
  
  // Data for Category breakdown
  const categoryData = React.useMemo(() => {
    const map: Record<string, number> = {};
    expenses.forEach(e => {
      map[e.category] = (map[e.category] || 0) + e.amount;
    });
    return Object.keys(map).map(key => ({
      name: key,
      value: map[key]
    })).sort((a, b) => b.value - a.value);
  }, [expenses]);

  // Data for spending over time (last 7 entries)
  const timeData = React.useMemo(() => {
    return [...expenses]
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(-10)
      .map(e => ({
        name: e.date.split('-').slice(1).join('/'),
        amount: e.amount
      }));
  }, [expenses]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Total Spending Card */}
      <div className="bg-slate-900 rounded-2xl p-6 text-white md:col-span-2 relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Total Outflow</p>
          <h2 className="text-4xl font-bold mt-1">
            ${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h2>
          <div className="mt-4 flex gap-4">
            <div className="bg-white/10 px-3 py-1 rounded-full text-xs flex items-center gap-1.5">
              <i className="fa-solid fa-arrow-down text-emerald-400"></i>
              <span>{expenses.length} Transactions</span>
            </div>
            <div className="bg-white/10 px-3 py-1 rounded-full text-xs flex items-center gap-1.5">
              <i className="fa-solid fa-calendar text-indigo-400"></i>
              <span>All Time</span>
            </div>
          </div>
        </div>
        {/* Background blobs */}
        <div className="absolute top-[-20%] right-[-5%] w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-20%] left-[10%] w-48 h-48 bg-purple-500/20 rounded-full blur-3xl"></div>
      </div>

      {/* Category Distribution */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-md font-semibold mb-6 flex items-center gap-2">
          <i className="fa-solid fa-chart-donut text-indigo-500"></i>
          Spending by Category
        </h3>
        <div className="h-[250px] w-full">
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400 italic text-sm">
              Add expenses to see breakdown
            </div>
          )}
        </div>
      </div>

      {/* Spending Trend */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-md font-semibold mb-6 flex items-center gap-2">
          <i className="fa-solid fa-chart-line text-indigo-500"></i>
          Recent Spending Trend
        </h3>
        <div className="h-[250px] w-full">
          {timeData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="amount" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400 italic text-sm">
              Add expenses to see trend
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SummaryDashboard;
