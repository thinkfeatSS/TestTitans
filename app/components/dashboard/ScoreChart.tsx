'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp } from 'lucide-react';
import Card from '../ui/Card';

interface ScoreData {
  date: string;
  score: number;
}

interface ScoreChartProps {
  data: ScoreData[];
}

const ScoreChart = ({ data }: ScoreChartProps) => {
  return (
    <Card className="relative overflow-hidden">
      {/* Gradient accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-blue-500 to-cyan-500" />
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Score Progress</h3>
              <p className="text-sm text-gray-600">Your performance over time</p>
            </div>
          </div>
        </div>
        
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#2563EB" 
                strokeWidth={3}
                dot={{ fill: '#2563EB', strokeWidth: 2, r: 5 }}
                activeDot={{ r: 7, fill: '#2563EB' }}
              />
              <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                stroke="#6B7280"
                fontSize={13}
                tickLine={false}
                fontWeight={500}
              />
              <YAxis 
                stroke="#6B7280"
                fontSize={13}
                tickLine={false}
                domain={[0, 100]}
                fontWeight={500}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '14px',
                  fontWeight: 600,
                  padding: '8px 12px'
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
};

export default ScoreChart;