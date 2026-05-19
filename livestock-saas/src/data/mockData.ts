// ===================== MILK DATA =====================
export interface MilkRecord {
  date: string;
  morning: number;
  afternoon: number;
  evening: number;
  total: number;
  animalId: string;
  quality: "A" | "B" | "C";
  fatContent: number;
  proteinContent: number;
}

export const milkRecords: MilkRecord[] = [
  { date: "2024-07-01", morning: 285, afternoon: 198, evening: 247, total: 730, animalId: "batch", quality: "A", fatContent: 3.8, proteinContent: 3.2 },
  { date: "2024-07-02", morning: 292, afternoon: 201, evening: 251, total: 744, animalId: "batch", quality: "A", fatContent: 3.9, proteinContent: 3.3 },
  { date: "2024-07-03", morning: 278, afternoon: 195, evening: 239, total: 712, animalId: "batch", quality: "A", fatContent: 3.7, proteinContent: 3.1 },
  { date: "2024-07-04", morning: 301, afternoon: 208, evening: 258, total: 767, animalId: "batch", quality: "A", fatContent: 4.0, proteinContent: 3.4 },
  { date: "2024-07-05", morning: 267, afternoon: 185, evening: 231, total: 683, animalId: "batch", quality: "B", fatContent: 3.6, proteinContent: 3.0 },
  { date: "2024-07-06", morning: 310, afternoon: 215, evening: 268, total: 793, animalId: "batch", quality: "A", fatContent: 4.1, proteinContent: 3.5 },
  { date: "2024-07-07", morning: 298, afternoon: 207, evening: 254, total: 759, animalId: "batch", quality: "A", fatContent: 3.9, proteinContent: 3.2 },
  { date: "2024-07-08", morning: 288, afternoon: 199, evening: 243, total: 730, animalId: "batch", quality: "A", fatContent: 3.8, proteinContent: 3.1 },
  { date: "2024-07-09", morning: 275, afternoon: 190, evening: 236, total: 701, animalId: "batch", quality: "B", fatContent: 3.7, proteinContent: 3.0 },
  { date: "2024-07-10", morning: 303, afternoon: 211, evening: 261, total: 775, animalId: "batch", quality: "A", fatContent: 4.0, proteinContent: 3.3 },
  { date: "2024-07-11", morning: 295, afternoon: 204, evening: 249, total: 748, animalId: "batch", quality: "A", fatContent: 3.9, proteinContent: 3.2 },
  { date: "2024-07-12", morning: 284, afternoon: 197, evening: 242, total: 723, animalId: "batch", quality: "A", fatContent: 3.8, proteinContent: 3.1 },
  { date: "2024-07-13", morning: 308, afternoon: 213, evening: 265, total: 786, animalId: "batch", quality: "A", fatContent: 4.1, proteinContent: 3.4 },
  { date: "2024-07-14", morning: 291, afternoon: 202, evening: 247, total: 740, animalId: "batch", quality: "A", fatContent: 3.9, proteinContent: 3.2 },
];

export const monthlyMilk = [
  { month: "Jan", liters: 18420, revenue: 9210 },
  { month: "Feb", liters: 17890, revenue: 8945 },
  { month: "Mar", liters: 19340, revenue: 9670 },
  { month: "Apr", liters: 20120, revenue: 10060 },
  { month: "May", liters: 21450, revenue: 10725 },
  { month: "Jun", liters: 22100, revenue: 11050 },
  { month: "Jul", liters: 21800, revenue: 10900 },
];

// ===================== HEALTH DATA =====================
export interface HealthRecord {
  id: string;
  animalId: string;
  date: string;
  type: "vaccination" | "treatment" | "checkup" | "surgery";
  description: string;
  veterinarian: string;
  medication?: string;
  dosage?: string;
  cost: number;
  nextFollowUp?: string;
  notes: string;
}

