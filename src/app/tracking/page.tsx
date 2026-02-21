"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AIInsightBox } from "@/components/ai-insight-box";
import {
  Truck,
  Package,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Navigation,
  Phone,
  Mail,
  Search,
  ArrowRight,
  CircleDot,
  Box,
  CalendarDays,
  ShieldCheck,
  Timer,
  LocateFixed,
  Radio,
  TrendingUp,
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
} from "recharts";

interface Shipment {
  id: string;
  poNumber: string;
  supplier: string;
  supplierContact: string;
  supplierPhone: string;
  origin: string;
  destination: string;
  items: { name: string; qty: number }[];
  status: "in_transit" | "customs" | "delivered" | "delayed" | "preparing";
  carrier: string;
  trackingNumber: string;
  departureDate: string;
  estimatedArrival: string;
  aiPredictedArrival: string;
  actualArrival?: string;
  progress: number;
  currentLocation: string;
  lastUpdate: string;
  temperature?: string;
  timeline: { date: string; time: string; event: string; location: string; status: "done" | "current" | "pending" }[];
}

const shipments: Shipment[] = [
  {
    id: "SHP-001",
    poNumber: "PO-2026-0147",
    supplier: "M+S Hydraulic",
    supplierContact: "Viktor Petrov",
    supplierPhone: "+359 2 945 3390",
    origin: "Kazanlak, Bulgaria",
    destination: "Vishnevoe, Kyiv Oblast",
    items: [
      { name: "Гідромотор MP (OMR) 25 см3", qty: 50 },
      { name: "Гідромотор MSU (OMSU) 160 см3", qty: 20 },
    ],
    status: "in_transit",
    carrier: "Nova Poshta International",
    trackingNumber: "NPI-28492-UA",
    departureDate: "2026-02-17",
    estimatedArrival: "2026-02-22",
    aiPredictedArrival: "2026-02-21",
    progress: 68,
    currentLocation: "Chernivtsi Border Checkpoint, Ukraine",
    lastUpdate: "14 min ago",
    temperature: "18°C",
    timeline: [
      { date: "Feb 17", time: "08:30", event: "Order picked up from warehouse", location: "Kazanlak, Bulgaria", status: "done" },
      { date: "Feb 17", time: "14:15", event: "Departed origin facility", location: "Sofia Hub, Bulgaria", status: "done" },
      { date: "Feb 18", time: "06:40", event: "In transit — crossed Romanian border", location: "Bucharest, Romania", status: "done" },
      { date: "Feb 19", time: "11:20", event: "Arrived at border checkpoint", location: "Chernivtsi, Ukraine", status: "done" },
      { date: "Feb 19", time: "15:45", event: "Customs clearance in progress", location: "Chernivtsi Border", status: "current" },
      { date: "Feb 20", time: "—", event: "Expected: Depart for Kyiv", location: "Chernivtsi → Kyiv", status: "pending" },
      { date: "Feb 21", time: "—", event: "AI predicted arrival", location: "Vishnevoe, Kyiv Oblast", status: "pending" },
    ],
  },
  {
    id: "SHP-002",
    poNumber: "PO-2026-0148",
    supplier: "Parker Hannifin",
    supplierContact: "Maria Santos",
    supplierPhone: "+49 721 750 0",
    origin: "Karlsruhe, Germany",
    destination: "Vishnevoe, Kyiv Oblast",
    items: [
      { name: "РВТ DN10 160 Bar 4m", qty: 200 },
      { name: 'Фітинг DKI 3/8"', qty: 400 },
    ],
    status: "delayed",
    carrier: "DHL Freight Europe",
    trackingNumber: "DHL-EU-7748291",
    departureDate: "2026-02-14",
    estimatedArrival: "2026-02-21",
    aiPredictedArrival: "2026-02-23",
    progress: 45,
    currentLocation: "Kraków Logistics Hub, Poland",
    lastUpdate: "2 hr ago",
    timeline: [
      { date: "Feb 14", time: "10:00", event: "Order picked up", location: "Karlsruhe, Germany", status: "done" },
      { date: "Feb 15", time: "16:30", event: "In transit through Germany", location: "Munich, Germany", status: "done" },
      { date: "Feb 17", time: "09:15", event: "Arrived at Poland hub", location: "Kraków, Poland", status: "done" },
      { date: "Feb 18", time: "14:00", event: "Delay: Vehicle maintenance required", location: "Kraków, Poland", status: "current" },
      { date: "Feb 21", time: "—", event: "Expected: Resume transit", location: "Kraków → Lviv", status: "pending" },
      { date: "Feb 23", time: "—", event: "AI predicted arrival (delayed +2 days)", location: "Vishnevoe", status: "pending" },
    ],
  },
  {
    id: "SHP-003",
    poNumber: "PO-2026-0150",
    supplier: "Профмаш (Profmash)",
    supplierContact: "Dmytro Bondar",
    supplierPhone: "+380 44 555 1234",
    origin: "Zaporizhzhia, Ukraine",
    destination: "Vishnevoe, Kyiv Oblast",
    items: [
      { name: "КОМ під насос МАЗ", qty: 20 },
      { name: "Ущільнювальний комплект", qty: 80 },
    ],
    status: "delivered",
    carrier: "Nova Poshta",
    trackingNumber: "NP-20460012345",
    departureDate: "2026-02-10",
    estimatedArrival: "2026-02-15",
    aiPredictedArrival: "2026-02-14",
    actualArrival: "2026-02-14",
    progress: 100,
    currentLocation: "Delivered — HYDROMARKET Warehouse",
    lastUpdate: "Feb 14",
    timeline: [
      { date: "Feb 10", time: "09:00", event: "Order dispatched", location: "Zaporizhzhia", status: "done" },
      { date: "Feb 11", time: "18:00", event: "Arrived at Dnipro hub", location: "Dnipro", status: "done" },
      { date: "Feb 13", time: "07:30", event: "In transit to Kyiv", location: "Poltava", status: "done" },
      { date: "Feb 14", time: "11:45", event: "Delivered — signed by warehouse manager", location: "Vishnevoe, Kyiv Oblast", status: "done" },
    ],
  },
  {
    id: "SHP-004",
    poNumber: "PO-2026-0151",
    supplier: "Hyva Corporation",
    supplierContact: "Olena Shevchenko",
    supplierPhone: "+31 72 509 2500",
    origin: "Alphen aan den Rijn, Netherlands",
    destination: "Vishnevoe, Kyiv Oblast",
    items: [
      { name: "Гідроциліндр FC 169-4-6130-K", qty: 15 },
    ],
    status: "preparing",
    carrier: "TBD",
    trackingNumber: "—",
    departureDate: "2026-02-22",
    estimatedArrival: "2026-02-28",
    aiPredictedArrival: "2026-02-27",
    progress: 5,
    currentLocation: "Hyva Factory — Being packed",
    lastUpdate: "1 hr ago",
    timeline: [
      { date: "Feb 20", time: "10:00", event: "PO confirmed by supplier", location: "Alphen aan den Rijn, NL", status: "done" },
      { date: "Feb 20", time: "15:30", event: "Manufacturing & packing in progress", location: "Hyva Factory, NL", status: "current" },
      { date: "Feb 22", time: "—", event: "Expected dispatch", location: "Netherlands", status: "pending" },
      { date: "Feb 27", time: "—", event: "AI predicted arrival", location: "Vishnevoe, Kyiv Oblast", status: "pending" },
    ],
  },
  {
    id: "SHP-005",
    poNumber: "PO-2026-0149",
    supplier: "Гідросила (Hydrosyla)",
    supplierContact: "Andrii Kovalenko",
    supplierPhone: "+380 53 226 1100",
    origin: "Kropyvnytskyi, Ukraine",
    destination: "Vishnevoe, Kyiv Oblast",
    items: [
      { name: "Гідронасос НШ-10", qty: 40 },
    ],
    status: "customs",
    carrier: "Nova Poshta",
    trackingNumber: "NP-20460098712",
    departureDate: "2026-02-18",
    estimatedArrival: "2026-02-21",
    aiPredictedArrival: "2026-02-21",
    progress: 80,
    currentLocation: "Kyiv Sorting Center",
    lastUpdate: "30 min ago",
    timeline: [
      { date: "Feb 18", time: "14:00", event: "Order dispatched from factory", location: "Kropyvnytskyi", status: "done" },
      { date: "Feb 19", time: "08:20", event: "Arrived at regional hub", location: "Dnipro Hub", status: "done" },
      { date: "Feb 20", time: "06:15", event: "Arrived at Kyiv sorting center", location: "Kyiv", status: "done" },
      { date: "Feb 20", time: "10:00", event: "Quality inspection documentation review", location: "Kyiv Sorting Center", status: "current" },
      { date: "Feb 21", time: "—", event: "Expected: Out for delivery", location: "Vishnevoe", status: "pending" },
    ],
  },
];

