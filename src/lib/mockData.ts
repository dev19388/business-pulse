export type ServiceType = "Haircut" | "Color" | "Facial" | "Spa";

export type SaleDay = {
  date: string;
  total: number;
  services: Record<ServiceType, number>;
};

export type AppointmentStatus = "Confirmed" | "Pending" | "Completed" | "No-Show";

export type Appointment = {
  id: string;
  customer: string;
  service: ServiceType;
  staff: string;
  time: string;
  status: AppointmentStatus;
  ticket: number;
};

export type Customer = {
  id: string;
  name: string;
  phone: string;
  visitsLast90Days: number;
  lastVisit: string;
  lifetimeValue: number;
  churnRisk: number;
};

export type StaffMember = {
  id: string;
  name: string;
  role: string;
  shift: string;
  bookedHours: number;
  availableHours: number;
  rating: number;
};

export type InventoryItem = {
  id: string;
  sku: string;
  product: string;
  category: string;
  stock: number;
  reorderPoint: number;
  supplier: string;
  daysOfCover: number;
};

export type Receivable = {
  id: string;
  customer: string;
  amount: number;
  dueDate: string;
  status: "Overdue" | "Due Today" | "Due Soon";
};

export type IntegrationKey = "pos" | "crm" | "accounting" | "inventory";

export type IntegrationStatus = {
  key: IntegrationKey;
  label: string;
  connected: boolean;
  lastSync: string | null;
  coverageScore: number;
};

export type InsightSeverity = "High" | "Medium" | "Low";

export type Insight = {
  id: string;
  title: string;
  why: string;
  actionLabel: string;
  severity: InsightSeverity;
  link: "/customers" | "/appointments" | "/inventory" | "/payments";
  tag?: "cross-data" | "core";
};

export type TimelineItem = {
  id: string;
  type: "appointment" | "shift" | "task" | "payment";
  title: string;
  time: string;
  endTime?: string;
  status?: AppointmentStatus;
  owner?: string;
  detail: string;
};

export type EmployeeCheckin = {
  id: string;
  name: string;
  role: string;
  status: "Checked-in" | "Not checked in";
  time: string | null;
};

export const todayIso = "2026-02-03";

export const sales: SaleDay[] = [
  { date: "2026-01-21", total: 59800, services: { Haircut: 16800, Color: 21200, Facial: 11800, Spa: 10000 } },
  { date: "2026-01-22", total: 61500, services: { Haircut: 17200, Color: 22400, Facial: 12400, Spa: 9500 } },
  { date: "2026-01-23", total: 64000, services: { Haircut: 18000, Color: 23800, Facial: 13200, Spa: 9000 } },
  { date: "2026-01-24", total: 67200, services: { Haircut: 18600, Color: 25200, Facial: 14100, Spa: 9300 } },
  { date: "2026-01-25", total: 70400, services: { Haircut: 19800, Color: 26600, Facial: 14400, Spa: 9600 } },
  { date: "2026-01-26", total: 68800, services: { Haircut: 19000, Color: 25800, Facial: 14600, Spa: 9400 } },
  { date: "2026-01-27", total: 65500, services: { Haircut: 18200, Color: 24200, Facial: 13900, Spa: 9200 } },
  { date: "2026-01-28", total: 66800, services: { Haircut: 18400, Color: 25000, Facial: 14200, Spa: 9200 } },
  { date: "2026-01-29", total: 62200, services: { Haircut: 17500, Color: 22800, Facial: 12800, Spa: 9100 } },
  { date: "2026-01-30", total: 61100, services: { Haircut: 17000, Color: 22200, Facial: 12600, Spa: 9300 } },
  { date: "2026-01-31", total: 64900, services: { Haircut: 18200, Color: 23400, Facial: 13400, Spa: 9900 } },
  { date: "2026-02-01", total: 70500, services: { Haircut: 19500, Color: 27000, Facial: 14500, Spa: 9500 } },
  { date: "2026-02-02", total: 68200, services: { Haircut: 18800, Color: 25800, Facial: 14400, Spa: 9200 } },
  { date: "2026-02-03", total: 63100, services: { Haircut: 17600, Color: 21400, Facial: 13600, Spa: 10500 } }
];