export const healthRecords: HealthRecord[] = [
  {
    id: "H001",
    animalId: "A001",
    date: "2024-01-10",
    type: "vaccination",
    description: "Annual BVD vaccination",
    veterinarian: "Dr. Ahmed Benali",
    medication: "BoviBVD",
    dosage: "2ml IM",
    cost: 45,
    nextFollowUp: "2024-07-10",
    notes: "No adverse reactions observed.",
  },
  {
    id: "H002",
    animalId: "A003",
    date: "2024-06-25",
    type: "treatment",
    description: "Mastitis treatment - left front quarter",
    veterinarian: "Dr. Sara Mansouri",
    medication: "Amoxicillin",
    dosage: "10mg/kg daily for 5 days",
    cost: 120,
    nextFollowUp: "2024-07-05",
    notes: "Milk withheld for 4 days. Recovery progressing well.",
  },
  {
    id: "H003",
    animalId: "A011",
    date: "2024-07-10",
    type: "checkup",
    description: "Emergency fever investigation",
    veterinarian: "Dr. Ahmed Benali",
    medication: "Antipyretics",
    dosage: "As prescribed",
    cost: 200,
    nextFollowUp: "2024-07-13",
    notes: "Temperature 40.2°C. Suspected respiratory infection. Antibiotics started.",
  },
  {
    id: "H004",
    animalId: "A002",
    date: "2024-02-14",
    type: "vaccination",
    description: "IBR + PI3 booster",
    veterinarian: "Dr. Sara Mansouri",
    medication: "Rispoval 4",
    dosage: "5ml SC",
    cost: 55,
    nextFollowUp: "2024-08-14",
    notes: "Pregnant cow - intranasal route used.",
  },
  {
    id: "H005",
    animalId: "A007",
    date: "2024-01-15",
    type: "checkup",
    description: "Breeding soundness evaluation",
    veterinarian: "Dr. Karim Tlemcani",
    cost: 180,
    nextFollowUp: "2024-07-15",
    notes: "Bull passed BSE. Excellent motility score: 70%. Morphology: 85% normal.",
  },
];

export interface VaccinationSchedule {
  id: string;
  animalId: string;
  animalName: string;
  vaccine: string;
  dueDate: string;
  status: "overdue" | "due-soon" | "scheduled" | "completed";
  priority: "high" | "medium" | "low";
}

export const vaccinationSchedule: VaccinationSchedule[] = [
  { id: "V001", animalId: "A001", animalName: "Bella", vaccine: "BVD Annual", dueDate: "2024-07-10", status: "due-soon", priority: "high" },
  { id: "V002", animalId: "A007", animalName: "Thor", vaccine: "BSE Booster", dueDate: "2024-07-15", status: "due-soon", priority: "high" },
  { id: "V003", animalId: "A003", animalName: "Rosie", vaccine: "Leptospirosis", dueDate: "2024-09-01", status: "scheduled", priority: "medium" },
  { id: "V004", animalId: "A005", animalName: "Molly", vaccine: "Clostridial 8-way", dueDate: "2024-07-08", status: "overdue", priority: "high" },
  { id: "V005", animalId: "A002", animalName: "Luna", vaccine: "IBR Booster", dueDate: "2024-08-14", status: "scheduled", priority: "medium" },
  { id: "V006", animalId: "A009", animalName: "Nala", vaccine: "Footrot", dueDate: "2024-08-01", status: "scheduled", priority: "low" },
  { id: "V007", animalId: "A004", animalName: "Daisy", vaccine: "BVD Annual", dueDate: "2024-07-07", status: "overdue", priority: "high" },
];

// ===================== REPRODUCTION =====================
export interface ReproductionRecord {
  id: string;
  animalId: string;
  animalName: string;
  type: "heat" | "insemination" | "pregnancy-check" | "birth";
  date: string;
  result?: string;
  notes: string;
  technician?: string;
  bull?: string;
  straws?: string;
  pregnancyDays?: number;
  expectedDueDate?: string;
}

