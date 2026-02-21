"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AIInsightBox } from "@/components/ai-insight-box";
import { costInsights, costBreakdownData, categorySpending, monthlyTrendData } from "@/lib/mock-data";
import {
  TrendingDown,
  DollarSign,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";

const COLORS = ["#1a1a2e", "#e8650a", "#f59e42", "#10b981", "#6366f1", "#94a3b8"];

const savingsBreakdown = [
  { name: "Volume Discount", value: 3200, fill: "#e8650a" },
  { name: "Inventory Opt.", value: 2940, fill: "#1a1a2e" },
  { name: "Supplier Switch", value: 1800, fill: "#10b981" },
  { name: "Process Opt.", value: 1800, fill: "#f59e42" },
  { name: "Payment Terms", value: 1450, fill: "#6366f1" },
];

export default function InsightsPage() {
  const totalSavings = costInsights.reduce(
    (sum, i) => sum + i.potentialSaving,
    0
  );

  const priorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700";
      case "Medium":
        return "bg-amber-100 text-amber-700";
      case "Low":
        return "bg-orange-100 text-orange-700";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-white">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Potential Savings</p>
              <p className="text-2xl font-bold text-gray-900">
                ${totalSavings.toLocaleString('en-US')}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1a1a2e] text-white">
              <Lightbulb className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Active Recommendations</p>
              <p className="text-2xl font-bold text-gray-900">
                {costInsights.length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8650a] text-white">
              <TrendingDown className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">High Priority Actions</p>
              <p className="text-2xl font-bold text-gray-900">
                {costInsights.filter((i) => i.priority === "High").length}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Summary */}
      <AIInsightBox title="AI Cost Optimization Summary">
        <p>
          Analysis of HYDROMARKET procurement data reveals{" "}
          <strong>${totalSavings.toLocaleString('en-US')} in potential annual savings</strong>{" "}
          across {costInsights.length} optimization opportunities. The highest
          impact actions are consolidating hydraulic motor orders with M+S Hydraulic and
          reducing excess safety stock for oil tanks. Implementing just the top
          2 recommendations could save over <strong>$6,100 annually</strong>.
        </p>
      </AIInsightBox>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Savings Breakdown Donut */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Savings by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={savingsBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                  label={({ name, value }) => `$${(value / 1000).toFixed(1)}k`}
                  labelLine={false}
                  fontSize={10}
                >
                  {savingsBreakdown.map((entry, idx) => (
                    <Cell key={idx} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`$${Number(value).toLocaleString('en-US')}`, ""]} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 10 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Cost Breakdown Stacked */}
        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Monthly Cost Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={costBreakdownData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" fontSize={11} tickLine={false} />
                <YAxis fontSize={11} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip formatter={(value) => [`$${Number(value).toLocaleString('en-US')}`, ""]} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="materials" name="Materials" stackId="a" fill="#1a1a2e" />
                <Bar dataKey="shipping" name="Shipping" stackId="a" fill="#e8650a" />
                <Bar dataKey="labor" name="Labor" stackId="a" fill="#f59e42" />
                <Bar dataKey="overhead" name="Overhead" stackId="a" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Spending Forecast */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold">Spending Trend & AI Forecast</CardTitle>
            <Badge className="bg-purple-100 text-purple-700 text-xs">AI Forecast</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={monthlyTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" fontSize={11} tickLine={false} />
              <YAxis fontSize={11} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip formatter={(value) => value ? [`$${Number(value).toLocaleString('en-US')}`, ""] : ["—", ""]} />
              <Area type="monotone" dataKey="forecast" stroke="#e8650a" fill="#e8650a" fillOpacity={0.1} strokeDasharray="5 5" strokeWidth={2} name="AI Forecast" />
              <Area type="monotone" dataKey="actual" stroke="#1a1a2e" fill="#1a1a2e" fillOpacity={0.15} strokeWidth={2} name="Actual" />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Insight Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {costInsights.map((insight) => (
          <Card key={insight.id} className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base font-semibold">
                    {insight.title}
                  </CardTitle>
                  <Badge variant="outline" className="mt-1.5 text-xs">
                    {insight.category}
                  </Badge>
                </div>
                <Badge className={priorityColor(insight.priority)}>
                  {insight.priority}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm leading-relaxed text-gray-600">
                {insight.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-emerald-600">
                  <DollarSign className="h-4 w-4" />
                  <span className="text-sm font-semibold">
                    ${insight.potentialSaving.toLocaleString('en-US')} potential savings
                  </span>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="gap-1 text-[#e8650a]"
                >
                  Take Action
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
