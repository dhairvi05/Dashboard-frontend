import { Users, TrendingUp, Folder } from 'lucide-react';

interface StatsCardsProps {
  totalSpent: number;
  totalUsers: number;
  selectedProject: string;
  onProjectChange: (project: string) => void;
}

export function StatsCards({ totalSpent, totalUsers, selectedProject, onProjectChange }: StatsCardsProps) {
  const projects = [
    { id: 'all', name: 'All Projects'},
    { id: '1', name: 'Project 1'},
    { id: '2', name: 'Project 2'},
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 mb-1">Total Investment</p>
            <p className="text-gray-900">₹{totalSpent.toLocaleString()}</p>
          </div>
          <div className="bg-blue-100 p-3 rounded-lg">
            <TrendingUp className="text-blue-600" size={24} />
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 mb-1">Total Patients</p>
            <p className="text-gray-900">{totalUsers}</p>
          </div>
          <div className="bg-green-100 p-3 rounded-lg">
            <Users className="text-green-600" size={24} />
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-gray-600 mb-2">Project</p>
            <select
              value={selectedProject}
              onChange={(e) => onProjectChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
            >
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>
          <div className="bg-purple-100 p-3 rounded-lg ml-3">
            <Folder className="text-purple-600" size={24} />
          </div>
        </div>
      </div>
    </div>
  );
}