export const reproductionRecords: ReproductionRecord[] = [
  {
    id: "R001",
    animalId: "A002",
    animalName: "Luna",
    type: "insemination",
    date: "2024-01-20",
    result: "confirmed",
    notes: "Second insemination attempt. Successful.",
    technician: "Ali Hassan",
    bull: "Duke-GP",
    straws: "COGENT-7H2134",
    pregnancyDays: 170,
    expectedDueDate: "2024-10-25",
  },
  {
    id: "R002",
    animalId: "A004",
    animalName: "Daisy",
    type: "pregnancy-check",
    date: "2024-03-15",
    result: "pregnant",
    notes: "Ultrasound confirmed. Single calf. 35 days.",
    technician: "Dr. Ahmed Benali",
    pregnancyDays: 155,
    expectedDueDate: "2024-11-20",
  },
  {
    id: "R003",
    animalId: "A006",
    animalName: "Cleo",
    type: "insemination",
    date: "2024-01-05",
    result: "confirmed",
    notes: "First insemination. Heat detected by activity monitor.",
    technician: "Ali Hassan",
    bull: "Scott-GP",
    straws: "SEXED-SC456",
    pregnancyDays: 185,
    expectedDueDate: "2024-10-10",
  },
  {
    id: "R004",
    animalId: "A001",
    animalName: "Bella",
    type: "heat",
    date: "2024-07-05",
    notes: "Heat signs observed. Mounting activity. Schedule insemination.",
  },
  {
    id: "R005",
    animalId: "A009",
    animalName: "Nala",
    type: "insemination",
    date: "2024-03-10",
    result: "confirmed",
    notes: "Ram service. Natural mating.",
    technician: "Farm staff",
    expectedDueDate: "2024-08-05",
  },
];

// ===================== FEED DATA =====================
export interface FeedInventory {
  id: string;
  name: string;
  category: "forage" | "concentrate" | "supplement" | "mineral";
  currentStock: number;
  unit: string;
  dailyUsage: number;
  daysRemaining: number;
  costPerUnit: number;
  totalValue: number;
  reorderLevel: number;
  supplier: string;
  lastDelivery: string;
}

export const feedInventory: FeedInventory[] = [
  {
    id: "F001",
    name: "Alfalfa Hay",
    category: "forage",
    currentStock: 8500,
    unit: "kg",
    dailyUsage: 450,
    daysRemaining: 18,
    costPerUnit: 0.35,
    totalValue: 2975,
    reorderLevel: 2000,
    supplier: "GreenFields Co.",
    lastDelivery: "2024-06-20",
  },
  {
    id: "F002",
    name: "Corn Silage",
    category: "forage",
    currentStock: 25000,
    unit: "kg",
    dailyUsage: 1200,
    daysRemaining: 20,
    costPerUnit: 0.12,
    totalValue: 3000,
    reorderLevel: 5000,
    supplier: "Valley Silage",
    lastDelivery: "2024-05-15",
  },
  {
    id: "F003",
    name: "Dairy Concentrate 18%",
    category: "concentrate",
    currentStock: 3200,
    unit: "kg",
    dailyUsage: 280,
    daysRemaining: 11,
    costPerUnit: 0.68,
    totalValue: 2176,
    reorderLevel: 1000,
    supplier: "NutriCow Ltd.",
    lastDelivery: "2024-06-30",
  },
  {
    id: "F004",
    name: "Wheat Straw",
    category: "forage",
    currentStock: 12000,
    unit: "kg",
    dailyUsage: 300,
    daysRemaining: 40,
    costPerUnit: 0.18,
    totalValue: 2160,
    reorderLevel: 3000,
    supplier: "GreenFields Co.",
    lastDelivery: "2024-06-10",
  },
  {
    id: "F005",
    name: "Calcium Limestone",
    category: "mineral",
    currentStock: 250,
    unit: "kg",
    dailyUsage: 5,
    daysRemaining: 50,
    costPerUnit: 1.20,
    totalValue: 300,
    reorderLevel: 50,
    supplier: "MineralPlus",
    lastDelivery: "2024-06-01",
  },
  {
    id: "F006",
    name: "Vitamin E Supplement",
    category: "supplement",
    currentStock: 45,
    unit: "kg",
    dailyUsage: 2,
    daysRemaining: 22,
    costPerUnit: 8.50,
    totalValue: 382.5,
    reorderLevel: 10,
    supplier: "VetNutrition",
    lastDelivery: "2024-06-15",
  },
];

