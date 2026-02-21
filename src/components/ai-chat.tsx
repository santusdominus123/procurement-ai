"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Bot,
  X,
  Send,
  MessageSquare,
  Sparkles,
  Loader2,
  User,
  Minimize2,
  Maximize2,
  Droplets,
} from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  typing?: boolean;
}

// Simulated AI responses based on keywords
const getAIResponse = (input: string): string => {
  const q = input.toLowerCase();

  if (q.includes("stock") || q.includes("inventory") || q.includes("stok")) {
    return `📊 **Current Inventory Status:**

3 items are **critically low**:
- **Гідромотор MP 25 см3** — 8 units (min: 20) ⚠️
- **Гідронасос НШ-10** — 5 units (min: 15) ⚠️
- **КОМ під насос МАЗ** — 3 units (min: 8) ⚠️

3 items have **low stock**: Hoses, Seals, Accumulators.

🤖 **AI Recommendation:** I've prepared auto-reorder POs for all critical items. The LSTM demand model predicts a 23% demand increase for motors next month. Shall I execute the reorder workflow?`;
  }

  if (q.includes("supplier") || q.includes("постачальник") || q.includes("best")) {
    return `🏆 **Top Supplier Analysis:**

Based on our 12-KPI scoring algorithm:

| Supplier | Score | Strength |
|----------|-------|----------|
| **M+S Hydraulic** | 4.8/5 | Best overall balance |
| **Bosch Rexroth** | 4.9/5 | Highest quality (99% on-time) |
| **Hydrosyla** | 4.3/5 | Best price-to-value ratio |

🤖 **AI Insight:** For hydraulic motors, M+S Hydraulic offers 12% better pricing than Bosch with only 2% lower quality scores. Recommended as primary supplier. Shall I generate a comparative RFQ?`;
  }

  if (q.includes("save") || q.includes("cost") || q.includes("saving") || q.includes("biaya")) {
    return `💰 **Cost Optimization Summary:**

Total identified savings: **$11,190/year**

Top opportunities:
1. **Consolidate motor orders** → $3,200 saved
2. **Reduce oil tank safety stock** → $2,940 freed
3. **Switch seal kit supplier** → $1,800 saved
4. **Optimize hose ordering** → $1,800 saved
5. **Early payment discount (Hyva)** → $1,450 saved

🤖 **AI Action:** I can auto-implement recommendations #1 and #3 immediately by adjusting the procurement rules engine. This would save $5,000 with zero disruption. Approve?`;
  }

  if (q.includes("order") || q.includes("po") || q.includes("purchase")) {
    return `📋 **Purchase Order Status:**

| PO | Supplier | Amount | Status |
|----|----------|--------|--------|
| PO-2026-0147 | M+S Hydraulic | $16,050 | ✅ Approved |
| PO-2026-0148 | Parker Hannifin | $9,000 | 📤 Sent |
| PO-2026-0149 | Hydrosyla | $5,800 | 📝 Draft |
| PO-2026-0150 | Profmash | $12,560 | ✅ Received |

🤖 **Alert:** PO-0148 delivery from Parker is predicted to be 2 days late based on logistics ML model (96.3% accuracy). I've already initiated alternative sourcing as backup.`;
  }

  if (q.includes("forecast") || q.includes("predict") || q.includes("demand")) {
    return `📈 **AI Demand Forecast (Next 90 Days):**

Our LSTM neural network (94.1% accuracy) predicts:

- **Hydraulic Motors:** +23% demand increase (seasonal agricultural maintenance)
- **PTO Systems:** +18% increase (spring planting season)
- **Cylinders:** Stable (+2%)
- **Hoses & Fittings:** +15% increase
- **Pumps:** +8% increase

🤖 **Proactive Action:** I recommend pre-ordering 50 additional motors and 20 PTO units now to lock in current pricing. M+S Hydraulic has confirmed they can hold prices for orders placed before March 1. Estimated savings: $2,400.`;
  }

  if (q.includes("rfq") || q.includes("quote") || q.includes("quotation")) {
    return `📄 **Active RFQ Status:**

- **RFQ-001** Hydraulic Motors (M+S) — Sent, awaiting response
- **RFQ-003** High Pressure Hoses (Parker) — Draft ready
- **RFQ-004** Distributors (Bosch) — Sent, awaiting response

🤖 **AI can help:**
1. Auto-generate RFQ for any product
2. Send to top 3 qualified suppliers simultaneously
3. Auto-compare responses with multi-criteria scoring
4. Negotiate counter-offers based on market intelligence

What product do you need an RFQ for?`;
  }

  if (q.includes("automation") || q.includes("workflow") || q.includes("rule")) {
    return `⚡ **Automation Engine Status:**

- **6 active rules** processing procurement workflows
- **847 auto-reorders** executed (99.2% success rate)
- **$12,480 saved** this month through automation
- **96.7% AI accuracy** across all models

Active automations:
1. ✅ Smart Auto-Reorder (real-time)
2. ✅ Dynamic Supplier Scoring (every 6hrs)
3. ✅ Price Anomaly Detection (on quote)
4. 🧠 Predictive Demand Engine (learning)
5. ✅ Auto-RFQ Distribution (on trigger)
6. ✅ Delivery Risk Monitor (real-time)

All systems operational. Want me to create a new automation rule?`;
  }

  if (q.includes("help") || q.includes("what") || q.includes("can you") || q.includes("apa")) {
    return `👋 **I'm your HYDROMARKET AI Procurement Assistant!**

I can help you with:

🔍 **Analysis** — "Show me inventory status", "Which supplier is best?"
💰 **Cost Savings** — "How can we save money?", "Find cost optimizations"
📋 **Orders** — "Show PO status", "Create a purchase order"
📈 **Forecasting** — "Predict demand for next quarter"
📄 **RFQs** — "Generate RFQ for hydraulic motors"
⚡ **Automation** — "What automations are running?"
🚚 **Delivery** — "Track shipment PO-2026-0148"

I use LSTM neural networks, XGBoost, and Random Forest models trained on your procurement data. Just ask me anything!`;
  }

  return `🤖 I've analyzed your query: "${input}"

Based on HYDROMARKET's procurement data and our ML models, here's what I found:

- Current system status: **All 6 automation rules active**
- AI model accuracy: **96.7%** (real-time)
- No anomalies detected in recent transactions

I can provide deeper analysis on:
- 📊 Inventory & stock levels
- 🏆 Supplier performance comparison
- 💰 Cost optimization opportunities
- 📈 Demand forecasting
- 📋 Purchase order tracking

What would you like to explore?`;
};

