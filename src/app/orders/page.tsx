"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { AIInsightBox } from "@/components/ai-insight-box";
import {
  Download,
  FileText,
  Search,
  Filter,
  Plus,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Send,
  Truck,
  DollarSign,
  BarChart3,
  Eye,
  Printer,
  Copy,
  RotateCcw,
  ArrowRight,
  ChevronRight,
  Package,
  Users,
  Calendar,
  Building,
  Edit,
  Trash2,
  CircleDot,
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
  LineChart,
  Line,
} from "recharts";

/* ─── Extended PO Data ─── */
interface POItem {
  name: string;
  sku: string;
  qty: number;
  unitPrice: number;
  total: number;
}

interface PurchaseOrderExt {
  id: string;
  poNumber: string;
  supplier: string;
  supplierContact: string;
  status: "Draft" | "Pending Approval" | "Approved" | "Sent" | "Partially Received" | "Received" | "Cancelled";
  priority: "normal" | "urgent" | "critical";
  createdAt: string;
  createdBy: string;
  approvedBy?: string;
  approvedAt?: string;
  sentAt?: string;
  deliveryDate: string;
  receivedDate?: string;
  paymentTerms: string;
  currency: string;
  items: POItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  totalAmount: number;
  notes: string;
  internalNotes: string;
  attachments: number;
  history: { date: string; action: string; by: string }[];
}

