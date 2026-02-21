"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AIInsightBox } from "@/components/ai-insight-box";
import {
  AlertTriangle,
  CheckCircle,
  Package,
  ShoppingCart,
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Layers,
  Warehouse,
  ArrowUpDown,
  Clock,
  DollarSign,
  RefreshCw,
  Download,
  MapPin,
  Box,
  CircleDot,
  Target,
  Zap,
  Calendar,
  Eye,
  ArrowRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  LineChart,
  Line,
  ComposedChart,
} from "recharts";

/* ─── Extended Inventory Data ─── */
interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  reorderPoint: number;
  unit: string;
  unitCost: number;
  totalValue: number;
  status: "Critical" | "Low" | "OK" | "Overstock";
  location: string;
  zone: string;
  lastOrdered: string;
  lastReceived: string;
  avgMonthlyUsage: number;
  daysOfSupply: number;
  supplier: string;
  abcClass: "A" | "B" | "C";
  turnoverRate: number;
  aiReorderQty?: number;
  trend: "up" | "down" | "stable";
  lastCountDate: string;
  accuracy: number;
}

const inventoryItems: InventoryItem[] = [
  { id: "INV-001", sku: "HM-GM-001", name: "Гідромотор MP (OMR) 25 см3", category: "Hydraulic Motors", currentStock: 8, minStock: 15, maxStock: 80, reorderPoint: 20, unit: "шт", unitCost: 1980, totalValue: 15840, status: "Critical", location: "Warehouse A", zone: "A-1-01", lastOrdered: "Feb 17", lastReceived: "Feb 3", avgMonthlyUsage: 22, daysOfSupply: 11, supplier: "M+S Hydraulic", abcClass: "A", turnoverRate: 8.2, aiReorderQty: 50, trend: "up", lastCountDate: "Feb 15", accuracy: 100 },
  { id: "INV-002", sku: "HM-GM-002", name: "Гідромотор MSU (OMSU) 160 см3", category: "Hydraulic Motors", currentStock: 5, minStock: 10, maxStock: 50, reorderPoint: 12, unit: "шт", unitCost: 3450, totalValue: 17250, status: "Critical", location: "Warehouse A", zone: "A-1-02", lastOrdered: "Feb 17", lastReceived: "Jan 28", avgMonthlyUsage: 14, daysOfSupply: 11, supplier: "M+S Hydraulic", abcClass: "A", turnoverRate: 6.5, aiReorderQty: 20, trend: "stable", lastCountDate: "Feb 15", accuracy: 100 },
  { id: "INV-003", sku: "HM-HP-001", name: "Гідронасос НШ-10", category: "Gear Pumps", currentStock: 18, minStock: 20, maxStock: 100, reorderPoint: 25, unit: "шт", unitCost: 2280, totalValue: 41040, status: "Low", location: "Warehouse A", zone: "A-2-01", lastOrdered: "Feb 18", lastReceived: "Feb 10", avgMonthlyUsage: 35, daysOfSupply: 15, supplier: "Гідросила", abcClass: "A", turnoverRate: 9.1, aiReorderQty: 40, trend: "up", lastCountDate: "Feb 14", accuracy: 100 },
  { id: "INV-004", sku: "HM-HP-002", name: "Гідронасос НШ-32", category: "Gear Pumps", currentStock: 25, minStock: 15, maxStock: 70, reorderPoint: 20, unit: "шт", unitCost: 2850, totalValue: 71250, status: "OK", location: "Warehouse A", zone: "A-2-02", lastOrdered: "Feb 5", lastReceived: "Feb 12", avgMonthlyUsage: 18, daysOfSupply: 42, supplier: "Гідросила", abcClass: "A", turnoverRate: 5.8, trend: "stable", lastCountDate: "Feb 14", accuracy: 100 },
  { id: "INV-005", sku: "HM-HC-001", name: "Гідроциліндр FC 169-4-6130-K", category: "Hydraulic Cylinders", currentStock: 3, minStock: 5, maxStock: 25, reorderPoint: 7, unit: "шт", unitCost: 3400, totalValue: 10200, status: "Critical", location: "Warehouse B", zone: "B-1-01", lastOrdered: "Feb 20", lastReceived: "Jan 15", avgMonthlyUsage: 8, daysOfSupply: 11, supplier: "Hyva", abcClass: "A", turnoverRate: 4.2, aiReorderQty: 15, trend: "up", lastCountDate: "Feb 15", accuracy: 100 },
  { id: "INV-006", sku: "HM-HO-001", name: "РВТ DN10 160 Bar 4m", category: "Hoses & Fittings", currentStock: 120, minStock: 100, maxStock: 500, reorderPoint: 150, unit: "шт", unitCost: 47, totalValue: 5640, status: "Low", location: "Warehouse C", zone: "C-1-01", lastOrdered: "Feb 14", lastReceived: "Feb 8", avgMonthlyUsage: 180, daysOfSupply: 20, supplier: "Parker Hannifin", abcClass: "B", turnoverRate: 12.5, aiReorderQty: 200, trend: "stable", lastCountDate: "Feb 10", accuracy: 98 },
  { id: "INV-007", sku: "HM-FT-001", name: 'Фітинг DKI 3/8"', category: "Hoses & Fittings", currentStock: 280, minStock: 200, maxStock: 800, reorderPoint: 250, unit: "шт", unitCost: 21, totalValue: 5880, status: "OK", location: "Warehouse C", zone: "C-1-02", lastOrdered: "Feb 14", lastReceived: "Feb 8", avgMonthlyUsage: 320, daysOfSupply: 26, supplier: "Parker Hannifin", abcClass: "B", turnoverRate: 14.2, trend: "stable", lastCountDate: "Feb 10", accuracy: 97 },
  { id: "INV-008", sku: "HM-PT-001", name: "КОМ під насос МАЗ", category: "PTO Systems", currentStock: 12, minStock: 10, maxStock: 40, reorderPoint: 15, unit: "шт", unitCost: 4500, totalValue: 54000, status: "Low", location: "Warehouse B", zone: "B-2-01", lastOrdered: "Feb 10", lastReceived: "Feb 14", avgMonthlyUsage: 12, daysOfSupply: 30, supplier: "Профмаш", abcClass: "A", turnoverRate: 4.8, aiReorderQty: 20, trend: "down", lastCountDate: "Feb 14", accuracy: 100 },
  { id: "INV-009", sku: "HM-SE-001", name: "Ущільнювальний комплект гідроциліндра", category: "Seals & Kits", currentStock: 85, minStock: 50, maxStock: 300, reorderPoint: 60, unit: "шт", unitCost: 180, totalValue: 15300, status: "OK", location: "Warehouse C", zone: "C-2-01", lastOrdered: "Feb 10", lastReceived: "Feb 14", avgMonthlyUsage: 45, daysOfSupply: 57, supplier: "Профмаш", abcClass: "C", turnoverRate: 6.3, trend: "stable", lastCountDate: "Feb 12", accuracy: 99 },
  { id: "INV-010", sku: "HM-VL-001", name: "Розподільник Р-80 3/1-222Г", category: "Control Valves", currentStock: 14, minStock: 8, maxStock: 35, reorderPoint: 10, unit: "шт", unitCost: 3200, totalValue: 44800, status: "OK", location: "Warehouse A", zone: "A-3-01", lastOrdered: "Jan 28", lastReceived: "Feb 8", avgMonthlyUsage: 10, daysOfSupply: 42, supplier: "Гідросила", abcClass: "A", turnoverRate: 5.1, trend: "stable", lastCountDate: "Feb 14", accuracy: 100 },
  { id: "INV-011", sku: "HM-VL-002", name: "DPX Sectional Valve (Walvoil)", category: "Control Valves", currentStock: 9, minStock: 5, maxStock: 25, reorderPoint: 8, unit: "шт", unitCost: 4800, totalValue: 43200, status: "OK", location: "Warehouse A", zone: "A-3-02", lastOrdered: "Feb 5", lastReceived: "Feb 18", avgMonthlyUsage: 6, daysOfSupply: 45, supplier: "Walvoil", abcClass: "A", turnoverRate: 3.8, trend: "up", lastCountDate: "Feb 18", accuracy: 100 },
  { id: "INV-012", sku: "HM-TK-001", name: "Гідравлічний бак 80л (сталь)", category: "Tanks & Reservoirs", currentStock: 22, minStock: 10, maxStock: 50, reorderPoint: 15, unit: "шт", unitCost: 2100, totalValue: 46200, status: "OK", location: "Warehouse B", zone: "B-3-01", lastOrdered: "Jan 20", lastReceived: "Feb 1", avgMonthlyUsage: 8, daysOfSupply: 83, supplier: "Профмаш", abcClass: "B", turnoverRate: 3.2, trend: "down", lastCountDate: "Feb 10", accuracy: 100 },
  { id: "INV-013", sku: "HM-FL-001", name: "Фільтр зливний MPF 100", category: "Filters", currentStock: 45, minStock: 30, maxStock: 150, reorderPoint: 40, unit: "шт", unitCost: 320, totalValue: 14400, status: "OK", location: "Warehouse C", zone: "C-3-01", lastOrdered: "Feb 1", lastReceived: "Feb 8", avgMonthlyUsage: 28, daysOfSupply: 48, supplier: "Гідросила", abcClass: "C", turnoverRate: 7.4, trend: "stable", lastCountDate: "Feb 12", accuracy: 98 },
  { id: "INV-014", sku: "HM-OL-001", name: "Гідравлічне масло ISO VG46 (200л)", category: "Oils & Fluids", currentStock: 35, minStock: 20, maxStock: 80, reorderPoint: 25, unit: "бочка", unitCost: 2850, totalValue: 99750, status: "OK", location: "Warehouse D", zone: "D-1-01", lastOrdered: "Feb 3", lastReceived: "Feb 10", avgMonthlyUsage: 15, daysOfSupply: 70, supplier: "Shell Ukraine", abcClass: "A", turnoverRate: 5.1, trend: "stable", lastCountDate: "Feb 10", accuracy: 100 },
  { id: "INV-015", sku: "HM-AC-001", name: "Гідроакумулятор 6.3L 250 Bar", category: "Accumulators", currentStock: 48, minStock: 15, maxStock: 60, reorderPoint: 20, unit: "шт", unitCost: 1650, totalValue: 79200, status: "Overstock", location: "Warehouse B", zone: "B-2-02", lastOrdered: "Dec 20", lastReceived: "Jan 5", avgMonthlyUsage: 6, daysOfSupply: 240, supplier: "Bosch Rexroth", abcClass: "B", turnoverRate: 1.5, trend: "down", lastCountDate: "Feb 15", accuracy: 100 },
];

