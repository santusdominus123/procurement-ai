// ============================================================
// Mock Data for HYDROMARKET AI Procurement Assistant
// Hydraulic Equipment & Components
// ============================================================

export interface Supplier {
  id: string;
  name: string;
  category: string;
  contact: string;
  email: string;
  rating: number;
  priceLevel: "Low" | "Medium" | "High";
  avgDeliveryDays: number;
  onTimeRate: number;
  totalOrders: number;
  isBestMatch?: boolean;
}

export interface RFQ {
  id: string;
  title: string;
  product: string;
  quantity: number;
  deadline: string;
  status: "Draft" | "Sent" | "Responded" | "Closed";
  supplier: string;
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unit: string;
  unitCost: number;
  lastOrdered: string;
  aiReorderQty?: number;
  status: "OK" | "Low" | "Critical";
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplier: string;
  items: { name: string; qty: number; unitPrice: number }[];
  totalAmount: number;
  status: "Draft" | "Approved" | "Sent" | "Received";
  createdAt: string;
  deliveryDate: string;
}

export interface CostInsight {
  id: string;
  title: string;
  description: string;
  potentialSaving: number;
  priority: "High" | "Medium" | "Low";
  category: string;
}

// ---- Suppliers ----
export const suppliers: Supplier[] = [
  {
    id: "SUP-001",
    name: "M+S Hydraulic",
    category: "Hydraulic Motors",
    contact: "Viktor Petrov",
    email: "sales@ms-hydraulic.com",
    rating: 4.8,
    priceLevel: "Medium",
    avgDeliveryDays: 5,
    onTimeRate: 97,
    totalOrders: 142,
    isBestMatch: true,
  },
  {
    id: "SUP-002",
    name: "Hyva Corporation",
    category: "Hydraulic Cylinders",
    contact: "Olena Shevchenko",
    email: "olena@hyva.com",
    rating: 4.6,
    priceLevel: "High",
    avgDeliveryDays: 4,
    onTimeRate: 98,
    totalOrders: 89,
  },
  {
    id: "SUP-003",
    name: "Гідросила (Hydrosyla)",
    category: "Hydraulic Pumps",
    contact: "Andrii Kovalenko",
    email: "andrii@hydrosyla.ua",
    rating: 4.3,
    priceLevel: "Low",
    avgDeliveryDays: 3,
    onTimeRate: 92,
    totalOrders: 215,
  },
  {
    id: "SUP-004",
    name: "Bosch Rexroth",
    category: "Hydraulic Distributors",
    contact: "Hans Mueller",
    email: "hans@boschrexroth.com",
    rating: 4.9,
    priceLevel: "High",
    avgDeliveryDays: 7,
    onTimeRate: 99,
    totalOrders: 67,
  },
  {
    id: "SUP-005",
    name: "Профмаш (Profmash)",
    category: "Hydraulic Cylinders",
    contact: "Dmytro Bondar",
    email: "dmytro@profmash.ua",
    rating: 4.1,
    priceLevel: "Low",
    avgDeliveryDays: 6,
    onTimeRate: 88,
    totalOrders: 156,
  },
  {
    id: "SUP-006",
    name: "Parker Hannifin",
    category: "Hoses & Fittings",
    contact: "Maria Santos",
    email: "maria@parker.com",
    rating: 4.5,
    priceLevel: "Medium",
    avgDeliveryDays: 5,
    onTimeRate: 95,
    totalOrders: 178,
  },
];

// ---- RFQs ----
export const rfqs: RFQ[] = [
  {
    id: "RFQ-001",
    title: "Hydraulic Motors for Dump Trucks",
    product: "Гідромотор MP (OMR) 160 см3",
    quantity: 50,
    deadline: "2026-03-15",
    status: "Sent",
    supplier: "M+S Hydraulic",
    createdAt: "2026-02-10",
  },
  {
    id: "RFQ-002",
    title: "Hydraulic Cylinders Bulk Order",
    product: "Гідроциліндр MC 80/40x200",
    quantity: 30,
    deadline: "2026-03-20",
    status: "Responded",
    supplier: "Гідросила (Hydrosyla)",
    createdAt: "2026-02-12",
  },
  {
    id: "RFQ-003",
    title: "High Pressure Hose Assemblies",
    product: "РВТ DN12 250 Bar 6m",
    quantity: 200,
    deadline: "2026-03-01",
    status: "Draft",
    supplier: "Parker Hannifin",
    createdAt: "2026-02-18",
  },
  {
    id: "RFQ-004",
    title: "Hydraulic Distributors for MAN Trucks",
    product: "Гідророзподільник P80 3-секційний",
    quantity: 25,
    deadline: "2026-04-01",
    status: "Sent",
    supplier: "Bosch Rexroth",
    createdAt: "2026-02-15",
  },
  {
    id: "RFQ-005",
    title: "PTO Shafts for Agricultural Equipment",
    product: "Вал відбору потужності КОМ МАЗ",
    quantity: 40,
    deadline: "2026-03-25",
    status: "Closed",
    supplier: "Профмаш (Profmash)",
    createdAt: "2026-01-28",
  },
];