export const appointments: Appointment[] = [
  {
    id: "APT-1001",
    customer: "Ananya Mehta",
    service: "Color",
    staff: "Rhea Kapoor",
    time: "09:30",
    status: "Confirmed",
    ticket: 4200
  },
  {
    id: "APT-1002",
    customer: "Ishaan Desai",
    service: "Haircut",
    staff: "Karan Singh",
    time: "10:00",
    status: "Confirmed",
    ticket: 900
  },
  {
    id: "APT-1003",
    customer: "Neha Iyer",
    service: "Facial",
    staff: "Sana Sheikh",
    time: "10:30",
    status: "Pending",
    ticket: 2600
  },
  {
    id: "APT-1004",
    customer: "Rahul Nair",
    service: "Spa",
    staff: "Vikram Joshi",
    time: "11:00",
    status: "Confirmed",
    ticket: 3200
  },
  {
    id: "APT-1005",
    customer: "Meera Bhat",
    service: "Haircut",
    staff: "Aditi Rao",
    time: "11:30",
    status: "Completed",
    ticket: 1100
  },
  {
    id: "APT-1006",
    customer: "Kunal Malhotra",
    service: "Color",
    staff: "Rhea Kapoor",
    time: "12:30",
    status: "Confirmed",
    ticket: 5400
  },
  {
    id: "APT-1007",
    customer: "Sneha Kulkarni",
    service: "Facial",
    staff: "Sana Sheikh",
    time: "13:00",
    status: "Confirmed",
    ticket: 2400
  },
  {
    id: "APT-1008",
    customer: "Vivek Menon",
    service: "Haircut",
    staff: "Karan Singh",
    time: "14:00",
    status: "Confirmed",
    ticket: 850
  },
  {
    id: "APT-1009",
    customer: "Ritika Dutta",
    service: "Spa",
    staff: "Vikram Joshi",
    time: "15:00",
    status: "Pending",
    ticket: 3500
  },
  {
    id: "APT-1010",
    customer: "Pooja Sharma",
    service: "Color",
    staff: "Aditi Rao",
    time: "16:00",
    status: "Confirmed",
    ticket: 4800
  },
  {
    id: "APT-1011",
    customer: "Aarav Patel",
    service: "Haircut",
    staff: "Karan Singh",
    time: "17:00",
    status: "Confirmed",
    ticket: 950
  },
  {
    id: "APT-1012",
    customer: "Shreya Verma",
    service: "Facial",
    staff: "Sana Sheikh",
    time: "18:00",
    status: "Confirmed",
    ticket: 2700
  },
  {
    id: "APT-1013",
    customer: "Rohan Gupta",
    service: "Color",
    staff: "Rhea Kapoor",
    time: "18:30",
    status: "No-Show",
    ticket: 4100
  },
  {
    id: "APT-1014",
    customer: "Aisha Khan",
    service: "Spa",
    staff: "Vikram Joshi",
    time: "19:00",
    status: "Confirmed",
    ticket: 3600
  }
];