const purchaseOrdersExt: PurchaseOrderExt[] = [
  {
    id: "po-1", poNumber: "PO-2026-0152", supplier: "Walvoil S.p.A.", supplierContact: "Marco Rossi",
    status: "Approved", priority: "normal", createdAt: "Feb 5, 2026", createdBy: "Olena Kravchenko",
    approvedBy: "Ivan Petrov", approvedAt: "Feb 6, 2026", deliveryDate: "Feb 28, 2026",
    paymentTerms: "Net 45", currency: "EUR",
    items: [
      { name: "DPX Sectional Valve 7-section", sku: "WV-DPX-007", qty: 5, unitPrice: 4800, total: 24000 },
      { name: "SD5 Directional Valve", sku: "WV-SD5-001", qty: 10, unitPrice: 1200, total: 12000 },
      { name: "Joystick Control Unit", sku: "WV-JC-003", qty: 3, unitPrice: 2100, total: 6300 },
    ],
    subtotal: 42300, tax: 8460, shipping: 850, totalAmount: 51610,
    notes: "Deliver to Warehouse A, Dock 3. Contact dispatcher +380 44 555 1234.",
    internalNotes: "Walvoil offered 3% discount on next order if we increase qty by 20%.",
    attachments: 2,
    history: [
      { date: "Feb 5", action: "Created", by: "Olena Kravchenko" },
      { date: "Feb 5", action: "Submitted for approval", by: "Olena Kravchenko" },
      { date: "Feb 6", action: "Approved", by: "Ivan Petrov" },
    ],
  },
  {
    id: "po-2", poNumber: "PO-2026-0153", supplier: "M+S Hydraulic PLC", supplierContact: "Viktor Petrov",
    status: "Sent", priority: "urgent", createdAt: "Feb 10, 2026", createdBy: "Anna Sydorenko",
    approvedBy: "Ivan Petrov", approvedAt: "Feb 10, 2026", sentAt: "Feb 11, 2026",
    deliveryDate: "Feb 25, 2026", paymentTerms: "Net 45", currency: "EUR",
    items: [
      { name: "Гідромотор MP (OMR) 25 см3", sku: "MS-OMR-025", qty: 50, unitPrice: 1980, total: 99000 },
      { name: "Гідромотор MSU (OMSU) 160 см3", sku: "MS-OMSU-160", qty: 20, unitPrice: 3450, total: 69000 },
    ],
    subtotal: 168000, tax: 33600, shipping: 2400, totalAmount: 204000,
    notes: "URGENT: Critical stock replenishment. Expedited shipping requested.",
    internalNotes: "AI-generated PO based on critical stock alert.",
    attachments: 1,
    history: [
      { date: "Feb 10", action: "Auto-created by AI (critical stock)", by: "AI System" },
      { date: "Feb 10", action: "Approved (expedited)", by: "Ivan Petrov" },
      { date: "Feb 11", action: "Sent to supplier", by: "System" },
      { date: "Feb 11", action: "Supplier confirmed receipt", by: "Viktor Petrov" },
    ],
  },
  {
    id: "po-3", poNumber: "PO-2026-0154", supplier: "Гідросила (Hydrosyla)", supplierContact: "Andrii Kovalenko",
    status: "Partially Received", priority: "normal", createdAt: "Feb 12, 2026", createdBy: "Olena Kravchenko",
    approvedBy: "Ivan Petrov", approvedAt: "Feb 12, 2026", sentAt: "Feb 12, 2026",
    deliveryDate: "Feb 18, 2026", receivedDate: "Feb 17, 2026",
    paymentTerms: "Net 30", currency: "UAH",
    items: [
      { name: "Гідронасос НШ-10", sku: "HS-NSH-010", qty: 40, unitPrice: 2280, total: 91200 },
      { name: "Гідронасос НШ-32", sku: "HS-NSH-032", qty: 15, unitPrice: 2850, total: 42750 },
      { name: "Розподільник Р-80 3/1-222Г", sku: "HS-R80-222", qty: 8, unitPrice: 3200, total: 25600 },
    ],
    subtotal: 159550, tax: 31910, shipping: 0, totalAmount: 191460,
    notes: "НШ-10 received (40 шт). НШ-32 and Р-80 still pending.",
    internalNotes: "First partial delivery received. GR posted. Quality check passed.",
    attachments: 3,
    history: [
      { date: "Feb 12", action: "Created", by: "Olena Kravchenko" },
      { date: "Feb 12", action: "Approved & sent", by: "Ivan Petrov" },
      { date: "Feb 17", action: "Partial receipt: НШ-10 × 40", by: "Warehouse Team" },
      { date: "Feb 17", action: "Quality check passed", by: "QA Team" },
    ],
  },
  {
    id: "po-4", poNumber: "PO-2026-0155", supplier: "Hyva Corporation", supplierContact: "Olena Shevchenko",
    status: "Pending Approval", priority: "critical", createdAt: "Feb 20, 2026", createdBy: "AI System",
    deliveryDate: "Mar 15, 2026", paymentTerms: "Net 45", currency: "EUR",
    items: [
      { name: "FC Series Cylinder 169-4-6130-K", sku: "HV-FC-6130", qty: 15, unitPrice: 3400, total: 51000 },
      { name: "FE Series Telescopic 185-5-8150", sku: "HV-FE-8150", qty: 5, unitPrice: 5200, total: 26000 },
      { name: "Hydraulic Power Unit HPU-30", sku: "HV-HPU-030", qty: 2, unitPrice: 8900, total: 17800 },
    ],
    subtotal: 94800, tax: 18960, shipping: 3200, totalAmount: 116960,
    notes: "AI-generated PO: Cylinder stock is CRITICAL (3 remaining, 11 days supply).",
    internalNotes: "Requires Management approval (>₴100K). AI confidence: 94%.",
    attachments: 0,
    history: [
      { date: "Feb 20", action: "Auto-created by AI Engine", by: "AI System" },
      { date: "Feb 20", action: "Routed for management approval", by: "System" },
    ],
  },
  {
    id: "po-5", poNumber: "PO-2026-0150", supplier: "Профмаш (Profmash)", supplierContact: "Dmytro Bondar",
    status: "Received", priority: "normal", createdAt: "Feb 1, 2026", createdBy: "Anna Sydorenko",
    approvedBy: "Olena Kravchenko", approvedAt: "Feb 1, 2026", sentAt: "Feb 2, 2026",
    deliveryDate: "Feb 12, 2026", receivedDate: "Feb 14, 2026",
    paymentTerms: "Net 15", currency: "UAH",
    items: [
      { name: "КОМ під насос МАЗ", sku: "PM-KOM-MAZ", qty: 20, unitPrice: 4500, total: 90000 },
      { name: "Ущільнювальний комплект", sku: "PM-USK-001", qty: 50, unitPrice: 180, total: 9000 },
    ],
    subtotal: 99000, tax: 19800, shipping: 0, totalAmount: 118800,
    notes: "Full delivery received. 2 days late but within acceptable range.",
    internalNotes: "Payment due Feb 28.",
    attachments: 4,
    history: [
      { date: "Feb 1", action: "Created", by: "Anna Sydorenko" },
      { date: "Feb 1", action: "Approved", by: "Olena Kravchenko" },
      { date: "Feb 2", action: "Sent to supplier", by: "System" },
      { date: "Feb 14", action: "Goods received (2 days late)", by: "Warehouse Team" },
      { date: "Feb 14", action: "Quality check passed", by: "QA Team" },
      { date: "Feb 15", action: "Invoice matched & approved", by: "Finance" },
    ],
  },
  {
    id: "po-6", poNumber: "PO-2026-0148", supplier: "Parker Hannifin GmbH", supplierContact: "Maria Santos",
    status: "Received", priority: "normal", createdAt: "Jan 25, 2026", createdBy: "Olena Kravchenko",
    approvedBy: "Ivan Petrov", approvedAt: "Jan 26, 2026", sentAt: "Jan 27, 2026",
    deliveryDate: "Feb 8, 2026", receivedDate: "Feb 8, 2026",
    paymentTerms: "Net 60", currency: "EUR",
    items: [
      { name: "РВТ DN10 160 Bar 4m", sku: "PH-RVT-DN10", qty: 200, unitPrice: 47, total: 9400 },
      { name: 'Фітинг DKI 3/8"', sku: "PH-FIT-038", qty: 300, unitPrice: 21, total: 6300 },
      { name: "Quick Coupling QC-12", sku: "PH-QC-012", qty: 50, unitPrice: 65, total: 3250 },
    ],
    subtotal: 18950, tax: 3790, shipping: 1200, totalAmount: 23940,
    notes: "On-time delivery. All items passed inspection.",
    internalNotes: "Payment due Apr 8.",
    attachments: 3,
    history: [
      { date: "Jan 25", action: "Created", by: "Olena Kravchenko" },
      { date: "Jan 26", action: "Approved", by: "Ivan Petrov" },
      { date: "Jan 27", action: "Sent", by: "System" },
      { date: "Feb 8", action: "Goods received on time", by: "Warehouse Team" },
    ],
  },
  {
    id: "po-7", poNumber: "PO-2026-0156", supplier: "Bosch Rexroth AG", supplierContact: "Hans Weber",
    status: "Draft", priority: "normal", createdAt: "Feb 20, 2026", createdBy: "Olena Kravchenko",
    deliveryDate: "Mar 20, 2026", paymentTerms: "Net 60", currency: "EUR",
    items: [
      { name: "A4VSO Axial Piston Pump 71DR", sku: "BR-A4VSO-071", qty: 3, unitPrice: 12500, total: 37500 },
      { name: "DBDS 10K Relief Valve", sku: "BR-DBDS-10K", qty: 8, unitPrice: 850, total: 6800 },
    ],
    subtotal: 44300, tax: 8860, shipping: 1800, totalAmount: 54960,
    notes: "",
    internalNotes: "Draft — awaiting final qty confirmation from engineering.",
    attachments: 0,
    history: [
      { date: "Feb 20", action: "Draft created", by: "Olena Kravchenko" },
    ],
  },
];

