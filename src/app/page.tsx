"use client";

import { Users, FileText, ShoppingCart, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/stat-card";
import { AIInsightBox } from "@/components/ai-insight-box";
import {
  dashboardStats,
  procurementChartData,
  rfqs,
  purchaseOrders,
  categorySpending,
  supplierRadarData,
  monthlyTrendData,
  costBreakdownData,
} from "@/lib/mock-data";
import {
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Line,
  ComposedChart,
  PieChart,
  Pie,
  Cell,
  Legend,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  AreaChart,
  Area,
  BarChart,
} from "recharts";
import { Badge } from "@/components/ui/badge";

const COLORS = ["#1a1a2e", "#e8650a", "#f59e42", "#10b981", "#6366f1", "#94a3b8"];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Suppliers"
          value={dashboardStats.totalSuppliers}
          icon={Users}
          trend="+2 this month"
          trendUp
          accent="bg-[#1a1a2e]"
        />
        <StatCard
          title="Active RFQs"
          value={dashboardStats.activeRFQs}
          icon={FileText}
          trend="3 awaiting response"
          trendUp
          accent="bg-[#e8650a]"
        />
        <StatCard
          title="Pending Orders"
          value={dashboardStats.pendingOrders}
          icon={ShoppingCart}
          trend="$30,850 total value"
          trendUp
          accent="bg-emerald-500"
        />
        <StatCard
          title="Inventory Alerts"
          value={dashboardStats.inventoryAlerts}
          icon={AlertTriangle}
          trend="3 critical items"
          trendUp={false}
          accent="bg-amber-500"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main Chart */}
        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Procurement Spending & Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={procurementChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" fontSize={12} tickLine={false} />
                <YAxis yAxisId="left" fontSize={12} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <YAxis yAxisId="right" orientation="right" fontSize={12} tickLine={false} />
                <Tooltip formatter={(value, name) => name === "spending" ? [`$${Number(value).toLocaleString('en-US')}`, "Spending"] : [value, "Orders"]} />
                <Bar yAxisId="left" dataKey="spending" fill="#1a1a2e" radius={[4, 4, 0, 0]} barSize={32} />
                <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#e8650a" strokeWidth={2} dot={{ fill: "#e8650a", r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Donut */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Spending by Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={categorySpending}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                  label={({ name, value }) => `${value}%`}
                  labelLine={false}
                  fontSize={11}
                >
                  {categorySpending.map((entry, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, "Share"]} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* AI Forecast vs Actual */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">
                AI Forecast vs Actual Spending
              </CardTitle>
              <Badge className="bg-purple-100 text-purple-700 text-xs">LSTM Model</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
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

        {/* Supplier Radar */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Top Supplier Comparison
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={supplierRadarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="metric" fontSize={11} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                <Radar name="M+S Hydraulic" dataKey="M+S Hydraulic" stroke="#e8650a" fill="#e8650a" fillOpacity={0.2} strokeWidth={2} />
                <Radar name="Bosch Rexroth" dataKey="Bosch Rexroth" stroke="#1a1a2e" fill="#1a1a2e" fillOpacity={0.1} strokeWidth={2} />
                <Radar name="Hydrosyla" dataKey="Hydrosyla" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={2} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Cost Breakdown Stacked */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Cost Breakdown Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={costBreakdownData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" fontSize={12} tickLine={false} />
              <YAxis fontSize={12} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip formatter={(value) => [`$${Number(value).toLocaleString('en-US')}`, ""]} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="materials" name="Materials" stackId="a" fill="#1a1a2e" radius={[0, 0, 0, 0]} />
              <Bar dataKey="shipping" name="Shipping" stackId="a" fill="#e8650a" />
              <Bar dataKey="labor" name="Labor" stackId="a" fill="#f59e42" />
              <Bar dataKey="overhead" name="Overhead" stackId="a" fill="#94a3b8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* AI Insight */}
        <AIInsightBox title="AI Procurement Summary">
          <p>
            Hydraulic equipment spending is <strong>trending stable</strong> at ~$33k/month.
            AI forecast predicts a <strong>15% increase</strong> in Q2 due to seasonal demand
            for agricultural hydraulic systems. Consider consolidating motor orders with M+S
            Hydraulic for volume discounts — potential <strong>$3,200 annual savings</strong>.
          </p>
          <p className="mt-2">
            3 inventory items are critically low. Automated reorder recommendations
            are ready for review. Supplier radar shows Bosch Rexroth leads in quality
            while Hydrosyla offers best price-to-value ratio.
          </p>
        </AIInsightBox>

        {/* Recent Activity */}
        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">
              Recent Purchase Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-gray-500">
                    <th className="pb-3 font-medium">PO Number</th>
                    <th className="pb-3 font-medium">Supplier</th>
                    <th className="pb-3 font-medium">Amount</th>
                    <th className="pb-3 font-medium">Delivery</th>
                    <th className="pb-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {purchaseOrders.map((po) => (
                    <tr key={po.id} className="border-b last:border-0">
                      <td className="py-3 font-medium text-gray-900">{po.poNumber}</td>
                      <td className="py-3 text-gray-600">{po.supplier}</td>
                      <td className="py-3 text-gray-900">${po.totalAmount.toLocaleString('en-US')}</td>
                      <td className="py-3 text-gray-600">{po.deliveryDate}</td>
                      <td className="py-3">
                        <Badge
                          variant={po.status === "Received" ? "default" : po.status === "Draft" ? "secondary" : "outline"}
                          className={
                            po.status === "Received" ? "bg-emerald-100 text-emerald-700"
                            : po.status === "Approved" ? "border-orange-200 bg-orange-50 text-orange-700" : ""
                          }
                        >
                          {po.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