export const customers: Customer[] = [
  { id: "CUS-001", name: "Ananya Mehta", phone: "+91 98920 11234", visitsLast90Days: 5, lastVisit: "2026-01-18", lifetimeValue: 28600, churnRisk: 18 },
  { id: "CUS-002", name: "Ishaan Desai", phone: "+91 98111 55320", visitsLast90Days: 4, lastVisit: "2026-01-28", lifetimeValue: 19400, churnRisk: 22 },
  { id: "CUS-003", name: "Neha Iyer", phone: "+91 98921 22345", visitsLast90Days: 2, lastVisit: "2025-12-10", lifetimeValue: 13200, churnRisk: 64 },
  { id: "CUS-004", name: "Rahul Nair", phone: "+91 90040 88701", visitsLast90Days: 3, lastVisit: "2026-01-25", lifetimeValue: 15800, churnRisk: 35 },
  { id: "CUS-005", name: "Meera Bhat", phone: "+91 99670 66112", visitsLast90Days: 6, lastVisit: "2026-02-03", lifetimeValue: 34200, churnRisk: 12 },
  { id: "CUS-006", name: "Kunal Malhotra", phone: "+91 98202 55001", visitsLast90Days: 3, lastVisit: "2026-01-12", lifetimeValue: 21000, churnRisk: 48 },
  { id: "CUS-007", name: "Sneha Kulkarni", phone: "+91 98205 71144", visitsLast90Days: 4, lastVisit: "2026-01-17", lifetimeValue: 19200, churnRisk: 28 },
  { id: "CUS-008", name: "Vivek Menon", phone: "+91 98924 77229", visitsLast90Days: 3, lastVisit: "2026-01-21", lifetimeValue: 16800, churnRisk: 31 },
  { id: "CUS-009", name: "Ritika Dutta", phone: "+91 98700 55190", visitsLast90Days: 2, lastVisit: "2025-12-22", lifetimeValue: 12100, churnRisk: 62 },
  { id: "CUS-010", name: "Pooja Sharma", phone: "+91 98730 22818", visitsLast90Days: 5, lastVisit: "2026-01-31", lifetimeValue: 27500, churnRisk: 20 },
  { id: "CUS-011", name: "Aarav Patel", phone: "+91 98190 99872", visitsLast90Days: 4, lastVisit: "2026-01-30", lifetimeValue: 18200, churnRisk: 24 },
  { id: "CUS-012", name: "Shreya Verma", phone: "+91 98203 55661", visitsLast90Days: 3, lastVisit: "2026-01-19", lifetimeValue: 16500, churnRisk: 33 },
  { id: "CUS-013", name: "Rohan Gupta", phone: "+91 98209 11990", visitsLast90Days: 1, lastVisit: "2025-11-20", lifetimeValue: 8900, churnRisk: 78 },
  { id: "CUS-014", name: "Aisha Khan", phone: "+91 98201 44122", visitsLast90Days: 5, lastVisit: "2026-02-01", lifetimeValue: 24800, churnRisk: 16 },
  { id: "CUS-015", name: "Nisha Arora", phone: "+91 98195 66310", visitsLast90Days: 2, lastVisit: "2025-12-18", lifetimeValue: 14200, churnRisk: 54 },
  { id: "CUS-016", name: "Sanjay Pillai", phone: "+91 99301 14455", visitsLast90Days: 4, lastVisit: "2026-01-23", lifetimeValue: 17600, churnRisk: 29 },
  { id: "CUS-017", name: "Simran Kapoor", phone: "+91 98197 22888", visitsLast90Days: 5, lastVisit: "2026-01-27", lifetimeValue: 26500, churnRisk: 19 },
  { id: "CUS-018", name: "Harshita Joshi", phone: "+91 98925 40018", visitsLast90Days: 3, lastVisit: "2026-01-14", lifetimeValue: 15100, churnRisk: 36 },
  { id: "CUS-019", name: "Devansh Rana", phone: "+91 98190 77645", visitsLast90Days: 2, lastVisit: "2025-12-29", lifetimeValue: 10900, churnRisk: 58 },
  { id: "CUS-020", name: "Gayatri Kale", phone: "+91 98213 54880", visitsLast90Days: 4, lastVisit: "2026-01-22", lifetimeValue: 17000, churnRisk: 27 },
  { id: "CUS-021", name: "Pranav Shah", phone: "+91 98194 22110", visitsLast90Days: 1, lastVisit: "2025-11-28", lifetimeValue: 9400, churnRisk: 74 },
  { id: "CUS-022", name: "Sakshi Naik", phone: "+91 98193 77612", visitsLast90Days: 3, lastVisit: "2026-01-20", lifetimeValue: 16200, churnRisk: 34 },
  { id: "CUS-023", name: "Kabir Rao", phone: "+91 98200 11918", visitsLast90Days: 5, lastVisit: "2026-01-29", lifetimeValue: 23100, churnRisk: 21 },
  { id: "CUS-024", name: "Tanvi Kulkarni", phone: "+91 98929 66220", visitsLast90Days: 2, lastVisit: "2025-12-05", lifetimeValue: 11800, churnRisk: 66 },
  { id: "CUS-025", name: "Aman Jain", phone: "+91 98190 55382", visitsLast90Days: 3, lastVisit: "2026-01-15", lifetimeValue: 14400, churnRisk: 38 },
  { id: "CUS-026", name: "Sonia Dsilva", phone: "+91 98204 88014", visitsLast90Days: 4, lastVisit: "2026-01-26", lifetimeValue: 18800, churnRisk: 24 },
  { id: "CUS-027", name: "Manav Deshpande", phone: "+91 98921 11407", visitsLast90Days: 2, lastVisit: "2025-12-30", lifetimeValue: 10300, churnRisk: 59 },
  { id: "CUS-028", name: "Ria Bhatt", phone: "+91 98920 22311", visitsLast90Days: 5, lastVisit: "2026-01-24", lifetimeValue: 21800, churnRisk: 23 },
  { id: "CUS-029", name: "Varun Malhotra", phone: "+91 98205 99121", visitsLast90Days: 3, lastVisit: "2026-01-13", lifetimeValue: 15100, churnRisk: 41 },
  { id: "CUS-030", name: "Priya Ghosh", phone: "+91 98209 44181", visitsLast90Days: 4, lastVisit: "2026-01-17", lifetimeValue: 17600, churnRisk: 31 },
  { id: "CUS-031", name: "Nikhil Shah", phone: "+91 98190 32311", visitsLast90Days: 2, lastVisit: "2025-12-23", lifetimeValue: 12500, churnRisk: 61 },
  { id: "CUS-032", name: "Ira Kulkarni", phone: "+91 98199 55561", visitsLast90Days: 3, lastVisit: "2026-01-16", lifetimeValue: 14800, churnRisk: 39 },
  { id: "CUS-033", name: "Rahul Bhandari", phone: "+91 98923 44191", visitsLast90Days: 1, lastVisit: "2025-11-30", lifetimeValue: 8600, churnRisk: 77 },
  { id: "CUS-034", name: "Aanya Pillai", phone: "+91 98204 11882", visitsLast90Days: 4, lastVisit: "2026-01-25", lifetimeValue: 19000, churnRisk: 25 },
  { id: "CUS-035", name: "Zara Siddiqui", phone: "+91 98928 11821", visitsLast90Days: 5, lastVisit: "2026-01-30", lifetimeValue: 24600, churnRisk: 18 },
  { id: "CUS-036", name: "Kartik Iyer", phone: "+91 98202 77121", visitsLast90Days: 2, lastVisit: "2025-12-12", lifetimeValue: 13200, churnRisk: 63 },
  { id: "CUS-037", name: "Suhani Bhat", phone: "+91 98192 66381", visitsLast90Days: 3, lastVisit: "2026-01-11", lifetimeValue: 14000, churnRisk: 44 },
  { id: "CUS-038", name: "Rohit Salian", phone: "+91 98190 88122", visitsLast90Days: 2, lastVisit: "2025-12-26", lifetimeValue: 11700, churnRisk: 57 },
  { id: "CUS-039", name: "Nandini Das", phone: "+91 98200 99955", visitsLast90Days: 4, lastVisit: "2026-01-24", lifetimeValue: 18400, churnRisk: 30 },
  { id: "CUS-040", name: "Arjun Rao", phone: "+91 98190 11280", visitsLast90Days: 1, lastVisit: "2025-11-12", lifetimeValue: 9100, churnRisk: 82 },
  { id: "CUS-041", name: "Navya Kapoor", phone: "+91 98197 55611", visitsLast90Days: 5, lastVisit: "2026-02-02", lifetimeValue: 26500, churnRisk: 17 },
  { id: "CUS-042", name: "Yash Patil", phone: "+91 98924 11880", visitsLast90Days: 3, lastVisit: "2026-01-18", lifetimeValue: 15500, churnRisk: 34 },
  { id: "CUS-043", name: "Alisha Menon", phone: "+91 98205 11341", visitsLast90Days: 4, lastVisit: "2026-01-23", lifetimeValue: 18600, churnRisk: 26 },
  { id: "CUS-044", name: "Sameer Patel", phone: "+91 98192 22871", visitsLast90Days: 2, lastVisit: "2025-12-06", lifetimeValue: 12100, churnRisk: 65 },
  { id: "CUS-045", name: "Mira Nair", phone: "+91 98925 66112", visitsLast90Days: 3, lastVisit: "2026-01-27", lifetimeValue: 16800, churnRisk: 32 },
  { id: "CUS-046", name: "Arpita Bose", phone: "+91 98192 77189", visitsLast90Days: 4, lastVisit: "2026-01-29", lifetimeValue: 19800, churnRisk: 24 },
  { id: "CUS-047", name: "Ritesh Shah", phone: "+91 98190 44881", visitsLast90Days: 2, lastVisit: "2025-12-28", lifetimeValue: 11000, churnRisk: 60 },
  { id: "CUS-048", name: "Lavanya Menon", phone: "+91 98929 33210", visitsLast90Days: 3, lastVisit: "2026-01-16", lifetimeValue: 14500, churnRisk: 40 },
  { id: "CUS-049", name: "Tara Varma", phone: "+91 98202 77101", visitsLast90Days: 5, lastVisit: "2026-02-01", lifetimeValue: 27200, churnRisk: 19 },
  { id: "CUS-050", name: "Raghav Jain", phone: "+91 98920 11901", visitsLast90Days: 1, lastVisit: "2025-11-26", lifetimeValue: 9800, churnRisk: 73 }
];