/* ─── Chart Data ─── */
const monthlyPOTrend = [
  { month: "Sep", created: 12, value: 320 },
  { month: "Oct", created: 15, value: 410 },
  { month: "Nov", created: 18, value: 480 },
  { month: "Dec", created: 10, value: 280 },
  { month: "Jan", created: 14, value: 350 },
  { month: "Feb", created: 16, value: 760 },
];

const statusDistribution = [
  { name: "Draft", value: 1, fill: "#94a3b8" },
  { name: "Pending", value: 1, fill: "#f59e42" },
  { name: "Approved", value: 1, fill: "#6366f1" },
  { name: "Sent", value: 1, fill: "#3b82f6" },
  { name: "Partially Recv.", value: 1, fill: "#f97316" },
  { name: "Received", value: 2, fill: "#10b981" },
];

export default function OrdersPage() {
  const [selectedPO, setSelectedPO] = useState<PurchaseOrderExt | null>(null);
  const [activeTab, setActiveTab] = useState<"orders" | "pipeline" | "analytics">("orders");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const statusConfig: Record<string, { color: string; icon: typeof Clock }> = {
    "Draft": { color: "bg-gray-100 text-gray-700", icon: FileText },
    "Pending Approval": { color: "bg-amber-100 text-amber-700", icon: Clock },
    "Approved": { color: "bg-indigo-100 text-indigo-700", icon: CheckCircle2 },
    "Sent": { color: "bg-blue-100 text-blue-700", icon: Send },
    "Partially Received": { color: "bg-orange-100 text-orange-700", icon: Package },
    "Received": { color: "bg-emerald-100 text-emerald-700", icon: CheckCircle2 },
    "Cancelled": { color: "bg-red-100 text-red-700", icon: XCircle },
  };

  const priorityConfig: Record<string, string> = {
    normal: "bg-gray-100 text-gray-600",
    urgent: "bg-amber-100 text-amber-700",
    critical: "bg-red-100 text-red-700",
  };

  const totalPOValue = purchaseOrdersExt.reduce((a, p) => a + p.totalAmount, 0);
  const pendingApproval = purchaseOrdersExt.filter((p) => p.status === "Pending Approval").length;
  const avgProcessTime = 1.8;

  const filtered = purchaseOrdersExt
    .filter((p) => statusFilter === "all" || p.status === statusFilter)
    .filter((p) => !searchQuery || p.poNumber.toLowerCase().includes(searchQuery.toLowerCase()) || p.supplier.toLowerCase().includes(searchQuery.toLowerCase()));

  const tabs = [
    { id: "orders" as const, label: "Purchase Orders", icon: FileText },
    { id: "pipeline" as const, label: "Approval Pipeline", icon: ArrowRight },
    { id: "analytics" as const, label: "PO Analytics", icon: BarChart3 },
  ];

  const handlePrint = () => window.print();

  const pipelineStages = ["Draft", "Pending Approval", "Approved", "Sent", "Partially Received", "Received"];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1a1a2e] text-white"><FileText className="h-6 w-6" /></div>
            <div><p className="text-sm text-gray-500">Active POs</p><p className="text-2xl font-bold text-gray-900">{purchaseOrdersExt.length}</p></div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8650a] text-white"><DollarSign className="h-6 w-6" /></div>
            <div><p className="text-sm text-gray-500">Total Value</p><p className="text-2xl font-bold text-gray-900">₴{(totalPOValue / 1000).toFixed(0)}K</p></div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 text-white"><Clock className="h-6 w-6" /></div>
            <div><p className="text-sm text-gray-500">Pending Approval</p><p className="text-2xl font-bold text-gray-900">{pendingApproval}</p></div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-white"><BarChart3 className="h-6 w-6" /></div>
            <div><p className="text-sm text-gray-500">Avg Process Time</p><p className="text-2xl font-bold text-gray-900">{avgProcessTime}d</p></div>
          </CardContent>
        </Card>
      </div>

      <AIInsightBox title="AI Purchase Order Intelligence">
        <p>
          <strong>PO-2026-0155</strong> (₴116,960) awaits management approval — AI auto-generated from critical cylinder stock.
          <strong> Consolidation opportunity:</strong> upcoming orders for Гідросила could save ₴4,200 in shipping by batching.
          YTD PO value: <strong>₴761K</strong> (+18% vs same period last year).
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

      {/* ─── TAB: Orders ─── */}
      {activeTab === "orders" && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input placeholder="Search PO number, supplier..." className="pl-9 text-sm" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
            <select className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All Status</option>
              {Object.keys(statusConfig).map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <Button size="sm" className="bg-[#1a1a2e] hover:bg-[#2a2a4e]"><Plus className="mr-2 h-4 w-4" />New PO</Button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
            {/* PO List */}
            <div className="space-y-2 lg:col-span-2">
              {filtered.map((po) => {
                const StIcon = statusConfig[po.status]?.icon || FileText;
                return (
                  <div key={po.id} onClick={() => setSelectedPO(po)} className={`cursor-pointer rounded-lg border p-4 transition-all hover:border-orange-300 ${selectedPO?.id === po.id ? "border-orange-400 bg-orange-50/50" : "border-gray-100"}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-gray-900">{po.poNumber}</p>
                        {po.priority !== "normal" && <Badge className={`text-[9px] ${priorityConfig[po.priority]}`}>{po.priority.toUpperCase()}</Badge>}
                      </div>
                      <Badge className={`text-[10px] ${statusConfig[po.status]?.color}`}>{po.status}</Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-gray-500">{po.supplier}</p>
                    <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                      <span className="font-medium text-gray-700">₴{po.totalAmount.toLocaleString('en-US')}</span>
                      <span>{po.items.length} items · {po.deliveryDate}</span>
                    </div>
                    <div className="mt-1 text-[10px] text-gray-400">Created by {po.createdBy} · {po.createdAt}</div>
                  </div>
                );
              })}
            </div>

            {/* PO Details */}
            <div className="lg:col-span-3">
              {!selectedPO ? (
                <Card className="border-0 shadow-sm"><CardContent className="flex h-96 items-center justify-center"><div className="text-center text-gray-400"><FileText className="mx-auto mb-2 h-10 w-10" /><p className="text-sm">Select a purchase order to view details</p></div></CardContent></Card>
              ) : (
                <div className="space-y-4">
                  {/* Document Preview */}
                  <Card className="border-0 shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                      <CardTitle className="text-base font-semibold">Document Preview</CardTitle>
                      <div className="flex gap-2">
                        {selectedPO.status === "Pending Approval" && <Button size="sm" className="h-7 bg-emerald-600 text-xs hover:bg-emerald-700"><CheckCircle2 className="mr-1 h-3 w-3" />Approve</Button>}
                        {selectedPO.status === "Approved" && <Button size="sm" className="h-7 bg-blue-600 text-xs hover:bg-blue-700"><Send className="mr-1 h-3 w-3" />Send</Button>}
                        <Button size="sm" variant="outline" className="h-7 text-xs" onClick={handlePrint}><Printer className="mr-1 h-3 w-3" />Print</Button>
                        <Button size="sm" variant="outline" className="h-7 text-xs"><Download className="mr-1 h-3 w-3" />PDF</Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="rounded-lg border bg-white p-5">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h2 className="text-lg font-bold text-[#1a1a2e]">PURCHASE ORDER</h2>
                            <p className="text-sm font-semibold text-[#e8650a]">HYDROMARKET</p>
                            <p className="text-[10px] text-gray-400">Hydraulic Equipment & Solutions</p>
                          </div>
                          <div className="text-right">
                            <p className="text-base font-bold text-gray-900">{selectedPO.poNumber}</p>
                            <p className="text-xs text-gray-500">Date: {selectedPO.createdAt}</p>
                            <Badge className={`mt-1 text-[10px] ${statusConfig[selectedPO.status]?.color}`}>{selectedPO.status}</Badge>
                          </div>
                        </div>
                        <Separator className="mb-3" />
                        <div className="grid grid-cols-2 gap-4 mb-4 text-xs">
                          <div><p className="text-[10px] font-semibold uppercase text-gray-400">Supplier</p><p className="font-medium text-gray-900">{selectedPO.supplier}</p><p className="text-gray-500">Contact: {selectedPO.supplierContact}</p></div>
                          <div><p className="text-[10px] font-semibold uppercase text-gray-400">Delivery</p><p className="font-medium text-gray-900">{selectedPO.deliveryDate}</p><p className="text-gray-500">{selectedPO.paymentTerms} · {selectedPO.currency}</p></div>
                        </div>
                        <table className="mb-4 w-full text-xs">
                          <thead><tr className="border-b border-t bg-gray-50 text-left">
                            <th className="px-2 py-1.5 font-medium text-gray-600">Item</th>
                            <th className="px-2 py-1.5 font-medium text-gray-600">SKU</th>
                            <th className="px-2 py-1.5 text-right font-medium text-gray-600">Qty</th>
                            <th className="px-2 py-1.5 text-right font-medium text-gray-600">Unit Price</th>
                            <th className="px-2 py-1.5 text-right font-medium text-gray-600">Total</th>
                          </tr></thead>
                          <tbody>{selectedPO.items.map((item, idx) => (
                            <tr key={idx} className="border-b">
                              <td className="px-2 py-1.5 text-gray-900">{item.name}</td>
                              <td className="px-2 py-1.5 font-mono text-gray-500">{item.sku}</td>
                              <td className="px-2 py-1.5 text-right text-gray-600">{item.qty}</td>
                              <td className="px-2 py-1.5 text-right text-gray-600">₴{item.unitPrice.toLocaleString('en-US')}</td>
                              <td className="px-2 py-1.5 text-right font-medium text-gray-900">₴{item.total.toLocaleString('en-US')}</td>
                            </tr>
                          ))}</tbody>
                        </table>
                        <div className="flex justify-end">
                          <div className="w-56 space-y-1 text-xs">
                            <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>₴{selectedPO.subtotal.toLocaleString('en-US')}</span></div>
                            <div className="flex justify-between"><span className="text-gray-500">Tax (20%)</span><span>₴{selectedPO.tax.toLocaleString('en-US')}</span></div>
                            <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>₴{selectedPO.shipping.toLocaleString('en-US')}</span></div>
                            <div className="flex justify-between border-t-2 border-[#e8650a] pt-1"><span className="font-bold text-gray-900">Total</span><span className="text-base font-bold text-[#1a1a2e]">₴{selectedPO.totalAmount.toLocaleString('en-US')}</span></div>
                          </div>
                        </div>
                        {selectedPO.notes && <div className="mt-3 rounded bg-gray-50 p-2 text-[10px] text-gray-600"><strong>Notes:</strong> {selectedPO.notes}</div>}
                        <div className="mt-4 border-t pt-2 text-center text-[10px] text-gray-400">HYDROMARKET | Hydraulic Equipment & Solutions | hydromarket.com.ua</div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Activity Timeline */}
                  <Card className="border-0 shadow-sm">
                    <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">Activity Timeline</CardTitle></CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {selectedPO.history.map((h, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-gray-100">
                              <CircleDot className="h-3 w-3 text-gray-400" />
                            </div>
                            <div>
                              <p className="text-xs font-medium text-gray-900">{h.action}</p>
                              <p className="text-[10px] text-gray-500">{h.by} · {h.date}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      {selectedPO.internalNotes && <div className="mt-3 rounded-lg bg-amber-50 p-2 text-[10px] text-amber-800"><strong>Internal Notes:</strong> {selectedPO.internalNotes}</div>}
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB: Pipeline ─── */}
      {activeTab === "pipeline" && (
        <div className="space-y-6">
          {/* Visual Pipeline */}
          <Card className="border-0 shadow-sm">
            <CardHeader><CardTitle className="text-base font-semibold">Approval Pipeline Overview</CardTitle></CardHeader>
            <CardContent>
              <div className="flex items-center justify-between overflow-x-auto pb-2">
                {pipelineStages.map((stage, idx) => {
                  const count = purchaseOrdersExt.filter((p) => p.status === stage).length;
                  const value = purchaseOrdersExt.filter((p) => p.status === stage).reduce((a, p) => a + p.totalAmount, 0);
                  return (
                    <div key={stage} className="flex items-center">
                      <div className={`min-w-[120px] rounded-xl p-3 text-center ${count > 0 ? "bg-gradient-to-b from-orange-50 to-white border border-orange-200" : "bg-gray-50 border border-gray-200"}`}>
                        <p className="text-xl font-bold text-gray-900">{count}</p>
                        <p className="text-[10px] font-medium text-gray-600">{stage}</p>
                        {value > 0 && <p className="text-[10px] text-gray-400 mt-0.5">₴{(value / 1000).toFixed(0)}K</p>}
                      </div>
                      {idx < pipelineStages.length - 1 && <ChevronRight className="mx-1 h-5 w-5 text-gray-300 flex-shrink-0" />}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Pending Approval Detail */}
          {purchaseOrdersExt.filter((p) => p.status === "Pending Approval" || p.status === "Draft").map((po) => (
            <Card key={po.id} className={`border-0 shadow-sm ${po.status === "Pending Approval" ? "border-l-4 border-l-amber-500" : "border-l-4 border-l-gray-400"}`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-gray-900">{po.poNumber}</p>
                      <Badge className={`text-[10px] ${statusConfig[po.status]?.color}`}>{po.status}</Badge>
                      {po.priority !== "normal" && <Badge className={`text-[9px] ${priorityConfig[po.priority]}`}>{po.priority.toUpperCase()}</Badge>}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{po.supplier} · {po.items.length} items · ₴{po.totalAmount.toLocaleString('en-US')}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">Created by {po.createdBy} on {po.createdAt}</p>
                  </div>
                  <div className="flex gap-2">
                    {po.status === "Pending Approval" && (
                      <>
                        <Button size="sm" variant="outline" className="h-7 text-xs text-red-600 border-red-200 hover:bg-red-50"><XCircle className="mr-1 h-3 w-3" />Reject</Button>
                        <Button size="sm" className="h-7 bg-emerald-600 text-xs hover:bg-emerald-700"><CheckCircle2 className="mr-1 h-3 w-3" />Approve</Button>
                      </>
                    )}
                    {po.status === "Draft" && (
                      <>
                        <Button size="sm" variant="outline" className="h-7 text-xs"><Edit className="mr-1 h-3 w-3" />Edit</Button>
                        <Button size="sm" className="h-7 bg-[#e8650a] text-xs hover:bg-[#d05a08]"><Send className="mr-1 h-3 w-3" />Submit</Button>
                      </>
                    )}
                  </div>
                </div>
                {po.internalNotes && <div className="mt-2 rounded bg-gray-50 p-2 text-[10px] text-gray-600 italic">{po.internalNotes}</div>}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* ─── TAB: Analytics ─── */}
      {activeTab === "analytics" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="border-0 shadow-sm">
              <CardHeader><CardTitle className="text-base font-semibold">Monthly PO Value (₴K)</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={monthlyPOTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" fontSize={11} tickLine={false} />
                    <YAxis fontSize={11} tickLine={false} />
                    <Tooltip formatter={(value) => [`₴${value}K`, ""]} />
                    <Bar dataKey="value" name="PO Value (₴K)" fill="#e8650a" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardHeader><CardTitle className="text-base font-semibold">PO Status Distribution</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={statusDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={3} dataKey="value" label={({ name, value }) => `${name} (${value})`} labelLine={false} fontSize={10}>
                      {statusDistribution.map((entry, idx) => <Cell key={idx} fill={entry.fill} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card className="border-0 shadow-sm">
            <CardHeader><CardTitle className="text-base font-semibold">PO Volume & Value Trend</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={monthlyPOTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={11} tickLine={false} />
                  <YAxis yAxisId="left" fontSize={11} tickLine={false} />
                  <YAxis yAxisId="right" orientation="right" fontSize={11} tickLine={false} />
                  <Tooltip />
                  <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                  <Line yAxisId="left" type="monotone" dataKey="created" name="POs Created" stroke="#1a1a2e" strokeWidth={2} dot={{ r: 3 }} />
                  <Line yAxisId="right" type="monotone" dataKey="value" name="Value (₴K)" stroke="#e8650a" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
