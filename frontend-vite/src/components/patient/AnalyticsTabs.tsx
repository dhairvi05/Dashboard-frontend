import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Brush } from 'recharts';

interface UsageHoursData {
  date: string;
  hours: number;
}

interface Analytics {
  tempData: Array<{ time: string; temp: number; ambient: number }>;
  cycleData: Array<{ time: string; cycles: number }>;
  motorLockData: Array<{ time: string; locks: number }>;
  fallsData: Array<{ time: string; falls: number }>;
  deviceData: Array<{ name: string; value: number }>;
}

interface AnalyticsTabsProps {
  patientId?: string;
  usageHoursData: UsageHoursData[];
  analytics: Analytics;
}

export function AnalyticsTabs({ patientId,usageHoursData, analytics }: AnalyticsTabsProps) {
  const [selectedGraph, setSelectedGraph] = useState<'usageHours' | 'temperature' | 'cycles' | 'motorLock' | 'falls'>('usageHours');
  // const [usageRange] = useState<"week" | "month" | "six_months">("week");
  // const [usagePieData, setUsagePieData] = useState<
  // { name: string; value: number }[]
  // >([]);
  // const COLORS = ['#3b82f6', '#10b981'];


  // useEffect(() => {
  //   if(!patientId) return;
  //   fetch(`${import.meta.env.VITE_API_URL}/patients/${patientId}/usage-distribution?range=${usageRange}`)
  //   .then((res) => res.json())
  //   .then((data) => {
  //     setUsagePieData([
  //       { name: "ON", value: data.onHours },
  //       { name: "OFF", value: data.offHours },
  //     ]);
  //   })
  //   .catch((err) => console.error("Usage pie error:", err));
  // }, [patientId, usageRange]);

  const handleTabChange = (
    tab: 'usageHours' | 'temperature' | 'cycles' | 'motorLock' | 'falls'
    ) => {
      setSelectedGraph(tab);
      window.dataLayer.push({
        event: 'analytics_tab_switch',
        tab_name: tab,
        patient_id: patientId ?? 'unknown',
      });
    };

  // if (
  //   (selectedGraph === 'usageHours' && (!usageHoursData || usageHoursData.length === 0)) ||
  //   (selectedGraph === 'temperature' && analytics.tempData.length === 0) ||
  //   (selectedGraph === 'cycles' && analytics.cycleData.length === 0) ||
  //   (selectedGraph === 'motorLock' && analytics.motorLockData.length === 0) ||
  //   (selectedGraph === 'falls' && analytics.fallsData.length === 0)
  // ) {
  //   return (
  //     <div className="bg-white rounded-xl shadow-md p-8 mb-6">
  //       <h2 className="text-gray-900 mb-4">Device Analytics</h2>
  //       <p className="text-gray-500">No data available for this patient.</p>
  //     </div>
  //   );
  // }

  const hasData =
  (selectedGraph === 'usageHours' && usageHoursData?.length > 0) ||
  (selectedGraph === 'temperature' && analytics.tempData.length > 0) ||
  (selectedGraph === 'cycles' && analytics.cycleData.length > 0) ||
  (selectedGraph === 'motorLock' && analytics.motorLockData.length > 0) ||
  (selectedGraph === 'falls' && analytics.fallsData.length > 0);

  return (
    <div className="bg-white rounded-xl shadow-md p-8 mb-6">
      <h2 className="text-gray-900 mb-6">Device Analytics</h2>
      {!hasData && (
        <p className="text-gray-500">No data available for this patient.</p>
      )}
      {/* Horizontal Tab Selection */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        <button id="tab-usagehours"
          onClick={() => handleTabChange('usageHours')}
          className={`px-6 py-3 rounded-lg transition-all whitespace-nowrap ${
            selectedGraph === 'usageHours'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Usage Hours
        </button>
        <button id="tab-temperature"
          onClick={() => handleTabChange('temperature')}
          className={`px-6 py-3 rounded-lg transition-all whitespace-nowrap ${
            selectedGraph === 'temperature'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Temperature & Ambient Temperature
        </button>
        <button id="tab-cycles"
          onClick={() => handleTabChange('cycles')}
          className={`px-6 py-3 rounded-lg transition-all whitespace-nowrap ${
            selectedGraph === 'cycles'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Cycles Over Time
        </button>
        <button id="tab-motorlock"
          onClick={() => handleTabChange('motorLock')}
          className={`px-6 py-3 rounded-lg transition-all whitespace-nowrap ${
            selectedGraph === 'motorLock'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Motor Lock Events Over Time
        </button>
        <button id="tab-falls"
          onClick={() => handleTabChange('falls')}
          className={`px-6 py-3 rounded-lg transition-all whitespace-nowrap ${
            selectedGraph === 'falls'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Falls Over Time
        </button>
      </div>

      {/* Selected Graph Display */}
      <div>
        {selectedGraph === 'usageHours' && (
          <div>
            <h3 className="text-gray-800 mb-4">Grippy Usage Hours Over Time</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={usageHoursData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
                <YAxis domain={[0, 'dataMax + 7']}/>
                <Tooltip 
                  labelFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  formatter={(value) => [`${value} hours`, 'Usage']}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="hours" 
                  stroke="#8b5cf6" 
                  strokeWidth={3} 
                  name="Usage Hours"
                  dot={{ r: 5 }}
                  activeDot={{ r: 7 }}
                />
                <Brush dataKey="date" height={30} stroke="#8884d8" travellerWidth={10}
                tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {selectedGraph === 'temperature' && (
          <div>
            <h3 className="text-gray-800 mb-4">Temperature & Ambient Temperature</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={analytics.tempData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="temp" stroke="#ef4444" strokeWidth={2} name="Device Temp (°C)" />
                <Line type="monotone" dataKey="ambient" stroke="#3b82f6" strokeWidth={2} name="Ambient Temp (°C)" />
                <Brush dataKey="time" height={30} stroke="#8884d8" travellerWidth={10}
                tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {selectedGraph === 'cycles' && (
          <div>
            <h3 className="text-gray-800 mb-4">Cycles Over Time</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={analytics.cycleData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="cycles" stroke="#10b981" strokeWidth={2} name="Cycles" />
                <Brush dataKey="time" height={30} stroke="#8884d8" travellerWidth={10}
                tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {selectedGraph === 'motorLock' && (
          <div>
            <h3 className="text-gray-800 mb-4">Motor Lock Events Over Time</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={analytics.motorLockData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="locks" stroke="#f59e0b" strokeWidth={2} name="Motor Locks" />
                <Brush dataKey="time" height={30} stroke="#8884d8" travellerWidth={10}
                tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {selectedGraph === 'falls' && (
          <div>
            <h3 className="text-gray-800 mb-4">Falls Over Time</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={analytics.fallsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="falls" stroke="#dc2626" strokeWidth={2} name="Falls" />
                <Brush dataKey="time" height={30} stroke="#8884d8" travellerWidth={10}
                tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Device Usage Pie Charts */}
      {/* <div className="mt-12">
        <h3 className="text-gray-800 mb-6">Device Usage Data Distribution</h3>
        <div className="flex justify-center gap-3 mb-4">
        <button id="tab-week"
          onClick={() => {
            setUsageRange("week")
            window.dataLayer.push({
              event: 'usage_range_switch',
              range: 'week',
              chart_type: 'usage_hours',
              patient_id: patientId ?? 'unknown',
            });
          }}
          className={`px-4 py-1 rounded-full text-sm ${
            usageRange === "week"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          1 Week
        </button>

        <button id="tab-month"
          onClick={() => {
            setUsageRange("month")
            window.dataLayer.push({
              event: 'usage_range_switch',
              range: 'month',
              chart_type: 'usage_hours',
              patient_id: patientId ?? 'unknown',
            });
          }}
          className={`px-4 py-1 rounded-full text-sm ${
            usageRange === "month"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          1 Month
        </button>

        <button id="tab-sixmonths"
          onClick={() => {
            setUsageRange("six_months")
            window.dataLayer.push({
              event: 'usage_range_switch',
              range: 'six_months',
              chart_type: 'usage_hours',
              patient_id: patientId ?? 'unknown',
            });
          }}
          className={`px-4 py-1 rounded-full text-sm ${
            usageRange === "six_months"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          6 Months
        </button>
      </div>
        <div className="flex justify-center">
          <div className="w-full max-w-md">
            <h4 className="text-gray-700 mb-4 text-center">Device Usage Distribution</h4>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={usagePieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent = 0 }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {usagePieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div> */}
    </div>
    // </div>
  );
}