export const staff: StaffMember[] = [
  { id: "STF-01", name: "Rhea Kapoor", role: "Color Specialist", shift: "10:00 - 19:00", bookedHours: 6.5, availableHours: 8, rating: 4.8 },
  { id: "STF-02", name: "Karan Singh", role: "Senior Stylist", shift: "09:00 - 18:00", bookedHours: 6, availableHours: 8, rating: 4.7 },
  { id: "STF-03", name: "Sana Sheikh", role: "Skin Therapist", shift: "10:00 - 19:00", bookedHours: 5.5, availableHours: 8, rating: 4.6 },
  { id: "STF-04", name: "Vikram Joshi", role: "Spa Lead", shift: "11:00 - 20:00", bookedHours: 6, availableHours: 8, rating: 4.5 },
  { id: "STF-05", name: "Aditi Rao", role: "Stylist", shift: "09:00 - 18:00", bookedHours: 5, availableHours: 8, rating: 4.4 },
  { id: "STF-06", name: "Mehul Dsouza", role: "Assistant", shift: "12:00 - 21:00", bookedHours: 4, availableHours: 8, rating: 4.2 },
  { id: "STF-07", name: "Diya Kulkarni", role: "Reception", shift: "09:00 - 18:00", bookedHours: 7, availableHours: 8, rating: 4.6 },
  { id: "STF-08", name: "Armaan Khan", role: "Inventory", shift: "10:00 - 19:00", bookedHours: 4.5, availableHours: 8, rating: 4.3 }
];

