"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AIInsightBox } from "@/components/ai-insight-box";
import {
    Settings,
    Plug,
    Database,
    Cloud,
    CheckCircle2,
    XCircle,
    RefreshCw,
    AlertTriangle,
    Key,
    Globe,
    FileSpreadsheet,
    Mail,
    MessageSquare,
    Truck,
    CreditCard,
    ShieldCheck,
    User,
    Bell,
    Palette,
    Languages,
    HardDrive,
    Activity,
    ToggleLeft,
    ToggleRight,
    Clock,
    Zap,
    Link2,
    Lock,
    Eye,
    EyeOff,
    ChevronRight,
    Download,
    Upload,
    Building,
    Phone,
    MapPin,
    FileText,
    Workflow,
    BrainCircuit,
    BarChart3,
    Layers,
    Server,
    Webhook,
} from "lucide-react";

/* ─── Integration System Data ─── */
interface Integration {
    id: string;
    name: string;
    description: string;
    icon: React.ElementType;
    status: "connected" | "disconnected" | "error" | "pending";
    category: "erp" | "communication" | "logistics" | "finance" | "analytics" | "storage";
    lastSync?: string;
    dataPoints?: number;
    apiVersion?: string;
    config?: { key: string; value: string; masked?: boolean }[];
}

const integrations: Integration[] = [
    {
        id: "1c-enterprise",
        name: "1С:Підприємство 8.3",
        description: "ERP system integration for accounting, inventory, and order management",
        icon: Database,
        status: "connected",
        category: "erp",
        lastSync: "2 min ago",
        dataPoints: 14520,
        apiVersion: "v8.3.24",
        config: [
            { key: "Server URL", value: "https://1c.hydromarket.local:8443" },
            { key: "Database", value: "hydromarket_prod" },
            { key: "API Token", value: "hm-1c-****-****-a8f2", masked: true },
            { key: "Sync Interval", value: "5 minutes" },
        ],
    },
    {
        id: "google-sheets",
        name: "Google Sheets",
        description: "Spreadsheet integration for supplier price lists, reports, and data export",
        icon: FileSpreadsheet,
        status: "connected",
        category: "storage",
        lastSync: "15 min ago",
        dataPoints: 3200,
        apiVersion: "v4",
        config: [
            { key: "Service Account", value: "procurement-bot@hydromarket.iam.gserviceaccount.com" },
            { key: "Shared Drive", value: "HYDROMARKET Procurement" },
            { key: "Auto-Export", value: "Daily at 06:00 UTC" },
        ],
    },
    {
        id: "nova-poshta",
        name: "Nova Poshta API",
        description: "Logistics tracking, shipment creation, and delivery status updates",
        icon: Truck,
        status: "connected",
        category: "logistics",
        lastSync: "30 sec ago",
        dataPoints: 8940,
        apiVersion: "v2.0",
        config: [
            { key: "API Key", value: "np-****-****-****-7d3e", masked: true },
            { key: "Sender ID", value: "HM-SENDER-001" },
            { key: "Webhook URL", value: "https://api.hydromarket.com.ua/webhooks/np" },
        ],
    },
    {
        id: "telegram-bot",
        name: "Telegram Bot",
        description: "Real-time notifications, alerts, and procurement team communication",
        icon: MessageSquare,
        status: "connected",
        category: "communication",
        lastSync: "Real-time",
        dataPoints: 2180,
        config: [
            { key: "Bot Token", value: "bot****:****MzNjQ", masked: true },
            { key: "Chat ID (Alerts)", value: "-1001234567890" },
            { key: "Chat ID (Team)", value: "-1009876543210" },
        ],
    },
    {
        id: "privatbank",
        name: "PrivatBank Business API",
        description: "Payment automation, invoice reconciliation, and financial reporting",
        icon: CreditCard,
        status: "connected",
        category: "finance",
        lastSync: "1 hr ago",
        dataPoints: 5670,
        apiVersion: "v3.1",
        config: [
            { key: "Merchant ID", value: "HM-PRIV-****", masked: true },
            { key: "Account", value: "UA12****3456" },
            { key: "Auto-Reconcile", value: "Enabled" },
        ],
    },
    {
        id: "power-bi",
        name: "Microsoft Power BI",
        description: "Advanced analytics dashboards and automated reporting pipelines",
        icon: BarChart3,
        status: "pending",
        category: "analytics",
        config: [
            { key: "Workspace ID", value: "Pending setup" },
            { key: "Dataset", value: "Pending configuration" },
        ],
    },
    {
        id: "email-smtp",
        name: "Email (SMTP/IMAP)",
        description: "Automated RFQ dispatch, supplier correspondence, and document delivery",
        icon: Mail,
        status: "connected",
        category: "communication",
        lastSync: "5 min ago",
        dataPoints: 12300,
        config: [
            { key: "SMTP Server", value: "smtp.hydromarket.com.ua:587" },
            { key: "From Address", value: "procurement@hydromarket.com.ua" },
            { key: "TLS", value: "Enabled (TLS 1.3)" },
        ],
    },
    {
        id: "dhl-api",
        name: "DHL Freight Europe",
        description: "International shipment tracking and freight booking for European suppliers",
        icon: Globe,
        status: "error",
        category: "logistics",
        lastSync: "Failed 3 hr ago",
        config: [
            { key: "API Key", value: "dhl-****-****", masked: true },
            { key: "Account Number", value: "DHL-HM-EUR-0091" },
            { key: "Error", value: "Authentication token expired — needs renewal" },
        ],
    },
    {
        id: "openai",
        name: "OpenAI GPT-4o API",
        description: "AI-powered procurement analysis, RFQ generation, and demand forecasting",
        icon: BrainCircuit,
        status: "connected",
        category: "analytics",
        lastSync: "Real-time",
        dataPoints: 45200,
        apiVersion: "v1 (gpt-4o-2025-08-06)",
        config: [
            { key: "API Key", value: "sk-****-****-****", masked: true },
            { key: "Organization", value: "org-HydromarketAI" },
            { key: "Monthly Tokens Used", value: "2.4M / 10M limit" },
            { key: "Models", value: "GPT-4o, text-embedding-3-large" },
        ],
    },
    {
        id: "webhook-erp",
        name: "Custom Webhooks",
        description: "Event-driven webhooks for inventory updates, PO status changes, and alerts",
        icon: Webhook,
        status: "connected",
        category: "erp",
        lastSync: "Real-time",
        dataPoints: 9870,
        config: [
            { key: "Endpoints", value: "12 active webhooks" },
            { key: "Secret", value: "whsec_****", masked: true },
            { key: "Retry Policy", value: "3 retries, exponential backoff" },
        ],
    },
];

