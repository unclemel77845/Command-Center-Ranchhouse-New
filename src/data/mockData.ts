// Mock data for the TMS application
export const mockCarriers = [
  { id: "C001", name: "Lone Star Freight LLC", mc: "MC-892145", status: "Active", trucks: 12, equipment: "Reefer", region: "TX, OK, LA", dispatcher: "Maria S.", onTimeRate: 94, loads: 247, readyForDispatch: true },
  { id: "C002", name: "High Plains Hauling", mc: "MC-761233", status: "Active", trucks: 8, equipment: "Van", region: "CO, WY, NE", dispatcher: "Jake T.", onTimeRate: 91, loads: 183, readyForDispatch: true },
  { id: "C003", name: "Pacific Ridge Transport", mc: "MC-443921", status: "Onboarding", trucks: 5, equipment: "Flatbed", region: "CA, OR, WA", dispatcher: "Unassigned", onTimeRate: 0, loads: 0, readyForDispatch: false },
  { id: "C004", name: "Midwest Express Carriers", mc: "MC-551102", status: "Active", trucks: 22, equipment: "Reefer", region: "IL, IN, OH", dispatcher: "Carlos R.", onTimeRate: 97, loads: 412, readyForDispatch: true },
  { id: "C005", name: "Summit Line Transport", mc: "MC-339821", status: "Suspended", trucks: 3, equipment: "Van", region: "GA, FL, SC", dispatcher: "Maria S.", onTimeRate: 78, loads: 56, readyForDispatch: false },
  { id: "C006", name: "Valley Road Logistics", mc: "MC-672190", status: "Onboarding", trucks: 7, equipment: "Reefer", region: "AZ, NM", dispatcher: "Unassigned", onTimeRate: 0, loads: 0, readyForDispatch: false },
  { id: "C007", name: "Great Basin Trucking", mc: "MC-881455", status: "Active", trucks: 15, equipment: "Flatbed", region: "NV, UT, ID", dispatcher: "Jake T.", onTimeRate: 89, loads: 198, readyForDispatch: true },
];

export type Load = {
  id: string;
  broker: string;
  carrier: string;
  driver: string;
  status: string;
  pickup: string;
  delivery: string;
  rate: number;
  miles: number;
  pickupDate: string;
  deliveryDate: string;
  equipment: string;
};

export const mockLoads: Load[] = [
  { id: "LD-10421", broker: "TQL Logistics", carrier: "Lone Star Freight LLC", driver: "Mike Johnson", status: "En Route", pickup: "Dallas, TX", delivery: "Houston, TX", rate: 2850, miles: 240, pickupDate: "2026-02-28", deliveryDate: "2026-02-28", equipment: "Reefer" },
  { id: "LD-10422", broker: "CH Robinson", carrier: "Midwest Express Carriers", driver: "Tom Williams", status: "Picked Up", pickup: "Chicago, IL", delivery: "Detroit, MI", rate: 3200, miles: 285, pickupDate: "2026-02-28", deliveryDate: "2026-03-01", equipment: "Van" },
  { id: "LD-10423", broker: "XPO Logistics", carrier: "Great Basin Trucking", driver: "Alex Rivera", status: "Pending", pickup: "Salt Lake City, UT", delivery: "Boise, ID", rate: 1950, miles: 340, pickupDate: "2026-03-01", deliveryDate: "2026-03-02", equipment: "Flatbed" },
  { id: "LD-10424", broker: "Coyote Logistics", carrier: "High Plains Hauling", driver: "Sarah Chen", status: "Delivered", pickup: "Denver, CO", delivery: "Omaha, NE", rate: 2400, miles: 540, pickupDate: "2026-02-26", deliveryDate: "2026-02-27", equipment: "Van" },
  { id: "LD-10425", broker: "Echo Global", carrier: "Lone Star Freight LLC", driver: "James Brown", status: "Assigned", pickup: "Austin, TX", delivery: "New Orleans, LA", rate: 3100, miles: 510, pickupDate: "2026-03-01", deliveryDate: "2026-03-02", equipment: "Reefer" },
  { id: "LD-10426", broker: "Landstar", carrier: "Midwest Express Carriers", driver: "David Park", status: "En Route", pickup: "Columbus, OH", delivery: "Nashville, TN", rate: 2750, miles: 410, pickupDate: "2026-02-27", deliveryDate: "2026-02-28", equipment: "Van" },
  { id: "LD-10427", broker: "TQL Logistics", carrier: "Great Basin Trucking", driver: "Omar Hassan", status: "Completed", pickup: "Reno, NV", delivery: "Phoenix, AZ", rate: 3500, miles: 720, pickupDate: "2026-02-24", deliveryDate: "2026-02-26", equipment: "Flatbed" },
  { id: "LD-10428", broker: "CH Robinson", carrier: "High Plains Hauling", driver: "Linda Torres", status: "Pending", pickup: "Cheyenne, WY", delivery: "Lincoln, NE", rate: 1800, miles: 460, pickupDate: "2026-03-02", deliveryDate: "2026-03-03", equipment: "Van" },
];

