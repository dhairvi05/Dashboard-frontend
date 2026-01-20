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

interface ServiceData {
  lastServiceCall: string | null;
  nextServiceCall: string | null;
  daysWithoutIssues: number | null;
  lastUsedLocation: string;
}

// const STAGE_OFFSETS = {
//   enquire: 0,
//   evaluation: 0,
//   rehabilitation: 2,
//   demo: 2,
//   trialFit: 2,
//   fitment: 2,
//   oneMonthFollowUp: 30,
//   threeMonthFollowUp: 90,
// };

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
  const { id } = useParams();
  const navigate = useNavigate();
  
  // const calculateDaysWithoutIssues = (lastServiceDate: string | null) => {
  //   if(!lastServiceDate) return null;

  //   const last = new Date(lastServiceDate);
  //   const today = new Date();
  //   const diffTime = today.getTime() - last.getTime();
  //   return Math.floor(diffTime / (1000*60*60*24));
  // };

  const addDays = (date: Date, days: number) => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};

const addMonths = (date: Date, months: number) => {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
};

const toISODate = (date: Date) => date.toISOString().split('T')[0];

  useEffect(() => {
    if(!id) return;
    window.dataLayer.push({
      event: 'patient_open',
      patient_id: id,
      });
  }, [id]);

  //clinician full data fetch
  useEffect(() => {
  fetch(`${process.env.REACT_APP_API_URL}/clinicians-full`)
  .then(res => res.json())
  .then(data => {
    const row = data.find((p: any) => p.p_id.toString() === id);

    if (!row) return;

    const today = new Date();
    const evaluationDate = today;
    const rehabilitationDate = addDays(evaluationDate, 1);
    const demoDate = addDays(rehabilitationDate, 1);
    const trialFitDate = addDays(demoDate, 1);
    const fitmentDate = addDays(trialFitDate, 1);
    const oneMonthFollowUpDate = addMonths(fitmentDate, 1);
    const threeMonthFollowUpDate = addMonths(oneMonthFollowUpDate, 3);

    // const generatedProcessStages = {
    //   enquire: {
    //     completed: false,
    //     date: null,
    //   },
    //   evaluation: {
    //     completed: true,
    //     date: toISODate(evaluationDate),
    //   },
    //   rehabilitation: {
    //     completed: false,
    //     date: toISODate(rehabilitationDate),
    //   },
    //   demo: {
    //     completed: false,
    //     date: toISODate(demoDate),
    //   },
    //   trialFit: {
    //     completed: false,
    //     date: toISODate(trialFitDate),
    //   },
    //   fitment: {
    //     completed: false,
    //     date: toISODate(fitmentDate),
    //   },
    //   oneMonthFollowUp: {
    //     completed: false,
    //     date: toISODate(oneMonthFollowUpDate),
    //   },
    //   threeMonthFollowUp: {
    //     completed: false,
    //     date: toISODate(threeMonthFollowUpDate),
    //   },
    // };
    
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

      // service: {
      //   lastServiceCall: row.date_visited?.split("T")[0],
      //   nextServiceCall: row.next_service_call?.split("T")[0] ?? null,
      //   daysWithoutIssues: calculateDaysWithoutIssues(row.date_visited?.split("T")[0] ?? null),
      //   lastUsedLocation: row.last_used_location ?? "—",
      // },

        service: {
           lastServiceCall: null,
           nextServiceCall: null,
           daysWithoutIssues: null,
           lastUsedLocation: "—",
        },

      grippyDevice: {
        grippyId: row.g_id,
        usageHours: row.usage_hours ?? null,
        maxTemp: row.max_temp ?? null,
        minTemp: row.min_temp ?? null,
        chargeCycle: row.charge_cycles ?? null,
        numberOfCycles: row.number_of_cycles ?? null,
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

    setPatient(mappedPatient);

    const EMPTY_STAGE = { completed: false, date: null };

    const DEFAULT_PROCESS_STAGES: Record<StageKey, Stage> = {
      enquire: { completed: false, date: null, status: 'due' },
      evaluation: { completed: false, date: null, status: 'due' },
      rehabilitation: { completed: false, date: null, status: 'due' },
      demo: { completed: false, date: null, status: 'due' },
      trialFit: { completed: false, date: null, status: 'due' },
      fitment: { completed: false, date: null, status: 'due' },
      oneMonthFollowUp: { completed: false, date: null, status: 'due' },
      threeMonthFollowUp: { completed: false, date: null, status: 'due' },
    };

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

    fetch(`${process.env.REACT_APP_API_URL}/patients/${id}/stages`)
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
});
  });
}, [id]);

  useEffect(() => {
    if(!id) return;
    fetch(`${process.env.REACT_APP_API_URL}/patients/${id}/service-info`)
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
    fetch(`${process.env.REACT_APP_API_URL}/patients/${id}/usage-graph`)
    .then(res => res.json())
    .then((usageData) => {
      setPatient((prev: any) => {
        if(!prev) return prev;
        return {
          ...prev,
          grippyDevice: {
            ...prev.grippyDevice,
            usageHoursData: usageData,
          },
        };
      });
    })
    .catch (err => {
      console.error("Usage Hours fetch error:", err);
    });
  }, [id]);

  // temperature graph fetch
  useEffect(() => {
    if(!id) return;
    fetch(`${process.env.REACT_APP_API_URL}/patients/${id}/temperature-graph`)
    .then(res => res.json())
    .then((tempData) => {
      setPatient((prev: any) => {
        if(!prev) return prev;
        return {
          ...prev,
          analytics: {
            ...prev.analytics,
            tempData: tempData,
          },
        };
      });
    })
    .catch(err => {
      console.error("Temperature graph fetch error:", err);
    });
  }, [id]);

  // cycles graph fetch
  useEffect(() =>{
    if(!id) return;
    fetch(`${process.env.REACT_APP_API_URL}/patients/${id}/cycles-graph`)
    .then(res => res.json())
    .then((cycleData) => {
      setPatient((prev: any) => {
        if(!prev) return prev;
        return {
          ...prev,
          analytics: {
            ...prev.analytics,
            cycleData: cycleData,
          },
        };
      });
    })
    .catch(err => {
      console.error("Cycles graph fetch error:", err);
    });
  }, [id]);

  // motor lock graph fetch
  useEffect(() => {
  if (!id) return;

  fetch(`${process.env.REACT_APP_API_URL}/patients/${id}/motor-lock-graph`)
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
    .catch(err => {
      console.error("Motor lock graph fetch error:", err);
    });
}, [id]);

// falls graph fetch
  useEffect(() => {
  if (!id) return;

  fetch(`${process.env.REACT_APP_API_URL}/patients/${id}/falls-graph`)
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
    .catch(err => {
      console.error("Falls graph fetch error:", err);
    });
}, [id]);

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



  const COLORS = ['#3b82f6', '#10b981'];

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