export const employeeCheckins: EmployeeCheckin[] = [
  { id: "EMP-01", name: "Rhea Kapoor", role: "Color Specialist", status: "Checked-in", time: "09:15" },
  { id: "EMP-02", name: "Karan Singh", role: "Senior Stylist", status: "Checked-in", time: "08:55" },
  { id: "EMP-03", name: "Sana Sheikh", role: "Skin Therapist", status: "Checked-in", time: "09:40" },
  { id: "EMP-04", name: "Vikram Joshi", role: "Spa Lead", status: "Checked-in", time: "10:05" },
  { id: "EMP-05", name: "Aditi Rao", role: "Stylist", status: "Checked-in", time: "08:50" },
  { id: "EMP-06", name: "Mehul Dsouza", role: "Assistant", status: "Not checked in", time: null },
  { id: "EMP-07", name: "Diya Kulkarni", role: "Reception", status: "Checked-in", time: "08:35" },
  { id: "EMP-08", name: "Armaan Khan", role: "Inventory", status: "Checked-in", time: "09:05" },
  { id: "EMP-09", name: "Nisha Agarwal", role: "Stylist", status: "Not checked in", time: null },
  { id: "EMP-10", name: "Kabir Mehta", role: "Apprentice", status: "Not checked in", time: null }
];

