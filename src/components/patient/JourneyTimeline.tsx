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
}

export function JourneyTimeline({ journey }: JourneyTimelineProps) {
  return (
    <div className="rounded-xl p-8 mb-6 relative">
      <div className="mb-12">
        <h2 className="text-gray-900 text-center mb-2">🌟 Patient's Journey Timeline</h2>
        <p className="text-gray-600 text-center">Tracking progress from initial assessment to future outlook</p>
      </div>
      
      {/* Timeline Container */}
      <div className="relative px-4">
        {/* Timeline Line */}
        <div className="absolute top-24 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-red-300 via-yellow-300 to-emerald-300"></div>
        
        {/* Timeline Stages */}
        <div className="grid grid-cols-5 gap-6 relative">
          {/* Stage 1 */}
          <div className="flex flex-col items-center group">
            <div className="text-center mb-2">
              <p className="text-gray-500">{new Date(journey.stages.stage1Date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white shadow-lg z-10 mb-6 group-hover:scale-110 transition-transform duration-300 border-4 border-white">
              <span className="text-xl font-bold">1</span>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-shadow duration-300 w-full border border-gray-100">
              <h3 className="text-red-600 mb-3 text-center">Before Service</h3>
              <p className="text-gray-700 leading-relaxed">{journey.beforeService}</p>
            </div>
          </div>

          {/* Stage 2 */}
          <div className="flex flex-col items-center group">
            <div className="text-center mb-2">
              <p className="text-gray-500">{new Date(journey.stages.stage2Date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white shadow-lg z-10 mb-6 group-hover:scale-110 transition-transform duration-300 border-4 border-white">
              <span className="text-xl font-bold">2</span>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-shadow duration-300 w-full border border-gray-100">
              <h3 className="text-orange-600 mb-3 text-center">Amount Provided</h3>
              <p className="text-gray-700 leading-relaxed">{journey.whenAmountProvided}</p>
            </div>
          </div>

          {/* Stage 3 */}
          <div className="flex flex-col items-center group">
            <div className="text-center mb-2">
              <p className="text-gray-500">{new Date(journey.stages.stage3Date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-yellow-500 rounded-full flex items-center justify-center text-white shadow-lg z-10 mb-6 group-hover:scale-110 transition-transform duration-300 border-4 border-white">
              <span className="text-xl font-bold">3</span>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-shadow duration-300 w-full border border-gray-100">
              <h3 className="text-amber-600 mb-3 text-center">Service Impact</h3>
              <p className="text-gray-700 leading-relaxed">{journey.serviceUsefulness}</p>
            </div>
          </div>

          {/* Stage 4 */}
          <div className="flex flex-col items-center group">
            <div className="text-center mb-2">
              <p className="text-gray-500">{new Date(journey.stages.stage4Date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg z-10 mb-6 group-hover:scale-110 transition-transform duration-300 border-4 border-white">
              <span className="text-xl font-bold">4</span>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-shadow duration-300 w-full border border-gray-100">
              <h3 className="text-green-600 mb-3 text-center">Current Earnings</h3>
              <p className="text-gray-700 leading-relaxed">
                <span className="block text-emerald-700 mb-1">₹{journey.currentEarnings.toLocaleString()}/month</span>
                Achieving financial independence through gainful employment.
              </p>
            </div>
          </div>

          {/* Stage 5 */}
          <div className="flex flex-col items-center group">
            <div className="text-center mb-2">
              <p className="text-gray-500">{new Date(journey.stages.stage5Date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white shadow-lg z-10 mb-6 group-hover:scale-110 transition-transform duration-300 border-4 border-white">
              <span className="text-xl font-bold">5</span>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-shadow duration-300 w-full border border-gray-100">
              <h3 className="text-emerald-600 mb-3 text-center">Future Outlook</h3>
              <p className="text-gray-700 leading-relaxed">{journey.futureUpgradeAbility}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}