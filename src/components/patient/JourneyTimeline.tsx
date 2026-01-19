interface Journey {
  beforeService: string;
  whenAmountProvided: string;
  serviceUsefulness: string;
  currentEarnings: number;
  futureUpgradeAbility: string;
  stages: {
    stage1Date: string;
    stage2Date: string;
    stage3Date: string;
    stage4Date: string;
    stage5Date: string;
  };
}

interface JourneyTimelineProps {
  journey: Journey;
  fitmentCompleted: boolean;
}

export function JourneyTimeline({ journey, fitmentCompleted }: JourneyTimelineProps) {
  if (!fitmentCompleted) {
    return null;
  }
  return (
    <div className="bg-white rounded-xl shadow-md p-8 mb-6">
      <div className="mb-8">
        <h2 className="text-gray-900 text-center mb-2">🌟 Patient's Journey</h2>
        <p className="text-gray-600 text-center">Life transformation through assistive technology</p>
      </div>
      
      {/* Three Journey Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Before Fitment */}
        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border-2 border-red-200 shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white shadow-lg">
              <span className="text-2xl">📋</span>
            </div>
          </div>
          <h3 className="text-red-700 text-center mb-4 font-semibold">Before Fitment</h3>
          <div className="space-y-3">
            <div>
              <p className="text-gray-500 text-sm mb-1">Initial Condition</p>
              <p className="text-gray-700 leading-relaxed">{journey.beforeService}</p>
            </div>
          </div>
        </div>

        {/* During Fitment */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-200 shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white shadow-lg">
              <span className="text-2xl">⚙️</span>
            </div>
          </div>
          <h3 className="text-blue-700 text-center mb-4 font-semibold">During Fitment</h3>
          <div className="space-y-3">
            <div>
              <p className="text-gray-500 text-sm mb-1">Amount Provided</p>
              <p className="text-gray-700 leading-relaxed">{journey.whenAmountProvided}</p>
            </div>
            <div className="pt-2">
              <p className="text-gray-500 text-sm mb-1">Service Impact</p>
              <p className="text-gray-700 leading-relaxed">{journey.serviceUsefulness}</p>
            </div>
          </div>
        </div>

        {/* Future Scope */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200 shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg">
              <span className="text-2xl">🚀</span>
            </div>
          </div>
          <h3 className="text-green-700 text-center mb-4 font-semibold">Future Scope</h3>
          <div className="space-y-3">
            <div>
              <p className="text-gray-500 text-sm mb-1">Current Earnings</p>
              <p className="text-emerald-700 font-bold text-lg mb-2">₹{journey.currentEarnings.toLocaleString()}/month</p>
              <p className="text-gray-600 text-sm">Achieving financial independence through gainful employment.</p>
            </div>
            <div className="pt-2">
              <p className="text-gray-500 text-sm mb-1">Future Outlook</p>
              <p className="text-gray-700 leading-relaxed">{journey.futureUpgradeAbility}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}