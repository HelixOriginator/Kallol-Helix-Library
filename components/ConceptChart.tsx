import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import { CONCEPTS } from '../data';
import { ChartData } from '../types';

const ConceptChart: React.FC = () => {
  // Aggregate data
  const dataMap = CONCEPTS.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const data: ChartData[] = Object.keys(dataMap).map((key, index) => ({
    name: key.split(' ')[0], // Shorten name for axis
    value: dataMap[key],
    fill: `hsl(${index * 45}, 70%, 50%)` // Dynamic hues
  })).sort((a, b) => b.value - a.value);

  return (
    <div className="h-[400px] w-full bg-slate-900/50 rounded-xl border border-slate-700 p-6 backdrop-blur-md">
      <h3 className="text-lg font-serif text-slate-200 mb-6 border-b border-slate-700 pb-2">
        Conceptual Distribution by Domain
      </h3>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
          <XAxis type="number" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis 
            dataKey="name" 
            type="category" 
            stroke="#e2e8f0" 
            fontSize={12} 
            width={100} 
            tickLine={false}
            axisLine={false}
          />
          <Tooltip 
            cursor={{fill: '#1e293b'}}
            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9' }}
            itemStyle={{ color: '#fbbf24' }}
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} fillOpacity={0.8} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ConceptChart;