// ---- Inventory ----
export const inventory: InventoryItem[] = [
  {
    id: "INV-001",
    name: "Гідромотор MP (OMR) 25 см3",
    sku: "HYD-MOT-001",
    category: "Hydraulic Motors",
    currentStock: 8,
    minStock: 20,
    maxStock: 100,
    unit: "units",
    unitCost: 185.0,
    lastOrdered: "2026-01-15",
    aiReorderQty: 50,
    status: "Critical",
  },
  {
    id: "INV-002",
    name: "Гідроциліндр MC 80/40x200",
    sku: "HYD-CYL-002",
    category: "Hydraulic Cylinders",
    currentStock: 15,
    minStock: 10,
    maxStock: 60,
    unit: "units",
    unitCost: 320.0,
    lastOrdered: "2026-02-01",
    status: "OK",
  },
  {
    id: "INV-003",
    name: "Гідронасос НШ-10",
    sku: "HYD-PMP-003",
    category: "Hydraulic Pumps",
    currentStock: 5,
    minStock: 15,
    maxStock: 80,
    unit: "units",
    unitCost: 145.0,
    lastOrdered: "2026-01-20",
    aiReorderQty: 40,
    status: "Critical",
  },
  {
    id: "INV-004",
    name: "Гідророзподільник P80 моно",
    sku: "HYD-DST-004",
    category: "Hydraulic Distributors",
    currentStock: 22,
    minStock: 12,
    maxStock: 50,
    unit: "units",
    unitCost: 275.0,
    lastOrdered: "2026-02-10",
    status: "OK",
  },
  {
    id: "INV-005",
    name: "РВТ DN10 160 Bar 4m",
    sku: "HYD-HSE-005",
    category: "Hoses & Fittings",
    currentStock: 30,
    minStock: 50,
    maxStock: 500,
    unit: "pcs",
    unitCost: 28.0,
    lastOrdered: "2026-01-05",
    aiReorderQty: 200,
    status: "Low",
  },
  {
    id: "INV-006",
    name: "Ущільнювальний комплект",
    sku: "HYD-SEL-006",
    category: "Seals & Gaskets",
    currentStock: 18,
    minStock: 30,
    maxStock: 200,
    unit: "sets",
    unitCost: 12.0,
    lastOrdered: "2026-01-28",
    aiReorderQty: 80,
    status: "Low",
  },
  {
    id: "INV-007",
    name: "Гідробак 160л",
    sku: "HYD-TNK-007",
    category: "Oil Tanks",
    currentStock: 12,
    minStock: 5,
    maxStock: 30,
    unit: "units",
    unitCost: 420.0,
    lastOrdered: "2026-02-05",
    status: "OK",
  },
  {
    id: "INV-008",
    name: "КОМ під насос МАЗ",
    sku: "HYD-PTO-008",
    category: "PTO Systems",
    currentStock: 3,
    minStock: 8,
    maxStock: 40,
    unit: "units",
    unitCost: 580.0,
    lastOrdered: "2025-12-20",
    aiReorderQty: 20,
    status: "Critical",
  },
  {
    id: "INV-009",
    name: "Фільтр гідравлічний зливний",
    sku: "HYD-FLT-009",
    category: "Filters",
    currentStock: 45,
    minStock: 20,
    maxStock: 200,
    unit: "units",
    unitCost: 35.0,
    lastOrdered: "2026-02-12",
    status: "OK",
  },
  {
    id: "INV-010",
    name: "Гідроакумулятор 0.75L",
    sku: "HYD-ACC-010",
    category: "Accumulators",
    currentStock: 6,
    minStock: 10,
    maxStock: 50,
    unit: "units",
    unitCost: 210.0,
    lastOrdered: "2026-01-30",
    aiReorderQty: 25,
    status: "Low",
  },
];

