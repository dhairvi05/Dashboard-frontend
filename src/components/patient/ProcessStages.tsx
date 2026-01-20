import { Check, X, Clock } from 'lucide-react';
import { formatDate } from '../ui/utils';

interface ProcessStage {
  completed: boolean;
  date: string | null;
  status: 'completed' | 'ongoing' | 'due';
  nextDue?: string;
}

interface ProcessStagesData {
  enquire: ProcessStage;
  evaluation: ProcessStage;
  rehabilitation: ProcessStage;
  demo: ProcessStage;
  trialFit: ProcessStage;
  fitment: ProcessStage;
  oneMonthFollowUp: ProcessStage;
  threeMonthFollowUp: ProcessStage;
}

interface ProcessStagesProps {
  processStages: ProcessStagesData;
}

const stages = [
  { key: 'enquire', title: 'Enquire' },
  { key: 'evaluation', title: 'Evaluation' },
  { key: 'rehabilitation', title: 'Rehabilitation' },
  { key: 'demo', title: 'Demo' },
  { key: 'trialFit', title: 'Trial Fit' },
  { key: 'fitment', title: 'Fitment' },
  { key: 'oneMonthFollowUp', title: '1-Month Follow Up' },
  { key: 'threeMonthFollowUp', title: '3-Month Follow Up' },
] as const;

// function getStageStatus(
//   stages: ProcessStagesData,
//   stageIndex: number
// ): 'completed' | 'ongoing' | 'due' {
//   const stageKeys = [
//     'enquire',
//     'evaluation',
//     'rehabilitation',
//     'demo',
//     'trialFit',
//     'fitment',
//     'oneMonthFollowUp',
//     'threeMonthFollowUp',
//   ] as const;

//   const currentIndex = stageKeys.findIndex((key) => !stages[key].completed);
//   if(currentIndex === -1) {
//     return 'completed';
//   }
//   if(stageIndex < currentIndex) {
//     return 'ongoing';
//   }
//   return 'due';

//   const currentStage = stages[stageKeys[stageIndex]];

//   if (currentStage.completed) {
//     return 'completed';
//   }

//   // First incomplete stage after completed ones = ongoing
//   if (stageIndex === 0) return 'ongoing';

//   const prevStage = stages[stageKeys[stageIndex - 1]];
//   if (prevStage.completed && !currentStage.completed) {
//     return 'ongoing';
//   }

//   return 'due';
// }

function StageCard({
  title,
  stage,
  stageNumber,
  status,
}: {
  title: string;
  stage: ProcessStage;
  stageNumber: number;
  status: 'completed' | 'ongoing' | 'due';
}) {
  const getStatusColors = () => {
    if (status === 'completed') {
      return {
        border: 'border-green-500',
        bg: 'bg-green-50',
        numberBg: 'bg-green-500',
        textColor: 'text-green-600',
        icon: <Check size={20} className="text-green-600" />,
      };
    }
    if (status === 'ongoing') {
      return {
        border: 'border-yellow-500',
        bg: 'bg-yellow-50',
        numberBg: 'bg-yellow-500',
        textColor: 'text-yellow-700',
        icon: <Clock size={20} className="text-yellow-600" />,
      };
    }
    return {
      border: 'border-red-400',
      bg: 'bg-red-50',
      numberBg: 'bg-red-400',
      textColor: 'text-red-600',
      icon: null,
    };
  };

  const colors = getStatusColors();

  return (
    <div className="flex flex-col items-center min-w-[200px]">
      {/* NUMBER CIRCLE */}
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shadow-md mb-3 ${colors.numberBg}`}
      >
        {stageNumber}
      </div>

      {/* CARD */}
      <div
        className={`w-full rounded-lg p-4 border-2 ${colors.border} ${colors.bg}`}
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-gray-800 font-medium">{title}</h3>
          {colors.icon}
        </div>

        <p className="text-gray-600 text-sm mb-1">
          Date: {formatDate(stage.date)}
        </p>

        <p className={`text-sm font-medium ${colors.textColor}`}>
          {status === 'completed'
            ? 'Completed'
            : status === 'ongoing'
            ? 'Ongoing'
            : 'Due'}
        </p>

        {stage.nextDue && (
          <p className="text-gray-500 text-sm mt-1">
            Next: {new Date(stage.nextDue).toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
}

export function ProcessStages({ processStages }: ProcessStagesProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-8 mb-6">
      <h2 className="text-gray-900 mb-6 text-center">Process Stages</h2>
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute top-6 left-0 right-0 h-1 bg-gradient-to-r from-red-300 via-yellow-300 to-green-300 rounded-full" />

        {/* Stage cards */}
        <div className="flex gap-6 overflow-x-auto pb-6 relative z-10">
          {stages.map((s, index) => (
            <StageCard
              key={s.key}
              title={s.title}
              stage={processStages[s.key]}
              stageNumber={index + 1}
              status={processStages[s.key].status}
            />
          ))}
        </div>
      </div>
    </div>
  );
}