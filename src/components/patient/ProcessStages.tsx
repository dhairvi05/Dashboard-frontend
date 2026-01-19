import { Check, X } from 'lucide-react';
import { formatDate } from '../ui/utils';

interface ProcessStage {
  completed: boolean;
  date: string | null;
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

function StageCard({ title, stage }: { title: string; stage: ProcessStage }) {
  return (
    <div className={`min-w-[180px] flex-shrink-0 rounded-lg p-4 border-2 ${stage.completed ? 'border-green-500 bg-green-50' : 'border-gray-300 bg-gray-50'}`}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-gray-800">{title}</h3>
        {stage.completed ? (
          <Check size={20} className="text-green-600" />
        ) : (
          <X size={20} className="text-gray-400" />
        )}
      </div>
      <p className="text-gray-600 mb-1">Date: {formatDate(stage.date)}</p>
      <p className={`${stage.completed ? 'text-green-600' : 'text-gray-500'}`}>
        {stage.completed ? 'Completed' : 'Due'}
      </p>
      {stage.nextDue && (
        <p className="text-gray-500 mt-1">Next: {new Date(stage.nextDue).toLocaleDateString()}</p>
      )}
    </div>
  );
}

export function ProcessStages({ processStages }: ProcessStagesProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-8 mb-6">
      <h2 className="text-gray-900 mb-6 text-center">Service Process Stages</h2>
      <div className="flex gap-3 overflow-x-auto pb-4">
        <StageCard title="Enquire" stage={processStages.enquire} />
        <StageCard title="Evaluation" stage={processStages.evaluation} />
        <StageCard title="Rehabilitation" stage={processStages.rehabilitation} />
        <StageCard title="Demo" stage={processStages.demo} />
        <StageCard title="Trial Fit" stage={processStages.trialFit} />
        <StageCard title="Fitment" stage={processStages.fitment} />
        <StageCard title="1-Month Follow Up" stage={processStages.oneMonthFollowUp} />
        <StageCard title="3-Month Follow Up" stage={processStages.threeMonthFollowUp} />
      </div>
    </div>
  );
}