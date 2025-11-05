'use client';

import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { BarChart, Target, TrendingUp } from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

const StatCard = ({ icon, label, value, trend }: StatCardProps) => (
  <Card className="flex items-start gap-4">
    <div className="p-3 rounded-lg bg-primary-50 text-primary-600">
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-600 mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {trend && (
        <p className={`text-sm mt-1 ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {trend.isPositive ? '↑' : '↓'} {trend.value}%
        </p>
      )}
    </div>
  </Card>
);

const AnalyticsOverview = () => {
  const stats = [
    {
      icon: <Target size={24} />,
      label: 'Tests Attempted',
      value: 24,
      trend: { value: 12, isPositive: true }
    },
    {
      icon: <BarChart size={24} />,
      label: 'Average Score',
      value: '76%',
      trend: { value: 5, isPositive: true }
    },
    {
      icon: <TrendingUp size={24} />,
      label: 'Success Rate',
      value: '82%',
      trend: { value: 3, isPositive: true }
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        >
          <StatCard {...stat} />
        </motion.div>
      ))}
    </div>
  );
};

export default AnalyticsOverview;