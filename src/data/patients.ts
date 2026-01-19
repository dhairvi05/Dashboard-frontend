export interface Patient {
  id: string;
  name: string;
  age: number;
  moneySpent: number;
  stage: number;
  profilePic: string;
  dateOfFitment: string;
  warrantyValidity: string;
  deviceSerialNumber: string;
  clinicName: string;
  journey: {
    beforeService: string;
    whenAmountProvided: string;
    serviceUsefulness: string;
    currentEarnings: number;
    futureUpgradeAbility: string;
    stages: {
      stage1Date: string;
      stage2Date: string;
      stage3Date: string;
      stage4Date: string;
      stage5Date: string;
    };
  };
  processStages: {
    enquire: {
      completed: boolean;
      date: string;
      nextDue?: string;
    };
    evaluation: {
      completed: boolean;
      date: string;
      nextDue?: string;
    };
    rehabilitation: {
      completed: boolean;
      date: string;
      nextDue?: string;
    };
    demo: {
      completed: boolean;
      date: string;
      nextDue?: string;
    };
    trialFit: {
      completed: boolean;
      date: string;
      nextDue?: string;
    };
    fitment: {
      completed: boolean;
      date: string;
      nextDue?: string;
    };
    oneMonthFollowUp: {
      completed: boolean;
      date: string;
      nextDue?: string;
    };
    threeMonthFollowUp: {
      completed: boolean;
      date: string;
      nextDue?: string;
    };
  };
  service: {
    lastServiceCall: string;
    nextServiceCall: string;
    daysWithoutIssues: number;
    lastUsedLocation: string;
  };
  grippyDevice: {
    grippyId: string;
    usageHours: number;
    maxTemp: number;
    minTemp: number;
    chargeCycle: number;
    numberOfCycles: number;
    clinicVisited: boolean;
    dateVisit: string;
    typeOfService: string;
    usageHoursData: { date: string; hours: number }[];
  };
  analytics: {
    tempData: { time: string; temp: number; ambient: number }[];
    cycleData: { time: string; cycles: number }[];
    motorLockData: { time: string; locks: number }[];
    fallsData: { time: string; falls: number }[];
    deviceData: { name: string; value: number }[];
  };
}

