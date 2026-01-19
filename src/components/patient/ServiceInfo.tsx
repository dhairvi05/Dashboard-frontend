import { Phone, MapPin, Clock, Calendar } from 'lucide-react';

interface Service {
  lastServiceCall: string;
  nextServiceCall: string;
  daysWithoutIssues: number;
  lastUsedLocation: string;
}

interface ServiceInfoProps {
  service: Service;
}

export function ServiceInfo({ service }: ServiceInfoProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-8 mb-6">
      <h2 className="text-gray-900 mb-6">Service Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Phone size={18} className="mr-2 text-blue-600" />
            <p className="text-gray-600">Last Service Call</p>
          </div>
          <p className="text-gray-900">{new Date(service.lastServiceCall).toLocaleDateString()}</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Calendar size={18} className="mr-2 text-green-600" />
            <p className="text-gray-600">Next Service Call</p>
          </div>
          <p className="text-gray-900">{new Date(service.nextServiceCall).toLocaleDateString()}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Clock size={18} className="mr-2 text-purple-600" />
            <p className="text-gray-600">Days Without Issues</p>
          </div>
          <p className="text-gray-900">{service.daysWithoutIssues} days</p>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <MapPin size={18} className="mr-2 text-orange-600" />
            <p className="text-gray-600">Last Used Location</p>
          </div>
          <p className="text-gray-900">{service.lastUsedLocation}</p>
        </div>
      </div>
    </div>
  );
}