/* ─── Chart Data ─── */
const categoryValue = [
  { name: "Hydraulic Motors", value: 33090, fill: "#e8650a" },
  { name: "Gear Pumps", value: 112290, fill: "#1a1a2e" },
  { name: "Cylinders", value: 10200, fill: "#10b981" },
  { name: "Hoses & Fittings", value: 11520, fill: "#f59e42" },
  { name: "PTO & Valves", value: 142000, fill: "#6366f1" },
  { name: "Others", value: 254550, fill: "#94a3b8" },
];

const stockMovement = [
  { month: "Sep", inbound: 320, outbound: 290, adjustment: -5 },
  { month: "Oct", inbound: 380, outbound: 350, adjustment: -8 },
  { month: "Nov", inbound: 420, outbound: 400, adjustment: -3 },
  { month: "Dec", inbound: 280, outbound: 310, adjustment: -12 },
  { month: "Jan", inbound: 450, outbound: 420, adjustment: -6 },
  { month: "Feb", inbound: 390, outbound: 370, adjustment: -4 },
];

const turnoverByCategory = [
  { category: "Hoses", turnover: 13.4 },
  { category: "Pumps", turnover: 7.5 },
  { category: "Filters", turnover: 7.4 },
  { category: "Seals", turnover: 6.3 },
  { category: "Motors", turnover: 5.8 },
  { category: "Oils", turnover: 5.1 },
  { category: "Cylinders", turnover: 4.2 },
  { category: "Valves", turnover: 3.8 },
  { category: "Tanks", turnover: 3.2 },
  { category: "Accum.", turnover: 1.5 },
];