// ===================== NOTIFICATIONS =====================
export interface Notification {
  id: string;
  type: "warning" | "alert" | "info" | "success";
  title: string;
  message: string;
  date: string;
  read: boolean;
  animalId?: string;
  category: "health" | "reproduction" | "feed" | "production" | "system";
}

export const notifications: Notification[] = [
  {
    id: "N001",
    type: "alert",
    title: "Overdue Vaccination",
    message: "Molly (COW-005) is 2 days overdue for Clostridial 8-way vaccination.",
    date: "2024-07-12",
    read: false,
    animalId: "A005",
    category: "health",
  },
  {
    id: "N002",
    type: "alert",
    title: "Overdue Vaccination",
    message: "Daisy (COW-004) BVD Annual vaccination was due on July 7.",
    date: "2024-07-12",
    read: false,
    animalId: "A004",
    category: "health",
  },
  {
    id: "N003",
    type: "warning",
    title: "Low Feed Stock",
    message: "Dairy Concentrate 18% has only 11 days remaining. Reorder now.",
    date: "2024-07-12",
    read: false,
    category: "feed",
  },
  {
    id: "N004",
    type: "warning",
    title: "Sick Animal",
    message: "Grace (COW-008) has a high fever (40.2°C). Veterinary attention required.",
    date: "2024-07-10",
    read: false,
    animalId: "A011",
    category: "health",
  },
  {
    id: "N005",
    type: "info",
    title: "Heat Detected",
    message: "Bella (COW-001) showing heat signs. Optimal insemination window: next 12-18 hours.",
    date: "2024-07-05",
    read: true,
    animalId: "A001",
    category: "reproduction",
  },
  {
    id: "N006",
    type: "info",
    title: "Due Soon",
    message: "Vaccination due in 3 days: Bella (COW-001) - BVD Annual",
    date: "2024-07-07",
    read: true,
    category: "health",
  },
  {
    id: "N007",
    type: "warning",
    title: "Expected Calving",
    message: "Cleo (COW-006) is expected to calve in ~60 days. Prepare maternity pen.",
    date: "2024-07-01",
    read: true,
    animalId: "A006",
    category: "reproduction",
  },
  {
    id: "N008",
    type: "success",
    title: "Milk Record",
    message: "New daily milk record: 793 liters on July 6th!",
    date: "2024-07-06",
    read: true,
    category: "production",
  },
];

// ===================== ANALYTICS =====================
export const profitabilityData = [
  { month: "Jan", revenue: 9210, costs: 6840, profit: 2370 },
  { month: "Feb", revenue: 8945, costs: 6650, profit: 2295 },
  { month: "Mar", revenue: 9670, costs: 7100, profit: 2570 },
  { month: "Apr", revenue: 10060, costs: 7350, profit: 2710 },
  { month: "May", revenue: 10725, costs: 7820, profit: 2905 },
  { month: "Jun", revenue: 11050, costs: 8100, profit: 2950 },
  { month: "Jul", revenue: 10900, costs: 7950, profit: 2950 },
];

export const healthAnalytics = [
  { month: "Jan", healthy: 9, sick: 1, recovering: 1 },
  { month: "Feb", healthy: 10, sick: 1, recovering: 0 },
  { month: "Mar", healthy: 9, sick: 0, recovering: 2 },
  { month: "Apr", healthy: 10, sick: 1, recovering: 1 },
  { month: "May", healthy: 10, sick: 0, recovering: 1 },
  { month: "Jun", healthy: 9, sick: 1, recovering: 1 },
  { month: "Jul", healthy: 9, sick: 1, recovering: 1 },
];

export const topProducers = [
  { name: "Bella", breed: "Holstein", liters: 32.5, trend: "+5%" },
  { name: "Flora", breed: "Montbéliarde", liters: 30.1, trend: "+3%" },
  { name: "Daisy", breed: "Holstein", liters: 28.7, trend: "-2%" },
  { name: "Molly", breed: "Brown Swiss", liters: 26.4, trend: "+8%" },
  { name: "Pearl", breed: "Guernsey", liters: 24.8, trend: "+1%" },
];
