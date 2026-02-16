import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Trash2, Plus, ArrowLeft } from 'lucide-react';
import { Header } from './shared/Header';

interface Patient {
  id: string;
  name: string;
  age: number;
  email: string;
  phone: number;
  date_issued: Date;
  moneySpent: number;
  stage: number;
  project: string;
}

export function Admin({ onLogout }: { onLogout: () => void }) {
  const navigate = useNavigate();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: '',
    age: '',
    email: '',
    phone: '',
    date_issued: '',
    moneySpent: '',
    stage: '',
    project: '',
  });

  const mapPatient = (p: any) => ({
  id: p.id?.toString(),
  name: p.name,
  age: Number(p.age) || 0,
  email: p.email,
  phone: Number(p.phone) || 0,
  date_issued: p.date_issued ? new Date(p.date_issued) : new Date(),
  moneySpent: Number(p.moneySpent) || 0,
  stage: p.stage ?? 1,
  project:
    p.project ??
    p.project_name ??       // backend JOIN case
    (p.project_id ? `Project ${p.project_id}` : "—"),
  });

  useEffect(() => {
    const fetchAdminPatients = async () => {
        try {
            console.log("API BASE URL =", import.meta.env.VITE_API_URL);
            const res = await fetch(`${import.meta.env.VITE_API_URL}/patients`);
            const data = await res.json();
            console.log("ADMIN /patients RAW DATA:", data);
            setPatients(Array.isArray(data) ? data.map(mapPatient) : []);
      } catch (err) {
        console.error("Admin fetch error:", err);
      }
    };
    fetchAdminPatients();
  }, []);

  const handleAddPatient = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/patients`, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: newPatient.name,
          age: Number(newPatient.age),
          email: newPatient.email,
          phone: Number(newPatient.phone),
          date_issued: newPatient.date_issued,                                                                                          
          moneySpent: Number(newPatient.moneySpent),
          stage: Number(newPatient.stage),
          projectId: Number(newPatient.project),
        }),
      });
      if(!res.ok) {
        throw new Error("Failed to add patient");
      }
      const refreshed = await fetch(`${import.meta.env.VITE_API_URL}/patients`);
      const data = await refreshed.json();
      setPatients(Array.isArray(data) ? data.map(mapPatient) : []);
      setShowAddForm(false);
      setNewPatient({ name: '', age: '', email: '', phone: '', date_issued: '',  moneySpent: '', stage: '', project: '' });
    } catch (err) {
      console.error("Error adding patient:", err);
      alert("Failed to add patient. Please try again.");
    }
  };

  const handleDeletePatient = async (id: string) => {
    console.log("Deleting patient with ID:", id);
    if (!window.confirm('Are you sure you want to delete this patient?')) return;
    try  {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/patients/${id}`, { method: 'DELETE' });
      console.log("Delete response status:", res.status);
      if (!res.ok) throw new Error();
      const refreshed = await fetch(`${import.meta.env.VITE_API_URL}/patients`);
      const data = await refreshed.json();
      setPatients(Array.isArray(data) ? data.map(mapPatient) : []);
    } catch (err) {
      alert("Failed to delete patient. Please try again.");
      console.error("Error deleting patient:", err);
    }
  };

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
    <div className="min-h-screen bg-gray-50">
      <Header title=" " onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>
          
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
              <p className="text-gray-600 mt-1">Manage all patient records</p>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Add Patient
            </button>
          </div>
        </div>

        {/* Add Patient Form Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Patient</h2>
              <form onSubmit={handleAddPatient} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    value={newPatient.name}
                    onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Age *
                  </label>
                  <input
                    type="number"
                    value={newPatient.age}
                    onChange={(e) => setNewPatient({ ...newPatient, age: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={newPatient.email}
                    onChange={(e) => setNewPatient({ ...newPatient, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={newPatient.phone}
                    onChange={(e) => setNewPatient({ ...newPatient, phone: e.target.value.replace(/\D/g, '') })}
                    pattern='[6-9]{1}[0-9]{9}'
                    maxLength={10}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date Issued *
                  </label>
                  <input
                    type="date"
                    value={newPatient.date_issued}
                    onChange={(e) => setNewPatient({ ...newPatient, date_issued: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Money Spent (₹) *
                  </label>
                  <input
                    type="number"
                    value={newPatient.moneySpent}
                    onChange={(e) => setNewPatient({ ...newPatient, moneySpent: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Stage (1-7) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="7"
                    value={newPatient.stage}
                    onChange={(e) => setNewPatient({ ...newPatient, stage: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Project *
                  </label>
                  <input
                    type="number"
                    value={newPatient.project}
                    onChange={(e) => setNewPatient({ ...newPatient, project: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder='Project ID'
                    required
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Add Patient
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false);
                      setNewPatient({ name: '', age: '', email: '', phone: '', date_issued: '', moneySpent: '', stage: '', project: '' });
                    }}
                    className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Patients Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Money Spent</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Stage</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Project</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {patients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-900">{patient.id}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{patient.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">₹{patient.moneySpent.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full ${getStageColor(patient.stage)}`}>
                        {STAGE_LABELS[patient.stage - 1] ?? 'Unknown Stage'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{patient.project}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDeletePatient(patient.id)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                        title="Delete patient"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
                {patients.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                      No patients found. Click "Add Patient" to create a new record.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Card */}
        <div className="mt-6 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-600">Total Patients</p>
              <p className="text-2xl font-bold text-blue-600">{patients.length}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Spending</p>
              <p className="text-2xl font-bold text-blue-600">
                ₹{patients.reduce((sum, p) => sum + p.moneySpent, 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