/* ─── System Settings ─── */
interface SettingToggle {
    id: string;
    label: string;
    description: string;
    enabled: boolean;
    category: string;
}

const defaultSettings: SettingToggle[] = [
    { id: "ai-auto-rfq", label: "AI Auto-Generate RFQ Drafts", description: "Automatically create RFQ templates when inventory hits reorder point", enabled: true, category: "AI & Automation" },
    { id: "ai-demand", label: "AI Demand Forecasting", description: "Run LSTM/XGBoost models daily for demand prediction updates", enabled: true, category: "AI & Automation" },
    { id: "ai-price-alerts", label: "AI Price Anomaly Detection", description: "Alert when supplier prices deviate >5% from market average", enabled: true, category: "AI & Automation" },
    { id: "ai-supplier-score", label: "Automatic Supplier Scoring", description: "Continuously evaluate and rank suppliers based on performance metrics", enabled: true, category: "AI & Automation" },
    { id: "auto-po", label: "Auto-Create Purchase Orders", description: "Generate POs automatically when approved RFQs match thresholds", enabled: false, category: "AI & Automation" },
    { id: "notify-telegram", label: "Telegram Notifications", description: "Push critical alerts to procurement team Telegram channel", enabled: true, category: "Notifications" },
    { id: "notify-email", label: "Email Digest", description: "Daily procurement summary email to management team", enabled: true, category: "Notifications" },
    { id: "notify-delayed", label: "Delivery Delay Alerts", description: "Immediate notification when shipments exceed expected arrival by 24h", enabled: true, category: "Notifications" },
    { id: "notify-budget", label: "Budget Threshold Alerts", description: "Alert when monthly spending exceeds 85% of allocated budget", enabled: true, category: "Notifications" },
    { id: "sec-2fa", label: "Two-Factor Authentication", description: "Require 2FA for all procurement system logins", enabled: true, category: "Security" },
    { id: "sec-audit", label: "Audit Logging", description: "Log all system actions for compliance and audit trails", enabled: true, category: "Security" },
    { id: "sec-ip", label: "IP Whitelist", description: "Restrict API access to approved IP addresses only", enabled: false, category: "Security" },
    { id: "sec-encrypt", label: "Data Encryption at Rest", description: "AES-256 encryption for all stored procurement data", enabled: true, category: "Security" },
    { id: "data-backup", label: "Automated Daily Backup", description: "Full system backup at 02:00 UTC to geo-redundant storage", enabled: true, category: "Data Management" },
    { id: "data-export", label: "Scheduled CSV Export", description: "Auto-export procurement data to Google Sheets weekly", enabled: true, category: "Data Management" },
    { id: "data-retention", label: "Data Retention (5 Years)", description: "Retain all procurement records for 5 years per Ukrainian law", enabled: true, category: "Data Management" },
];

