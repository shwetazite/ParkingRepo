// Demo data for the parking management system

// Parking data
export const parkingData = {
  total: 120,
  available: 42,
  aiAccuracy: 98.7,
  processingTime: 124,
  falsePositives: 0.3,
  modelVersion: "v2.4.1",
  sections: [
    { id: "A", total: 40, available: 12 },
    { id: "B", total: 40, available: 18 },
    { id: "C", total: 40, available: 12 },
  ],
  cameras: [
    { id: "CAM-01", location: "Main Entrance", status: "Online", uptime: "99.8%" },
    { id: "CAM-02", location: "Level 1 - Section A", status: "Online", uptime: "99.5%" },
    { id: "CAM-03", location: "Level 1 - Section B", status: "Online", uptime: "100%" },
    { id: "CAM-04", location: "Exit Gate", status: "Online", uptime: "99.9%" },
  ],
  peakHours: [30, 45, 60, 85, 95, 90, 75, 80, 90, 70, 50, 35],
  staffing: [
    { time: "Morning (6AM-12PM)", staff: 2 },
    { time: "Afternoon (12PM-6PM)", staff: 3 },
    { time: "Evening (6PM-12AM)", staff: 2 },
    { time: "Night (12AM-6AM)", staff: 1 },
  ],
}

// Revenue data
export const revenueData = {
  today: 1245.8,
  yesterday: 1056.25,
  percentChange: 18,
  target: 1500,
  processingRate: 98.2,
  manualInterventions: 2,
  avgProcessingTime: 3.2,
  processingImprovement: -0.4,
  weeklyData: [
    { day: "Mon", amount: 980 },
    { day: "Tue", amount: 1250 },
    { day: "Wed", amount: 1120 },
    { day: "Thu", amount: 1380 },
    { day: "Fri", amount: 1640 },
    { day: "Sat", amount: 1820 },
    { day: "Sun", amount: 1240 },
  ],
}

// Transaction data
export const transactionData = [
  { id: "TX-4829", plate: "ABC-1234", amount: 12.5, time: "10:42 AM", status: "Completed" },
  { id: "TX-4828", plate: "XYZ-7890", amount: 24.0, time: "10:15 AM", status: "Completed" },
  { id: "TX-4827", plate: "DEF-5678", amount: 8.75, time: "09:58 AM", status: "Completed" },
  { id: "TX-4826", plate: "GHI-9012", amount: 15.25, time: "09:30 AM", status: "Completed" },
  { id: "TX-4825", plate: "JKL-3456", amount: 10.75, time: "09:12 AM", status: "Completed" },
  { id: "TX-4824", plate: "MNO-7890", amount: 18.5, time: "08:45 AM", status: "Completed" },
  { id: "TX-4823", plate: "PQR-1234", amount: 9.25, time: "08:20 AM", status: "Manual" },
  { id: "TX-4822", plate: "STU-5678", amount: 14.5, time: "08:05 AM", status: "Completed" },
  { id: "TX-4821", plate: "VWX-9012", amount: 22.75, time: "07:48 AM", status: "Completed" },
  { id: "TX-4820", plate: "YZA-3456", amount: 11.25, time: "07:30 AM", status: "Completed" },
]