export const inventory: InventoryItem[] = [
  { id: "INV-01", sku: "SH-ALOE-1L", product: "Aloe Repair Shampoo 1L", category: "Shampoo", stock: 12, reorderPoint: 10, supplier: "LushPro", daysOfCover: 18 },
  { id: "INV-02", sku: "SH-KER-1L", product: "Keratin Shield Shampoo 1L", category: "Shampoo", stock: 6, reorderPoint: 12, supplier: "LushPro", daysOfCover: 6 },
  { id: "INV-03", sku: "CN-ARG-1L", product: "Argan Smooth Conditioner 1L", category: "Conditioner", stock: 8, reorderPoint: 12, supplier: "LushPro", daysOfCover: 8 },
  { id: "INV-04", sku: "CR-COL-500", product: "Color Protect Cream 500ml", category: "Color", stock: 4, reorderPoint: 8, supplier: "Chromix", daysOfCover: 5 },
  { id: "INV-05", sku: "CR-DEV-1L", product: "Developer 20 Vol 1L", category: "Color", stock: 5, reorderPoint: 10, supplier: "Chromix", daysOfCover: 6 },
  { id: "INV-06", sku: "WT-STR-500", product: "Sugar Strip Wax 500g", category: "Wax", stock: 9, reorderPoint: 8, supplier: "SmoothCo", daysOfCover: 14 },
  { id: "INV-07", sku: "WT-HNY-500", product: "Honey Soft Wax 500g", category: "Wax", stock: 3, reorderPoint: 8, supplier: "SmoothCo", daysOfCover: 4 },
  { id: "INV-08", sku: "MS-COCO-250", product: "Coconut Glow Mask 250ml", category: "Facial", stock: 7, reorderPoint: 6, supplier: "DermEssence", daysOfCover: 12 },
  { id: "INV-09", sku: "MS-CHA-250", product: "Charcoal Detox Mask 250ml", category: "Facial", stock: 5, reorderPoint: 6, supplier: "DermEssence", daysOfCover: 7 },
  { id: "INV-10", sku: "SR-VITC-60", product: "Vitamin C Serum 60ml", category: "Facial", stock: 4, reorderPoint: 6, supplier: "DermEssence", daysOfCover: 6 },
  { id: "INV-11", sku: "OL-ARG-100", product: "Argan Finishing Oil 100ml", category: "Styling", stock: 6, reorderPoint: 5, supplier: "GlowWorks", daysOfCover: 10 },
  { id: "INV-12", sku: "OL-CLD-100", product: "Cold Pressed Hair Oil 100ml", category: "Styling", stock: 8, reorderPoint: 6, supplier: "GlowWorks", daysOfCover: 14 },
  { id: "INV-13", sku: "SP-BAL-200", product: "Scalp Balance Spray 200ml", category: "Treatment", stock: 5, reorderPoint: 7, supplier: "TrichoLab", daysOfCover: 7 },
  { id: "INV-14", sku: "SP-REH-200", product: "Repair Mist 200ml", category: "Treatment", stock: 9, reorderPoint: 7, supplier: "TrichoLab", daysOfCover: 12 },
  { id: "INV-15", sku: "CR-CLN-1L", product: "Deep Clean Cleanser 1L", category: "Facial", stock: 6, reorderPoint: 8, supplier: "DermEssence", daysOfCover: 8 },
  { id: "INV-16", sku: "GL-PRM-500", product: "Prime Gloss 500ml", category: "Color", stock: 2, reorderPoint: 6, supplier: "Chromix", daysOfCover: 3 },
  { id: "INV-17", sku: "SH-MNT-1L", product: "Mint Clarifying Shampoo 1L", category: "Shampoo", stock: 11, reorderPoint: 10, supplier: "LushPro", daysOfCover: 16 },
  { id: "INV-18", sku: "SP-REL-200", product: "Relief Scalp Lotion 200ml", category: "Treatment", stock: 3, reorderPoint: 6, supplier: "TrichoLab", daysOfCover: 4 },
  { id: "INV-19", sku: "CN-SLK-1L", product: "Silk Touch Conditioner 1L", category: "Conditioner", stock: 7, reorderPoint: 10, supplier: "LushPro", daysOfCover: 9 },
  { id: "INV-20", sku: "WT-ROS-500", product: "Rose Gold Wax 500g", category: "Wax", stock: 6, reorderPoint: 7, supplier: "SmoothCo", daysOfCover: 9 },
  { id: "INV-21", sku: "MS-CAL-250", product: "Calming Aloe Mask 250ml", category: "Facial", stock: 8, reorderPoint: 6, supplier: "DermEssence", daysOfCover: 13 },
  { id: "INV-22", sku: "SR-HYA-60", product: "Hyaluronic Serum 60ml", category: "Facial", stock: 5, reorderPoint: 6, supplier: "DermEssence", daysOfCover: 7 },
  { id: "INV-23", sku: "CR-FRX-1L", product: "Frizz Control Cream 1L", category: "Styling", stock: 7, reorderPoint: 6, supplier: "GlowWorks", daysOfCover: 10 },
  { id: "INV-24", sku: "OL-CHI-100", product: "Chia Shine Oil 100ml", category: "Styling", stock: 4, reorderPoint: 6, supplier: "GlowWorks", daysOfCover: 6 },
  { id: "INV-25", sku: "CR-COL-250", product: "Color Protect Cream 250ml", category: "Color", stock: 5, reorderPoint: 7, supplier: "Chromix", daysOfCover: 7 }
];

export const receivables: Receivable[] = [
  { id: "REC-01", customer: "Rohan Gupta", amount: 4100, dueDate: "2026-01-29", status: "Overdue" },
  { id: "REC-02", customer: "Neha Iyer", amount: 2600, dueDate: "2026-01-25", status: "Overdue" },
  { id: "REC-03", customer: "Rahul Bhandari", amount: 1800, dueDate: "2026-01-22", status: "Overdue" },
  { id: "REC-04", customer: "Sonia Dsilva", amount: 3200, dueDate: "2026-02-03", status: "Due Today" },
  { id: "REC-05", customer: "Kunal Malhotra", amount: 5400, dueDate: "2026-02-03", status: "Due Today" },
  { id: "REC-06", customer: "Nisha Arora", amount: 2200, dueDate: "2026-02-05", status: "Due Soon" },
  { id: "REC-07", customer: "Aman Jain", amount: 1600, dueDate: "2026-02-06", status: "Due Soon" },
  { id: "REC-08", customer: "Tanvi Kulkarni", amount: 2800, dueDate: "2026-02-08", status: "Due Soon" }
];

export const defaultIntegrations: IntegrationStatus[] = [
  { key: "pos", label: "POS System", connected: true, lastSync: "2026-02-03 08:12", coverageScore: 92 },
  { key: "crm", label: "CRM", connected: false, lastSync: null, coverageScore: 0 },
  { key: "accounting", label: "Accounting/ERP", connected: false, lastSync: null, coverageScore: 0 },
  { key: "inventory", label: "Inventory Tool", connected: true, lastSync: "2026-02-03 08:05", coverageScore: 88 }
];

