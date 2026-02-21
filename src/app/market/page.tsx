"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AIInsightBox } from "@/components/ai-insight-box";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Search,
  Globe,
  BarChart3,
  Activity,
  Newspaper,
  Bell,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Factory,
  Truck,
  AlertCircle,
  CheckCircle2,
  Eye,
  ExternalLink,
  Flame,
  Snowflake,
  Timer,
  Calendar,
  MapPin,
  Star,
  Target,
  Zap,
  ShieldCheck,
  RefreshCw,
  Filter,
  Layers,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ComposedChart,
  Scatter,
} from "recharts";

/* ─── Price History Data ─── */
const priceHistory = [
  { month: "Aug", hydraulicMotors: 1850, pumps: 2200, cylinders: 3100, hoses: 42, fittings: 18 },
  { month: "Sep", hydraulicMotors: 1870, pumps: 2180, cylinders: 3050, hoses: 44, fittings: 18 },
  { month: "Oct", hydraulicMotors: 1920, pumps: 2250, cylinders: 3200, hoses: 43, fittings: 19 },
  { month: "Nov", hydraulicMotors: 1880, pumps: 2230, cylinders: 3150, hoses: 45, fittings: 19 },
  { month: "Dec", hydraulicMotors: 1950, pumps: 2300, cylinders: 3300, hoses: 46, fittings: 20 },
  { month: "Jan", hydraulicMotors: 1980, pumps: 2280, cylinders: 3250, hoses: 48, fittings: 20 },
  { month: "Feb", hydraulicMotors: 2010, pumps: 2350, cylinders: 3400, hoses: 47, fittings: 21 },
];

/* ─── Commodity Index ─── */
const commodityIndex = [
  { month: "Aug", steel: 100, rubber: 100, copper: 100, aluminum: 100 },
  { month: "Sep", steel: 102, rubber: 98, copper: 103, aluminum: 101 },
  { month: "Oct", steel: 105, rubber: 101, copper: 106, aluminum: 99 },
  { month: "Nov", steel: 103, rubber: 104, copper: 108, aluminum: 102 },
  { month: "Dec", steel: 107, rubber: 106, copper: 105, aluminum: 104 },
  { month: "Jan", steel: 110, rubber: 108, copper: 112, aluminum: 106 },
  { month: "Feb", steel: 112, rubber: 110, copper: 115, aluminum: 108 },
];

/* ─── Supplier Competitive Analysis ─── */
const competitorPricing = [
  {
    product: "Гідромотор MP (OMR) 25 см3",
    category: "Hydraulic Motors",
    competitors: [
      { name: "M+S Hydraulic", price: 1980, lead: "10-14 days", moq: 10, rating: 4.8, trend: "up" as const },
      { name: "Danfoss", price: 2450, lead: "21-28 days", moq: 5, rating: 4.9, trend: "stable" as const },
      { name: "Eaton", price: 2280, lead: "14-21 days", moq: 8, rating: 4.7, trend: "down" as const },
      { name: "Bosch Rexroth", price: 2650, lead: "18-25 days", moq: 5, rating: 4.9, trend: "up" as const },
    ],
    bestValue: "M+S Hydraulic",
  },
  {
    product: "Гідронасос НШ-10",
    category: "Gear Pumps",
    competitors: [
      { name: "Гідросила", price: 2280, lead: "3-5 days", moq: 5, rating: 4.5, trend: "stable" as const },
      { name: "Vivoil", price: 2850, lead: "21-28 days", moq: 10, rating: 4.6, trend: "up" as const },
      { name: "Marzocchi", price: 3100, lead: "28-35 days", moq: 5, rating: 4.8, trend: "stable" as const },
      { name: "Casappa", price: 2950, lead: "18-25 days", moq: 8, rating: 4.7, trend: "down" as const },
    ],
    bestValue: "Гідросила",
  },
  {
    product: "Гідроциліндр FC 169-4-6130",
    category: "Hydraulic Cylinders",
    competitors: [
      { name: "Hyva", price: 3400, lead: "14-21 days", moq: 3, rating: 4.8, trend: "up" as const },
      { name: "Binotto", price: 3200, lead: "18-25 days", moq: 5, rating: 4.5, trend: "stable" as const },
      { name: "Penta", price: 2900, lead: "10-14 days", moq: 5, rating: 4.3, trend: "down" as const },
      { name: "Parker", price: 3800, lead: "21-28 days", moq: 2, rating: 4.9, trend: "up" as const },
    ],
    bestValue: "Penta",
  },
  {
    product: 'РВТ DN10 160 Bar 4m',
    category: "Hoses & Fittings",
    competitors: [
      { name: "Parker Hannifin", price: 47, lead: "7-10 days", moq: 50, rating: 4.9, trend: "stable" as const },
      { name: "Gates", price: 42, lead: "10-14 days", moq: 100, rating: 4.6, trend: "down" as const },
      { name: "Manuli", price: 44, lead: "14-21 days", moq: 50, rating: 4.5, trend: "stable" as const },
      { name: "Semperit", price: 39, lead: "7-14 days", moq: 100, rating: 4.4, trend: "up" as const },
    ],
    bestValue: "Semperit",
  },
];

