"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AIInsightBox } from "@/components/ai-insight-box";
import {
  Zap,
  BrainCircuit,
  Activity,
  TrendingUp,
  Bell,
  CheckCircle2,
  Clock,
  ArrowRight,
  CircleDot,
  ShieldCheck,
  BarChart3,
  Truck,
  AlertTriangle,
  RefreshCw,
  Workflow,
  Bot,
  Gauge,
  Eye,
  Package,
  DollarSign,
  Timer,
  Boxes,
  ArrowUpRight,
  ArrowDownRight,
  Radio,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  LineChart,
  Line,
} from "recharts";
import { aiAccuracyTrend, automationThroughput } from "@/lib/mock-data";

// ---- Live automation data ----
interface AutomationRule {
  id: string;
  name: string;
  description: string;
  trigger: string;
  action: string;
  status: "active" | "paused" | "learning";
  lastTriggered: string;
  executionCount: number;
  successRate: number;
}

interface PipelineStage {
  id: string;
  name: string;
  status: "completed" | "in_progress" | "pending" | "failed";
  duration?: string;
  details: string;
}

interface PredictionCard {
  id: string;
  product: string;
  currentStock: number;
  predictedDemand: number;
  confidence: number;
  recommendedAction: string;
  urgency: "high" | "medium" | "low";
  estimatedSaving: number;
  daysUntilStockout: number;
}

interface LiveAlert {
  id: string;
  type: "price_drop" | "stock_critical" | "delivery_delay" | "quality_alert" | "savings_found";
  message: string;
  timestamp: string;
  resolved: boolean;
}

const automationRules: AutomationRule[] = [
  {
    id: "AR-001",
    name: "Smart Auto-Reorder",
    description: "AI monitors stock levels in real-time and automatically generates purchase orders when inventory falls below dynamic safety thresholds calculated using ML demand forecasting.",
    trigger: "Stock < AI-calculated safety level",
    action: "Auto-generate PO → Route for approval → Send to best-price supplier",
    status: "active",
    lastTriggered: "2 min ago",
    executionCount: 847,
    successRate: 99.2,
  },
  {
    id: "AR-002",
    name: "Dynamic Supplier Scoring",
    description: "Continuously evaluates supplier performance across 12 KPIs using weighted scoring algorithm. Auto-adjusts supplier rankings and recommendations in real-time.",
    trigger: "Every delivery received / Every 6 hours",
    action: "Recalculate scores → Update rankings → Alert on significant changes",
    status: "active",
    lastTriggered: "14 min ago",
    executionCount: 2341,
    successRate: 100,
  },
  {
    id: "AR-003",
    name: "Price Anomaly Detection",
    description: "ML model trained on 3 years of pricing data detects unusual price fluctuations from suppliers. Flags potential overcharges and identifies bulk discount opportunities.",
    trigger: "New quote received / Market price update",
    action: "Compare against baseline → Flag anomalies → Suggest counter-offers",
    status: "active",
    lastTriggered: "1 hr ago",
    executionCount: 1256,
    successRate: 97.8,
  },
  {
    id: "AR-004",
    name: "Predictive Demand Engine",
    description: "LSTM neural network analyzes seasonal patterns, market trends, and historical order data to forecast demand 90 days ahead for all hydraulic equipment categories.",
    trigger: "Daily at 00:00 UTC / Manual refresh",
    action: "Generate forecasts → Update safety stocks → Pre-negotiate with suppliers",
    status: "learning",
    lastTriggered: "6 hr ago",
    executionCount: 523,
    successRate: 94.1,
  },
  {
    id: "AR-005",
    name: "Auto-RFQ Distribution",
    description: "When a procurement need is identified, automatically generates and distributes RFQs to qualified suppliers, collects responses, and ranks quotes using multi-criteria analysis.",
    trigger: "New procurement request / Auto-reorder trigger",
    action: "Generate RFQ → Send to top 3 suppliers → Collect & rank responses",
    status: "active",
    lastTriggered: "45 min ago",
    executionCount: 389,
    successRate: 98.5,
  },
  {
    id: "AR-006",
    name: "Delivery Risk Monitor",
    description: "Tracks all in-transit shipments using supplier integration APIs. Predicts delivery delays 48-72 hours in advance using logistics ML model and automatically triggers contingency plans.",
    trigger: "Real-time shipment tracking updates",
    action: "Predict delays → Alert stakeholders → Source alternatives if needed",
    status: "active",
    lastTriggered: "8 min ago",
    executionCount: 1089,
    successRate: 96.3,
  },
];