export const tasks = [
  {
    id: "TASK-01",
    title: "Call 3 overdue customers",
    time: "12:00",
    detail: "Offer UPI link + reschedule package reminders",
    owner: "Diya Kulkarni"
  },
  {
    id: "TASK-02",
    title: "Reorder Color Protect Cream",
    time: "15:30",
    detail: "Stock projected to run out in 5 days",
    owner: "Armaan Khan"
  },
  {
    id: "TASK-03",
    title: "Follow up with 2 loyal customers",
    time: "17:30",
    detail: "Haven't visited in 45+ days",
    owner: "Asha"
  }
];

export const formatCurrency = (value: number) =>
  value.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export const getSalesSeries = () => sales.map((day) => ({ date: day.date, total: day.total }));

export const getTodaySales = () => sales[sales.length - 1];
export const getYesterdaySales = () => sales[sales.length - 2];
export const getSameWeekdayLastWeek = () => sales[sales.length - 8];

export const getAppointmentsToday = () => appointments;

export const getAppointmentStats = () => {
  const total = appointments.length;
  const confirmed = appointments.filter((appt) => appt.status === "Confirmed").length;
  return { total, confirmed };
};

export const getUtilization = () => {
  const booked = staff.reduce((sum, member) => sum + member.bookedHours, 0);
  const available = staff.reduce((sum, member) => sum + member.availableHours, 0);
  return { booked, available, percent: Math.round((booked / available) * 100) };
};

export const getReceivablesSummary = () => {
  const dueToday = receivables.filter((rec) => rec.status === "Due Today").reduce((sum, rec) => sum + rec.amount, 0);
  const overdue = receivables.filter((rec) => rec.status === "Overdue").reduce((sum, rec) => sum + rec.amount, 0);
  return { dueToday, overdue, total: dueToday + overdue };
};

export const getLowStockCount = () => inventory.filter((item) => item.stock <= item.reorderPoint).length;

export const getTimelineItems = (): TimelineItem[] => {
  const appointmentItems: TimelineItem[] = appointments.map((appt) => ({
    id: appt.id,
    type: "appointment",
    title: `${appt.customer} • ${appt.service}`,
    time: appt.time,
    status: appt.status,
    owner: appt.staff,
    detail: `Ticket ${formatCurrency(appt.ticket)} • ${appt.status}`
  }));

  const shiftItems: TimelineItem[] = staff.map((member) => ({
    id: `SHIFT-${member.id}`,
    type: "shift",
    title: `${member.name} shift`,
    time: member.shift.split(" - ")[0],
    endTime: member.shift.split(" - ")[1],
    owner: member.name,
    detail: `${member.role} • Utilization ${Math.round((member.bookedHours / member.availableHours) * 100)}%`
  }));

  const taskItems: TimelineItem[] = tasks.map((task) => ({
    id: task.id,
    type: "task",
    title: task.title,
    time: task.time,
    owner: task.owner,
    detail: task.detail
  }));

  const paymentItems: TimelineItem[] = receivables
    .filter((rec) => rec.status !== "Due Soon")
    .map((rec) => ({
      id: rec.id,
      type: "payment",
      title: `${rec.customer} payment`,
      time: "16:30",
      owner: "Diya Kulkarni",
      detail: `${formatCurrency(rec.amount)} • ${rec.status}`
    }));

  return [...appointmentItems, ...shiftItems, ...taskItems, ...paymentItems].sort((a, b) =>
    a.time.localeCompare(b.time)
  );
};