/* ─── Sync Activity Log ─── */
const syncLog = [
    { time: "18:28", system: "Nova Poshta API", event: "Tracking update received — SHP-005 at Kyiv Sorting Center", status: "success" as const },
    { time: "18:25", system: "1С:Підприємство", event: "Inventory sync completed — 847 SKUs updated", status: "success" as const },
    { time: "18:15", system: "OpenAI GPT-4o", event: "Demand forecast model refreshed — 6 product categories", status: "success" as const },
    { time: "18:02", system: "Telegram Bot", event: "Delay alert pushed to @procurement_team channel", status: "success" as const },
    { time: "17:45", system: "PrivatBank API", event: "3 supplier payments reconciled — ₴245,000 total", status: "success" as const },
    { time: "17:30", system: "DHL Freight Europe", event: "Authentication failed — token expired", status: "error" as const },
    { time: "17:15", system: "Google Sheets", event: "Weekly price comparison report exported", status: "success" as const },
    { time: "17:00", system: "Custom Webhooks", event: "PO-2026-0151 status changed → preparing", status: "success" as const },
    { time: "16:45", system: "Email SMTP", event: "RFQ sent to 3 suppliers for hydraulic cylinders", status: "success" as const },
    { time: "16:30", system: "1С:Підприємство", event: "New PO exported — PO-2026-0152 synced to accounting", status: "success" as const },
];

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState<"integrations" | "settings" | "company" | "activity">("integrations");
    const [settings, setSettings] = useState(defaultSettings);
    const [expandedIntegration, setExpandedIntegration] = useState<string | null>(null);
    const [showMasked, setShowMasked] = useState<Record<string, boolean>>({});

    const toggleSetting = (id: string) => {
        setSettings((prev) => prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)));
    };

    const statusConfig = {
        connected: { label: "Connected", color: "bg-emerald-100 text-emerald-700", icon: CheckCircle2, dot: "bg-emerald-500" },
        disconnected: { label: "Disconnected", color: "bg-gray-100 text-gray-600", icon: XCircle, dot: "bg-gray-400" },
        error: { label: "Error", color: "bg-red-100 text-red-700", icon: AlertTriangle, dot: "bg-red-500" },
        pending: { label: "Pending Setup", color: "bg-amber-100 text-amber-700", icon: Clock, dot: "bg-amber-500" },
    };

    const categoryLabels: Record<string, string> = {
        erp: "ERP & Workflow",
        communication: "Communication",
        logistics: "Logistics",
        finance: "Finance",
        analytics: "Analytics & AI",
        storage: "Storage & Export",
    };

    const tabs = [
        { id: "integrations" as const, label: "Integrations", icon: Plug, count: integrations.length },
        { id: "settings" as const, label: "System Settings", icon: Settings },
        { id: "company" as const, label: "Company Profile", icon: Building },
        { id: "activity" as const, label: "Sync Activity", icon: Activity },
    ];

    const connectedCount = integrations.filter((i) => i.status === "connected").length;
    const errorCount = integrations.filter((i) => i.status === "error").length;

    const groupedSettings = settings.reduce((acc, s) => {
        if (!acc[s.category]) acc[s.category] = [];
        acc[s.category].push(s);
        return acc;
    }, {} as Record<string, SettingToggle[]>);

    return (
        <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card className="border-0 shadow-sm">
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-white">
                            <Plug className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Connected</p>
                            <p className="text-2xl font-bold text-gray-900">{connectedCount}/{integrations.length}</p>
                            <p className="text-xs text-emerald-500">All systems operational</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm">
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500 text-white">
                            <AlertTriangle className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Errors</p>
                            <p className="text-2xl font-bold text-gray-900">{errorCount}</p>
                            <p className="text-xs text-red-500">DHL token expired</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm">
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500 text-white">
                            <Activity className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Data Synced Today</p>
                            <p className="text-2xl font-bold text-gray-900">101K</p>
                            <p className="text-xs text-gray-400">records processed</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm">
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8650a] text-white">
                            <ShieldCheck className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">System Health</p>
                            <p className="text-2xl font-bold text-gray-900">99.7%</p>
                            <p className="text-xs text-emerald-500">Uptime (30d)</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {errorCount > 0 && (
                <AIInsightBox title="AI System Health Analysis">
                    <p>
                        <strong>DHL Freight Europe</strong> integration token expired 3 hours ago — shipment tracking for European suppliers is affected.
                        AI has rerouted tracking queries through Nova Poshta International as fallback.
                        <strong> Action required:</strong> Renew DHL API credentials in integration settings to restore full functionality.
                    </p>
                </AIInsightBox>
            )}

            {/* Tab Navigation */}
            <div className="flex items-center gap-2 border-b pb-px">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${activeTab === tab.id ? "border-[#e8650a] text-[#e8650a]" : "border-transparent text-gray-500 hover:text-gray-700"
                            }`}
                    >
                        <tab.icon className="h-4 w-4" />
                        {tab.label}
                        {"count" in tab && tab.count && (
                            <Badge variant="outline" className="ml-1 text-[10px]">{tab.count}</Badge>
                        )}
                    </button>
                ))}
            </div>

            {/* ─── TAB: Integrations ─── */}
            {activeTab === "integrations" && (
                <div className="space-y-4">
                    {Object.entries(
                        integrations.reduce((acc, intg) => {
                            if (!acc[intg.category]) acc[intg.category] = [];
                            acc[intg.category].push(intg);
                            return acc;
                        }, {} as Record<string, Integration[]>)
                    ).map(([category, items]) => (
                        <div key={category}>
                            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                                {categoryLabels[category] || category}
                            </h3>
                            <div className="space-y-2">
                                {items.map((intg) => {
                                    const cfg = statusConfig[intg.status];
                                    const isExpanded = expandedIntegration === intg.id;
                                    return (
                                        <Card key={intg.id} className={`border shadow-sm transition-all ${intg.status === "error" ? "border-red-200" : "border-gray-100"}`}>
                                            <CardContent className="p-0">
                                                <div
                                                    className="flex cursor-pointer items-center justify-between p-4"
                                                    onClick={() => setExpandedIntegration(isExpanded ? null : intg.id)}
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${intg.status === "connected" ? "bg-emerald-50" :
                                                                intg.status === "error" ? "bg-red-50" :
                                                                    intg.status === "pending" ? "bg-amber-50" : "bg-gray-50"
                                                            }`}>
                                                            <intg.icon className={`h-5 w-5 ${intg.status === "connected" ? "text-emerald-600" :
                                                                    intg.status === "error" ? "text-red-600" :
                                                                        intg.status === "pending" ? "text-amber-600" : "text-gray-400"
                                                                }`} />
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <p className="text-sm font-semibold text-gray-900">{intg.name}</p>
                                                                <Badge className={`text-[10px] ${cfg.color}`}>
                                                                    <div className={`mr-1 h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                                                                    {cfg.label}
                                                                </Badge>
                                                                {intg.apiVersion && (
                                                                    <span className="text-[10px] font-mono text-gray-400">{intg.apiVersion}</span>
                                                                )}
                                                            </div>
                                                            <p className="text-xs text-gray-500">{intg.description}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-4">
                                                        {intg.lastSync && (
                                                            <div className="text-right">
                                                                <p className="text-[10px] text-gray-400">Last Sync</p>
                                                                <p className="text-xs font-medium text-gray-600">{intg.lastSync}</p>
                                                            </div>
                                                        )}
                                                        {intg.dataPoints && (
                                                            <div className="text-right">
                                                                <p className="text-[10px] text-gray-400">Data Points</p>
                                                                <p className="text-xs font-medium text-gray-600">{intg.dataPoints.toLocaleString('en-US')}</p>
                                                            </div>
                                                        )}
                                                        <ChevronRight className={`h-4 w-4 text-gray-400 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                                                    </div>
                                                </div>

                                                {isExpanded && intg.config && (
                                                    <div className="border-t bg-gray-50/50 p-4">
                                                        <p className="mb-3 text-xs font-semibold uppercase text-gray-400">Configuration</p>
                                                        <div className="space-y-2">
                                                            {intg.config.map((c, idx) => (
                                                                <div key={idx} className="flex items-center justify-between rounded-lg bg-white p-2.5 text-sm">
                                                                    <span className="text-gray-500">{c.key}</span>
                                                                    <div className="flex items-center gap-2">
                                                                        <span className="font-mono text-xs text-gray-800">
                                                                            {c.masked && !showMasked[`${intg.id}-${idx}`] ? "••••••••" : c.value}
                                                                        </span>
                                                                        {c.masked && (
                                                                            <button
                                                                                onClick={(e) => {
                                                                                    e.stopPropagation();
                                                                                    setShowMasked((prev) => ({ ...prev, [`${intg.id}-${idx}`]: !prev[`${intg.id}-${idx}`] }));
                                                                                }}
                                                                                className="text-gray-400 hover:text-gray-600"
                                                                            >
                                                                                {showMasked[`${intg.id}-${idx}`] ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                                                                            </button>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                        <div className="mt-4 flex gap-2">
                                                            {intg.status === "connected" && (
                                                                <>
                                                                    <Button size="sm" variant="outline" className="text-xs">
                                                                        <RefreshCw className="mr-1.5 h-3 w-3" /> Sync Now
                                                                    </Button>
                                                                    <Button size="sm" variant="outline" className="text-xs text-red-600 hover:bg-red-50">
                                                                        <XCircle className="mr-1.5 h-3 w-3" /> Disconnect
                                                                    </Button>
                                                                </>
                                                            )}
                                                            {intg.status === "error" && (
                                                                <Button size="sm" className="bg-[#e8650a] text-xs text-white hover:bg-[#d05a08]">
                                                                    <Key className="mr-1.5 h-3 w-3" /> Renew Credentials
                                                                </Button>
                                                            )}
                                                            {intg.status === "pending" && (
                                                                <Button size="sm" className="bg-[#e8650a] text-xs text-white hover:bg-[#d05a08]">
                                                                    <Link2 className="mr-1.5 h-3 w-3" /> Complete Setup
                                                                </Button>
                                                            )}
                                                            {intg.status === "disconnected" && (
                                                                <Button size="sm" className="bg-[#e8650a] text-xs text-white hover:bg-[#d05a08]">
                                                                    <Plug className="mr-1.5 h-3 w-3" /> Connect
                                                                </Button>
                                                            )}
                                                            <Button size="sm" variant="outline" className="text-xs">
                                                                <Settings className="mr-1.5 h-3 w-3" /> Configure
                                                            </Button>
                                                        </div>
                                                    </div>
                                                )}
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* ─── TAB: System Settings ─── */}
            {activeTab === "settings" && (
                <div className="space-y-6">
                    {Object.entries(groupedSettings).map(([category, items]) => (
                        <Card key={category} className="border-0 shadow-sm">
                            <CardHeader className="pb-3">
                                <CardTitle className="text-sm font-semibold text-gray-700">{category}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-1">
                                {items.map((setting) => (
                                    <div key={setting.id} className="flex items-center justify-between rounded-lg p-3 hover:bg-gray-50 transition-colors">
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-900">{setting.label}</p>
                                            <p className="text-xs text-gray-500">{setting.description}</p>
                                        </div>
                                        <button
                                            onClick={() => toggleSetting(setting.id)}
                                            className={`relative h-6 w-11 rounded-full transition-colors ${setting.enabled ? "bg-[#e8650a]" : "bg-gray-300"}`}
                                        >
                                            <div
                                                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${setting.enabled ? "translate-x-5" : "translate-x-0.5"
                                                    }`}
                                            />
                                        </button>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* ─── TAB: Company Profile ─── */}
            {activeTab === "company" && (
                <div className="space-y-6">
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-base font-semibold">Company Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Company Name</label>
                                        <Input defaultValue="ТОВ «ГІДРОМАРКЕТ»" className="text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Legal Name</label>
                                        <Input defaultValue='ТОВ "ГІДРОМАРКЕТ" (HYDROMARKET LLC)' className="text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">ЄДРПОУ (Registry Code)</label>
                                        <Input defaultValue="39407826" className="text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Industry</label>
                                        <Input defaultValue="Hydraulic Equipment Distribution & E-commerce" className="text-sm" readOnly />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Address</label>
                                        <Input defaultValue="вул. Промислова 15, Вишневе, Київська обл., 08132" className="text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Phone</label>
                                        <Input defaultValue="+380 44 333 7890" className="text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Email</label>
                                        <Input defaultValue="info@hydromarket.com.ua" className="text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Website</label>
                                        <Input defaultValue="https://hydromarket.com.ua" className="text-sm" />
                                    </div>
                                </div>
                            </div>
                            <div className="mt-6 flex gap-2">
                                <Button className="bg-[#e8650a] text-white hover:bg-[#d05a08]">Save Changes</Button>
                                <Button variant="outline">Reset</Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-base font-semibold">Procurement Configuration</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Default Currency</label>
                                    <select className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm">
                                        <option>UAH (₴) — Ukrainian Hryvnia</option>
                                        <option>EUR (€) — Euro</option>
                                        <option>USD ($) — US Dollar</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Fiscal Year Start</label>
                                    <select className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm">
                                        <option>January 1</option>
                                        <option>April 1</option>
                                        <option>July 1</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Tax Rate (ПДВ)</label>
                                    <Input defaultValue="20%" className="text-sm" />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1.5">PO Number Prefix</label>
                                    <Input defaultValue="PO-2026-" className="text-sm" />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Approval Threshold</label>
                                    <Input defaultValue="₴50,000" className="text-sm" />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Default Lead Time Buffer</label>
                                    <Input defaultValue="3 days" className="text-sm" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-base font-semibold">Team Members</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {[
                                    { name: "Олексій Мельник", role: "Procurement Director", email: "o.melnyk@hydromarket.com.ua", access: "Admin", active: true },
                                    { name: "Ірина Коваленко", role: "Senior Buyer", email: "i.kovalenko@hydromarket.com.ua", access: "Editor", active: true },
                                    { name: "Дмитро Шевченко", role: "Supply Chain Analyst", email: "d.shevchenko@hydromarket.com.ua", access: "Editor", active: true },
                                    { name: "Наталія Бондар", role: "Inventory Manager", email: "n.bondar@hydromarket.com.ua", access: "Viewer", active: true },
                                    { name: "Степан Ткаченко", role: "Logistics Coordinator", email: "s.tkachenko@hydromarket.com.ua", access: "Editor", active: false },
                                ].map((member) => (
                                    <div key={member.email} className="flex items-center justify-between rounded-lg border border-gray-100 p-3">
                                        <div className="flex items-center gap-3">
                                            <div className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold ${member.active ? "bg-[#e8650a]/10 text-[#e8650a]" : "bg-gray-100 text-gray-400"
                                                }`}>
                                                {member.name.split(" ").map((n) => n[0]).join("")}
                                            </div>
                                            <div>
                                                <p className={`text-sm font-medium ${member.active ? "text-gray-900" : "text-gray-400"}`}>{member.name}</p>
                                                <p className="text-xs text-gray-500">{member.role} · {member.email}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Badge variant="outline" className="text-[10px]">{member.access}</Badge>
                                            {member.active ? (
                                                <Badge className="bg-emerald-100 text-emerald-700 text-[10px]">Active</Badge>
                                            ) : (
                                                <Badge className="bg-gray-100 text-gray-500 text-[10px]">Inactive</Badge>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Button variant="outline" className="mt-4 text-sm">
                                <User className="mr-2 h-4 w-4" /> Invite Team Member
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* ─── TAB: Sync Activity ─── */}
            {activeTab === "activity" && (
                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-base font-semibold">Real-Time Sync Activity Log</CardTitle>
                            <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1.5">
                                    <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                                    <span className="text-xs text-gray-500">Live</span>
                                </div>
                                <Button variant="outline" size="sm" className="text-xs">
                                    <Download className="mr-1.5 h-3 w-3" /> Export Log
                                </Button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-1">
                            {syncLog.map((entry, idx) => (
                                <div key={idx} className={`flex items-center gap-4 rounded-lg p-3 ${entry.status === "error" ? "bg-red-50/50" : idx === 0 ? "bg-emerald-50/30" : "hover:bg-gray-50"
                                    } transition-colors`}>
                                    <span className="w-12 shrink-0 font-mono text-xs text-gray-400">{entry.time}</span>
                                    <div className={`h-2 w-2 shrink-0 rounded-full ${entry.status === "error" ? "bg-red-500" : "bg-emerald-500"
                                        }`} />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <Badge variant="outline" className="shrink-0 text-[10px]">{entry.system}</Badge>
                                            <p className="truncate text-sm text-gray-700">{entry.event}</p>
                                        </div>
                                    </div>
                                    {entry.status === "error" && (
                                        <Badge className="shrink-0 bg-red-100 text-red-700 text-[10px]">Failed</Badge>
                                    )}
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
