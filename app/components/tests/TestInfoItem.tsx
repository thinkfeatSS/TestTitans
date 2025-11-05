import React from 'react';
import { LucideIcon } from 'lucide-react';

interface TestInfoItemProps {
  icon: LucideIcon;
  label: string;
  value: string;
  iconBgColor: string;
  iconColor: string;
}

export const TestInfoItem: React.FC<TestInfoItemProps> = ({
  icon: Icon,
  label,
  value,
  iconBgColor,
  iconColor,
}) => {
  return (
    <div className="flex items-center gap-3 text-gray-700">
      <div className={`p-2 ${iconBgColor} rounded-lg`}>
        <Icon size={20} className={iconColor} />
      </div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
};