const currentPipeline: PipelineStage[] = [
  { id: "PS-1", name: "Demand Detection", status: "completed", duration: "0.3s", details: "AI detected low stock: Гідромотор MP 25 см3 (8 units remaining)" },
  { id: "PS-2", name: "Demand Forecast", status: "completed", duration: "1.2s", details: "LSTM model predicts 45 units needed in next 30 days (confidence: 94%)" },
  { id: "PS-3", name: "Supplier Selection", status: "completed", duration: "0.8s", details: "M+S Hydraulic selected — best score 4.8/5, price $185/unit" },
  { id: "PS-4", name: "RFQ Generation", status: "completed", duration: "2.1s", details: "AI-generated RFQ sent to M+S Hydraulic and Bosch Rexroth" },
  { id: "PS-5", name: "Quote Analysis", status: "in_progress", duration: "waiting...", details: "Awaiting responses — auto-deadline set for 48 hours" },
  { id: "PS-6", name: "PO Generation", status: "pending", details: "Will auto-generate PO from best quote" },
  { id: "PS-7", name: "Approval Routing", status: "pending", details: "Route to Procurement Manager for approval" },
  { id: "PS-8", name: "Order & Track", status: "pending", details: "Send PO and activate delivery tracking" },
];

const predictions: PredictionCard[] = [
  {
    id: "PR-001",
    product: "Гідромотор MP (OMR) 25 см3",
    currentStock: 8,
    predictedDemand: 45,
    confidence: 94,
    recommendedAction: "Order 50 units from M+S Hydraulic immediately",
    urgency: "high",
    estimatedSaving: 925,
    daysUntilStockout: 5,
  },
  {
    id: "PR-002",
    product: "Гідронасос НШ-10",
    currentStock: 5,
    predictedDemand: 32,
    confidence: 91,
    recommendedAction: "Order 40 units — Hydrosyla has 8% discount this month",
    urgency: "high",
    estimatedSaving: 464,
    daysUntilStockout: 4,
  },
  {
    id: "PR-003",
    product: "КОМ під насос МАЗ",
    currentStock: 3,
    predictedDemand: 15,
    confidence: 88,
    recommendedAction: "Order 20 units from Profmash — lead time 6 days",
    urgency: "high",
    estimatedSaving: 580,
    daysUntilStockout: 6,
  },
  {
    id: "PR-004",
    product: "РВТ DN10 160 Bar 4m",
    currentStock: 30,
    predictedDemand: 120,
    confidence: 86,
    recommendedAction: "Schedule order for next week — bulk rate available at 150+ units",
    urgency: "medium",
    estimatedSaving: 840,
    daysUntilStockout: 12,
  },
  {
    id: "PR-005",
    product: "Ущільнювальний комплект",
    currentStock: 18,
    predictedDemand: 65,
    confidence: 82,
    recommendedAction: "Order 80 sets — combine with next Profmash shipment for free delivery",
    urgency: "medium",
    estimatedSaving: 96,
    daysUntilStockout: 14,
  },
  {
    id: "PR-006",
    product: "Гідроакумулятор 0.75L",
    currentStock: 6,
    predictedDemand: 18,
    confidence: 79,
    recommendedAction: "Order 25 units — 3 suppliers competing, negotiate for best price",
    urgency: "low",
    estimatedSaving: 315,
    daysUntilStockout: 18,
  },
];

const liveAlerts: LiveAlert[] = [
  { id: "LA-001", type: "price_drop", message: "M+S Hydraulic dropped hydraulic motor prices by 7% — potential savings of $1,295 on pending orders", timestamp: "3 min ago", resolved: false },
  { id: "LA-002", type: "stock_critical", message: "КОМ під насос МАЗ reached critical level (3 units). Auto-reorder triggered → PO draft generated", timestamp: "12 min ago", resolved: false },
  { id: "LA-003", type: "delivery_delay", message: "Parker Hannifin shipment PO-2026-0148 predicted to arrive 2 days late. Alternative sourcing initiated", timestamp: "28 min ago", resolved: false },
  { id: "LA-004", type: "savings_found", message: "Bulk discount opportunity: combining hose orders saves $840. Auto-RFQ sent to 3 suppliers", timestamp: "1 hr ago", resolved: true },
  { id: "LA-005", type: "quality_alert", message: "Supplier quality score dropped: EcoSeal Ltd fell from 4.2 to 3.6. Flagged for review", timestamp: "2 hr ago", resolved: true },
];

