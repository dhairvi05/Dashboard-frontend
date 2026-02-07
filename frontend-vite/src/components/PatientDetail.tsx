import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';
import { PatientHeader } from './patient/PatientHeader';
import { JourneyTimeline } from './patient/JourneyTimeline';
import { ProcessStages } from './patient/ProcessStages';
import { DeviceInfo } from './patient/DeviceInfo';
import { AnalyticsTabs } from './patient/AnalyticsTabs';
import { ServiceInfo } from './patient/ServiceInfo';
import { Header } from './shared/Header';

interface PatientDetailProps {
  onLogout: () => void;
}
// const abortRef = useRef<AbortController | null>(null);

const calculateAverageUsage = (data: { hours: number }[]) => {
  if(!data || data.length === 0) return null;
  const total = data.reduce((sum, d) => sum + d.hours, 0);
  return Math.round(total / data.length);
};

const calculateMaxTemp = (data: { temp: number}[]) => {
  if(!data || data.length === 0) return null;
  return Math.max(...data.map(d => d.temp));
};

const calculateMinTemp = (data: { temp: number}[]) => {
  if (!data || data.length === 0) return null;
  return Math.min(...data.map(d => d.temp));
};

const calculateTotalCycles = (data: { cycles: number }[]) => {
  if(!data || data.length === 0) return null;
  return data.reduce((sum, d) => sum + d.cycles, 0);
};

type Stage = {
  completed: boolean;
  date: string | null;
  status: 'completed' | 'ongoing' | 'due';
};

type StageKey =
  | 'enquire'
  | 'evaluation'
  | 'rehabilitation'
  | 'demo'
  | 'trialFit'
  | 'fitment'
  | 'oneMonthFollowUp'
  | 'threeMonthFollowUp';