export const mockBrokers = [
  { id: "B001", name: "TQL Logistics", mc: "MC-123456", creditRating: "A", status: "Approved", totalLoads: 89, avgPayDays: 28, volume: 245000, riskScore: 2 },
  { id: "B002", name: "CH Robinson", mc: "MC-234567", creditRating: "A", status: "Approved", totalLoads: 124, avgPayDays: 22, volume: 367000, riskScore: 1 },
  { id: "B003", name: "XPO Logistics", mc: "MC-345678", creditRating: "B", status: "Approved", totalLoads: 45, avgPayDays: 35, volume: 128000, riskScore: 4 },
  { id: "B004", name: "Coyote Logistics", mc: "MC-456789", creditRating: "A", status: "Approved", totalLoads: 67, avgPayDays: 30, volume: 198000, riskScore: 3 },
  { id: "B005", name: "Echo Global", mc: "MC-567890", creditRating: "B", status: "Under Review", totalLoads: 12, avgPayDays: 42, volume: 34000, riskScore: 6 },
  { id: "B006", name: "Landstar", mc: "MC-678901", creditRating: "A", status: "Approved", totalLoads: 93, avgPayDays: 25, volume: 289000, riskScore: 2 },
];

export const mockDrivers = [
  { id: "D001", name: "Mike Johnson", carrier: "Lone Star Freight LLC", cdl: "TX-CDL-89123", medCertExp: "2026-08-15", status: "Active", phone: "(555) 123-4567" },
  { id: "D002", name: "Tom Williams", carrier: "Midwest Express Carriers", cdl: "IL-CDL-45678", medCertExp: "2026-04-20", status: "Active", phone: "(555) 234-5678" },
  { id: "D003", name: "Alex Rivera", carrier: "Great Basin Trucking", cdl: "NV-CDL-11223", medCertExp: "2026-12-01", status: "Active", phone: "(555) 345-6789" },
  { id: "D004", name: "Sarah Chen", carrier: "High Plains Hauling", cdl: "CO-CDL-78901", medCertExp: "2026-03-10", status: "Expiring Soon", phone: "(555) 456-7890" },
  { id: "D005", name: "James Brown", carrier: "Lone Star Freight LLC", cdl: "TX-CDL-34567", medCertExp: "2026-09-30", status: "Active", phone: "(555) 567-8901" },
  { id: "D006", name: "David Park", carrier: "Midwest Express Carriers", cdl: "OH-CDL-90123", medCertExp: "2026-06-15", status: "Active", phone: "(555) 678-9012" },
  { id: "D007", name: "Omar Hassan", carrier: "Great Basin Trucking", cdl: "UT-CDL-55678", medCertExp: "2026-11-20", status: "Active", phone: "(555) 789-0123" },
  { id: "D008", name: "Linda Torres", carrier: "High Plains Hauling", cdl: "WY-CDL-22345", medCertExp: "2026-05-05", status: "Active", phone: "(555) 890-1234" },
];

export const revenueData = [
  { month: "Sep", revenue: 142000, loads: 48, profit: 38000 },
  { month: "Oct", revenue: 168000, loads: 56, profit: 45000 },
  { month: "Nov", revenue: 155000, loads: 52, profit: 41000 },
  { month: "Dec", revenue: 189000, loads: 63, profit: 52000 },
  { month: "Jan", revenue: 201000, loads: 67, profit: 58000 },
  { month: "Feb", revenue: 178000, loads: 59, profit: 49000 },
];

export const loadStatusDistribution = [
  { name: "En Route", value: 12, fill: "hsl(38, 92%, 50%)" },
  { name: "Picked Up", value: 8, fill: "hsl(175, 60%, 40%)" },
  { name: "Pending", value: 15, fill: "hsl(210, 80%, 55%)" },
  { name: "Delivered", value: 6, fill: "hsl(142, 60%, 45%)" },
  { name: "Completed", value: 24, fill: "hsl(215, 12%, 55%)" },
];

export const recentActivity = [
  { id: 1, type: "load", message: "Load LD-10421 picked up in Dallas, TX", time: "12 min ago", icon: "📦" },
  { id: 2, type: "carrier", message: "Pacific Ridge Transport submitted onboarding docs", time: "34 min ago", icon: "🚛" },
  { id: 3, type: "payment", message: "Payment received from TQL - $8,450", time: "1 hr ago", icon: "💰" },
  { id: 4, type: "alert", message: "Sarah Chen - Medical cert expiring in 10 days", time: "2 hr ago", icon: "⚠️" },
  { id: 5, type: "broker", message: "Echo Global credit re-check completed", time: "3 hr ago", icon: "🏢" },
  { id: 6, type: "load", message: "Load LD-10427 delivered & POD received", time: "4 hr ago", icon: "✅" },
  { id: 7, type: "compliance", message: "Insurance renewal alert: Summit Line Transport", time: "5 hr ago", icon: "🛡️" },
];