export default function AutomationPage() {
  // Simulate live counters
  const [processedToday, setProcessedToday] = useState(127);
  const [savings, setSavings] = useState(12480);
  const [aiAccuracy, setAiAccuracy] = useState(96.7);
  const [activeWorkflows, setActiveWorkflows] = useState(23);
  const [pulseIndex, setPulseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProcessedToday((p) => p + Math.floor(Math.random() * 3));
      setSavings((s) => s + Math.floor(Math.random() * 50));
      setAiAccuracy((a) => {
        const delta = (Math.random() - 0.5) * 0.2;
        return Math.min(99.9, Math.max(94, +(a + delta).toFixed(1)));
      });
      setActiveWorkflows((w) => {
        const delta = Math.random() > 0.7 ? 1 : Math.random() > 0.5 ? -1 : 0;
        return Math.max(18, Math.min(30, w + delta));
      });
      setPulseIndex((p) => (p + 1) % 8);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const alertIcon = (type: string) => {
    switch (type) {
      case "price_drop": return <DollarSign className="h-4 w-4 text-emerald-500" />;
      case "stock_critical": return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case "delivery_delay": return <Truck className="h-4 w-4 text-amber-500" />;
      case "savings_found": return <TrendingUp className="h-4 w-4 text-blue-500" />;
      case "quality_alert": return <ShieldCheck className="h-4 w-4 text-purple-500" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Live Stats Banner */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-0 bg-gradient-to-br from-[#1a1a2e] to-[#2d2d4e] text-white shadow-lg">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <Zap className="h-6 w-6 text-[#e8650a]" />
            </div>
            <div>
              <p className="text-sm text-gray-300">Processed Today</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold">{processedToday}</p>
                <span className="flex items-center text-xs text-emerald-400">
                  <ArrowUpRight className="h-3 w-3" /> live
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-[#e8650a] to-[#f59e42] text-white shadow-lg">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-orange-100">AI Savings (MTD)</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold">${savings.toLocaleString('en-US')}</p>
                <span className="flex items-center text-xs text-orange-100">
                  <ArrowUpRight className="h-3 w-3" /> +12%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-emerald-600 to-emerald-500 text-white shadow-lg">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
              <BrainCircuit className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-emerald-100">AI Accuracy</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold">{aiAccuracy}%</p>
                <span className="flex items-center text-xs text-emerald-100">
                  <Activity className="h-3 w-3" /> realtime
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-violet-600 to-purple-500 text-white shadow-lg">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
              <Workflow className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-purple-100">Active Workflows</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold">{activeWorkflows}</p>
                <span className="flex items-center text-xs text-purple-200">
                  <Radio className="h-3 w-3" /> running
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Live Pipeline Visualization */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <Activity className="h-5 w-5 text-[#e8650a]" />
              Live Automation Pipeline
              <Badge className="ml-2 animate-pulse bg-emerald-100 text-emerald-700">RUNNING</Badge>
            </CardTitle>
            <Button size="sm" variant="outline" className="gap-1.5 text-xs">
              <Eye className="h-3.5 w-3.5" />
              View All Pipelines
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative">
            {currentPipeline.map((stage, idx) => (
              <div key={stage.id} className="flex gap-4 pb-6 last:pb-0">
                {/* Timeline */}
                <div className="flex flex-col items-center">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                    stage.status === "completed"
                      ? "border-emerald-500 bg-emerald-50"
                      : stage.status === "in_progress"
                        ? "border-[#e8650a] bg-orange-50"
                        : stage.status === "failed"
                          ? "border-red-500 bg-red-50"
                          : "border-gray-200 bg-gray-50"
                  } ${stage.status === "in_progress" && pulseIndex % 2 === 0 ? "ring-4 ring-orange-100" : ""}`}>
                    {stage.status === "completed" ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    ) : stage.status === "in_progress" ? (
                      <RefreshCw className="h-4 w-4 animate-spin text-[#e8650a]" />
                    ) : (
                      <CircleDot className="h-4 w-4 text-gray-300" />
                    )}
                  </div>
                  {idx < currentPipeline.length - 1 && (
                    <div className={`w-0.5 flex-1 ${
                      stage.status === "completed" ? "bg-emerald-300" : "bg-gray-200"
                    }`} />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-2">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm font-semibold ${
                      stage.status === "pending" ? "text-gray-400" : "text-gray-900"
                    }`}>
                      {stage.name}
                    </p>
                    {stage.duration && (
                      <Badge variant="outline" className="text-[10px] font-mono">
                        <Timer className="mr-1 h-2.5 w-2.5" />
                        {stage.duration}
                      </Badge>
                    )}
                  </div>
                  <p className={`text-xs ${stage.status === "pending" ? "text-gray-300" : "text-gray-500"}`}>
                    {stage.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* AI Model Accuracy Trend */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <BrainCircuit className="h-5 w-5 text-[#e8650a]" />
                AI Model Accuracy Trend
              </CardTitle>
              <Badge className="bg-emerald-100 text-emerald-700 text-xs">Improving</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={aiAccuracyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" fontSize={11} tickLine={false} />
                <YAxis domain={[75, 100]} fontSize={11} tickLine={false} tickFormatter={(v) => `${v}%`} />
                <Tooltip formatter={(value) => [`${value}%`, ""]} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="demand" name="Demand Forecast" stroke="#e8650a" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="price" name="Price Prediction" stroke="#6366f1" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="delivery" name="Delivery ETA" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="quality" name="Quality Score" stroke="#1a1a2e" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Automation Throughput */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <Activity className="h-5 w-5 text-[#e8650a]" />
                Automation Throughput (Today)
              </CardTitle>
              <Badge className="bg-orange-100 text-orange-700 text-xs">Live</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={automationThroughput}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="hour" fontSize={10} tickLine={false} />
                <YAxis fontSize={11} tickLine={false} />
                <Tooltip />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="auto" name="Automated" stackId="1" stroke="#e8650a" fill="#e8650a" fillOpacity={0.3} strokeWidth={2} />
                <Area type="monotone" dataKey="manual" name="Manual" stackId="1" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.3} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* AI Predictions */}
        <div className="space-y-4 lg:col-span-2">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                  <BrainCircuit className="h-5 w-5 text-[#e8650a]" />
                  AI Demand Predictions — 30 Day Forecast
                </CardTitle>
                <Badge className="bg-purple-100 text-purple-700">
                  <Gauge className="mr-1 h-3 w-3" />
                  LSTM Neural Network
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {predictions.map((pred) => (
                  <div
                    key={pred.id}
                    className={`rounded-lg border p-4 ${
                      pred.urgency === "high"
                        ? "border-red-200 bg-red-50/30"
                        : pred.urgency === "medium"
                          ? "border-amber-200 bg-amber-50/30"
                          : "border-gray-100"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-gray-900">{pred.product}</p>
                          <Badge className={
                            pred.urgency === "high"
                              ? "bg-red-100 text-red-700"
                              : pred.urgency === "medium"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-blue-100 text-blue-700"
                          }>
                            {pred.urgency === "high" ? "URGENT" : pred.urgency === "medium" ? "SOON" : "PLANNED"}
                          </Badge>
                        </div>

                        <div className="mt-2 flex items-center gap-6 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Boxes className="h-3 w-3" />
                            Stock: <strong className="text-gray-900">{pred.currentStock}</strong>
                          </span>
                          <span className="flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" />
                            Demand: <strong className="text-gray-900">{pred.predictedDemand}</strong>
                          </span>
                          <span className="flex items-center gap-1">
                            <BrainCircuit className="h-3 w-3" />
                            Confidence: <strong className={pred.confidence >= 90 ? "text-emerald-600" : "text-amber-600"}>{pred.confidence}%</strong>
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Stockout in: <strong className={pred.daysUntilStockout <= 7 ? "text-red-600" : "text-gray-900"}>{pred.daysUntilStockout} days</strong>
                          </span>
                        </div>

                        <p className="mt-1.5 text-xs text-gray-600">{pred.recommendedAction}</p>
                      </div>

                      <div className="ml-4 flex flex-col items-end gap-2">
                        <span className="flex items-center text-xs font-semibold text-emerald-600">
                          <DollarSign className="h-3 w-3" />{pred.estimatedSaving} saved
                        </span>
                        <Button size="sm" className="h-7 bg-[#e8650a] text-xs hover:bg-[#d05a09]">
                          <Zap className="mr-1 h-3 w-3" />
                          Auto-Order
                        </Button>
                      </div>
                    </div>

                    {/* Confidence bar */}
                    <div className="mt-2 flex items-center gap-2">
                      <div className="h-1.5 flex-1 rounded-full bg-gray-100">
                        <div
                          className={`h-1.5 rounded-full transition-all ${
                            pred.confidence >= 90 ? "bg-emerald-500" : pred.confidence >= 80 ? "bg-amber-500" : "bg-red-500"
                          }`}
                          style={{ width: `${pred.confidence}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-mono text-gray-400">{pred.confidence}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live Alerts Feed */}
        <div className="space-y-4">
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <Bell className="h-5 w-5 text-[#e8650a]" />
                Live AI Alerts
                <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {liveAlerts.filter((a) => !a.resolved).length}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {liveAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`rounded-lg border p-3 ${
                    alert.resolved ? "border-gray-100 opacity-60" : "border-gray-200"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {alertIcon(alert.type)}
                    <div className="flex-1">
                      <p className="text-xs leading-relaxed text-gray-700">{alert.message}</p>
                      <div className="mt-1.5 flex items-center justify-between">
                        <span className="text-[10px] text-gray-400">{alert.timestamp}</span>
                        {alert.resolved ? (
                          <Badge className="bg-gray-100 text-[10px] text-gray-500">Resolved</Badge>
                        ) : (
                          <Badge className="bg-orange-100 text-[10px] text-orange-700">Action Required</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Confidence Score */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <BarChart3 className="h-5 w-5 text-[#e8650a]" />
                Model Performance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: "Demand Forecast", accuracy: 94.1, model: "LSTM" },
                { name: "Price Prediction", accuracy: 91.8, model: "XGBoost" },
                { name: "Delivery ETA", accuracy: 96.3, model: "Random Forest" },
                { name: "Quality Scoring", accuracy: 98.5, model: "Gradient Boost" },
                { name: "Anomaly Detection", accuracy: 97.2, model: "Isolation Forest" },
              ].map((m) => (
                <div key={m.name}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-gray-700">{m.name}</span>
                    <span className="font-mono text-gray-400">{m.model} — {m.accuracy}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100">
                    <div
                      className={`h-2 rounded-full ${
                        m.accuracy >= 96 ? "bg-emerald-500" : m.accuracy >= 92 ? "bg-[#e8650a]" : "bg-amber-500"
                      }`}
                      style={{ width: `${m.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Automation Rules */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <Bot className="h-5 w-5 text-[#e8650a]" />
              Automation Rules Engine
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="font-mono text-xs">
                {automationRules.filter((r) => r.status === "active").length} active
              </Badge>
              <Button size="sm" className="bg-[#e8650a] hover:bg-[#d05a09]">
                <Zap className="mr-1.5 h-3.5 w-3.5" />
                New Rule
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {automationRules.map((rule) => (
              <div
                key={rule.id}
                className="rounded-xl border border-gray-100 p-4 transition-all hover:border-orange-200 hover:shadow-md"
              >
                <div className="mb-3 flex items-start justify-between">
                  <h3 className="text-sm font-semibold text-gray-900">{rule.name}</h3>
                  <Badge className={
                    rule.status === "active"
                      ? "bg-emerald-100 text-emerald-700"
                      : rule.status === "learning"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-gray-100 text-gray-500"
                  }>
                    {rule.status === "learning" && <BrainCircuit className="mr-1 h-3 w-3" />}
                    {rule.status}
                  </Badge>
                </div>

                <p className="mb-3 text-xs leading-relaxed text-gray-500">{rule.description}</p>

                <div className="mb-3 space-y-1.5 rounded-lg bg-gray-50 p-2.5 text-[11px]">
                  <div className="flex gap-2">
                    <span className="font-semibold text-gray-400">TRIGGER:</span>
                    <span className="text-gray-600">{rule.trigger}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-semibold text-gray-400">ACTION:</span>
                    <span className="text-gray-600">{rule.action}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-gray-400">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {rule.lastTriggered}
                  </span>
                  <span>{rule.executionCount.toLocaleString('en-US')} runs</span>
                  <span className="font-semibold text-emerald-600">{rule.successRate}%</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Summary */}
      <AIInsightBox title="AI Automation Intelligence Report">
        <p>
          HYDROMARKET automation engine has processed <strong>{processedToday} tasks today</strong> with
          a <strong>{aiAccuracy}% accuracy rate</strong>. The system has identified <strong>$3,220 in immediate savings</strong> through
          smart supplier selection and bulk order optimization. 3 critical stock items have auto-reorder workflows
          active. Predictive models are forecasting increased demand for hydraulic motors (+23%) and PTO systems (+18%)
          over the next 30 days based on seasonal agricultural equipment maintenance patterns.
        </p>
      </AIInsightBox>
    </div>
  );
}
