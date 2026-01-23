import { Calendar, Shield, Hash, Building2 } from 'lucide-react';

interface Patient {
  profilePic: string;
  name: string;
  age: number;
  warrantyValidity: string;
  deviceSerialNumber: string;
  clinicName: string;
}

interface PatientHeaderProps {
  patient: Patient;
}

export function PatientHeader({ patient }: PatientHeaderProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-8 mb-6">
      <div className="flex items-start gap-6">
        <img
          src={patient.profilePic}
          alt={patient.name}
          className="w-24 h-24 rounded-full object-cover"
        />
        <div className="flex-1">
          <h1 className="text-gray-900 mb-4">{patient.name}</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-center text-gray-700">
              <Calendar size={18} className="mr-2 text-blue-600" />
              <div>
                <p className="text-gray-600">Age</p>
                <p>{patient.age} years</p>
              </div>
            </div>
            <div className="flex items-center text-gray-700">
              <Shield size={18} className="mr-2 text-green-600" />
              <div>
                <p className="text-gray-600">Warranty Valid Until</p>
                <p>{new Date(patient.warrantyValidity).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center text-gray-700">
              <Hash size={18} className="mr-2 text-purple-600" />
              <div>
                <p className="text-gray-600">Device Serial Number</p>
                <p>{patient.deviceSerialNumber}</p>
              </div>
            </div>
            <div className="flex items-center text-gray-700">
              <Building2 size={18} className="mr-2 text-orange-600" />
              <div>
                <p className="text-gray-600">Clinic Name</p>
                <p>{patient.clinicName}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}