export function PatientDetail({onLogout}: PatientDetailProps) {
  const [patient, setPatient] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [graphsLoading, setGraphsLoading] = useState(0);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    setPatient(null);
  }, [id]);

  useEffect(() => {
    if(!id) return;
    window.dataLayer?.push?.({
      event: 'patient_open',
      patient_id: id,
      });
  }, [id]);

  //clinician full data fetch
  useEffect(() => {
    if(!id) return;
    setLoading(true);
  fetch(`${import.meta.env.VITE_API_URL}/clinicians-full`)
  .then(res => res.json())
  .then(data => {
    const row = data.find((p: any) => p.p_id.toString() === id);

    if (!row) return;
    
    const mappedPatient = {
      id: row.p_id.toString(),
      name: row.p_name,
      age: row.age ?? null, 
      moneySpent: Number(row.money_spent) || 0,
      stage: 3,

      profilePic:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400",

      dateOfFitment: row.issue_date?.split("T")[0],
      warrantyValidity: "2026-03-15",

      clinicName: row.cl_name,

      journey: {
        beforeService:
          "Limited mobility before intervention.",
        whenAmountProvided:
          "Funding provided for prosthetic fitting.",
        serviceUsefulness:
          "Improved independence and confidence.",
        currentEarnings: 18000,
        futureUpgradeAbility:
          "Expected to self-fund upgrades within 2 years.",
        stages: {},
      },

        service: {
           lastServiceCall: null,
           nextServiceCall: null,
           daysWithoutIssues: null,
           lastUsedLocation: "—",
        },

      grippyDevice: {
        grippyId: row.g_id,
        chargeCycle: row.charge_cycle ?? null,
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
    };

    setPatient((prev: any) => ({
      ...prev,
      ...mappedPatient,
      analytics: prev?.analytics ?? mappedPatient.analytics,
      grippyDevice: {
        ...mappedPatient.grippyDevice,
        ...prev?.grippyDevice,
      },
    }));

  const calculateProcessStageDates = () => {
  const enquire = new Date();

  const evaluation = new Date(enquire);
  evaluation.setDate(evaluation.getDate() + 7);

  const rehabilitation = new Date(evaluation);
  rehabilitation.setDate(rehabilitation.getDate() + 2);

  const demo = new Date(rehabilitation);
  demo.setDate(demo.getDate() + 1);

  const trialFit = new Date(demo);
  trialFit.setDate(trialFit.getDate() + 1);

  const fitment = new Date(trialFit);
  fitment.setDate(fitment.getDate() + 1);

  const oneMonthFollowUp = new Date(fitment);
  oneMonthFollowUp.setMonth(oneMonthFollowUp.getMonth() + 1);

  const threeMonthFollowUp = new Date(oneMonthFollowUp);
  threeMonthFollowUp.setMonth(threeMonthFollowUp.getMonth() + 3);

  const toISO = (d: Date) => d.toISOString().split("T")[0];

  return {
    enquire: toISO(enquire),
    evaluation: toISO(evaluation),
    rehabilitation: toISO(rehabilitation),
    demo: toISO(demo),
    trialFit: toISO(trialFit),
    fitment: toISO(fitment),
    oneMonthFollowUp: toISO(oneMonthFollowUp),
    threeMonthFollowUp: toISO(threeMonthFollowUp),
  };
};

    fetch(`${import.meta.env.VITE_API_URL}/patients/${id}/stages`)
    .then(res => res.json())
    .then(stageData => {
  const dates = calculateProcessStageDates();

  const calculatedStages: Record<StageKey, Stage> = {
    enquire: {
      completed: stageData.enquire?.completed ?? false,
      status: stageData.enquire?.status ?? 'completed',
      date: dates.enquire,
    },
    evaluation: {
      completed: stageData.evaluation?.completed ?? false,
      status: stageData.evaluation?.status ?? 'completed',
      date: dates.evaluation,
    },
    rehabilitation: {
      completed: stageData.rehabilitation?.completed ?? false,
      status: stageData.rehabilitation?.status ?? 'completed',
      date: dates.rehabilitation,
    },
    demo: {
      completed: stageData.demo?.completed ?? false,
      status: stageData.demo?.status ?? 'ongoing',
      date: dates.demo,
    },
    trialFit: {
      completed: stageData.trialFit?.completed ?? false,
      status: stageData.trialFit?.status ?? 'due',
      date: dates.trialFit,
    },
    fitment: {
      completed: stageData.fitment?.completed ?? false,
      status: stageData.fitment?.status ?? 'due',
      date: dates.fitment,
    },
    oneMonthFollowUp: {
      completed: stageData.oneMonthFollowUp?.completed ?? false,
      status: stageData.oneMonthFollowUp?.status ?? 'due',
      date: dates.oneMonthFollowUp,
    },
    threeMonthFollowUp: {
      completed: stageData.threeMonthFollowUp?.completed ?? false,
      status: stageData.threeMonthFollowUp?.status ?? 'due',
      date: dates.threeMonthFollowUp,
    },
  };

  setPatient((prev: any) => ({
    ...prev,
    processStages: calculatedStages,
  }));
})
.catch(err => {
  console.error("Process stages fetch error:", err);
})
.finally(() => {
    setLoading(false);
});
  });
}, [id]);

  useEffect(() => {
    if(!id) return;
    fetch(`${import.meta.env.VITE_API_URL}/patients/${id}/service-info`)
    .then(res => res.json())
    .then((serviceData) => {
      setPatient((prev: any) => {
        if(!prev) return prev;
        return {
          ...prev,
          service: {
            lastServiceCall: serviceData.lastServiceCall ? serviceData.lastServiceCall.split("T")[0] : null,
            nextServiceCall: serviceData.nextServiceCall ? serviceData.nextServiceCall.split("T")[0] : null,
            daysWithoutIssues: serviceData.daysWithoutIssues,
            lastUsedLocation: prev.service?.lastUsedLocation ?? "-",
          },
        };
      });
    })
    .catch(err => {
      console.error("Service Info fetch error:", err);
    });
  }, [id]);

  // usage graph fetch
  useEffect(() => {
    if(!id) return;
    setGraphsLoading(prev => prev + 1);
    fetch(`${import.meta.env.VITE_API_URL}/patients/${id}/usage-graph`)
    .then(res => res.json())
    .then((usageData) => {
      const avgUsage = calculateAverageUsage(usageData);
      setPatient((prev: any) => {
        if(!prev) return prev;
        return {
          ...prev,
          grippyDevice: {
            ...prev.grippyDevice,
            usageHoursData: usageData,
            usageHours: avgUsage,
          },
        };
      });
    })
    .catch(console.error)
    .finally(() => {
      setGraphsLoading(prev => prev - 1);
    });
  }, [id]);

  // temperature graph fetch
  useEffect(() => {
    if(!id) return;
    setGraphsLoading(prev => prev + 1);
    fetch(`${import.meta.env.VITE_API_URL}/patients/${id}/temperature-graph`)
    .then(res => res.json())
    .then((tempData) => {
      const maxTemp = calculateMaxTemp(tempData);
      const minTemp = calculateMinTemp(tempData);
      setPatient((prev: any) => {
        if(!prev) return prev;
        return {
          ...prev,
          analytics: {
            ...prev.analytics,
            tempData: tempData,
          },
          grippyDevice: {
            ...prev.grippyDevice,
            maxTemp,
            minTemp,
          },
        };
      });
    })
    .catch(console.error)
    .finally(() => {
      setGraphsLoading(prev => prev - 1);
    });
  }, [id]);

  // cycles graph fetch
  useEffect(() =>{
    if(!id) return;
    setGraphsLoading(prev => prev + 1);
    fetch(`${import.meta.env.VITE_API_URL}/patients/${id}/cycles-graph`)
    .then(res => res.json())
    .then((cycleData) => {
      const totalCycles = calculateTotalCycles(cycleData);
      setPatient((prev: any) => {
        if(!prev) return prev;
        return {
          ...prev,
          analytics: {
            ...prev.analytics,
            cycleData: cycleData,
          },
          grippyDevice: {
            ...prev.grippyDevice,
            numberOfCycles: totalCycles,
          },
        };
      });
    })
    .catch(console.error)
    .finally(() => {
      setGraphsLoading(prev => prev - 1);
    });
  }, [id]);

  // motor lock graph fetch
  useEffect(() => {
  if (!id) return;
  setGraphsLoading(prev => prev + 1);
  fetch(`${import.meta.env.VITE_API_URL}/patients/${id}/motor-lock-graph`)
    .then(res => res.json())
    .then((motorLockData) => {
      setPatient((prev: any) => {
        if (!prev) return prev;

        return {
          ...prev,
          analytics: {
            ...prev.analytics,
            motorLockData: motorLockData, 
          },
        };
      });
    })
    .catch(console.error)
    .finally(() => {
      setGraphsLoading(prev => prev - 1);
    });
}, [id]);

// falls graph fetch
  useEffect(() => {
  if (!id) return;
  setGraphsLoading(prev => prev + 1);
  fetch(`${import.meta.env.VITE_API_URL}/patients/${id}/falls-graph`)
    .then(res => res.json())
    .then((fallsData) => {
      setPatient((prev: any) => {
        if (!prev) return prev;

        return {
          ...prev,
          analytics: {
            ...prev.analytics,
            fallsData: fallsData, 
          },
        };
      });
    })
    .catch(console.error)
    .finally(() => {
      setGraphsLoading(prev => prev - 1);
    });
}, [id]);

if (loading || graphsLoading > 0) {
  return (
    <div className="h-screen bg-white flex items-center justify-center">
      Loading patient…
    </div>
  );
}

  if (!patient) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-900 mb-4">Patient not found</p>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if(!patient.processStages) {
    return null;
  }

  console.log("API URL =", import.meta.env.VITE_API_URL);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        <Header 
          title={`Patient Profile: ${patient.name}`}
          subtitle="Detailed information and analytics"
          onLogout={onLogout}
        />
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-gray-700 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Dashboard
        </button>

        <PatientHeader patient={patient} />
        <ProcessStages processStages={patient.processStages} />
        <JourneyTimeline journey={patient.journey} fitmentCompleted={patient.processStages.fitment.completed} />
        <DeviceInfo grippyDevice={patient.grippyDevice} />
        <AnalyticsTabs 
          patientId={patient.id}
          usageHoursData={patient.grippyDevice.usageHoursData}
          analytics={patient.analytics}
        />
        <ServiceInfo service={patient.service} />
      </div>
    </div>
  );
}