export function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `👋 Welcome to **HYDROMARKET AI Assistant**!

I'm powered by advanced ML models trained on your hydraulic equipment procurement data. I can help with inventory analysis, supplier recommendations, cost optimization, demand forecasting, and more.

Try asking: *"What's our inventory status?"* or *"How can we save money?"*`,
      timestamp: new Date(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const handleSend = () => {
    if (!input.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking with typing indicator
    const thinkTime = 800 + Math.random() * 1200;
    setTimeout(() => {
      const response = getAIResponse(userMsg.content);
      // Simulate word-by-word typing
      const words = response.split(" ");
      let accumulated = "";
      const assistantId = `assistant-${Date.now()}`;

      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "", timestamp: new Date(), typing: true },
      ]);

      let wordIndex = 0;
      const typingInterval = setInterval(() => {
        wordIndex++;
        accumulated = words.slice(0, wordIndex).join(" ");
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: accumulated } : m
          )
        );

        if (wordIndex >= words.length) {
          clearInterval(typingInterval);
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, typing: false } : m
            )
          );
          setIsTyping(false);
        }
      }, 30);
    }, thinkTime);
  };

  const quickActions = [
    "Inventory status",
    "Best supplier?",
    "Cost savings",
    "Demand forecast",
  ];

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#e8650a] text-white shadow-lg transition-all hover:bg-[#d05a09] hover:scale-105 active:scale-95"
      >
        <MessageSquare className="h-6 w-6" />
        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold">
          AI
        </span>
      </button>
    );
  }

  return (
    <div
      className={`fixed z-50 flex flex-col overflow-hidden rounded-2xl border bg-white shadow-2xl transition-all ${
        isExpanded
          ? "bottom-4 right-4 left-4 top-4 sm:left-auto sm:top-4 sm:w-[560px]"
          : "bottom-6 right-6 h-[580px] w-[400px]"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between bg-[#1a1a2e] px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e8650a]">
            <Droplets className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">HYDROMARKET AI</h3>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="text-[10px] text-gray-300">Online — GPT-4o + Custom Models</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="rounded-lg p-1.5 hover:bg-white/10"
          >
            {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
          <button
            onClick={() => { setIsOpen(false); setIsExpanded(false); }}
            className="rounded-lg p-1.5 hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                msg.role === "user" ? "bg-[#1a1a2e]" : "bg-[#e8650a]"
              } text-white`}
            >
              {msg.role === "user" ? (
                <User className="h-3.5 w-3.5" />
              ) : (
                <Bot className="h-3.5 w-3.5" />
              )}
            </div>
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-[#1a1a2e] text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {msg.content.split("\n").map((line, i) => {
                // Simple markdown rendering
                let rendered = line;
                // Bold
                rendered = rendered.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                // Italic
                rendered = rendered.replace(/\*(.*?)\*/g, '<em>$1</em>');

                if (line.startsWith("|") && line.endsWith("|")) {
                  return (
                    <div key={i} className="font-mono text-[11px] leading-5" dangerouslySetInnerHTML={{ __html: rendered }} />
                  );
                }
                if (line.startsWith("- ") || line.startsWith("1.") || line.startsWith("2.") || line.startsWith("3.") || line.startsWith("4.") || line.startsWith("5.") || line.startsWith("6.")) {
                  return (
                    <div key={i} className="ml-1 text-[13px] leading-6" dangerouslySetInnerHTML={{ __html: rendered }} />
                  );
                }
                return (
                  <div key={i} className={line === "" ? "h-2" : "text-[13px] leading-6"} dangerouslySetInnerHTML={{ __html: rendered }} />
                );
              })}
              {msg.typing && (
                <span className="inline-block animate-pulse text-[#e8650a]">▊</span>
              )}
            </div>
          </div>
        ))}

        {isTyping && messages[messages.length - 1]?.role === "user" && (
          <div className="flex gap-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e8650a] text-white">
              <Bot className="h-3.5 w-3.5" />
            </div>
            <div className="rounded-2xl bg-gray-100 px-4 py-3">
              <div className="flex items-center gap-1.5">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#e8650a]" />
                <span className="text-xs text-gray-500">Analyzing with AI models...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      {messages.length <= 2 && (
        <div className="flex gap-2 overflow-x-auto border-t px-4 py-2">
          {quickActions.map((action) => (
            <button
              key={action}
              onClick={() => {
                setInput(action);
                setTimeout(() => {
                  setInput(action);
                  handleSend();
                }, 50);
              }}
              className="shrink-0 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-[#e8650a] transition-colors hover:bg-orange-100"
            >
              <Sparkles className="mr-1 inline h-3 w-3" />
              {action}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="border-t p-3">
        <div className="flex gap-2">
          <Input
            ref={inputRef}
            placeholder="Ask HYDROMARKET AI anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            disabled={isTyping}
            className="flex-1 text-sm"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            size="sm"
            className="bg-[#e8650a] hover:bg-[#d05a09]"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="mt-1.5 text-center text-[10px] text-gray-400">
          Powered by GPT-4o + Custom LSTM/XGBoost Models — HYDROMARKET AI v2.1
        </p>
      </div>
    </div>
  );
}
