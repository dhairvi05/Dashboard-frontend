import { useNavigate } from 'react-router-dom';

interface Patient {
  id: string;
  name: string;
  profilePic?: string;
  moneySpent: number;
  stage: number;
  project: string;
  grippyId: number | null,
}

interface PatientsTableProps {
  patients: Patient[];
}

export function PatientsTable({ patients }: PatientsTableProps) {
  const navigate = useNavigate();

  const getStageColor = (stage: number) => {
    if (stage === 1) return 'bg-red-100 text-red-800';
    if (stage === 2) return 'bg-orange-100 text-orange-800';
    if (stage === 3) return 'bg-yellow-100 text-yellow-800';
    if (stage === 4) return 'bg-lime-100 text-lime-800';
    if (stage === 5) return 'bg-teal-100 text-teal-800';
    if (stage === 6) return 'bg-blue-100 text-blue-800';
    if (stage === 7) return 'bg-indigo-100 text-indigo-800';
    if (stage === 8) return 'bg-purple-100 text-purple-800';
    return 'bg-green-100 text-green-800';
  };

  const STAGE_LABELS = [
  'Enquire',
  'Evaluation',
  'Rehabilitation',
  'Demo',
  'Trial Fit',
  'Fitment',
  '1-Month Follow Up',
  '3-Month Follow Up',
];

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-gray-900">Patient Details</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-gray-600">Patient Name</th>
              <th className="px-6 py-3 text-left text-gray-600">Project</th>
              <th className="px-6 py-3 text-left text-gray-600">Money Spent</th>
              <th className="px-6 py-3 text-left text-gray-600">Current Stage</th>
              <th className="px-6 py-3 text-left text-gray-600">Status</th>

            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {patients.map((patient) => {
              {console.log("PATIENT STAGE:", patient.name, patient.stage)}
              return (
              <tr
                key={patient.id}
                onClick={() => {
                  navigate(`/patient/${patient.id}`);
                }}
                className="hover:bg-blue-50 cursor-pointer transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    {patient.profilePic && (
                      <img
                      src={patient.profilePic}
                      alt={patient.name}
                      className="w-10 h-10 rounded-full object-cover mr-3"
                    />)}
                    <span className="text-gray-900">{patient.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-700">{patient.project}</td>
                <td className="px-6 py-4 text-gray-900">
                  ₹{patient.moneySpent.toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full ${getStageColor(patient.stage)}`}>
                    {STAGE_LABELS[patient.stage - 1] ?? 'Unknown Stage'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className={`w-2 h-2 bg-green-500 rounded-full mr-2 ${patient.grippyId ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                    <span className="text-gray-600">{patient.grippyId ? 'Active' : 'Inactive'}</span>
                  </div>
                </td>
              </tr>
            );
          })}
          </tbody>
        </table>
      </div>
    </div>
  );
}