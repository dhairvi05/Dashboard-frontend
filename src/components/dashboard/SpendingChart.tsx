import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface GraphDataPoint {
  name: string;
  amount: number;
  cumulative: number;
}

interface SpendingChartProps {
  graphData: GraphDataPoint[];
}

export function SpendingChart({ graphData }: SpendingChartProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h2 className="text-gray-900 mb-6">Money Spent on Patients</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={graphData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip formatter={(value) => `₹${Number(value).toLocaleString()}`} />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="amount" 
            stroke="#3b82f6" 
            strokeWidth={2}
            name="Individual Amount"
          />
          <Line 
            type="monotone" 
            dataKey="cumulative" 
            stroke="#10b981" 
            strokeWidth={2}
            name="Cumulative Total"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}