export const getInsights = (integrations: IntegrationStatus[]): Insight[] => {
  const today = getTodaySales();
  const yesterday = getYesterdaySales();
  const lastWeek = getSameWeekdayLastWeek();
  const colorDrop = Math.round(((lastWeek.services.Color - today.services.Color) / lastWeek.services.Color) * 100);
  const lowStockItems = inventory.filter((item) => item.stock <= item.reorderPoint);
  const overdueTotal = receivables.filter((rec) => rec.status === "Overdue").reduce((sum, rec) => sum + rec.amount, 0);
  const overdueCount = receivables.filter((rec) => rec.status === "Overdue").length;
  const loyalChurn = customers.filter((c) => c.visitsLast90Days >= 4 && c.churnRisk >= 55);

  const insights: Insight[] = [
    {
      id: "INS-01",
      title: `Color revenue dropped ${colorDrop}% this week`,
      why: "High-margin service slipping vs same weekday last week.",
      actionLabel: "Launch color win-back",
      severity: "High",
      link: "/appointments",
      tag: "core"
    },
    {
      id: "INS-02",
      title: `${overdueCount} customers owe ${formatCurrency(overdueTotal)}`,
      why: "Overdue balance is stacking up this week.",
      actionLabel: "Send payment links",
      severity: "High",
      link: "/payments",
      tag: "core"
    },
    {
      id: "INS-03",
      title: `${lowStockItems.length} SKUs are at reorder point`,
      why: "Color + wax supplies may run out in under a week.",
      actionLabel: "Create reorder",
      severity: "Medium",
      link: "/inventory",
      tag: "core"
    },
    {
      id: "INS-04",
      title: `${loyalChurn.length} loyal customers haven’t visited in 45+ days`,
      why: "Loyalty drop-off may impact monthly targets.",
      actionLabel: "Call these customers",
      severity: "Medium",
      link: "/customers",
      tag: "core"
    },
    {
      id: "INS-05",
      title: "Two afternoon gaps can fit quick services",
      why: "1:30–2:30pm is open for express haircuts.",
      actionLabel: "Send flash offer",
      severity: "Low",
      link: "/appointments",
      tag: "core"
    },
    {
      id: "INS-06",
      title: `Facial bookings are up ${Math.round(
        ((today.services.Facial - yesterday.services.Facial) / yesterday.services.Facial) * 100
      )}% vs yesterday`,
      why: "Upsell add-on kits while demand is high.",
      actionLabel: "Push add-ons",
      severity: "Low",
      link: "/appointments",
      tag: "core"
    },
    {
      id: "INS-07",
      title: "No-show risk for 2 pending appointments",
      why: "Pending confirmations start in 60 minutes.",
      actionLabel: "Send reminders",
      severity: "Medium",
      link: "/appointments",
      tag: "core"
    },
    {
      id: "INS-08",
      title: "Spa tickets are 12% higher than last week",
      why: "Consider bundling with premium oil treatments.",
      actionLabel: "Create bundle",
      severity: "Low",
      link: "/appointments",
      tag: "core"
    }
  ];

  const posConnected = integrations.find((i) => i.key === "pos")?.connected;
  const crmConnected = integrations.find((i) => i.key === "crm")?.connected;
  const accountingConnected = integrations.find((i) => i.key === "accounting")?.connected;

  if (posConnected && crmConnected) {
    insights.push({
      id: "INS-09",
      title: "Top 5 VIPs are trending to skip February",
      why: "CRM + POS shows softer repeat rate from VIP segment.",
      actionLabel: "Send VIP offer",
      severity: "High",
      link: "/customers",
      tag: "cross-data"
    });
  }

  if (posConnected && accountingConnected) {
    insights.push({
      id: "INS-10",
      title: "Cash collection gap of 6% this month",
      why: "Accounting data shows payments lagging vs revenue.",
      actionLabel: "Review receivables",
      severity: "Medium",
      link: "/payments",
      tag: "cross-data"
    });
  }

  return insights.slice(0, 12);
};

export const getCopilotResponse = (prompt: string) => {
  const normalized = prompt.toLowerCase();
  if (normalized.includes("sales down")) {
    const today = getTodaySales();
    const lastWeek = getSameWeekdayLastWeek();
    const drop = Math.round(((lastWeek.total - today.total) / lastWeek.total) * 100);
    return {
      text: `Sales are down ${drop}% vs same weekday last week. The biggest dip is in Color services (₹${
        lastWeek.services.Color - today.services.Color
      } less). Suggest pushing a color refresh offer to VIPs and filling the 1:30–2:30pm gap.`,
      actions: ["Open insights", "Create task"]
    };
  }
  if (normalized.includes("call")) {
    const targets = customers
      .filter((c) => c.churnRisk >= 60)
      .slice(0, 3)
      .map((c) => c.name)
      .join(", ");
    return {
      text: `Call these customers today: ${targets}. They are high churn risk and last visited over 45 days ago.`,
      actions: ["View list", "Create task"]
    };
  }
  if (normalized.includes("reorder")) {
    const low = inventory.filter((item) => item.stock <= item.reorderPoint).slice(0, 3);
    return {
      text: `Reorder now: ${low
        .map((item) => `${item.product} (stock ${item.stock})`)
        .join(", ")}. These run out in under 7 days.`,
      actions: ["Open insights", "Create task"]
    };
  }
  if (normalized.includes("summarize")) {
    const apptStats = getAppointmentStats();
    const receivable = getReceivablesSummary();
    return {
      text: `Today’s pulse: ${formatCurrency(getTodaySales().total)} revenue, ${apptStats.confirmed}/${
        apptStats.total
      } appointments confirmed, utilization at ${getUtilization().percent}%. Receivables due today + overdue total ${formatCurrency(
        receivable.total
      )}.`,
      actions: ["Open insights", "View list"]
    };
  }
  return {
    text: "I can help with sales trends, who to call, what to reorder, or a quick daily summary.",
    actions: ["Open insights"]
  };
};
