"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AIInsightBox } from "@/components/ai-insight-box";
import { suppliers } from "@/lib/mock-data";
import {
  Plus,
  Star,
  Trophy,
  ArrowUpDown,
  Search,
  Filter,
  MapPin,
  Phone,
  Mail,
  Globe,
  FileText,
  TrendingUp,
  TrendingDown,
  Clock,
  Package,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Eye,
  BarChart3,
  ShieldCheck,
  Calendar,
  DollarSign,
  Truck,
  Award,
  Users,
  ExternalLink,
  Minus,
  ChevronRight,
  Building,
  Handshake,
  CircleDot,
} from "lucide-react";
import {
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from "recharts";

/* ─── Extended Supplier Data ─── */
interface ExtSupplier {
  id: string;
  name: string;
  country: string;
  city: string;
  contact: string;
  email: string;
  phone: string;
  website: string;
  rating: number;
  category: string;
  tier: "strategic" | "preferred" | "approved" | "probationary";
  status: "active" | "inactive" | "under_review";
  totalOrders: number;
  totalSpend: number;
  onTimeRate: number;
  qualityScore: number;
  responseTime: string;
  leadTimeDays: number;
  defectRate: number;
  lastOrder: string;
  contractEnd: string;
  paymentTerms: string;
  certifications: string[];
  products: string[];
  performance: { month: string; onTime: number; quality: number; cost: number }[];
  riskLevel: "low" | "medium" | "high";
  notes: string;
}

const extSuppliers: ExtSupplier[] = [
  {
    id: "SUP-001",
    name: "M+S Hydraulic PLC",
    country: "Bulgaria",
    city: "Kazanlak",
    contact: "Viktor Petrov",
    email: "v.petrov@ms-hydraulic.com",
    phone: "+359 2 945 3390",
    website: "ms-hydraulic.com",
    rating: 4.8,
    category: "Hydraulic Motors",
    tier: "strategic",
    status: "active",
    totalOrders: 147,
    totalSpend: 2450000,
    onTimeRate: 94,
    qualityScore: 97,
    responseTime: "< 2 hrs",
    leadTimeDays: 12,
    defectRate: 0.3,
    lastOrder: "Feb 17, 2026",
    contractEnd: "Dec 31, 2026",
    paymentTerms: "Net 45",
    certifications: ["ISO 9001:2015", "CE Marking", "ATEX", "ISO 14001"],
    products: ["Гідромотор MP (OMR)", "Гідромотор MSU (OMSU)", "Гідромотор MT (OMS)", "Гідромотор MV (OMV)"],
    performance: [
      { month: "Sep", onTime: 92, quality: 96, cost: 85 },
      { month: "Oct", onTime: 95, quality: 97, cost: 88 },
      { month: "Nov", onTime: 93, quality: 98, cost: 86 },
      { month: "Dec", onTime: 91, quality: 95, cost: 84 },
      { month: "Jan", onTime: 96, quality: 98, cost: 90 },
      { month: "Feb", onTime: 94, quality: 97, cost: 87 },
    ],
    riskLevel: "low",
    notes: "Primary motor supplier. Long-standing partnership since 2018.",
  },
  {
    id: "SUP-002",
    name: "Parker Hannifin GmbH",
    country: "Germany",
    city: "Karlsruhe",
    contact: "Maria Santos",
    email: "m.santos@parker.com",
    phone: "+49 721 750 0",
    website: "parker.com",
    rating: 4.9,
    category: "Hoses & Fittings",
    tier: "strategic",
    status: "active",
    totalOrders: 203,
    totalSpend: 1870000,
    onTimeRate: 89,
    qualityScore: 99,
    responseTime: "< 4 hrs",
    leadTimeDays: 18,
    defectRate: 0.1,
    lastOrder: "Feb 14, 2026",
    contractEnd: "Jun 30, 2027",
    paymentTerms: "Net 60",
    certifications: ["ISO 9001:2015", "ISO 14001", "OHSAS 18001", "UL Listed", "DNV GL"],
    products: ["РВТ DN10-DN32", 'Фітинг DKI 3/8"-1"', "Quick Couplings", "Hydraulic Adapters", "Crimping Equipment"],
    performance: [
      { month: "Sep", onTime: 88, quality: 99, cost: 78 },
      { month: "Oct", onTime: 90, quality: 99, cost: 80 },
      { month: "Nov", onTime: 87, quality: 98, cost: 77 },
      { month: "Dec", onTime: 85, quality: 99, cost: 82 },
      { month: "Jan", onTime: 91, quality: 99, cost: 79 },
      { month: "Feb", onTime: 89, quality: 99, cost: 81 },
    ],
    riskLevel: "low",
    notes: "Premium hose supplier. Occasional delays due to EU logistics but top quality.",
  },
  {
    id: "SUP-003",
    name: "Гідросила (Hydrosyla)",
    country: "Ukraine",
    city: "Kropyvnytskyi",
    contact: "Andrii Kovalenko",
    email: "a.kovalenko@hydrosila.com",
    phone: "+380 53 226 1100",
    website: "hydrosila.com",
    rating: 4.5,
    category: "Gear Pumps",
    tier: "preferred",
    status: "active",
    totalOrders: 312,
    totalSpend: 3200000,
    onTimeRate: 96,
    qualityScore: 93,
    responseTime: "< 1 hr",
    leadTimeDays: 4,
    defectRate: 0.8,
    lastOrder: "Feb 18, 2026",
    contractEnd: "Dec 31, 2026",
    paymentTerms: "Net 30",
    certifications: ["ISO 9001:2015", "ДСТУ ISO 9001:2015"],
    products: ["Гідронасос НШ-10", "Гідронасос НШ-32", "Гідронасос НШ-50", "Гідронасос НШ-100", "Розподільники Р-80"],
    performance: [
      { month: "Sep", onTime: 97, quality: 92, cost: 95 },
      { month: "Oct", onTime: 95, quality: 93, cost: 94 },
      { month: "Nov", onTime: 96, quality: 91, cost: 96 },
      { month: "Dec", onTime: 94, quality: 94, cost: 93 },
      { month: "Jan", onTime: 98, quality: 93, cost: 95 },
      { month: "Feb", onTime: 96, quality: 93, cost: 94 },
    ],
    riskLevel: "low",
    notes: "Top domestic supplier. Fast delivery, competitive pricing. Largest order volume.",
  },
  {
    id: "SUP-004",
    name: "Hyva Corporation",
    country: "Netherlands",
    city: "Alphen aan den Rijn",
    contact: "Olena Shevchenko",
    email: "o.shevchenko@hyva.com",
    phone: "+31 72 509 2500",
    website: "hyva.com",
    rating: 4.8,
    category: "Hydraulic Cylinders",
    tier: "preferred",
    status: "active",
    totalOrders: 89,
    totalSpend: 1650000,
    onTimeRate: 91,
    qualityScore: 96,
    responseTime: "< 6 hrs",
    leadTimeDays: 21,
    defectRate: 0.2,
    lastOrder: "Feb 20, 2026",
    contractEnd: "Mar 31, 2027",
    paymentTerms: "Net 45",
    certifications: ["ISO 9001:2015", "ISO 14001", "CE Marking", "TÜV SÜD"],
    products: ["FC Series Cylinders", "FE Series Telescopic", "Alpha Underbody Cylinders", "Hydraulic Power Units"],
    performance: [
      { month: "Sep", onTime: 90, quality: 95, cost: 72 },
      { month: "Oct", onTime: 92, quality: 96, cost: 75 },
      { month: "Nov", onTime: 89, quality: 97, cost: 73 },
      { month: "Dec", onTime: 88, quality: 96, cost: 70 },
      { month: "Jan", onTime: 93, quality: 96, cost: 74 },
      { month: "Feb", onTime: 91, quality: 96, cost: 72 },
    ],
    riskLevel: "medium",
    notes: "Key cylinder supplier. Long lead times but premium quality. CEO contact established.",
  },
  {
    id: "SUP-005",
    name: "Профмаш (Profmash)",
    country: "Ukraine",
    city: "Zaporizhzhia",
    contact: "Dmytro Bondar",
    email: "d.bondar@profmash.ua",
    phone: "+380 61 222 4567",
    website: "profmash.ua",
    rating: 4.2,
    category: "PTO & Accessories",
    tier: "approved",
    status: "active",
    totalOrders: 156,
    totalSpend: 980000,
    onTimeRate: 88,
    qualityScore: 90,
    responseTime: "< 3 hrs",
    leadTimeDays: 6,
    defectRate: 1.2,
    lastOrder: "Feb 10, 2026",
    contractEnd: "Sep 30, 2026",
    paymentTerms: "Net 15",
    certifications: ["ISO 9001:2015", "ДСТУ"],
    products: ["КОМ під насос МАЗ", "КОМ ГАЗ-3309", "Ущільнювальні комплекти", "Монтажні набори"],
    performance: [
      { month: "Sep", onTime: 85, quality: 89, cost: 92 },
      { month: "Oct", onTime: 88, quality: 91, cost: 93 },
      { month: "Nov", onTime: 86, quality: 88, cost: 91 },
      { month: "Dec", onTime: 90, quality: 90, cost: 94 },
      { month: "Jan", onTime: 89, quality: 92, cost: 93 },
      { month: "Feb", onTime: 88, quality: 90, cost: 92 },
    ],
    riskLevel: "medium",
    notes: "Reliable PTO supplier. Slightly higher defect rate, under improvement plan.",
  },
  {
    id: "SUP-006",
    name: "Bosch Rexroth AG",
    country: "Germany",
    city: "Lohr am Main",
    contact: "Hans Weber",
    email: "h.weber@boschrexroth.com",
    phone: "+49 9352 18 0",
    website: "boschrexroth.com",
    rating: 4.9,
    category: "Industrial Hydraulics",
    tier: "strategic",
    status: "active",
    totalOrders: 67,
    totalSpend: 2100000,
    onTimeRate: 92,
    qualityScore: 99,
    responseTime: "< 8 hrs",
    leadTimeDays: 25,
    defectRate: 0.05,
    lastOrder: "Jan 28, 2026",
    contractEnd: "Dec 31, 2027",
    paymentTerms: "Net 60",
    certifications: ["ISO 9001:2015", "ISO 14001", "OHSAS 18001", "CE Marking", "UL", "CSA", "ATEX"],
    products: ["A4VSO Axial Piston Pumps", "4WE Directional Valves", "CDT3 Cylinders", "DBDS Relief Valves"],
    performance: [
      { month: "Sep", onTime: 91, quality: 99, cost: 65 },
      { month: "Oct", onTime: 93, quality: 99, cost: 68 },
      { month: "Nov", onTime: 90, quality: 99, cost: 64 },
      { month: "Dec", onTime: 88, quality: 99, cost: 62 },
      { month: "Jan", onTime: 94, quality: 99, cost: 67 },
      { month: "Feb", onTime: 92, quality: 99, cost: 66 },
    ],
    riskLevel: "low",
    notes: "Premium industrial hydraulics. Highest quality, premium pricing. Critical for high-spec orders.",
  },
  {
    id: "SUP-007",
    name: "Sunfab Hydraulics AB",
    country: "Sweden",
    city: "Hudiksvall",
    contact: "Erik Lindström",
    email: "e.lindstrom@sunfab.com",
    phone: "+46 650 364 00",
    website: "sunfab.com",
    rating: 4.3,
    category: "Hydraulic Pumps",
    tier: "approved",
    status: "under_review",
    totalOrders: 34,
    totalSpend: 560000,
    onTimeRate: 82,
    qualityScore: 94,
    responseTime: "< 12 hrs",
    leadTimeDays: 28,
    defectRate: 0.4,
    lastOrder: "Dec 15, 2025",
    contractEnd: "Jun 30, 2026",
    paymentTerms: "Net 30",
    certifications: ["ISO 9001:2015", "CE Marking"],
    products: ["SAP Bent Axis Pumps", "SCP Circular Pumps", "SCM Motors", "Flow Dividers"],
    performance: [
      { month: "Sep", onTime: 80, quality: 93, cost: 78 },
      { month: "Oct", onTime: 82, quality: 94, cost: 80 },
      { month: "Nov", onTime: 78, quality: 92, cost: 76 },
      { month: "Dec", onTime: 75, quality: 95, cost: 79 },
      { month: "Jan", onTime: 85, quality: 94, cost: 81 },
      { month: "Feb", onTime: 82, quality: 94, cost: 80 },
    ],
    riskLevel: "high",
    notes: "Under review due to declining on-time performance. Evaluating alternatives.",
  },
  {
    id: "SUP-008",
    name: "Walvoil S.p.A.",
    country: "Italy",
    city: "Reggio Emilia",
    contact: "Marco Rossi",
    email: "m.rossi@walvoil.com",
    phone: "+39 0522 932 411",
    website: "walvoil.com",
    rating: 4.6,
    category: "Directional Valves",
    tier: "preferred",
    status: "active",
    totalOrders: 91,
    totalSpend: 1320000,
    onTimeRate: 90,
    qualityScore: 96,
    responseTime: "< 4 hrs",
    leadTimeDays: 16,
    defectRate: 0.3,
    lastOrder: "Feb 5, 2026",
    contractEnd: "Dec 31, 2026",
    paymentTerms: "Net 45",
    certifications: ["ISO 9001:2015", "ISO 14001", "CE Marking", "NFPA"],
    products: ["DPX Sectional Valves", "SD5 Directional Valves", "Joystick Controls", "Electronic Controllers"],
    performance: [
      { month: "Sep", onTime: 89, quality: 95, cost: 82 },
      { month: "Oct", onTime: 91, quality: 96, cost: 84 },
      { month: "Nov", onTime: 88, quality: 97, cost: 83 },
      { month: "Dec", onTime: 87, quality: 95, cost: 80 },
      { month: "Jan", onTime: 92, quality: 96, cost: 85 },
      { month: "Feb", onTime: 90, quality: 96, cost: 83 },
    ],
    riskLevel: "low",
    notes: "Excellent valve supplier. Great technical support team.",
  },
];

/* ─── Contracts Data ─── */
const contracts = [
  { supplier: "M+S Hydraulic", id: "CTR-2024-001", type: "Framework Agreement", value: "₴2.4M/yr", start: "Jan 2024", end: "Dec 2026", status: "active" as const, renewal: "auto" },
  { supplier: "Parker Hannifin", id: "CTR-2024-003", type: "Volume Discount Agreement", value: "₴1.8M/yr", start: "Jul 2024", end: "Jun 2027", status: "active" as const, renewal: "manual" },
  { supplier: "Bosch Rexroth", id: "CTR-2025-001", type: "Strategic Partnership", value: "₴2.1M/yr", start: "Jan 2025", end: "Dec 2027", status: "active" as const, renewal: "auto" },
  { supplier: "Hyva Corporation", id: "CTR-2025-005", type: "Supply Agreement", value: "₴1.6M/yr", start: "Apr 2025", end: "Mar 2027", status: "active" as const, renewal: "manual" },
  { supplier: "Гідросила", id: "CTR-2024-002", type: "Blanket PO Agreement", value: "₴3.2M/yr", start: "Jan 2024", end: "Dec 2026", status: "expiring" as const, renewal: "pending" },
  { supplier: "Sunfab Hydraulics", id: "CTR-2023-010", type: "Supply Agreement", value: "₴560K/yr", start: "Jul 2023", end: "Jun 2026", status: "expiring" as const, renewal: "under_review" },
];

/* ─── Spend by Supplier ─── */
const spendData = [
  { name: "Гідросила", spend: 3200 },
  { name: "M+S", spend: 2450 },
  { name: "Bosch R.", spend: 2100 },
  { name: "Parker", spend: 1870 },
  { name: "Hyva", spend: 1650 },
  { name: "Walvoil", spend: 1320 },
  { name: "Профмаш", spend: 980 },
  { name: "Sunfab", spend: 560 },
];

export default function SuppliersPage() {
  const [activeTab, setActiveTab] = useState<"directory" | "performance" | "contracts" | "risk">("directory");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSupplier, setSelectedSupplier] = useState<ExtSupplier | null>(null);
  const [tierFilter, setTierFilter] = useState("all");
  const [compareMode, setCompareMode] = useState(false);
  const [compareSelection, setCompareSelection] = useState<string[]>([]);

  const tierConfig = {
    strategic: { label: "Strategic", color: "bg-purple-100 text-purple-700" },
    preferred: { label: "Preferred", color: "bg-blue-100 text-blue-700" },
    approved: { label: "Approved", color: "bg-emerald-100 text-emerald-700" },
    probationary: { label: "Probationary", color: "bg-amber-100 text-amber-700" },
  };

  const statusConfig = {
    active: { label: "Active", color: "bg-emerald-100 text-emerald-700" },
    inactive: { label: "Inactive", color: "bg-gray-100 text-gray-600" },
    under_review: { label: "Under Review", color: "bg-amber-100 text-amber-700" },
  };

  const filtered = extSuppliers
    .filter((s) => tierFilter === "all" || s.tier === tierFilter)
    .filter((s) =>
      !searchQuery ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.country.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const toggleCompare = (id: string) => {
    setCompareSelection((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev);
  };

  const tabs = [
    { id: "directory" as const, label: "Supplier Directory", icon: Building },
    { id: "performance" as const, label: "Performance", icon: BarChart3 },
    { id: "contracts" as const, label: "Contracts", icon: FileText },
    { id: "risk" as const, label: "Risk Assessment", icon: ShieldCheck },
  ];

  const avgOnTime = Math.round(extSuppliers.reduce((a, s) => a + s.onTimeRate, 0) / extSuppliers.length);
  const avgQuality = Math.round(extSuppliers.reduce((a, s) => a + s.qualityScore, 0) / extSuppliers.length);
  const totalSpend = extSuppliers.reduce((a, s) => a + s.totalSpend, 0);
  const atRisk = extSuppliers.filter((s) => s.riskLevel === "high").length;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500 text-white">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Suppliers</p>
              <p className="text-2xl font-bold text-gray-900">{extSuppliers.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-white">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">On-Time Avg</p>
              <p className="text-2xl font-bold text-gray-900">{avgOnTime}%</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500 text-white">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Quality Avg</p>
              <p className="text-2xl font-bold text-gray-900">{avgQuality}%</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8650a] text-white">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Spend</p>
              <p className="text-2xl font-bold text-gray-900">₴{(totalSpend / 1000000).toFixed(1)}M</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500 text-white">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">At Risk</p>
              <p className="text-2xl font-bold text-gray-900">{atRisk}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <AIInsightBox title="AI Supplier Intelligence">
        <p>
          <strong>Sunfab Hydraulics</strong> on-time delivery has dropped to <strong>82%</strong> (below 85% threshold) — recommend opening RFQ with alternative pump suppliers.
          <strong> Гідросила contract expires Dec 2026</strong> — AI recommends initiating renewal negotiations now for 3-year extension with 5% volume discount.
          Top performer: <strong>Bosch Rexroth</strong> (99% quality, 0.05% defect rate).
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

      {/* ─── TAB: Supplier Directory ─── */}
      {activeTab === "directory" && (
        <div className="space-y-4">
          {/* Toolbar */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input placeholder="Search suppliers, categories, countries..." className="pl-9 text-sm" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
            <select className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm" value={tierFilter} onChange={(e) => setTierFilter(e.target.value)}>
              <option value="all">All Tiers</option>
              <option value="strategic">Strategic</option>
              <option value="preferred">Preferred</option>
              <option value="approved">Approved</option>
            </select>
            <Button variant={compareMode ? "default" : "outline"} size="sm" className={compareMode ? "bg-[#e8650a] hover:bg-[#d05a08]" : ""} onClick={() => { setCompareMode(!compareMode); setCompareSelection([]); }}>
              <ArrowUpDown className="mr-2 h-4 w-4" />{compareMode ? `Compare (${compareSelection.length}/3)` : "Compare"}
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm" className="bg-[#1a1a2e] hover:bg-[#2a2a4e]"><Plus className="mr-2 h-4 w-4" /> Add Supplier</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader><DialogTitle>Add New Supplier</DialogTitle></DialogHeader>
                <div className="grid gap-4 py-4">
                  <Input placeholder="Company Name" /><Input placeholder="Contact Person" /><Input placeholder="Email" /><Input placeholder="Phone" /><Input placeholder="Country" /><Input placeholder="Category" />
                  <Button className="bg-[#e8650a] hover:bg-[#d05a08]">Submit for Approval</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Compare View */}
          {compareMode && compareSelection.length >= 2 && (
            <Card className="border-0 shadow-sm border-l-4 border-l-[#e8650a]">
              <CardHeader><CardTitle className="text-base font-semibold">Supplier Comparison</CardTitle></CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead><tr className="border-b text-left text-xs text-gray-500">
                      <th className="pb-2 pr-4 font-medium">Metric</th>
                      {compareSelection.map((id) => { const s = extSuppliers.find((x) => x.id === id)!; return <th key={id} className="pb-2 pr-4 font-medium">{s.name}</th>; })}
                    </tr></thead>
                    <tbody>
                      {[
                        { label: "Rating", fn: (s: ExtSupplier) => `⭐ ${s.rating}` },
                        { label: "On-Time Rate", fn: (s: ExtSupplier) => `${s.onTimeRate}%` },
                        { label: "Quality Score", fn: (s: ExtSupplier) => `${s.qualityScore}%` },
                        { label: "Defect Rate", fn: (s: ExtSupplier) => `${s.defectRate}%` },
                        { label: "Lead Time", fn: (s: ExtSupplier) => `${s.leadTimeDays} days` },
                        { label: "Total Spend", fn: (s: ExtSupplier) => `₴${(s.totalSpend / 1000000).toFixed(1)}M` },
                        { label: "Total Orders", fn: (s: ExtSupplier) => `${s.totalOrders}` },
                        { label: "Response Time", fn: (s: ExtSupplier) => s.responseTime },
                        { label: "Payment Terms", fn: (s: ExtSupplier) => s.paymentTerms },
                        { label: "Certifications", fn: (s: ExtSupplier) => `${s.certifications.length}` },
                      ].map((row) => (
                        <tr key={row.label} className="border-b last:border-0">
                          <td className="py-2 pr-4 text-gray-500">{row.label}</td>
                          {compareSelection.map((id) => { const s = extSuppliers.find((x) => x.id === id)!; return <td key={id} className="py-2 pr-4 font-medium text-gray-900">{row.fn(s)}</td>; })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Supplier List + Detail Panel */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="space-y-2 lg:col-span-1">
              {filtered.map((s) => (
                <div
                  key={s.id}
                  onClick={() => !compareMode ? setSelectedSupplier(s) : toggleCompare(s.id)}
                  className={`cursor-pointer rounded-lg border p-4 transition-all hover:border-orange-300 ${compareMode && compareSelection.includes(s.id) ? "border-[#e8650a] bg-orange-50/50 ring-2 ring-orange-200" :
                      selectedSupplier?.id === s.id ? "border-orange-400 bg-orange-50/50" : "border-gray-100"
                    }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-gray-900">{s.name}</p>
                      <Badge className={`text-[10px] ${tierConfig[s.tier].color}`}>{tierConfig[s.tier].label}</Badge>
                    </div>
                    <Badge className={`text-[10px] ${statusConfig[s.status].color}`}>{statusConfig[s.status].label}</Badge>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                    <MapPin className="h-3 w-3" />{s.city}, {s.country}
                    <span className="text-gray-300">·</span>
                    {s.category}
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span className="font-medium text-gray-700">{s.rating}</span>
                    </div>
                    <span className="text-gray-500">OT: {s.onTimeRate}%</span>
                    <span className="text-gray-500">QS: {s.qualityScore}%</span>
                    <span className={`font-medium ${s.riskLevel === "low" ? "text-emerald-600" : s.riskLevel === "medium" ? "text-amber-600" : "text-red-600"}`}>
                      {s.riskLevel} risk
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Detail Panel */}
            <div className="lg:col-span-2">
              {!selectedSupplier ? (
                <Card className="border-0 shadow-sm"><CardContent className="flex h-[500px] items-center justify-center"><div className="text-center text-gray-400"><Users className="mx-auto mb-2 h-10 w-10" /><p className="text-sm">Select a supplier to view details</p></div></CardContent></Card>
              ) : (
                <div className="space-y-4">
                  {/* Profile Card */}
                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-3">
                            <h3 className="text-lg font-bold text-gray-900">{selectedSupplier.name}</h3>
                            <Badge className={tierConfig[selectedSupplier.tier].color}>{tierConfig[selectedSupplier.tier].label}</Badge>
                            <Badge className={statusConfig[selectedSupplier.status].color}>{statusConfig[selectedSupplier.status].label}</Badge>
                          </div>
                          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{selectedSupplier.city}, {selectedSupplier.country}</span>
                            <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{selectedSupplier.email}</span>
                            <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{selectedSupplier.phone}</span>
                            <span className="flex items-center gap-1"><Globe className="h-3 w-3" />{selectedSupplier.website}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 rounded-lg bg-amber-50 px-3 py-1.5">
                          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                          <span className="text-lg font-bold text-gray-900">{selectedSupplier.rating}</span>
                        </div>
                      </div>

                      {/* KPIs */}
                      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
                        {[
                          { label: "On-Time", value: `${selectedSupplier.onTimeRate}%`, color: selectedSupplier.onTimeRate >= 90 ? "text-emerald-600" : "text-amber-600" },
                          { label: "Quality", value: `${selectedSupplier.qualityScore}%`, color: "text-emerald-600" },
                          { label: "Defect Rate", value: `${selectedSupplier.defectRate}%`, color: selectedSupplier.defectRate < 0.5 ? "text-emerald-600" : "text-amber-600" },
                          { label: "Lead Time", value: `${selectedSupplier.leadTimeDays}d`, color: "text-gray-900" },
                          { label: "Response", value: selectedSupplier.responseTime, color: "text-gray-900" },
                          { label: "Total Orders", value: `${selectedSupplier.totalOrders}`, color: "text-gray-900" },
                        ].map((kpi) => (
                          <div key={kpi.label} className="rounded-lg bg-gray-50 p-2.5 text-center">
                            <p className="text-[10px] text-gray-400">{kpi.label}</p>
                            <p className={`text-sm font-bold ${kpi.color}`}>{kpi.value}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    {/* Performance Chart */}
                    <Card className="border-0 shadow-sm">
                      <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">Performance Trend (6 mo)</CardTitle></CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={200}>
                          <LineChart data={selectedSupplier.performance}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis dataKey="month" fontSize={10} tickLine={false} />
                            <YAxis fontSize={10} tickLine={false} domain={[60, 100]} />
                            <Tooltip />
                            <Legend iconSize={6} wrapperStyle={{ fontSize: 10 }} />
                            <Line type="monotone" dataKey="onTime" name="On-Time %" stroke="#e8650a" strokeWidth={2} dot={{ r: 2 }} />
                            <Line type="monotone" dataKey="quality" name="Quality %" stroke="#10b981" strokeWidth={2} dot={{ r: 2 }} />
                            <Line type="monotone" dataKey="cost" name="Cost Score" stroke="#1a1a2e" strokeWidth={2} dot={{ r: 2 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>

                    {/* Details */}
                    <Card className="border-0 shadow-sm">
                      <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">Contract & Finance</CardTitle></CardHeader>
                      <CardContent className="space-y-3">
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div><p className="text-[10px] text-gray-400">Total Spend</p><p className="font-bold text-gray-900">₴{(selectedSupplier.totalSpend / 1000000).toFixed(2)}M</p></div>
                          <div><p className="text-[10px] text-gray-400">Payment Terms</p><p className="font-medium text-gray-900">{selectedSupplier.paymentTerms}</p></div>
                          <div><p className="text-[10px] text-gray-400">Contract Ends</p><p className="font-medium text-gray-900">{selectedSupplier.contractEnd}</p></div>
                          <div><p className="text-[10px] text-gray-400">Last Order</p><p className="font-medium text-gray-900">{selectedSupplier.lastOrder}</p></div>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 mb-1">Certifications</p>
                          <div className="flex flex-wrap gap-1">{selectedSupplier.certifications.map((c) => <Badge key={c} variant="outline" className="text-[10px]">{c}</Badge>)}</div>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 mb-1">Products Supplied</p>
                          <div className="flex flex-wrap gap-1">{selectedSupplier.products.map((p) => <Badge key={p} className="bg-gray-100 text-gray-700 text-[10px]">{p}</Badge>)}</div>
                        </div>
                        <div className="rounded-lg bg-gray-50 p-2 text-xs text-gray-600 italic">{selectedSupplier.notes}</div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB: Performance ─── */}
      {activeTab === "performance" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="border-0 shadow-sm">
              <CardHeader><CardTitle className="text-base font-semibold">Supplier Spend Distribution (₴K)</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={spendData} layout="vertical" margin={{ left: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" fontSize={11} tickLine={false} />
                    <YAxis type="category" dataKey="name" fontSize={10} tickLine={false} width={70} />
                    <Tooltip formatter={(value) => [`₴${Number(value).toLocaleString('en-US')}K`, "Spend"]} />
                    <Bar dataKey="spend" fill="#e8650a" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardHeader><CardTitle className="text-base font-semibold">Top Suppliers — Radar Comparison</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={[
                    { metric: "On-Time", "M+S": 94, "Parker": 89, "Гідросила": 96, "Bosch": 92 },
                    { metric: "Quality", "M+S": 97, "Parker": 99, "Гідросила": 93, "Bosch": 99 },
                    { metric: "Cost", "M+S": 87, "Parker": 81, "Гідросила": 94, "Bosch": 66 },
                    { metric: "Lead Time", "M+S": 85, "Parker": 72, "Гідросила": 96, "Bosch": 65 },
                    { metric: "Response", "M+S": 95, "Parker": 85, "Гідросила": 98, "Bosch": 70 },
                  ]}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="metric" fontSize={10} />
                    <PolarRadiusAxis domain={[60, 100]} fontSize={9} />
                    <Radar name="M+S" dataKey="M+S" stroke="#e8650a" fill="#e8650a" fillOpacity={0.15} strokeWidth={2} />
                    <Radar name="Parker" dataKey="Parker" stroke="#1a1a2e" fill="#1a1a2e" fillOpacity={0.1} strokeWidth={2} />
                    <Radar name="Гідросила" dataKey="Гідросила" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={2} />
                    <Radar name="Bosch" dataKey="Bosch" stroke="#6366f1" fill="#6366f1" fillOpacity={0.1} strokeWidth={2} />
                    <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card className="border-0 shadow-sm">
            <CardHeader><CardTitle className="text-base font-semibold">Supplier Scorecard Summary</CardTitle></CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b text-left text-xs text-gray-500">
                    <th className="pb-2 pr-3 font-medium">Supplier</th><th className="pb-2 pr-3 font-medium">Tier</th>
                    <th className="pb-2 pr-3 font-medium">Rating</th><th className="pb-2 pr-3 font-medium">On-Time</th>
                    <th className="pb-2 pr-3 font-medium">Quality</th><th className="pb-2 pr-3 font-medium">Defect %</th>
                    <th className="pb-2 pr-3 font-medium">Lead Time</th><th className="pb-2 pr-3 font-medium">Orders</th>
                    <th className="pb-2 pr-3 font-medium">Spend</th><th className="pb-2 font-medium">Risk</th>
                  </tr></thead>
                  <tbody>
                    {extSuppliers.sort((a, b) => b.rating - a.rating).map((s) => (
                      <tr key={s.id} className="border-b last:border-0">
                        <td className="py-2.5 pr-3 font-medium text-gray-900">{s.name}</td>
                        <td className="py-2.5 pr-3"><Badge className={`text-[10px] ${tierConfig[s.tier].color}`}>{tierConfig[s.tier].label}</Badge></td>
                        <td className="py-2.5 pr-3"><span className="flex items-center gap-1"><Star className="h-3 w-3 fill-amber-400 text-amber-400" />{s.rating}</span></td>
                        <td className={`py-2.5 pr-3 font-medium ${s.onTimeRate >= 90 ? "text-emerald-600" : s.onTimeRate >= 85 ? "text-amber-600" : "text-red-600"}`}>{s.onTimeRate}%</td>
                        <td className={`py-2.5 pr-3 font-medium ${s.qualityScore >= 95 ? "text-emerald-600" : "text-amber-600"}`}>{s.qualityScore}%</td>
                        <td className="py-2.5 pr-3 text-gray-600">{s.defectRate}%</td>
                        <td className="py-2.5 pr-3 text-gray-600">{s.leadTimeDays}d</td>
                        <td className="py-2.5 pr-3 text-gray-600">{s.totalOrders}</td>
                        <td className="py-2.5 pr-3 text-gray-600">₴{(s.totalSpend / 1000000).toFixed(1)}M</td>
                        <td className="py-2.5">
                          <Badge className={`text-[10px] ${s.riskLevel === "low" ? "bg-emerald-100 text-emerald-700" : s.riskLevel === "medium" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"}`}>{s.riskLevel}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ─── TAB: Contracts ─── */}
      {activeTab === "contracts" && (
        <div className="space-y-4">
          <AIInsightBox title="AI Contract Management">
            <p>
              <strong>2 contracts expiring within 6 months.</strong> Гідросила (Dec 2026) and Sunfab (Jun 2026).
              AI recommends starting renewal for Гідросила with proposed 3-year extension.
              Sunfab contract renewal is <strong>under review</strong> due to declining delivery performance.
            </p>
          </AIInsightBox>
          <Card className="border-0 shadow-sm">
            <CardHeader><CardTitle className="text-base font-semibold">Active Contracts</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {contracts.map((c) => (
                  <div key={c.id} className={`rounded-lg border p-4 ${c.status === "expiring" ? "border-amber-200 bg-amber-50/30" : "border-gray-100"}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-gray-900">{c.supplier}</p>
                          <Badge variant="outline" className="text-[10px]">{c.id}</Badge>
                          {c.status === "expiring" && <Badge className="bg-amber-100 text-amber-700 text-[10px]">Expiring Soon</Badge>}
                        </div>
                        <p className="text-xs text-gray-500">{c.type}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-gray-900">{c.value}</p>
                        <p className="text-xs text-gray-500">{c.start} → {c.end}</p>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center gap-3 text-xs text-gray-500">
                      <span>Renewal: <strong className={c.renewal === "auto" ? "text-emerald-600" : c.renewal === "pending" ? "text-amber-600" : c.renewal === "under_review" ? "text-red-600" : "text-gray-600"}>{c.renewal}</strong></span>
                      {c.status === "expiring" && <Button size="sm" variant="outline" className="h-6 text-[10px]">Initiate Renewal</Button>}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ─── TAB: Risk Assessment ─── */}
      {activeTab === "risk" && (
        <div className="space-y-4">
          {extSuppliers
            .sort((a, b) => (a.riskLevel === "high" ? -1 : b.riskLevel === "high" ? 1 : 0))
            .map((s) => (
              <Card key={s.id} className={`border-0 shadow-sm ${s.riskLevel === "high" ? "border-l-4 border-l-red-500" : s.riskLevel === "medium" ? "border-l-4 border-l-amber-500" : "border-l-4 border-l-emerald-500"}`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${s.riskLevel === "high" ? "bg-red-100" : s.riskLevel === "medium" ? "bg-amber-100" : "bg-emerald-100"}`}>
                        {s.riskLevel === "high" ? <AlertTriangle className="h-4 w-4 text-red-600" /> : s.riskLevel === "medium" ? <AlertTriangle className="h-4 w-4 text-amber-600" /> : <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{s.name}</p>
                        <p className="text-xs text-gray-500">{s.category} · {s.country}</p>
                      </div>
                    </div>
                    <Badge className={`${s.riskLevel === "high" ? "bg-red-100 text-red-700" : s.riskLevel === "medium" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>
                      {s.riskLevel.toUpperCase()} RISK
                    </Badge>
                  </div>
                  <div className="mt-3 grid grid-cols-4 gap-4 text-xs">
                    <div><span className="text-gray-400">On-Time</span><p className={`font-bold ${s.onTimeRate >= 90 ? "text-emerald-600" : s.onTimeRate >= 85 ? "text-amber-600" : "text-red-600"}`}>{s.onTimeRate}%</p></div>
                    <div><span className="text-gray-400">Quality</span><p className={`font-bold ${s.qualityScore >= 95 ? "text-emerald-600" : "text-amber-600"}`}>{s.qualityScore}%</p></div>
                    <div><span className="text-gray-400">Defect Rate</span><p className={`font-bold ${s.defectRate < 0.5 ? "text-emerald-600" : s.defectRate < 1 ? "text-amber-600" : "text-red-600"}`}>{s.defectRate}%</p></div>
                    <div><span className="text-gray-400">Dependency</span><p className="font-bold text-gray-900">₴{(s.totalSpend / 1000000).toFixed(1)}M</p></div>
                  </div>
                  {s.riskLevel !== "low" && (
                    <div className="mt-3 rounded-lg bg-gray-50 p-2 text-xs text-gray-600">
                      <strong>Risk Factors:</strong> {s.riskLevel === "high" ? "Below-threshold OT delivery (82%), declining trend over 3 months, single-source for pump category" : "Moderate defect rate, geographically dependent on conflict-affected region"}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
        </div>
      )}
    </div>
  );
}
