import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { StatsCards } from './dashboard/StatsCards';
// import { SpendingChart } from './dashboard/SpendingChart';
import { UtilizationChart } from './dashboard/UtilizationChart';
import { PatientsTable } from './dashboard/PatientsTable';
import { Header } from '../components/shared/Header';
import '../styles/global.css';

interface DashboardProps {
      onLogout: () => void;
}

export function Dashboard({onLogout}: DashboardProps) {
  const navigate = useNavigate();
  const [patientList, setPatientList] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<string>('all');
  const filteredPatients = patientList;
  const totalSpent = filteredPatients.reduce((sum, p) => sum + (p.moneySpent ?? 0), 0);
  const totalUsers = filteredPatients.length;

  // Prepare data for the graph - cumulative spending over patients
  // const graphData = [...patientList]
  //   .sort((a, b) => new Date(a.dateOfFitment || "").getTime() - new Date(b.dateOfFitment || "").getTime())
  //   .map((patient, index) => ({
  //     name: patient.name?.split(' ')[0] ?? "",
  //     amount: patient.moneySpent ?? 0,
  //     cumulative: patientList.slice(0, index + 1).reduce((sum, p) => sum + (p.moneySpent ?? 0), 0)
  //   }));



  useEffect(() => {
  const loadDashboardData = async () => {
    try {
      const projParam = selectedProject === 'all' ? '' : `?projectId=${selectedProject}`;
      // 1️⃣ Fetch stages
      const stageRes = await fetch(`${process.env.REACT_APP_API_URL}/patients/${projParam}`);
      const stageData = await stageRes.json();

      const stageMap = new Map<string, number>();
      stageData.forEach((p: any) => {
        stageMap.set(p.id, p.stage);
      });

      // 2️⃣ Fetch old detailed data
      const res = await fetch(`${process.env.REACT_APP_API_URL}/clinicians-full${projParam}`);
      const data = await res.json();

      // 3️⃣ KEEP your old mapping, change ONLY stage
      const mappedPatients = data.map((row: any) => ({
        id: row.p_id?.toString(),
        name: row.p_name,
        age: row.age,
        moneySpent: Number(row.money_spent) || 0,
        project: `Project ${row.project_id}`,

        // ✅ THIS IS THE IMPORTANT LINE
        stage: stageMap.get(row.p_id?.toString()) ?? 1,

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
    }
  };

  loadDashboardData();
}, [selectedProject]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        <Header 
          title="Patient Financial Overview" 
          subtitle="Tracking service investment and patient progress"
          onLogout={onLogout}
        />

        <StatsCards totalSpent={totalSpent} totalUsers={totalUsers} selectedProject={selectedProject} onProjectChange={setSelectedProject}/>
        <UtilizationChart patients={filteredPatients} />
        <PatientsTable patients={filteredPatients} />
      </div>
    </div>
  );
}