/* ─── Market News ─── */
const marketNews = [
  {
    id: 1,
    title: "EU Steel Tariffs to Increase by 8% in Q2 2026",
    source: "Metal Bulletin",
    date: "Feb 19, 2026",
    impact: "high" as const,
    category: "Regulatory",
    summary: "European Commission announces new anti-dumping duties on steel imports, expected to affect hydraulic cylinder raw material costs by 5-8%.",
    aiAnalysis: "Recommend accelerating Q2 cylinder orders before April 1 tariff effective date. Estimated savings: ₴180,000 on current pipeline.",
  },
  {
    id: 2,
    title: "Rubber Prices Hit 18-Month High on Supply Constraints",
    source: "Reuters Commodities",
    date: "Feb 18, 2026",
    impact: "medium" as const,
    category: "Commodity",
    summary: "Natural rubber futures rise 12% amid Southeast Asian supply disruptions. Synthetic rubber derivatives also affected.",
    aiAnalysis: "Hose and seal costs may increase 6-9% in 30 days. Consider pre-ordering 90-day rubber-dependent inventory now.",
  },
  {
    id: 3,
    title: "M+S Hydraulic Announces Factory Expansion in Kazanlak",
    source: "Hydraulics & Pneumatics",
    date: "Feb 17, 2026",
    impact: "positive" as const,
    category: "Supplier",
    summary: "Key supplier M+S Hydraulic investing €12M in new production line, expected to increase capacity by 35% by Q3 2026.",
    aiAnalysis: "Positive signal for lead time improvements. Recommend negotiating volume discounts as their capacity increases.",
  },
  {
    id: 4,
    title: "Ukraine-EU Logistics Corridor Upgrade: New Customs Fast-Track",
    source: "Transport & Logistics UA",
    date: "Feb 16, 2026",
    impact: "positive" as const,
    category: "Logistics",
    summary: "New bilateral customs agreement reduces border crossing times by up to 40% for verified commercial shippers.",
    aiAnalysis: "European supplier shipments could see 2-3 day lead time reduction. Update delivery forecasting models accordingly.",
  },
  {
    id: 5,
    title: "Chinese Hydraulic Pump Dumping Investigation Launched",
    source: "WTO Trade Monitor",
    date: "Feb 15, 2026",
    impact: "medium" as const,
    category: "Regulatory",
    summary: "WTO initiates formal investigation into below-cost hydraulic pump exports from China. Potential duties of 15-25%.",
    aiAnalysis: "If duties imposed, alternative Chinese suppliers become less competitive. Strengthen relationships with European/Ukrainian suppliers.",
  },
  {
    id: 6,
    title: "Copper Futures Surge on Green Energy Demand",
    source: "Bloomberg Commodities",
    date: "Feb 14, 2026",
    impact: "high" as const,
    category: "Commodity",
    summary: "Copper prices reach $9,800/tonne driven by EV and renewable energy demand, impacting electrical components in hydraulic systems.",
    aiAnalysis: "Solenoid valve and electronic controller costs expected to rise 4-6%. Consider bulk procurement of electronic components.",
  },
];

