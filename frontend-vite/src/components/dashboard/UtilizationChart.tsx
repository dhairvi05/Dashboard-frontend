import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import type { Patient } from '../../types/patient';

interface UtilizationChartProps {
  patients: Patient[];
}

export function UtilizationChart({ patients }: UtilizationChartProps) {
  // Calculate total budget and spent
  const totalBudget = 500000; // Example total budget for the project
  const totalSpent = patients.reduce((sum, p) => sum + p.moneySpent, 0);
  const balance = totalBudget - totalSpent;

  // Prepare monthly utilization data
  const monthlyData = prepareMonthlyData(patients, totalBudget);

  // Prepare pie chart data
  const pieData = [
    { name: 'Money Spent', value: totalSpent },
    { name: 'Balance', value: balance > 0 ? balance : 0 }
  ];

  const COLORS = ['#3b82f6', '#10b981'];

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h2 className="text-gray-900 mb-6">Budget Utilization Analysis</h2>
      
      <div className="flex flex-col md:flex-row gap-6 items-center">
        {/* Pie Chart */}
        <div className="w-full md:w-1/3 flex flex-col items-center justify-center">
          <h3 className="text-gray-700 mb-4">Total Investment</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${((percent ?? 0 ) * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `₹${Number(value).toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 text-center">
            <p className="text-sm text-gray-600">Total Budget</p>
            <p className="text-lg text-gray-900">₹{totalBudget.toLocaleString()}</p>
          </div>
        </div>

        {/* Monthly Utilization Chart */}
        <div className="w-full md:w-2/3">
          <h3 className="text-gray-700 mb-4">Monthly Budget Utilization</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(value) => `₹${Number(value).toLocaleString()}`} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="spent" 
                stroke="#3b82f6" 
                name="Money Spent"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="balance" 
                stroke="#10b981" 
                name="Balance Remaining"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// Helper function to prepare monthly data
function prepareMonthlyData(patients: Patient[], totalBudget: number) {
  // Group spending by month
  const monthlySpending: { [key: string]: number } = {};
  
  patients.forEach(patient => {
    if(!patient.dateOfFitment) return;
    const date = new Date(patient.dateOfFitment);
    if(isNaN(date.getTime())) return;
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    monthlySpending[monthKey] = (monthlySpending[monthKey] || 0) + patient.moneySpent;
  });

  // Sort by month and create cumulative data
  const sortedMonths = Object.keys(monthlySpending).sort();
  let cumulativeSpent = 0;
  
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  return sortedMonths.map(monthKey => {
    cumulativeSpent += monthlySpending[monthKey];
    const balance = totalBudget - cumulativeSpent;
    const [year, month] = monthKey.split('-');
    const monthName = `${monthNames[parseInt(month) - 1]} ${year.slice(2)}`;
    
    return {
      month: monthName,
      spent: cumulativeSpent,
      balance: balance > 0 ? balance : 0
    };
  });
}