const deliveryPerformance = [
  { month: "Sep", onTime: 14, late: 2, early: 1 },
  { month: "Oct", onTime: 18, late: 3, early: 2 },
  { month: "Nov", onTime: 22, late: 4, early: 3 },
  { month: "Dec", onTime: 11, late: 2, early: 1 },
  { month: "Jan", onTime: 19, late: 3, early: 2 },
  { month: "Feb", onTime: 16, late: 2, early: 3 },
];

const carrierBreakdown = [
  { name: "Nova Poshta", value: 45, fill: "#e8650a" },
  { name: "DHL Freight", value: 25, fill: "#1a1a2e" },
  { name: "Nova Poshta Intl", value: 18, fill: "#f59e42" },
  { name: "Others", value: 12, fill: "#94a3b8" },
];

export default function TrackingPage() {
  const [selectedShipment, setSelectedShipment] = useState<Shipment>(shipments[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [liveTime, setLiveTime] = useState<Date | null>(null);

  useEffect(() => {
    setLiveTime(new Date());
    const timer = setInterval(() => setLiveTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const statusConfig = {
    in_transit: { label: "In Transit", color: "bg-blue-100 text-blue-700", icon: Truck },
    customs: { label: "Customs / Inspection", color: "bg-purple-100 text-purple-700", icon: ShieldCheck },
    delivered: { label: "Delivered", color: "bg-emerald-100 text-emerald-700", icon: CheckCircle2 },
    delayed: { label: "Delayed", color: "bg-red-100 text-red-700", icon: AlertTriangle },
    preparing: { label: "Preparing", color: "bg-amber-100 text-amber-700", icon: Box },
  };

  const filteredShipments = shipments.filter(
    (s) =>
      s.poNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.supplier.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const inTransit = shipments.filter((s) => s.status === "in_transit" || s.status === "customs").length;
  const delayed = shipments.filter((s) => s.status === "delayed").length;
  const delivered = shipments.filter((s) => s.status === "delivered").length;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500 text-white">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">In Transit</p>
              <p className="text-2xl font-bold text-gray-900">{inTransit}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500 text-white">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Delayed</p>
              <p className="text-2xl font-bold text-gray-900">{delayed}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-white">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Delivered (MTD)</p>
              <p className="text-2xl font-bold text-gray-900">{delivered}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8650a] text-white">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">On-Time Rate</p>
              <p className="text-2xl font-bold text-gray-900">87%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Alert for delays */}
      {delayed > 0 && (
        <AIInsightBox title="AI Delivery Risk Alert">
          <p>
            <strong>1 shipment delayed:</strong> Parker Hannifin (PO-2026-0148) is experiencing a 2-day delay at Kraków hub due to vehicle maintenance.
            AI logistics model predicts new arrival: <strong>Feb 23</strong> (96.3% confidence).
            Alternative sourcing has been initiated — Гідросила can supply equivalent hoses with 3-day delivery if needed.
          </p>
        </AIInsightBox>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Shipment List */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Active Shipments</CardTitle>
            <div className="relative mt-2">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search PO, supplier, tracking..."
                className="pl-9 text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent className="max-h-[600px] space-y-2 overflow-y-auto">
            {filteredShipments.map((s) => {
              const cfg = statusConfig[s.status];
              return (
                <div
                  key={s.id}
                  onClick={() => setSelectedShipment(s)}
                  className={`cursor-pointer rounded-lg border p-3 transition-all hover:border-orange-300 ${selectedShipment.id === s.id ? "border-orange-400 bg-orange-50/50" : "border-gray-100"
                    }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-900">{s.poNumber}</p>
                    <Badge className={`text-[10px] ${cfg.color}`}>{cfg.label}</Badge>
                  </div>
                  <p className="text-xs text-gray-500">{s.supplier}</p>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-[10px] text-gray-400">
                      <span>{s.origin.split(",")[0]}</span>
                      <span>{s.destination.split(",")[0]}</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-gray-100">
                      <div
                        className={`h-1.5 rounded-full transition-all ${s.status === "delayed" ? "bg-red-500" : s.status === "delivered" ? "bg-emerald-500" : "bg-[#e8650a]"
                          }`}
                        style={{ width: `${s.progress}%` }}
                      />
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[10px]">
                      <span className="text-gray-400">{s.progress}%</span>
                      <span className="text-gray-500">ETA: {s.aiPredictedArrival}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Shipment Detail */}
        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">
                Shipment Details — {selectedShipment.poNumber}
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge className={statusConfig[selectedShipment.status].color}>
                  {statusConfig[selectedShipment.status].label}
                </Badge>
                <span className="text-[10px] font-mono text-gray-400">
                  {liveTime ? liveTime.toLocaleTimeString('en-US') : '--:--:--'}
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Info Grid */}
            <div className="mb-6 grid grid-cols-2 gap-4 rounded-lg bg-gray-50 p-4 text-sm md:grid-cols-4">
              <div>
                <p className="text-xs text-gray-400">Supplier</p>
                <p className="font-medium text-gray-900">{selectedShipment.supplier}</p>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-gray-500">
                  <Phone className="h-3 w-3" />{selectedShipment.supplierPhone}
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-400">Carrier</p>
                <p className="font-medium text-gray-900">{selectedShipment.carrier}</p>
                <p className="mt-1 font-mono text-[11px] text-gray-500">{selectedShipment.trackingNumber}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Route</p>
                <p className="font-medium text-gray-900">{selectedShipment.origin.split(",")[0]}</p>
                <p className="text-[11px] text-gray-500">→ {selectedShipment.destination.split(",")[0]}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">AI Predicted Arrival</p>
                <p className="font-medium text-gray-900">{selectedShipment.aiPredictedArrival}</p>
                <p className="text-[11px] text-gray-500">Original: {selectedShipment.estimatedArrival}</p>
              </div>
            </div>

            {/* Current Location */}
            <div className="mb-6 flex items-center gap-3 rounded-lg border border-orange-200 bg-orange-50/50 p-3">
              <LocateFixed className="h-5 w-5 shrink-0 text-[#e8650a]" />
              <div>
                <p className="text-sm font-medium text-gray-900">{selectedShipment.currentLocation}</p>
                <p className="text-xs text-gray-500">Last update: {selectedShipment.lastUpdate}
                  {selectedShipment.temperature && ` · Temperature: ${selectedShipment.temperature}`}
                </p>
              </div>
            </div>

            {/* Items */}
            <div className="mb-6">
              <p className="mb-2 text-xs font-semibold uppercase text-gray-400">Items in Shipment</p>
              <div className="flex flex-wrap gap-2">
                {selectedShipment.items.map((item, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {item.name} × {item.qty}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase text-gray-400">Tracking Timeline</p>
              <div className="relative">
                {selectedShipment.timeline.map((event, idx) => (
                  <div key={idx} className="flex gap-4 pb-5 last:pb-0">
                    <div className="flex flex-col items-center">
                      <div className={`flex h-7 w-7 items-center justify-center rounded-full border-2 ${event.status === "done"
                          ? "border-emerald-500 bg-emerald-50"
                          : event.status === "current"
                            ? "border-[#e8650a] bg-orange-50 ring-4 ring-orange-100"
                            : "border-gray-200 bg-gray-50"
                        }`}>
                        {event.status === "done" ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        ) : event.status === "current" ? (
                          <Radio className="h-3.5 w-3.5 animate-pulse text-[#e8650a]" />
                        ) : (
                          <CircleDot className="h-3.5 w-3.5 text-gray-300" />
                        )}
                      </div>
                      {idx < selectedShipment.timeline.length - 1 && (
                        <div className={`w-0.5 flex-1 ${event.status === "done" ? "bg-emerald-300" : "bg-gray-200"}`} />
                      )}
                    </div>
                    <div className="flex-1 pb-1">
                      <div className="flex items-center gap-2">
                        <p className={`text-sm font-medium ${event.status === "pending" ? "text-gray-400" : "text-gray-900"}`}>
                          {event.event}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 text-[11px] text-gray-500">
                        <span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" />{event.date}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{event.time}</span>
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{event.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Delivery Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={deliveryPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" fontSize={11} tickLine={false} />
                <YAxis fontSize={11} tickLine={false} />
                <Tooltip />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="onTime" name="On Time" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
                <Bar dataKey="early" name="Early" stackId="a" fill="#e8650a" />
                <Bar dataKey="late" name="Late" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Carrier Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={carrierBreakdown} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value" label={({ name, value }) => `${value}%`} labelLine={false} fontSize={11}>
                  {carrierBreakdown.map((entry, idx) => (
                    <Cell key={idx} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, ""]} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