/* ─── Price Alerts ─── */
const priceAlerts = [
  { product: "Steel Plate (S355)", change: +7.2, current: "€820/tonne", threshold: "€800/tonne", triggered: "2 hr ago", severity: "high" as const },
  { product: "Hydraulic Oil ISO VG46", change: +4.5, current: "₴2,850/barrel", threshold: "₴2,700/barrel", triggered: "6 hr ago", severity: "medium" as const },
  { product: "Bronze Bushing CuSn8", change: -3.1, current: "€45/kg", threshold: "€48/kg", triggered: "1 day ago", severity: "positive" as const },
  { product: "NBR O-Ring Kit (50pc)", change: +11.3, current: "₴1,220/kit", threshold: "₴1,100/kit", triggered: "3 hr ago", severity: "high" as const },
  { product: "Chrome Rod Ø40mm", change: +2.8, current: "€32/m", threshold: "€30/m", triggered: "12 hr ago", severity: "medium" as const },
];

/* ─── Demand Forecast ─── */
const demandForecast = [
  { month: "Mar", actual: null, forecast: 2850, lower: 2600, upper: 3100 },
  { month: "Apr", actual: null, forecast: 3200, lower: 2900, upper: 3500 },
  { month: "May", actual: null, forecast: 3600, lower: 3200, upper: 4000 },
  { month: "Jun", actual: null, forecast: 3100, lower: 2700, upper: 3500 },
  { month: "Jul", actual: null, forecast: 2900, lower: 2500, upper: 3300 },
  { month: "Aug", actual: null, forecast: 3400, lower: 3000, upper: 3800 },
];

const demandHistorical = [
  { month: "Sep", actual: 2400, forecast: 2350 },
  { month: "Oct", actual: 2800, forecast: 2700 },
  { month: "Nov", actual: 3100, forecast: 3050 },
  { month: "Dec", actual: 2200, forecast: 2400 },
  { month: "Jan", actual: 2900, forecast: 2850 },
  { month: "Feb", actual: 3050, forecast: 3000 },
];

/* ─── Regional Demand Radar ─── */
const regionalDemand = [
  { region: "Kyiv Oblast", demand: 95, growth: 12 },
  { region: "Dnipro", demand: 78, growth: 8 },
  { region: "Lviv", demand: 65, growth: 15 },
  { region: "Odesa", demand: 55, growth: 6 },
  { region: "Kharkiv", demand: 45, growth: -3 },
  { region: "Zaporizhzhia", demand: 60, growth: 10 },
];