export const patients: Patient[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    age: 45,
    moneySpent: 45000,
    stage: 5,
    profilePic:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400",
    dateOfFitment: "2024-03-15",
    warrantyValidity: "2026-03-15",
    deviceSerialNumber: "DVC-2024-001",
    clinicName: "City Health Clinic",
    journey: {
      beforeService:
        "Unable to work due to mobility issues. Dependent on family for daily activities and income.",
      whenAmountProvided:
        "Received ₹45,000 for prosthetic fitment in March 2024. Device fitting completed successfully.",
      serviceUsefulness:
        "Life-changing. Regained independence and ability to walk without assistance. Confidence improved significantly.",
      currentEarnings: 18000,
      futureUpgradeAbility:
        "Currently earning ₹18,000/month. With continued progress, should be able to afford upgrades independently within 2 years.",
      stages: {
        stage1Date: "2024-03-15",
        stage2Date: "2024-04-15",
        stage3Date: "2024-05-15",
        stage4Date: "2024-06-15",
        stage5Date: "2024-07-15",
      },
    },
    processStages: {
      enquire: { completed: true, date: "2024-02-10" },
      evaluation: { completed: true, date: "2024-02-15" },
      rehabilitation: { completed: true, date: "2024-03-01" },
      demo: { completed: false, date: "2024-03-05" },
      trialFit: { completed: false, date: "2024-03-10" },
      fitment: { completed: false, date: "2024-03-15" },
      oneMonthFollowUp: {
        completed: false,
        date: "2024-04-15",
        nextDue: "2026-02-10",
      },
      threeMonthFollowUp: {
        completed: false,
        date: "2024-06-15",
        nextDue: "2026-04-15",
      },
    },
    service: {
      lastServiceCall: "2025-12-20",
      nextServiceCall: "2026-03-20",
      daysWithoutIssues: 45,
      lastUsedLocation: "Mumbai, Maharashtra",
    },
    grippyDevice: {
      grippyId: "GRD-2024-001",
      usageHours: 150,
      maxTemp: 40,
      minTemp: 25,
      chargeCycle: 5,
      numberOfCycles: 10,
      clinicVisited: true,
      dateVisit: "2025-12-20",
      typeOfService: "Routine Checkup",
      usageHoursData: [
        { date: "2024-03-15", hours: 10 },
        { date: "2024-04-15", hours: 15 },
        { date: "2024-05-15", hours: 20 },
        { date: "2024-06-15", hours: 25 },
        { date: "2024-07-15", hours: 30 },
      ],
    },
    analytics: {
      tempData: [
        { time: "00:00", temp: 32, ambient: 28 },
        { time: "04:00", temp: 31, ambient: 26 },
        { time: "08:00", temp: 35, ambient: 30 },
        { time: "12:00", temp: 38, ambient: 34 },
        { time: "16:00", temp: 36, ambient: 32 },
        { time: "20:00", temp: 33, ambient: 29 },
      ],
      cycleData: [
        { time: "00:00", cycles: 120 },
        { time: "04:00", cycles: 80 },
        { time: "08:00", cycles: 340 },
        { time: "12:00", cycles: 420 },
        { time: "16:00", cycles: 380 },
        { time: "20:00", cycles: 280 },
      ],
      motorLockData: [
        { time: "00:00", locks: 2 },
        { time: "04:00", locks: 1 },
        { time: "08:00", locks: 5 },
        { time: "12:00", locks: 3 },
        { time: "16:00", locks: 4 },
        { time: "20:00", locks: 2 },
      ],
      fallsData: [
        { time: "00:00", falls: 0 },
        { time: "04:00", falls: 0 },
        { time: "08:00", falls: 1 },
        { time: "12:00", falls: 0 },
        { time: "16:00", falls: 1 },
        { time: "20:00", falls: 0 },
      ],
      deviceData: [
        { name: "Organic", value: 65 },
        { name: "Conventional", value: 35 },
      ],
    },
  },
  {
    id: "2",
    name: "Priya Sharma",
    age: 38,
    moneySpent: 38000,
    stage: 7,
    profilePic:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
    dateOfFitment: "2023-11-10",
    warrantyValidity: "2025-11-10",
    deviceSerialNumber: "DVC-2023-087",
    clinicName: "Hope Medical Center",
    journey: {
      beforeService:
        "Struggling with daily commute and work due to physical limitations. Income was inconsistent.",
      whenAmountProvided:
        "Received ₹38,000 for device in November 2023. Training and adaptation period completed smoothly.",
      serviceUsefulness:
        "Extremely helpful. Now able to work full-time and live independently. Quality of life improved dramatically.",
      currentEarnings: 25000,
      futureUpgradeAbility:
        "Earning ₹25,000/month consistently. Capable of self-funding future upgrades and maintenance.",
      stages: {
        stage1Date: "2023-11-10",
        stage2Date: "2023-12-10",
        stage3Date: "2024-01-10",
        stage4Date: "2024-02-10",
        stage5Date: "2024-03-10",
      },
    },
    processStages: {
      enquire: { completed: true, date: "2023-10-05" },
      evaluation: { completed: true, date: "2023-10-10" },
      rehabilitation: { completed: true, date: "2023-11-01" },
      demo: { completed: true, date: "2023-11-05" },
      trialFit: { completed: false, date: "2023-11-10" },
      fitment: { completed: false, date: "2023-11-15" },
      oneMonthFollowUp: {
        completed: false,
        date: "2023-12-15",
      },
      threeMonthFollowUp: {
        completed: false,
        date: "2024-02-15",
      },
    },
    service: {
      lastServiceCall: "2025-11-15",
      nextServiceCall: "2026-02-15",
      daysWithoutIssues: 78,
      lastUsedLocation: "Delhi NCR",
    },
    grippyDevice: {
      grippyId: "GRD-2023-087",
      usageHours: 180,
      maxTemp: 42,
      minTemp: 27,
      chargeCycle: 6,
      numberOfCycles: 12,
      clinicVisited: true,
      dateVisit: "2025-11-15",
      typeOfService: "Routine Checkup",
      usageHoursData: [
        { date: "2023-11-10", hours: 12 },
        { date: "2023-12-10", hours: 18 },
        { date: "2024-01-10", hours: 24 },
        { date: "2024-02-10", hours: 30 },
        { date: "2024-03-10", hours: 36 },
      ],
    },
    analytics: {
      tempData: [
        { time: "00:00", temp: 30, ambient: 26 },
        { time: "04:00", temp: 29, ambient: 25 },
        { time: "08:00", temp: 34, ambient: 29 },
        { time: "12:00", temp: 37, ambient: 33 },
        { time: "16:00", temp: 35, ambient: 31 },
        { time: "20:00", temp: 31, ambient: 28 },
      ],
      cycleData: [
        { time: "00:00", cycles: 100 },
        { time: "04:00", cycles: 70 },
        { time: "08:00", cycles: 380 },
        { time: "12:00", cycles: 450 },
        { time: "16:00", cycles: 410 },
        { time: "20:00", cycles: 320 },
      ],
      motorLockData: [
        { time: "00:00", locks: 1 },
        { time: "04:00", locks: 0 },
        { time: "08:00", locks: 3 },
        { time: "12:00", locks: 2 },
        { time: "16:00", locks: 3 },
        { time: "20:00", locks: 1 },
      ],
      fallsData: [
        { time: "00:00", falls: 0 },
        { time: "04:00", falls: 0 },
        { time: "08:00", falls: 0 },
        { time: "12:00", falls: 0 },
        { time: "16:00", falls: 0 },
        { time: "20:00", falls: 0 },
      ],
      deviceData: [
        { name: "Organic", value: 72 },
        { name: "Conventional", value: 28 },
      ],
    },
  },
  {
    id: "3",
    name: "Amit Patel",
    age: 50,
    moneySpent: 52000,
    stage: 3,
    profilePic:
      "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400",
    dateOfFitment: "2024-08-22",
    warrantyValidity: "2026-08-22",
    deviceSerialNumber: "DVC-2024-134",
    clinicName: "Wellness Rehabilitation Center",
    journey: {
      beforeService:
        "Recently injured, facing significant challenges in mobility. Unable to return to previous job.",
      whenAmountProvided:
        "Received ₹52,000 in August 2024. Currently in rehabilitation and adaptation phase.",
      serviceUsefulness:
        "Still adapting but showing positive progress. Regular physiotherapy sessions ongoing.",
      currentEarnings: 8000,
      futureUpgradeAbility:
        "Currently earning ₹8,000/month part-time. Needs 3-4 years before self-funding capabilities develop.",
      stages: {
        stage1Date: "2024-08-22",
        stage2Date: "2024-09-22",
        stage3Date: "2024-10-22",
        stage4Date: "2024-11-22",
        stage5Date: "2024-12-22",
      },
    },
    processStages: {
      enquire: { completed: true, date: "2024-07-10" },
      evaluation: { completed: true, date: "2024-07-15" },
      rehabilitation: { completed: true, date: "2024-08-01" },
      demo: { completed: true, date: "2024-08-05" },
      trialFit: { completed: true, date: "2024-08-10" },
      fitment: { completed: true, date: "2024-08-22" },
      oneMonthFollowUp: { completed: true, date: "2024-09-22" },
      threeMonthFollowUp: {
        completed: true,
        date: "2024-11-22",
      },
    },
    service: {
      lastServiceCall: "2025-12-28",
      nextServiceCall: "2026-02-28",
      daysWithoutIssues: 35,
      lastUsedLocation: "Ahmedabad, Gujarat",
    },
    grippyDevice: {
      grippyId: "GRD-2024-134",
      usageHours: 120,
      maxTemp: 38,
      minTemp: 23,
      chargeCycle: 4,
      numberOfCycles: 8,
      clinicVisited: true,
      dateVisit: "2025-12-28",
      typeOfService: "Routine Checkup",
      usageHoursData: [
        { date: "2024-08-22", hours: 8 },
        { date: "2024-09-22", hours: 12 },
        { date: "2024-10-22", hours: 16 },
        { date: "2024-11-22", hours: 20 },
        { date: "2024-12-22", hours: 24 },
      ],
    },
    analytics: {
      tempData: [
        { time: "00:00", temp: 33, ambient: 29 },
        { time: "04:00", temp: 32, ambient: 28 },
        { time: "08:00", temp: 36, ambient: 31 },
        { time: "12:00", temp: 39, ambient: 35 },
        { time: "16:00", temp: 37, ambient: 33 },
        { time: "20:00", temp: 34, ambient: 30 },
      ],
      cycleData: [
        { time: "00:00", cycles: 90 },
        { time: "04:00", cycles: 60 },
        { time: "08:00", cycles: 280 },
        { time: "12:00", cycles: 320 },
        { time: "16:00", cycles: 290 },
        { time: "20:00", cycles: 220 },
      ],
      motorLockData: [
        { time: "00:00", locks: 3 },
        { time: "04:00", locks: 2 },
        { time: "08:00", locks: 7 },
        { time: "12:00", locks: 5 },
        { time: "16:00", locks: 6 },
        { time: "20:00", locks: 4 },
      ],
      fallsData: [
        { time: "00:00", falls: 0 },
        { time: "04:00", falls: 0 },
        { time: "08:00", falls: 2 },
        { time: "12:00", falls: 1 },
        { time: "16:00", falls: 2 },
        { time: "20:00", falls: 1 },
      ],
      deviceData: [
        { name: "Organic", value: 45 },
        { name: "Conventional", value: 55 },
      ],
    },
  },
  {
    id: "4",
    name: "Sunita Desai",
    age: 42,
    moneySpent: 41000,
    stage: 6,
    profilePic:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
    dateOfFitment: "2024-01-18",
    warrantyValidity: "2026-01-18",
    deviceSerialNumber: "DVC-2024-023",
    clinicName: "Care Plus Clinic",
    journey: {
      beforeService:
        "Limited mobility affecting work opportunities. Relied on family support for most activities.",
      whenAmountProvided:
        "Received ₹41,000 in January 2024. Device fitted and training completed successfully.",
      serviceUsefulness:
        "Very beneficial. Able to manage daily tasks independently and work part-time at local shop.",
      currentEarnings: 15000,
      futureUpgradeAbility:
        "Earning ₹15,000/month. With additional training, expects to afford upgrades within 2-3 years.",
      stages: {
        stage1Date: "2024-01-18",
        stage2Date: "2024-02-18",
        stage3Date: "2024-03-18",
        stage4Date: "2024-04-18",
        stage5Date: "2024-05-18",
      },
    },
    processStages: {
      enquire: { completed: true, date: "2023-12-10" },
      evaluation: { completed: true, date: "2023-12-15" },
      rehabilitation: { completed: true, date: "2024-01-01" },
      demo: { completed: true, date: "2024-01-05" },
      trialFit: { completed: true, date: "2024-01-10" },
      fitment: { completed: true, date: "2024-01-18" },
      oneMonthFollowUp: { completed: true, date: "2024-02-18" },
      threeMonthFollowUp: {
        completed: true,
        date: "2024-04-18",
      },
    },
    service: {
      lastServiceCall: "2025-12-10",
      nextServiceCall: "2026-04-10",
      daysWithoutIssues: 53,
      lastUsedLocation: "Pune, Maharashtra",
    },
    grippyDevice: {
      grippyId: "GRD-2024-023",
      usageHours: 160,
      maxTemp: 45,
      minTemp: 30,
      chargeCycle: 7,
      numberOfCycles: 14,
      clinicVisited: true,
      dateVisit: "2025-12-10",
      typeOfService: "Routine Checkup",
      usageHoursData: [
        { date: "2024-01-18", hours: 10 },
        { date: "2024-02-18", hours: 15 },
        { date: "2024-03-18", hours: 20 },
        { date: "2024-04-18", hours: 25 },
        { date: "2024-05-18", hours: 30 },
      ],
    },
    analytics: {
      tempData: [
        { time: "00:00", temp: 31, ambient: 27 },
        { time: "04:00", temp: 30, ambient: 26 },
        { time: "08:00", temp: 35, ambient: 30 },
        { time: "12:00", temp: 38, ambient: 34 },
        { time: "16:00", temp: 36, ambient: 32 },
        { time: "20:00", temp: 32, ambient: 29 },
      ],
      cycleData: [
        { time: "00:00", cycles: 110 },
        { time: "04:00", cycles: 75 },
        { time: "08:00", cycles: 310 },
        { time: "12:00", cycles: 390 },
        { time: "16:00", cycles: 350 },
        { time: "20:00", cycles: 260 },
      ],
      motorLockData: [
        { time: "00:00", locks: 2 },
        { time: "04:00", locks: 1 },
        { time: "08:00", locks: 4 },
        { time: "12:00", locks: 3 },
        { time: "16:00", locks: 4 },
        { time: "20:00", locks: 2 },
      ],
      fallsData: [
        { time: "00:00", falls: 0 },
        { time: "04:00", falls: 0 },
        { time: "08:00", falls: 1 },
        { time: "12:00", falls: 0 },
        { time: "16:00", falls: 0 },
        { time: "20:00", falls: 0 },
      ],
      deviceData: [
        { name: "Organic", value: 68 },
        { name: "Conventional", value: 32 },
      ],
    },
  },
  {
    id: "5",
    name: "Vikram Singh",
    age: 35,
    moneySpent: 48000,
    stage: 4,
    profilePic:
      "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=400",
    dateOfFitment: "2024-06-05",
    warrantyValidity: "2026-06-05",
    deviceSerialNumber: "DVC-2024-089",
    clinicName: "New Life Medical",
    journey: {
      beforeService:
        "Accident survivor, facing unemployment and financial stress. Limited physical activities.",
      whenAmountProvided:
        "Received ₹48,000 in June 2024. Device installation completed, undergoing physiotherapy.",
      serviceUsefulness:
        "Positive experience so far. Mobility has improved, gaining confidence to explore work opportunities.",
      currentEarnings: 12000,
      futureUpgradeAbility:
        "Currently earning ₹12,000/month. Needs sustained income growth over 3-4 years for self-funding.",
      stages: {
        stage1Date: "2024-06-05",
        stage2Date: "2024-07-05",
        stage3Date: "2024-08-05",
        stage4Date: "2024-09-05",
        stage5Date: "2024-10-05",
      },
    },
    processStages: {
      enquire: { completed: true, date: "2024-05-05" },
      evaluation: { completed: true, date: "2024-05-10" },
      rehabilitation: { completed: true, date: "2024-06-01" },
      demo: { completed: true, date: "2024-06-05" },
      trialFit: { completed: true, date: "2024-06-10" },
      fitment: { completed: true, date: "2024-06-05" },
      oneMonthFollowUp: { completed: true, date: "2024-07-05" },
      threeMonthFollowUp: {
        completed: true,
        date: "2024-09-05",
      },
    },
    service: {
      lastServiceCall: "2025-12-18",
      nextServiceCall: "2026-03-18",
      daysWithoutIssues: 47,
      lastUsedLocation: "Jaipur, Rajasthan",
    },
    grippyDevice: {
      grippyId: "GRD-2024-089",
      usageHours: 140,
      maxTemp: 43,
      minTemp: 28,
      chargeCycle: 6,
      numberOfCycles: 12,
      clinicVisited: true,
      dateVisit: "2025-12-18",
      typeOfService: "Routine Checkup",
      usageHoursData: [
        { date: "2024-06-05", hours: 10 },
        { date: "2024-07-05", hours: 15 },
        { date: "2024-08-05", hours: 20 },
        { date: "2024-09-05", hours: 25 },
        { date: "2024-10-05", hours: 30 },
      ],
    },
    analytics: {
      tempData: [
        { time: "00:00", temp: 32, ambient: 28 },
        { time: "04:00", temp: 31, ambient: 27 },
        { time: "08:00", temp: 36, ambient: 31 },
        { time: "12:00", temp: 39, ambient: 35 },
        { time: "16:00", temp: 37, ambient: 33 },
        { time: "20:00", temp: 33, ambient: 30 },
      ],
      cycleData: [
        { time: "00:00", cycles: 95 },
        { time: "04:00", cycles: 65 },
        { time: "08:00", cycles: 290 },
        { time: "12:00", cycles: 360 },
        { time: "16:00", cycles: 330 },
        { time: "20:00", cycles: 240 },
      ],
      motorLockData: [
        { time: "00:00", locks: 2 },
        { time: "04:00", locks: 2 },
        { time: "08:00", locks: 6 },
        { time: "12:00", locks: 4 },
        { time: "16:00", locks: 5 },
        { time: "20:00", locks: 3 },
      ],
      fallsData: [
        { time: "00:00", falls: 0 },
        { time: "04:00", falls: 0 },
        { time: "08:00", falls: 1 },
        { time: "12:00", falls: 1 },
        { time: "16:00", falls: 1 },
        { time: "20:00", falls: 0 },
      ],
      deviceData: [
        { name: "Organic", value: 52 },
        { name: "Conventional", value: 48 },
      ],
    },
  },
  {
    id: "6",
    name: "Meera Nair",
    age: 48,
    moneySpent: 35000,
    stage: 7,
    profilePic:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400",
    dateOfFitment: "2023-09-12",
    warrantyValidity: "2025-09-12",
    deviceSerialNumber: "DVC-2023-065",
    clinicName: "Healing Touch Center",
    journey: {
      beforeService:
        "Congenital condition limiting employment. Depended on family for financial and physical support.",
      whenAmountProvided:
        "Received ₹35,000 in September 2023. Successful device fitting and comprehensive training.",
      serviceUsefulness:
        "Transformative impact. Now working full-time as office administrator. Completely independent.",
      currentEarnings: 28000,
      futureUpgradeAbility:
        "Earning ₹28,000/month. Fully capable of funding future upgrades and maintenance independently.",
      stages: {
        stage1Date: "2023-09-12",
        stage2Date: "2023-10-12",
        stage3Date: "2023-11-12",
        stage4Date: "2023-12-12",
        stage5Date: "2024-01-12",
      },
    },
    processStages: {
      enquire: { completed: true, date: "2023-08-10" },
      evaluation: { completed: true, date: "2023-08-15" },
      rehabilitation: { completed: true, date: "2023-09-01" },
      demo: { completed: true, date: "2023-09-05" },
      trialFit: { completed: true, date: "2023-09-10" },
      fitment: { completed: true, date: "2023-09-12" },
      oneMonthFollowUp: { completed: true, date: "2023-10-12" },
      threeMonthFollowUp: {
        completed: true,
        date: "2023-12-12",
      },
    },
    service: {
      lastServiceCall: "2025-11-25",
      nextServiceCall: "2026-02-25",
      daysWithoutIssues: 68,
      lastUsedLocation: "Kochi, Kerala",
    },
    grippyDevice: {
      grippyId: "GRD-2023-065",
      usageHours: 170,
      maxTemp: 44,
      minTemp: 29,
      chargeCycle: 6,
      numberOfCycles: 12,
      clinicVisited: true,
      dateVisit: "2025-11-25",
      typeOfService: "Routine Checkup",
      usageHoursData: [
        { date: "2023-09-12", hours: 10 },
        { date: "2023-10-12", hours: 15 },
        { date: "2023-11-12", hours: 20 },
        { date: "2023-12-12", hours: 25 },
        { date: "2024-01-12", hours: 30 },
      ],
    },
    analytics: {
      tempData: [
        { time: "00:00", temp: 29, ambient: 25 },
        { time: "04:00", temp: 28, ambient: 24 },
        { time: "08:00", temp: 33, ambient: 28 },
        { time: "12:00", temp: 36, ambient: 32 },
        { time: "16:00", temp: 34, ambient: 30 },
        { time: "20:00", temp: 30, ambient: 27 },
      ],
      cycleData: [
        { time: "00:00", cycles: 105 },
        { time: "04:00", cycles: 72 },
        { time: "08:00", cycles: 390 },
        { time: "12:00", cycles: 460 },
        { time: "16:00", cycles: 420 },
        { time: "20:00", cycles: 330 },
      ],
      motorLockData: [
        { time: "00:00", locks: 1 },
        { time: "04:00", locks: 0 },
        { time: "08:00", locks: 2 },
        { time: "12:00", locks: 1 },
        { time: "16:00", locks: 2 },
        { time: "20:00", locks: 1 },
      ],
      fallsData: [
        { time: "00:00", falls: 0 },
        { time: "04:00", falls: 0 },
        { time: "08:00", falls: 0 },
        { time: "12:00", falls: 0 },
        { time: "16:00", falls: 0 },
        { time: "20:00", falls: 0 },
      ],
      deviceData: [
        { name: "Organic", value: 78 },
        { name: "Conventional", value: 22 },
      ],
    },
  },
  {
    id: "7",
    name: "Arjun Reddy",
    age: 30,
    moneySpent: 55000,
    stage: 2,
    profilePic:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    dateOfFitment: "2024-10-15",
    warrantyValidity: "2026-10-15",
    deviceSerialNumber: "DVC-2024-178",
    clinicName: "Advanced Care Hospital",
    journey: {
      beforeService:
        "Recent accident victim. Currently in early recovery phase. Unable to work.",
      whenAmountProvided:
        "Received ₹55,000 in October 2024. Device fitted recently, still in initial adjustment period.",
      serviceUsefulness:
        "Too early to assess fully. Initial sessions show promise. Requires extensive training.",
      currentEarnings: 0,
      futureUpgradeAbility:
        "Not currently earning. Expected to start part-time work in 6 months. Long-term outlook positive.",
      stages: {
        stage1Date: "2024-10-15",
        stage2Date: "2024-11-15",
        stage3Date: "2024-12-15",
        stage4Date: "2025-01-15",
        stage5Date: "2025-02-15",
      },
    },
    processStages: {
      enquire: { completed: true, date: "2024-09-10" },
      evaluation: { completed: true, date: "2024-09-15" },
      rehabilitation: {
        completed: false,
        date: "2024-10-01",
        nextDue: "2026-01-01",
      },
      demo: {
        completed: false,
        date: "2024-10-05",
        nextDue: "2026-01-05",
      },
      trialFit: {
        completed: false,
        date: "2024-10-10",
        nextDue: "2026-01-10",
      },
      fitment: {
        completed: false,
        date: "2024-10-15",
        nextDue: "2026-01-15",
      },
      oneMonthFollowUp: {
        completed: false,
        date: "2024-11-15",
        nextDue: "2026-02-15",
      },
      threeMonthFollowUp: {
        completed: false,
        date: "2025-01-15",
        nextDue: "2026-04-15",
      },
    },
    service: {
      lastServiceCall: "2025-12-30",
      nextServiceCall: "2026-01-30",
      daysWithoutIssues: 33,
      lastUsedLocation: "Hyderabad, Telangana",
    },
    grippyDevice: {
      grippyId: "GRD-2024-178",
      usageHours: 130,
      maxTemp: 41,
      minTemp: 26,
      chargeCycle: 5,
      numberOfCycles: 10,
      clinicVisited: true,
      dateVisit: "2025-12-30",
      typeOfService: "Routine Checkup",
      usageHoursData: [
        { date: "2024-10-15", hours: 8 },
        { date: "2024-11-15", hours: 12 },
        { date: "2024-12-15", hours: 16 },
        { date: "2025-01-15", hours: 20 },
        { date: "2025-02-15", hours: 24 },
      ],
    },
    analytics: {
      tempData: [
        { time: "00:00", temp: 34, ambient: 30 },
        { time: "04:00", temp: 33, ambient: 29 },
        { time: "08:00", temp: 37, ambient: 32 },
        { time: "12:00", temp: 40, ambient: 36 },
        { time: "16:00", temp: 38, ambient: 34 },
        { time: "20:00", temp: 35, ambient: 31 },
      ],
      cycleData: [
        { time: "00:00", cycles: 70 },
        { time: "04:00", cycles: 50 },
        { time: "08:00", cycles: 210 },
        { time: "12:00", cycles: 280 },
        { time: "16:00", cycles: 250 },
        { time: "20:00", cycles: 180 },
      ],
      motorLockData: [
        { time: "00:00", locks: 4 },
        { time: "04:00", locks: 3 },
        { time: "08:00", locks: 9 },
        { time: "12:00", locks: 7 },
        { time: "16:00", locks: 8 },
        { time: "20:00", locks: 5 },
      ],
      fallsData: [
        { time: "00:00", falls: 1 },
        { time: "04:00", falls: 0 },
        { time: "08:00", falls: 3 },
        { time: "12:00", falls: 2 },
        { time: "16:00", falls: 3 },
        { time: "20:00", falls: 1 },
      ],
      deviceData: [
        { name: "Organic", value: 38 },
        { name: "Conventional", value: 62 },
      ],
    },
  },
  {
    id: "8",
    name: "Kavita Joshi",
    age: 40,
    moneySpent: 39000,
    stage: 5,
    profilePic:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400",
    dateOfFitment: "2024-04-20",
    warrantyValidity: "2026-04-20",
    deviceSerialNumber: "DVC-2024-056",
    clinicName: "Sunrise Medical Care",
    journey: {
      beforeService:
        "Working in low-wage job due to mobility constraints. Struggling with daily commute.",
      whenAmountProvided:
        "Received ₹39,000 in April 2024. Device adapted well, completing follow-up sessions regularly.",
      serviceUsefulness:
        "Significantly helpful. Transitioned to better job with improved accessibility. Life quality improved.",
      currentEarnings: 20000,
      futureUpgradeAbility:
        "Earning ₹20,000/month. Should be able to self-fund upgrades within 2 years with current trajectory.",
      stages: {
        stage1Date: "2024-04-20",
        stage2Date: "2024-05-20",
        stage3Date: "2024-06-20",
        stage4Date: "2024-07-20",
        stage5Date: "2024-08-20",
      },
    },
    processStages: {
      enquire: { completed: true, date: "2024-03-10" },
      evaluation: { completed: true, date: "2024-03-15" },
      rehabilitation: { completed: true, date: "2024-04-01" },
      demo: { completed: true, date: "2024-04-05" },
      trialFit: { completed: true, date: "2024-04-10" },
      fitment: { completed: true, date: "2024-04-20" },
      oneMonthFollowUp: { completed: true, date: "2024-05-20" },
      threeMonthFollowUp: {
        completed: true,
        date: "2024-07-20",
      },
    },
    service: {
      lastServiceCall: "2025-12-05",
      nextServiceCall: "2026-04-05",
      daysWithoutIssues: 58,
      lastUsedLocation: "Bangalore, Karnataka",
    },
    grippyDevice: {
      grippyId: "GRD-2024-056",
      usageHours: 160,
      maxTemp: 45,
      minTemp: 30,
      chargeCycle: 7,
      numberOfCycles: 14,
      clinicVisited: true,
      dateVisit: "2025-12-05",
      typeOfService: "Routine Checkup",
      usageHoursData: [
        { date: "2024-04-20", hours: 10 },
        { date: "2024-05-20", hours: 15 },
        { date: "2024-06-20", hours: 20 },
        { date: "2024-07-20", hours: 25 },
        { date: "2024-08-20", hours: 30 },
      ],
    },
    analytics: {
      tempData: [
        { time: "00:00", temp: 31, ambient: 27 },
        { time: "04:00", temp: 30, ambient: 26 },
        { time: "08:00", temp: 34, ambient: 29 },
        { time: "12:00", temp: 37, ambient: 33 },
        { time: "16:00", temp: 35, ambient: 31 },
        { time: "20:00", temp: 32, ambient: 28 },
      ],
      cycleData: [
        { time: "00:00", cycles: 115 },
        { time: "04:00", cycles: 78 },
        { time: "08:00", cycles: 350 },
        { time: "12:00", cycles: 430 },
        { time: "16:00", cycles: 390 },
        { time: "20:00", cycles: 300 },
      ],
      motorLockData: [
        { time: "00:00", locks: 2 },
        { time: "04:00", locks: 1 },
        { time: "08:00", locks: 4 },
        { time: "12:00", locks: 3 },
        { time: "16:00", locks: 3 },
        { time: "20:00", locks: 2 },
      ],
      fallsData: [
        { time: "00:00", falls: 0 },
        { time: "04:00", falls: 0 },
        { time: "08:00", falls: 0 },
        { time: "12:00", falls: 1 },
        { time: "16:00", falls: 0 },
        { time: "20:00", falls: 0 },
      ],
      deviceData: [
        { name: "Organic", value: 70 },
        { name: "Conventional", value: 30 },
      ],
    },
  },
];