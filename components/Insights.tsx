
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, AreaChart, Area, XAxis, YAxis, BarChart, Bar } from 'recharts';
import { Transaction, Category, Account } from '../types';

interface InsightsProps {
  transactions: Transaction[];
  categories: Category[];
  accounts: Account[];
  currencySymbol: string;
  searchTerm: string;
}

const Insights: React.FC<InsightsProps> = ({ transactions, categories, accounts, currencySymbol, searchTerm }) => {
  // Filter transactions first based on search term
  const filteredTransactions = transactions.filter(t => 
    t.merchant.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.notes?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    accounts.find(a => a.id === t.accountId)?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Aggregate expenses by category
  const categoryData = categories.map(cat => {
    const total = filteredTransactions
      .filter(t => t.categoryId === cat.id && t.type === 'EXPENSE')
      .reduce((sum, t) => sum + t.amount, 0);
    return { name: cat.name, value: total, color: cat.color };
  }).filter(d => d.value > 0);

  // Aggregate expenses by Account
  const accountData = accounts.map(acc => {
      const total = filteredTransactions
        .filter(t => t.accountId === acc.id && t.type === 'EXPENSE')
        .reduce((sum, t) => sum + t.amount, 0);
      return { name: acc.name, value: total, color: acc.color };
  }).filter(d => d.value > 0).sort((a,b) => b.value - a.value);

  // Top Merchants
  const merchantMap = new Map<string, number>();
  filteredTransactions.filter(t => t.type === 'EXPENSE').forEach(t => {
      const current = merchantMap.get(t.merchant) || 0;
      merchantMap.set(t.merchant, current + t.amount);
  });
  
  const merchantData = Array.from(merchantMap.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  // Mock timeline data for "Cash Flow" - In a real app this would be dynamic
  const flowData = [
    { name: 'W1', in: 4000, out: 2400 },
    { name: 'W2', in: 3000, out: 1398 },
    { name: 'W3', in: 2000, out: 9800 },
    { name: 'W4', in: 2780, out: 3908 },
  ];

  return (
    <div className="p-4 pt-8 space-y-6 pb-24">
      <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-500 uppercase tracking-tight">
          Deep Dive
      </h1>

      {/* Cash Flow - MOVED TO TOP */}
      <div className="bg-[#000000] rounded-2xl p-6 border border-vibe-border shadow-lg">
        <h3 className="text-sm font-bold text-vibe-text mb-4 uppercase tracking-widest font-mono border-b border-white/5 pb-2">Cash_Flow_Analysis</h3>
        <div className="h-[200px] -ml-4">
            <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={flowData}>
                <defs>
                <linearGradient id="colorIn" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#34D399" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#34D399" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorOut" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F87171" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#F87171" stopOpacity={0}/>
                </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#52525B', fontSize: 10, fontFamily: 'monospace'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#52525B', fontSize: 10, fontFamily: 'monospace'}} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#000', borderColor: '#333', borderRadius: '12px', fontSize: '12px' }}
                    formatter={(value: number) => `${currencySymbol}${value.toLocaleString()}`}
                />
                <Area type="monotone" dataKey="in" stroke="#34D399" fillOpacity={1} fill="url(#colorIn)" strokeWidth={2} />
                <Area type="monotone" dataKey="out" stroke="#F87171" fillOpacity={1} fill="url(#colorOut)" strokeWidth={2} />
            </AreaChart>
            </ResponsiveContainer>
        </div>
      </div>

      {/* Spending Breakdown */}
      <div className="bg-[#000000] rounded-2xl p-6 border border-vibe-border shadow-lg relative overflow-hidden">
        <h3 className="text-sm font-bold text-vibe-text mb-4 uppercase tracking-widest font-mono border-b border-white/5 pb-2">Category_Split</h3>
        <div className="h-[250px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                 contentStyle={{ backgroundColor: '#000', borderColor: '#333', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                 itemStyle={{ color: '#fff' }}
                 formatter={(value: number) => `${currencySymbol}${value.toLocaleString()}`}
              />
            </PieChart>
          </ResponsiveContainer>
          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[10px] text-vibe-textMuted uppercase font-mono">Total_Out</span>
            <span className="text-2xl font-black text-white drop-shadow-md">
              {currencySymbol}{categoryData.reduce((a, b) => a + b.value, 0).toLocaleString()}
            </span>
          </div>
        </div>
        
        {/* Legend */}
        <div className="mt-4 grid grid-cols-2 gap-2">
            {categoryData.map((d, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/5 p-2 rounded-lg border border-white/5">
                    <div className="w-2 h-2 rounded-full" style={{backgroundColor: d.color}}></div>
                    <span className="text-[10px] text-vibe-textMuted flex-1 font-bold uppercase truncate">{d.name}</span>
                    <span className="text-[10px] font-mono text-white">{currencySymbol}{d.value}</span>
                </div>
            ))}
        </div>
      </div>

      {/* Account Usage Bar Chart */}
      <div className="bg-[#000000] rounded-2xl p-6 border border-vibe-border shadow-lg relative">
        <h3 className="text-sm font-bold text-vibe-text mb-4 uppercase tracking-widest font-mono border-b border-white/5 pb-2">Source_Utilization</h3>
        <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={accountData} layout="vertical" margin={{ left: 0 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={100} tick={{fill: '#A1A1AA', fontSize: 10, fontFamily: 'monospace'}} axisLine={false} tickLine={false} />
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#000', borderColor: '#333', borderRadius: '8px' }}
                        cursor={{fill: 'rgba(255,255,255,0.05)'}}
                        formatter={(value: number) => [`${currencySymbol}${value}`, 'Spent']}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                        {accountData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color || '#333'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
      </div>

      {/* Top Merchants List */}
      <div className="bg-[#000000] rounded-2xl p-6 border border-vibe-border shadow-lg">
         <h3 className="text-sm font-bold text-vibe-text mb-4 uppercase tracking-widest font-mono border-b border-white/5 pb-2">High_Volume_Entities</h3>
         <div className="space-y-3">
             {merchantData.map((m, i) => (
                 <div key={i} className="flex justify-between items-center group">
                     <div className="flex items-center gap-3">
                         <span className="text-vibe-textMuted font-mono text-xs opacity-50">0{i+1}</span>
                         <span className="font-bold text-sm text-vibe-text group-hover:text-vibe-accent transition-colors">{m.name}</span>
                     </div>
                     <div className="h-[1px] flex-1 mx-4 bg-vibe-border/50"></div>
                     <span className="font-mono font-bold text-vibe-text text-sm">{currencySymbol}{m.value.toLocaleString()}</span>
                 </div>
             ))}
         </div>
      </div>

    </div>
  );
};

export default Insights;