// ---- Purchase Orders ----
export const purchaseOrders: PurchaseOrder[] = [
  {
    id: "PO-001",
    poNumber: "PO-2026-0147",
    supplier: "M+S Hydraulic",
    items: [
      { name: "Гідромотор MP (OMR) 25 см3", qty: 50, unitPrice: 185.0 },
      { name: "Гідромотор MSU (OMSU) 160 см3", qty: 20, unitPrice: 340.0 },
    ],
    totalAmount: 16050.0,
    status: "Approved",
    createdAt: "2026-02-14",
    deliveryDate: "2026-02-21",
  },
  {
    id: "PO-002",
    poNumber: "PO-2026-0148",
    supplier: "Parker Hannifin",
    items: [
      { name: "РВТ DN10 160 Bar 4m", qty: 200, unitPrice: 28.0 },
      { name: "Фітинг DKI 3/8\"", qty: 400, unitPrice: 8.5 },
    ],
    totalAmount: 9000.0,
    status: "Sent",
    createdAt: "2026-02-16",
    deliveryDate: "2026-02-23",
  },
  {
    id: "PO-003",
    poNumber: "PO-2026-0149",
    supplier: "Гідросила (Hydrosyla)",
    items: [{ name: "Гідронасос НШ-10", qty: 40, unitPrice: 145.0 }],
    totalAmount: 5800.0,
    status: "Draft",
    createdAt: "2026-02-18",
    deliveryDate: "2026-02-28",
  },
  {
    id: "PO-004",
    poNumber: "PO-2026-0150",
    supplier: "Профмаш (Profmash)",
    items: [
      { name: "КОМ під насос МАЗ", qty: 20, unitPrice: 580.0 },
      { name: "Ущільнювальний комплект", qty: 80, unitPrice: 12.0 },
    ],
    totalAmount: 12560.0,
    status: "Received",
    createdAt: "2026-02-05",
    deliveryDate: "2026-02-15",
  },
];

// ---- Cost Insights ----
export const costInsights: CostInsight[] = [
  {
    id: "CI-001",
    title: "Consolidate Hydraulic Motor Orders",
    description:
      "Combining all hydraulic motor orders with M+S Hydraulic could unlock a 15% volume discount. Current separate ordering across 2 suppliers costs an estimated $3,200 more annually.",
    potentialSaving: 3200,
    priority: "High",
    category: "Volume Discount",
  },
  {
    id: "CI-002",
    title: "Switch Seal Kit Supplier",
    description:
      "Current seal kit pricing from local suppliers is 22% above Profmash's bulk rate. Switching to consolidated seal kit orders at $9.50/set vs current $12.00/set saves significantly.",
    potentialSaving: 1800,
    priority: "Medium",
    category: "Supplier Switch",
  },
  {
    id: "CI-003",
    title: "Optimize Hose Assembly Ordering",
    description:
      "Current reorder pattern for hoses and fittings shows 30% more frequent orders than optimal. Shifting to monthly consolidated orders from Parker Hannifin reduces shipping costs by $150/month.",
    potentialSaving: 1800,
    priority: "Medium",
    category: "Process Optimization",
  },
  {
    id: "CI-004",
    title: "Early Payment Discount — Hyva",
    description:
      "Hyva Corporation offers 3/10 net 30 terms. Paying within 10 days on hydraulic cylinder orders would have saved $1,450 over the last 6 months. Recommend enabling auto-pay.",
    potentialSaving: 1450,
    priority: "Low",
    category: "Payment Terms",
  },
  {
    id: "CI-005",
    title: "Reduce Safety Stock for Oil Tanks",
    description:
      "Hydraulic tanks (Гідробак 160L) maintain 2.4x safety stock ratio with Hydrosyla who has 92% on-time delivery. Reducing to 1.5x frees up $2,940 in working capital.",
    potentialSaving: 2940,
    priority: "High",
    category: "Inventory Optimization",
  },
];

// ---- Dashboard Stats ----
export const dashboardStats = {
  totalSuppliers: suppliers.length,
  activeRFQs: rfqs.filter((r) => r.status === "Sent" || r.status === "Draft").length,
  pendingOrders: purchaseOrders.filter((p) => p.status !== "Received").length,
  inventoryAlerts: inventory.filter((i) => i.status !== "OK").length,
};

// ---- Chart Data ----
export const procurementChartData = [
  { month: "Sep", spending: 28000, orders: 18 },
  { month: "Oct", spending: 32000, orders: 22 },
  { month: "Nov", spending: 41000, orders: 28 },
  { month: "Dec", spending: 25000, orders: 15 },
  { month: "Jan", spending: 38000, orders: 24 },
  { month: "Feb", spending: 35000, orders: 20 },
];

// ---- Category Spending ----
export const categorySpending = [
  { name: "Hydraulic Motors", value: 38, fill: "#1a1a2e" },
  { name: "Cylinders", value: 22, fill: "#e8650a" },
  { name: "Pumps", value: 16, fill: "#f59e42" },
  { name: "Hoses & Fittings", value: 12, fill: "#10b981" },
  { name: "PTO Systems", value: 8, fill: "#6366f1" },
  { name: "Others", value: 4, fill: "#94a3b8" },
];