export default function InventoryPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "warehouse" | "analysis" | "movements">("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("status");

  const criticalItems = inventoryItems.filter((i) => i.status === "Critical");
  const lowItems = inventoryItems.filter((i) => i.status === "Low");
  const okItems = inventoryItems.filter((i) => i.status === "OK");
  const overstockItems = inventoryItems.filter((i) => i.status === "Overstock");
  const totalValue = inventoryItems.reduce((a, i) => a + i.totalValue, 0);
  const totalSKUs = inventoryItems.length;
  const avgDaysSupply = Math.round(inventoryItems.reduce((a, i) => a + i.daysOfSupply, 0) / totalSKUs);

  const stockPercentage = (item: InventoryItem) => Math.round((item.currentStock / item.maxStock) * 100);

  const filtered = inventoryItems
    .filter((i) => statusFilter === "all" || i.status === statusFilter)
    .filter((i) => categoryFilter === "all" || i.category === categoryFilter)
    .filter((i) => !searchQuery || i.name.toLowerCase().includes(searchQuery.toLowerCase()) || i.sku.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "status") { const ord = { Critical: 0, Low: 1, OK: 2, Overstock: 3 }; return ord[a.status] - ord[b.status]; }
      if (sortBy === "value") return b.totalValue - a.totalValue;
      if (sortBy === "supply") return a.daysOfSupply - b.daysOfSupply;
      return 0;
    });

  const categories = [...new Set(inventoryItems.map((i) => i.category))];

  const tabs = [
    { id: "overview" as const, label: "Overview", icon: Package },
    { id: "warehouse" as const, label: "Warehouse View", icon: Warehouse },
    { id: "analysis" as const, label: "ABC Analysis", icon: BarChart3 },
    { id: "movements" as const, label: "Stock Movements", icon: ArrowUpDown },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <Card className="border-0 shadow-sm border-l-4 border-l-red-500">
          <CardContent className="flex items-center gap-3 p-4">
            <AlertTriangle className="h-7 w-7 text-red-500" />
            <div><p className="text-2xl font-bold text-gray-900">{criticalItems.length}</p><p className="text-xs text-gray-500">Critical</p></div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm border-l-4 border-l-amber-500">
          <CardContent className="flex items-center gap-3 p-4">
            <Package className="h-7 w-7 text-amber-500" />
            <div><p className="text-2xl font-bold text-gray-900">{lowItems.length}</p><p className="text-xs text-gray-500">Low Stock</p></div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm border-l-4 border-l-emerald-500">
          <CardContent className="flex items-center gap-3 p-4">
            <CheckCircle className="h-7 w-7 text-emerald-500" />
            <div><p className="text-2xl font-bold text-gray-900">{okItems.length}</p><p className="text-xs text-gray-500">Adequate</p></div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm border-l-4 border-l-blue-500">
          <CardContent className="flex items-center gap-3 p-4">
            <Box className="h-7 w-7 text-blue-500" />
            <div><p className="text-2xl font-bold text-gray-900">{overstockItems.length}</p><p className="text-xs text-gray-500">Overstock</p></div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <DollarSign className="h-7 w-7 text-[#e8650a]" />
            <div><p className="text-2xl font-bold text-gray-900">₴{(totalValue / 1000).toFixed(0)}K</p><p className="text-xs text-gray-500">Total Value</p></div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <Clock className="h-7 w-7 text-purple-500" />
            <div><p className="text-2xl font-bold text-gray-900">{avgDaysSupply}d</p><p className="text-xs text-gray-500">Avg Supply</p></div>
          </CardContent>
        </Card>
      </div>

      {/* AI Recommendations */}
      <AIInsightBox title="AI Inventory Optimization">
        <p>
          <strong>3 critical items</strong> need immediate reorder. AI auto-generated PO drafts for M+S Hydraulic (motors) and Hyva (cylinders).
          <strong> Overstock alert:</strong> Гідроакумулятор 6.3L has 240 days supply (target: 45d) — recommend halting reorders and running promotional clearance.
          Monthly carrying cost of excess inventory: <strong>₴4,200</strong>.
          AI turnover optimization could save <strong>₴18,500/month</strong> across all categories.
        </p>
      </AIInsightBox>

      {/* Tab Nav */}
      <div className="flex items-center gap-2 border-b pb-px">
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${activeTab === tab.id ? "border-[#e8650a] text-[#e8650a]" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
            <tab.icon className="h-4 w-4" />{tab.label}
          </button>
        ))}
      </div>

      {/* ─── TAB: Overview ─── */}
      {activeTab === "overview" && (
        <div className="space-y-4">
          {/* Reorder Queue */}
          {criticalItems.length > 0 && (
            <Card className="border-0 shadow-sm border-l-4 border-l-red-500">
              <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold text-red-700">⚠ Immediate Reorder Required</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {inventoryItems.filter((i) => i.aiReorderQty).map((item) => (
                    <div key={item.id} className="flex items-center justify-between rounded-lg bg-white border border-gray-100 p-3">
                      <div className="flex items-center gap-3">
                        <Badge className={item.status === "Critical" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}>{item.status}</Badge>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{item.name}</p>
                          <p className="text-xs text-gray-500">{item.supplier} · {item.currentStock}/{item.minStock} min · {item.daysOfSupply}d supply</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="text-xs text-gray-400">AI Suggest</p>
                          <p className="text-sm font-bold text-[#e8650a]">{item.aiReorderQty} {item.unit}</p>
                        </div>
                        <Button size="sm" className="h-7 bg-[#e8650a] text-xs hover:bg-[#d05a09]"><ShoppingCart className="mr-1 h-3 w-3" />Create PO</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Toolbar */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input placeholder="Search SKU, product name..." className="pl-9 text-sm" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
            <select className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All Status</option>
              <option value="Critical">Critical</option>
              <option value="Low">Low</option>
              <option value="OK">OK</option>
              <option value="Overstock">Overstock</option>
            </select>
            <select className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="all">All Categories</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="status">Sort: Urgency</option>
              <option value="value">Sort: Value</option>
              <option value="supply">Sort: Days Supply</option>
            </select>
          </div>

          {/* Inventory Table */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b bg-gray-50 text-left text-xs text-gray-500">
                    <th className="p-3 font-medium">SKU</th><th className="p-3 font-medium">Product</th><th className="p-3 font-medium">Category</th>
                    <th className="p-3 font-medium">Stock</th><th className="p-3 font-medium">Level</th><th className="p-3 font-medium">Value</th>
                    <th className="p-3 font-medium">Supply</th><th className="p-3 font-medium">Trend</th><th className="p-3 font-medium">Location</th>
                    <th className="p-3 font-medium">ABC</th><th className="p-3 font-medium">Status</th>
                  </tr></thead>
                  <tbody>
                    {filtered.map((item) => (
                      <tr key={item.id} className={`border-b last:border-0 ${item.status === "Critical" ? "bg-red-50/30" : item.status === "Overstock" ? "bg-blue-50/30" : ""}`}>
                        <td className="p-3 font-mono text-xs text-gray-500">{item.sku}</td>
                        <td className="p-3"><p className="font-medium text-gray-900 text-xs">{item.name}</p><p className="text-[10px] text-gray-400">{item.supplier}</p></td>
                        <td className="p-3 text-xs text-gray-600">{item.category}</td>
                        <td className="p-3 text-xs font-medium text-gray-900">{item.currentStock.toLocaleString('en-US')} {item.unit}</td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-16 rounded-full bg-gray-100">
                              <div className={`h-2 rounded-full ${item.status === "Critical" ? "bg-red-500" : item.status === "Low" ? "bg-amber-500" : item.status === "Overstock" ? "bg-blue-500" : "bg-emerald-500"}`} style={{ width: `${Math.min(stockPercentage(item), 100)}%` }} />
                            </div>
                            <span className="text-[10px] text-gray-400">{stockPercentage(item)}%</span>
                          </div>
                        </td>
                        <td className="p-3 text-xs text-gray-600">₴{item.totalValue.toLocaleString('en-US')}</td>
                        <td className={`p-3 text-xs font-medium ${item.daysOfSupply < 15 ? "text-red-600" : item.daysOfSupply < 30 ? "text-amber-600" : "text-gray-600"}`}>{item.daysOfSupply}d</td>
                        <td className="p-3">{item.trend === "up" ? <TrendingUp className="h-3.5 w-3.5 text-emerald-500" /> : item.trend === "down" ? <TrendingDown className="h-3.5 w-3.5 text-red-500" /> : <ArrowRight className="h-3.5 w-3.5 text-gray-400" />}</td>
                        <td className="p-3 text-[10px] text-gray-500">{item.zone}</td>
                        <td className="p-3"><Badge className={`text-[10px] ${item.abcClass === "A" ? "bg-purple-100 text-purple-700" : item.abcClass === "B" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"}`}>{item.abcClass}</Badge></td>
                        <td className="p-3"><Badge className={`text-[10px] ${item.status === "Critical" ? "bg-red-100 text-red-700" : item.status === "Low" ? "bg-amber-100 text-amber-700" : item.status === "Overstock" ? "bg-blue-100 text-blue-700" : "bg-emerald-100 text-emerald-700"}`}>{item.status}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ─── TAB: Warehouse View ─── */}
      {activeTab === "warehouse" && (
        <div className="space-y-6">
          {["Warehouse A", "Warehouse B", "Warehouse C", "Warehouse D"].map((wh) => {
            const items = inventoryItems.filter((i) => i.location === wh);
            if (items.length === 0) return null;
            const whValue = items.reduce((a, i) => a + i.totalValue, 0);
            const whCritical = items.filter((i) => i.status === "Critical" || i.status === "Low").length;
            return (
              <Card key={wh} className="border-0 shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Warehouse className="h-5 w-5 text-[#e8650a]" />
                      <CardTitle className="text-base font-semibold">{wh}</CardTitle>
                      <Badge variant="outline" className="text-[10px]">{items.length} items</Badge>
                      {whCritical > 0 && <Badge className="bg-red-100 text-red-700 text-[10px]">{whCritical} need attention</Badge>}
                    </div>
                    <span className="text-sm font-medium text-gray-500">₴{(whValue / 1000).toFixed(0)}K value</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
                      <div key={item.id} className={`rounded-lg border p-3 ${item.status === "Critical" ? "border-red-200 bg-red-50/50" : item.status === "Low" ? "border-amber-200 bg-amber-50/30" : "border-gray-100"}`}>
                        <div className="flex items-center justify-between">
                          <Badge className={`text-[9px] ${item.status === "Critical" ? "bg-red-100 text-red-700" : item.status === "Low" ? "bg-amber-100 text-amber-700" : item.status === "Overstock" ? "bg-blue-100 text-blue-700" : "bg-emerald-100 text-emerald-700"}`}>{item.status}</Badge>
                          <span className="text-[10px] font-mono text-gray-400">{item.zone}</span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-gray-900 truncate">{item.name}</p>
                        <div className="mt-2 flex items-center justify-between text-[10px]">
                          <span className="text-gray-500">{item.currentStock}/{item.maxStock} {item.unit}</span>
                          <span className="font-medium text-gray-700">₴{item.totalValue.toLocaleString('en-US')}</span>
                        </div>
                        <div className="mt-1 h-1.5 rounded-full bg-gray-100">
                          <div className={`h-1.5 rounded-full ${item.status === "Critical" ? "bg-red-500" : item.status === "Low" ? "bg-amber-500" : item.status === "Overstock" ? "bg-blue-500" : "bg-emerald-500"}`} style={{ width: `${Math.min(stockPercentage(item), 100)}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* ─── TAB: ABC Analysis ─── */}
      {activeTab === "analysis" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {(["A", "B", "C"] as const).map((cls) => {
              const items = inventoryItems.filter((i) => i.abcClass === cls);
              const val = items.reduce((a, i) => a + i.totalValue, 0);
              const pct = Math.round((val / totalValue) * 100);
              return (
                <Card key={cls} className={`border-0 shadow-sm border-t-4 ${cls === "A" ? "border-t-purple-500" : cls === "B" ? "border-t-blue-500" : "border-t-gray-400"}`}>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">Class {cls}</h3>
                        <p className="text-xs text-gray-500">{cls === "A" ? "High value, high priority" : cls === "B" ? "Medium value, moderate priority" : "Low value, routine management"}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-900">{pct}%</p>
                        <p className="text-xs text-gray-500">of value</p>
                      </div>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-xs"><span className="text-gray-500">Items</span><span className="font-medium">{items.length} SKUs ({Math.round((items.length / totalSKUs) * 100)}%)</span></div>
                      <div className="flex justify-between text-xs"><span className="text-gray-500">Total Value</span><span className="font-medium">₴{(val / 1000).toFixed(0)}K</span></div>
                      <div className="flex justify-between text-xs"><span className="text-gray-500">Avg Turnover</span><span className="font-medium">{(items.reduce((a, i) => a + i.turnoverRate, 0) / items.length).toFixed(1)}x</span></div>
                    </div>
                    <div className="mt-3 space-y-1">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between rounded bg-gray-50 px-2 py-1 text-[10px]">
                          <span className="text-gray-700 truncate max-w-[60%]">{item.name}</span>
                          <span className="font-medium text-gray-900">₴{item.totalValue.toLocaleString('en-US')}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="border-0 shadow-sm">
              <CardHeader><CardTitle className="text-base font-semibold">Inventory Value by Category</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie data={categoryValue} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value" label={({ name, value }) => `${name}: ₴${(value / 1000).toFixed(0)}K`} labelLine={false} fontSize={9}>
                      {categoryValue.map((entry, idx) => <Cell key={idx} fill={entry.fill} />)}
                    </Pie>
                    <Tooltip formatter={(value) => [`₴${Number(value).toLocaleString('en-US')}`, ""]} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardHeader><CardTitle className="text-base font-semibold">Turnover Rate by Category</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={turnoverByCategory} layout="vertical" margin={{ left: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" fontSize={10} tickLine={false} />
                    <YAxis type="category" dataKey="category" fontSize={10} tickLine={false} width={60} />
                    <Tooltip />
                    <Bar dataKey="turnover" name="Turnover Rate" fill="#e8650a" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* ─── TAB: Stock Movements ─── */}
      {activeTab === "movements" && (
        <div className="space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader><CardTitle className="text-base font-semibold">Monthly Stock Movements</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={stockMovement}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={11} tickLine={false} />
                  <YAxis fontSize={11} tickLine={false} />
                  <Tooltip />
                  <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="inbound" name="Inbound" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="outbound" name="Outbound" fill="#e8650a" radius={[4, 4, 0, 0]} />
                  <Line type="monotone" dataKey="adjustment" name="Adjustments" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader><CardTitle className="text-base font-semibold">Recent Stock Transactions</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { date: "Feb 18", type: "Received", item: "DPX Sectional Valve (Walvoil)", qty: "+5 шт", from: "Walvoil S.p.A.", po: "PO-2026-0152", color: "text-emerald-600", bg: "bg-emerald-50" },
                  { date: "Feb 17", type: "Shipped", item: "Гідронасос НШ-10 × 8", qty: "-8 шт", from: "Customer Order #4521", po: "SO-2026-1201", color: "text-red-600", bg: "bg-red-50" },
                  { date: "Feb 15", type: "Count Adj.", item: "РВТ DN10 160 Bar 4m", qty: "-3 шт", from: "Cycle count variance", po: "ADJ-0094", color: "text-amber-600", bg: "bg-amber-50" },
                  { date: "Feb 14", type: "Received", item: "КОМ під насос МАЗ × 20", qty: "+20 шт", from: "Профмаш", po: "PO-2026-0150", color: "text-emerald-600", bg: "bg-emerald-50" },
                  { date: "Feb 14", type: "Shipped", item: "Гідромотор MP (OMR) 25 × 12", qty: "-12 шт", from: "Customer Order #4518", po: "SO-2026-1198", color: "text-red-600", bg: "bg-red-50" },
                  { date: "Feb 12", type: "Received", item: "Гідронасос НШ-32 × 15", qty: "+15 шт", from: "Гідросила", po: "PO-2026-0149", color: "text-emerald-600", bg: "bg-emerald-50" },
                  { date: "Feb 10", type: "Transfer", item: "Гідравлічне масло ISO VG46 × 5", qty: "5 бочка", from: "WH-D → WH-A", po: "TRF-0031", color: "text-blue-600", bg: "bg-blue-50" },
                  { date: "Feb 8", type: "Received", item: "Фільтр зливний MPF 100 × 30", qty: "+30 шт", from: "Гідросила", po: "PO-2026-0145", color: "text-emerald-600", bg: "bg-emerald-50" },
                ].map((tx, idx) => (
                  <div key={idx} className={`flex items-center justify-between rounded-lg ${tx.bg} p-3`}>
                    <div className="flex items-center gap-3">
                      <Badge className={`text-[10px] ${tx.bg} ${tx.color}`}>{tx.type}</Badge>
                      <div>
                        <p className="text-xs font-medium text-gray-900">{tx.item}</p>
                        <p className="text-[10px] text-gray-500">{tx.from} · {tx.po}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-bold ${tx.color}`}>{tx.qty}</p>
                      <p className="text-[10px] text-gray-400">{tx.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
