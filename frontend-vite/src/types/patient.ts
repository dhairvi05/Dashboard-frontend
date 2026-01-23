export interface Patient {
  id: string;
  name: string;
  age: number | null;
  moneySpent: number;
  project?: string;
  stage?: number;
  profilePic?: string;
  dateOfFitment?: string;
  clinicName?: string;

  journey?: any;
  processStages?: any;
  service?: any;
  grippyDevice?: any;
  analytics?: any;
}