// ---- Supplier Performance Radar ----
export const supplierRadarData = [
  { metric: "Price", "M+S Hydraulic": 82, "Bosch Rexroth": 65, "Hydrosyla": 92 },
  { metric: "Quality", "M+S Hydraulic": 95, "Bosch Rexroth": 99, "Hydrosyla": 85 },
  { metric: "Delivery", "M+S Hydraulic": 97, "Bosch Rexroth": 99, "Hydrosyla": 92 },
  { metric: "Support", "M+S Hydraulic": 88, "Bosch Rexroth": 90, "Hydrosyla": 78 },
  { metric: "Flexibility", "M+S Hydraulic": 85, "Bosch Rexroth": 70, "Hydrosyla": 90 },
  { metric: "Innovation", "M+S Hydraulic": 78, "Bosch Rexroth": 95, "Hydrosyla": 65 },
];

// ---- Monthly Trend (12 months) ----
export const monthlyTrendData = [
  { month: "Mar", actual: 22000, forecast: 21000 },
  { month: "Apr", actual: 26000, forecast: 24500 },
  { month: "May", actual: 31000, forecast: 29000 },
  { month: "Jun", actual: 29000, forecast: 30000 },
  { month: "Jul", actual: 34000, forecast: 32000 },
  { month: "Aug", actual: 30000, forecast: 31500 },
  { month: "Sep", actual: 28000, forecast: 28500 },
  { month: "Oct", actual: 32000, forecast: 30000 },
  { month: "Nov", actual: 41000, forecast: 37000 },
  { month: "Dec", actual: 25000, forecast: 28000 },
  { month: "Jan", actual: 38000, forecast: 35000 },
  { month: "Feb", actual: 35000, forecast: 34000 },
  { month: "Mar*", actual: undefined, forecast: 39000 },
  { month: "Apr*", actual: undefined, forecast: 42000 },
  { month: "May*", actual: undefined, forecast: 45000 },
];

// ---- Cost Breakdown ----
export const costBreakdownData = [
  { month: "Sep", materials: 18000, shipping: 4200, labor: 3800, overhead: 2000 },
  { month: "Oct", materials: 21000, shipping: 4800, labor: 3500, overhead: 2700 },
  { month: "Nov", materials: 28000, shipping: 5500, labor: 4200, overhead: 3300 },
  { month: "Dec", materials: 16000, shipping: 3500, labor: 3000, overhead: 2500 },
  { month: "Jan", materials: 25000, shipping: 5200, labor: 4500, overhead: 3300 },
  { month: "Feb", materials: 22000, shipping: 5000, labor: 4300, overhead: 3700 },
];

// ---- AI Accuracy Over Time ----
export const aiAccuracyTrend = [
  { week: "W1", demand: 88, price: 82, delivery: 90, quality: 94 },
  { week: "W2", demand: 89, price: 84, delivery: 91, quality: 95 },
  { week: "W3", demand: 91, price: 86, delivery: 92, quality: 95 },
  { week: "W4", demand: 90, price: 88, delivery: 93, quality: 96 },
  { week: "W5", demand: 92, price: 89, delivery: 94, quality: 97 },
  { week: "W6", demand: 93, price: 90, delivery: 95, quality: 97 },
  { week: "W7", demand: 94, price: 91, delivery: 96, quality: 98 },
  { week: "W8", demand: 94, price: 92, delivery: 96, quality: 98 },
];

// ---- Automation Throughput ----
export const automationThroughput = [
  { hour: "00:00", tasks: 3, auto: 3, manual: 0 },
  { hour: "02:00", tasks: 2, auto: 2, manual: 0 },
  { hour: "04:00", tasks: 1, auto: 1, manual: 0 },
  { hour: "06:00", tasks: 5, auto: 4, manual: 1 },
  { hour: "08:00", tasks: 18, auto: 14, manual: 4 },
  { hour: "09:00", tasks: 32, auto: 26, manual: 6 },
  { hour: "10:00", tasks: 45, auto: 38, manual: 7 },
  { hour: "11:00", tasks: 52, auto: 44, manual: 8 },
  { hour: "12:00", tasks: 38, auto: 32, manual: 6 },
  { hour: "13:00", tasks: 48, auto: 41, manual: 7 },
  { hour: "14:00", tasks: 55, auto: 48, manual: 7 },
  { hour: "15:00", tasks: 42, auto: 36, manual: 6 },
  { hour: "16:00", tasks: 35, auto: 30, manual: 5 },
  { hour: "17:00", tasks: 22, auto: 18, manual: 4 },
  { hour: "18:00", tasks: 12, auto: 10, manual: 2 },
  { hour: "20:00", tasks: 6, auto: 6, manual: 0 },
  { hour: "22:00", tasks: 4, auto: 4, manual: 0 },
];
