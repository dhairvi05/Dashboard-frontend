// import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { StatsCards } from './dashboard/StatsCards';
// import { SpendingChart } from './dashboard/SpendingChart';
import { UtilizationChart } from './dashboard/UtilizationChart';
import { PatientsTable } from './dashboard/PatientsTable';
import { Header } from '../components/shared/Header';
import { HamburgerMenu } from '../components/shared/HamburgerMenu';
import '../styles/global.css';

interface DashboardProps {
      onLogout: () => void;
}

export function Dashboard({onLogout}: DashboardProps) {
  // const navigate = useNavigate();
  const [patientList, setPatientList] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const filteredPatients = patientList;
  const totalSpent = filteredPatients.reduce((sum, p) => sum + (p.moneySpent ?? 0), 0);
  const totalUsers = filteredPatients.length;
  const location = useLocation();

  useEffect(() => {
  const loadDashboardData = async () => {
    try {
      setLoading(true);
      await new Promise(res => setTimeout(res, 3000));
      console.log("API BASE URL =", import.meta.env.VITE_API_URL);
      const projParam = selectedProject === 'all' ? '' : `?projectId=${selectedProject}`;
      // 1️⃣ Fetch stages
      const stageRes = await fetch(`${import.meta.env.VITE_API_URL}/patients${projParam}`);
      const stageData = await stageRes.json();
      const stageMap = new Map<number, number>();
      stageData.forEach((p: any) => { 
        if(p?.id && p?.stage) {
          stageMap.set(Number(p.id), Number(p.stage));
        } 
      });

      // 2️⃣ Fetch old detailed data
      const res = await fetch(`${import.meta.env.VITE_API_URL}/clinicians-full${projParam}`);
      const rawData = await res.json();
      const data = Array.isArray(rawData) ? rawData : [];

      // 3️⃣ KEEP your old mapping, change ONLY stage
      const mappedPatients = data.filter((row: any) => row && row.p_id).map((row: any) => ({
        id: row.p_id?.toString(),
        name: row.p_name,
        age: row.age,
        moneySpent: Number(row.money_spent) || 0,
        project: `Project ${row.project_id}`,
        stage: stageMap.get(row.p_id)!,
        grippyId: row.g_id,

        profilePic:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400",

        dateOfFitment: row.issue_date?.split("T")[0],

        clinicName: row.cl_name,

        journey: {
          beforeService: "",
          whenAmountProvided: "",
          serviceUsefulness: "",
          currentEarnings: null,
          futureUpgradeAbility: "",
          stages: {},
        },

        processStages: {},

        service: {
          lastServiceCall: row.date_visited ? row.date_visited.split("T")[0] : null,
          nextServiceCall: row.next_service_call?.split("T")[0] ?? null, 
          daysWithoutIssues: null,
          lastUsedLocation: "",
        },

        grippyDevice: {
          grippyId: row.g_id,
          usageHours: row.usage_hours,
          maxTemp: row.max_temp,
          minTemp: row.min_temp,
          chargeCycle: row.charge_cycle,
          numberOfCycles: row.number_of_cycles,
          clinicVisited: true,
          dateVisit: row.date_visited ? row.date_visited.split("T")[0] : null,
          dateSent: row.date_sent ? row.date_sent.split("T")[0] : null,
          typeOfService: row.service_provided ?? null,
          usageHoursData: [],
        },

        analytics: {
          tempData: [],
          cycleData: [],
          motorLockData: [],
          fallsData: [],
          deviceData: [],
        },
      }));

      setPatientList(mappedPatients);
    } catch (err) {
      console.error("API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  loadDashboardData();
}, [selectedProject, location.pathname]);

if (loading) {
  return (
    <div className="h-screen w-screen bg-white flex items-center justify-center">
      <p className="text-gray-700 text-lg">Loading dashboard…</p>
      {/* <div className="animate-spin h-8 w-8 border-4 border-gray-300 border-t-gray-800 rounded-full" /> */}
    </div>
  );
}

  return (
    <div className="relative min-h-screen">
      <HamburgerMenu />
      <div className={`min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 transition-all duration-300 ${
    loading ? 'blur-sm pointer-events-none select-none' : ''}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-[20px]">
            <Header title="Patient Financial Overview" subtitle="Tracking service investment and patient progress" onLogout={onLogout} />
          </div>

          <StatsCards totalSpent={totalSpent} totalUsers={totalUsers} selectedProject={selectedProject} onProjectChange={setSelectedProject}/>
          <UtilizationChart patients={filteredPatients} />
          <PatientsTable patients={filteredPatients} />
        </div>
      </div>
      {loading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/60 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-gray-800" />
            <p className="text-gray-800 text-lg font-medium">Loading dashboard…</p>
          </div>
        </div>
      )}
    </div>
  );
}
