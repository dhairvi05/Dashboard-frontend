import { Users, TrendingUp } from 'lucide-react';

interface StatsCardsProps {
  totalSpent: number;
  totalUsers: number;
}

export function StatsCards({ totalSpent, totalUsers }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 mb-1">Total Investment</p>
            <p className="text-gray-900">₹{totalSpent.toLocaleString()}</p>
          </div>
          <div className="bg-blue-100 p-3 rounded-lg">
            <TrendingUp className="text-blue-600" size={24} />
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 mb-1">Total Patients</p>
            <p className="text-gray-900">{totalUsers}</p>
          </div>
          <div className="bg-green-100 p-3 rounded-lg">
            <Users className="text-green-600" size={24} />
          </div>
        </div>
      </div>
    </div>
  );
}