export default function MarketPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "competitors" | "news" | "forecasts">("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  const tabs = [
    { id: "overview" as const, label: "Price Overview", icon: BarChart3 },
    { id: "competitors" as const, label: "Competitor Analysis", icon: Target },
    { id: "news" as const, label: "Market News", icon: Newspaper },
    { id: "forecasts" as const, label: "Demand Forecasts", icon: TrendingUp },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500 text-white">
              <Globe className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Markets Tracked</p>
              <p className="text-2xl font-bold text-gray-900">24</p>
              <p className="text-xs text-gray-400">across 8 countries</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500 text-white">
              <Bell className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Active Alerts</p>
              <p className="text-2xl font-bold text-gray-900">{priceAlerts.length}</p>
              <p className="text-xs text-red-500 font-medium">2 critical</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-white">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Avg. Category Δ</p>
              <p className="text-2xl font-bold text-gray-900">+3.2%</p>
              <p className="text-xs text-red-500">↑ vs last month</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8650a] text-white">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">AI Forecast Accuracy</p>
              <p className="text-2xl font-bold text-gray-900">94.7%</p>
              <p className="text-xs text-emerald-500">+1.2% improvement</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Insight */}
      <AIInsightBox title="AI Market Intelligence Brief">
        <p>
          <strong>Key signals detected:</strong> Steel prices trending up +7.2% (EU tariffs), rubber at 18-month high (+12%).
          Recommend <strong>front-loading Q2 purchases</strong> for cylinders and hoses to lock in current pricing.
          Bronze bushings show favorable decline — optimal buy window is <strong>next 7-10 days</strong>.
          AI models project overall hydraulic component inflation of <strong>4.1% over next 90 days</strong> (confidence: 91.3%).
        </p>
      </AIInsightBox>

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 border-b pb-px">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "border-[#e8650a] text-[#e8650a]"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
        <div className="ml-auto">
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={refreshing}>
            <RefreshCw className={`mr-2 h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
            {refreshing ? "Refreshing…" : "Refresh Data"}
          </Button>
        </div>
      </div>

      {/* ─── TAB: Price Overview ─── */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Price Trends */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Hydraulic Component Price Trends (₴/unit)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={priceHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" fontSize={11} tickLine={false} />
                    <YAxis fontSize={11} tickLine={false} />
                    <Tooltip />
                    <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                    <Line type="monotone" dataKey="hydraulicMotors" name="Hydraulic Motors" stroke="#e8650a" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="pumps" name="Gear Pumps" stroke="#1a1a2e" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="cylinders" name="Cylinders" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Raw Material Commodity Index (Base: Aug = 100)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={commodityIndex}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" fontSize={11} tickLine={false} />
                    <YAxis fontSize={11} tickLine={false} domain={[95, 120]} />
                    <Tooltip />
                    <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                    <Area type="monotone" dataKey="steel" name="Steel" stroke="#ef4444" fill="#ef4444" fillOpacity={0.1} strokeWidth={2} />
                    <Area type="monotone" dataKey="rubber" name="Rubber" stroke="#f59e42" fill="#f59e42" fillOpacity={0.1} strokeWidth={2} />
                    <Area type="monotone" dataKey="copper" name="Copper" stroke="#e8650a" fill="#e8650a" fillOpacity={0.1} strokeWidth={2} />
                    <Area type="monotone" dataKey="aluminum" name="Aluminum" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.1} strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Price Alerts */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold">Price Alerts & Thresholds</CardTitle>
                <Badge variant="outline" className="text-xs">{priceAlerts.length} active</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {priceAlerts.map((alert, idx) => (
                  <div key={idx} className={`flex items-center justify-between gap-4 rounded-lg border p-3 ${
                    alert.severity === "high" ? "border-red-200 bg-red-50/50" :
                    alert.severity === "positive" ? "border-emerald-200 bg-emerald-50/50" :
                    "border-amber-200 bg-amber-50/50"
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                        alert.severity === "high" ? "bg-red-100" :
                        alert.severity === "positive" ? "bg-emerald-100" :
                        "bg-amber-100"
                      }`}>
                        {alert.change > 0 ? (
                          <TrendingUp className={`h-4 w-4 ${alert.severity === "high" ? "text-red-600" : "text-amber-600"}`} />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-emerald-600" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{alert.product}</p>
                        <p className="text-xs text-gray-500">Threshold: {alert.threshold} · Triggered {alert.triggered}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{alert.current}</p>
                      <p className={`text-xs font-medium ${alert.change > 0 ? "text-red-600" : "text-emerald-600"}`}>
                        {alert.change > 0 ? "+" : ""}{alert.change}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ─── TAB: Competitor Analysis ─── */}
      {activeTab === "competitors" && (
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input placeholder="Search products or suppliers..." className="pl-9 text-sm" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
            <select
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="Hydraulic Motors">Hydraulic Motors</option>
              <option value="Gear Pumps">Gear Pumps</option>
              <option value="Hydraulic Cylinders">Hydraulic Cylinders</option>
              <option value="Hoses & Fittings">Hoses & Fittings</option>
            </select>
          </div>

          {competitorPricing
            .filter((cp) => selectedCategory === "all" || cp.category === selectedCategory)
            .filter((cp) => !searchQuery || cp.product.toLowerCase().includes(searchQuery.toLowerCase()) || cp.competitors.some((c) => c.name.toLowerCase().includes(searchQuery.toLowerCase())))
            .map((cp) => (
              <Card key={cp.product} className="border-0 shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base font-semibold">{cp.product}</CardTitle>
                      <p className="text-xs text-gray-500">{cp.category}</p>
                    </div>
                    <Badge className="bg-emerald-100 text-emerald-700 text-xs">
                      <Star className="mr-1 h-3 w-3" /> Best Value: {cp.bestValue}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b text-left text-xs text-gray-500">
                          <th className="pb-2 pr-4 font-medium">Supplier</th>
                          <th className="pb-2 pr-4 font-medium">Unit Price</th>
                          <th className="pb-2 pr-4 font-medium">Trend</th>
                          <th className="pb-2 pr-4 font-medium">Lead Time</th>
                          <th className="pb-2 pr-4 font-medium">MOQ</th>
                          <th className="pb-2 pr-4 font-medium">Rating</th>
                          <th className="pb-2 font-medium">Score</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cp.competitors.map((c) => {
                          const isBest = c.name === cp.bestValue;
                          const score = (5 - (c.price / Math.max(...cp.competitors.map((x) => x.price))) * 4).toFixed(1);
                          return (
                            <tr key={c.name} className={`border-b last:border-0 ${isBest ? "bg-emerald-50/50" : ""}`}>
                              <td className="py-3 pr-4">
                                <div className="flex items-center gap-2">
                                  {isBest && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                                  <span className={`font-medium ${isBest ? "text-emerald-700" : "text-gray-900"}`}>{c.name}</span>
                                </div>
                              </td>
                              <td className="py-3 pr-4 font-semibold text-gray-900">
                                {c.price >= 100 ? `₴${c.price.toLocaleString('en-US')}` : `₴${c.price}`}
                              </td>
                              <td className="py-3 pr-4">
                                {c.trend === "up" && <Badge className="bg-red-100 text-red-600 text-[10px]"><ArrowUpRight className="mr-0.5 h-3 w-3" />Rising</Badge>}
                                {c.trend === "down" && <Badge className="bg-emerald-100 text-emerald-600 text-[10px]"><ArrowDownRight className="mr-0.5 h-3 w-3" />Falling</Badge>}
                                {c.trend === "stable" && <Badge className="bg-gray-100 text-gray-600 text-[10px]"><Minus className="mr-0.5 h-3 w-3" />Stable</Badge>}
                              </td>
                              <td className="py-3 pr-4 text-gray-600">{c.lead}</td>
                              <td className="py-3 pr-4 text-gray-600">{c.moq} units</td>
                              <td className="py-3 pr-4">
                                <div className="flex items-center gap-1">
                                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                  <span className="text-gray-700">{c.rating}</span>
                                </div>
                              </td>
                              <td className="py-3">
                                <div className="flex items-center gap-2">
                                  <div className="h-2 w-16 rounded-full bg-gray-100">
                                    <div
                                      className={`h-2 rounded-full ${Number(score) >= 3 ? "bg-emerald-500" : Number(score) >= 2 ? "bg-amber-500" : "bg-red-500"}`}
                                      style={{ width: `${(Number(score) / 5) * 100}%` }}
                                    />
                                  </div>
                                  <span className="text-xs font-medium text-gray-700">{score}</span>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      )}

      {/* ─── TAB: Market News ─── */}
      {activeTab === "news" && (
        <div className="space-y-4">
          {marketNews.map((news) => (
            <Card key={news.id} className="border-0 shadow-sm">
              <CardContent className="p-5">
                <div className="flex gap-4">
                  <div className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    news.impact === "high" ? "bg-red-100" :
                    news.impact === "positive" ? "bg-emerald-100" :
                    "bg-amber-100"
                  }`}>
                    {news.category === "Regulatory" && <ShieldCheck className={`h-5 w-5 ${news.impact === "high" ? "text-red-600" : "text-amber-600"}`} />}
                    {news.category === "Commodity" && <Activity className={`h-5 w-5 ${news.impact === "high" ? "text-red-600" : "text-amber-600"}`} />}
                    {news.category === "Supplier" && <Factory className="h-5 w-5 text-emerald-600" />}
                    {news.category === "Logistics" && <Truck className="h-5 w-5 text-emerald-600" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">{news.title}</h3>
                        <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                          <span>{news.source}</span>
                          <span>·</span>
                          <span>{news.date}</span>
                          <Badge className={`text-[10px] ${
                            news.impact === "high" ? "bg-red-100 text-red-700" :
                            news.impact === "positive" ? "bg-emerald-100 text-emerald-700" :
                            "bg-amber-100 text-amber-700"
                          }`}>
                            {news.impact === "high" ? "High Impact" : news.impact === "positive" ? "Positive" : "Medium Impact"}
                          </Badge>
                          <Badge variant="outline" className="text-[10px]">{news.category}</Badge>
                        </div>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-gray-600">{news.summary}</p>
                    <div className="mt-3 rounded-lg border border-orange-200 bg-orange-50/60 p-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#1a1a2e]">
                        <Zap className="h-3.5 w-3.5 text-[#e8650a]" />
                        AI Analysis & Recommendation
                      </div>
                      <p className="mt-1 text-xs text-gray-700">{news.aiAnalysis}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* ─── TAB: Demand Forecasts ─── */}
      {activeTab === "forecasts" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Demand Forecast Chart */}
            <Card className="border-0 shadow-sm lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-base font-semibold">AI Demand Forecast — Order Volume (units/month)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={320}>
                  <ComposedChart data={[...demandHistorical, ...demandForecast]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" fontSize={11} tickLine={false} />
                    <YAxis fontSize={11} tickLine={false} />
                    <Tooltip />
                    <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                    <Area type="monotone" dataKey="upper" name="Upper Bound" stroke="none" fill="#e8650a" fillOpacity={0.08} />
                    <Area type="monotone" dataKey="lower" name="Lower Bound" stroke="none" fill="#e8650a" fillOpacity={0.08} />
                    <Line type="monotone" dataKey="forecast" name="AI Forecast" stroke="#e8650a" strokeWidth={2} strokeDasharray="6 3" dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="actual" name="Actual" stroke="#1a1a2e" strokeWidth={2} dot={{ r: 4 }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Regional Demand */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Regional Demand Heatmap</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {regionalDemand.map((region) => (
                    <div key={region.region} className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 min-w-[120px]">
                        <MapPin className="h-3.5 w-3.5 text-gray-400" />
                        <span className="text-sm text-gray-700">{region.region}</span>
                      </div>
                      <div className="flex-1">
                        <div className="h-3 w-full rounded-full bg-gray-100">
                          <div
                            className="h-3 rounded-full bg-gradient-to-r from-[#e8650a] to-[#f59e42]"
                            style={{ width: `${region.demand}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-1 min-w-[60px] justify-end">
                        {region.growth > 0 ? (
                          <ArrowUpRight className="h-3 w-3 text-emerald-500" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3 text-red-500" />
                        )}
                        <span className={`text-xs font-medium ${region.growth > 0 ? "text-emerald-600" : "text-red-600"}`}>
                          {region.growth > 0 ? "+" : ""}{region.growth}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Seasonal Patterns */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Seasonal Demand Patterns</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { season: "Spring (Mar-May)", icon: Flame, color: "text-emerald-500", bg: "bg-emerald-50", label: "Peak Season", desc: "Agricultural machinery demand surge. Order +40% above baseline.", intensity: 95 },
                    { season: "Summer (Jun-Aug)", icon: Flame, color: "text-amber-500", bg: "bg-amber-50", label: "High", desc: "Construction and municipal projects. Stable high demand.", intensity: 75 },
                    { season: "Autumn (Sep-Nov)", icon: TrendingDown, color: "text-orange-500", bg: "bg-orange-50", label: "Moderate", desc: "Declining seasonal. Focus on inventory optimization.", intensity: 55 },
                    { season: "Winter (Dec-Feb)", icon: Snowflake, color: "text-blue-500", bg: "bg-blue-50", label: "Low Season", desc: "Maintenance & repair orders. Strategic stockpiling period.", intensity: 35 },
                  ].map((s) => (
                    <div key={s.season} className={`rounded-lg ${s.bg} p-3`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <s.icon className={`h-4 w-4 ${s.color}`} />
                          <span className="text-sm font-medium text-gray-900">{s.season}</span>
                          <Badge className="text-[10px] bg-white/80 text-gray-600">{s.label}</Badge>
                        </div>
                        <span className="text-xs font-semibold text-gray-500">{s.intensity}%</span>
                      </div>
                      <p className="mt-1 text-xs text-gray-600 ml-6">{s.desc}</p>
                      <div className="mt-2 ml-6 h-1.5 w-full rounded-full bg-white/50">
                        <div className={`h-1.5 rounded-full bg-gradient-to-r from-[#e8650a] to-[#f59e42]`} style={{ width: `${s.intensity}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
