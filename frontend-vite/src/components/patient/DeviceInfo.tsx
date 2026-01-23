interface GrippyDevice {
  grippyId: string;
  usageHours: number | null;
  maxTemp: number | null;
  minTemp: number | null;
  chargeCycle: number | null;
  numberOfCycles: number | null;
  clinicVisited: boolean;
  dateVisit: string;
  typeOfService: string;
}

interface DeviceInfoProps {
  grippyDevice: GrippyDevice;
}

export function DeviceInfo({ grippyDevice }: DeviceInfoProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-8 mb-6">
      <h2 className="text-gray-900 mb-6">Grippy Device Information</h2>
      
      {/* Device Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
          <p className="text-gray-600 mb-1">Grippy ID</p>
          <p className="text-gray-900">{grippyDevice.grippyId}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
          <p className="text-gray-600 mb-1">Usage Hours</p>
          <p className="text-gray-900">{grippyDevice.usageHours !== null ? `${grippyDevice.usageHours}` : '—'} hrs</p>
        </div>
        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4">
          <p className="text-gray-600 mb-1">Max Temp</p>
          <p className="text-gray-900">{grippyDevice.maxTemp !== null ? `${grippyDevice.maxTemp}` : '—'}°C</p>
        </div>
        <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg p-4">
          <p className="text-gray-600 mb-1">Min Temp</p>
          <p className="text-gray-900">{grippyDevice.minTemp !== null ? `${grippyDevice.minTemp}` : '—'}°C</p>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-4">
          <p className="text-gray-600 mb-1">Charge Cycle</p>
          <p className="text-gray-900">{grippyDevice.chargeCycle}</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
          <p className="text-gray-600 mb-1">No. of Cycles</p>
          <p className="text-gray-900">{grippyDevice.numberOfCycles !== null ? grippyDevice.numberOfCycles : '—'}</p>
        </div>
        <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg p-4">
          <p className="text-gray-600 mb-1">Clinic Visited</p>
          <p className="text-gray-900">{grippyDevice.clinicVisited ? 'Yes' : 'No'}</p>
        </div>
        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg p-4">
          <p className="text-gray-600 mb-1">Date Visit</p>
          <p className="text-gray-900">{new Date(grippyDevice.dateVisit).toLocaleDateString()}</p>
        </div>
        <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-lg p-4 col-span-2 md:col-span-1">
          <p className="text-gray-600 mb-1">Type of Service</p>
          <p className="text-gray-900">{grippyDevice.typeOfService}</p>
        </div>
      </div>
    </div>
  );
}