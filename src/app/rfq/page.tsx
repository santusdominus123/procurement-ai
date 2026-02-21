"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { AIInsightBox } from "@/components/ai-insight-box";
import { rfqs, suppliers } from "@/lib/mock-data";
import { Sparkles, Send, FileText, Loader2 } from "lucide-react";

export default function RFQPage() {
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [deadline, setDeadline] = useState("");
  const [supplier, setSupplier] = useState("");
  const [draft, setDraft] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const generateDraft = () => {
    if (!product || !quantity || !deadline) return;

    setGenerating(true);
    setTimeout(() => {
      const selectedSupplier = suppliers.find((s) => s.name === supplier) || suppliers[0];
      setDraft(
        `Dear ${selectedSupplier.contact},

We are writing on behalf of HYDROMARKET to request a quotation for the following hydraulic equipment requirement:

Product: ${product}
Quantity: ${quantity} units
Required Delivery Date: ${deadline}

Please provide your best pricing including:
- Unit price and total cost (FOB / CIF terms)
- Volume discount availability
- Estimated delivery timeline to Kyiv, Ukraine
- Payment terms
- Technical specifications & certification documents
- Warranty and after-sales support details

We would appreciate receiving your quotation by ${new Date(new Date(deadline).getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]}.

Please do not hesitate to contact us if you require any additional technical information.

Best regards,
Procurement Department
HYDROMARKET
Vishnevoe, Kyiv Oblast, Ukraine
hydromarket.com.ua`
      );
      setGenerating(false);
      setGenerated(true);
    }, 1500);
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "Draft":
        return "bg-gray-100 text-gray-700";
      case "Sent":
        return "bg-orange-100 text-orange-700";
      case "Responded":
        return "bg-emerald-100 text-emerald-700";
      case "Closed":
        return "bg-gray-100 text-gray-500";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* RFQ Form */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <FileText className="h-5 w-5 text-[#e8650a]" />
              New RFQ Request
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Product Name</label>
              <Input
                placeholder="e.g. Гідромотор MP (OMR) 160 см3"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium">Quantity</label>
                <Input
                  placeholder="e.g. 50"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Deadline</label>
                <Input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Supplier</label>
              <select
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                value={supplier}
                onChange={(e) => setSupplier(e.target.value)}
              >
                <option value="">Select supplier...</option>
                {suppliers.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name} — {s.category}
                  </option>
                ))}
              </select>
            </div>

            <Button
              className="w-full bg-[#e8650a] hover:bg-[#d05a09]"
              onClick={generateDraft}
              disabled={!product || !quantity || !deadline || generating}
            >
              {generating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate RFQ with AI
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* RFQ Preview */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              AI-Generated RFQ Draft
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!generated ? (
              <div className="flex h-64 items-center justify-center text-sm text-gray-400">
                Fill in the form and click &quot;Generate RFQ with AI&quot; to create a
                draft message.
              </div>
            ) : (
              <div className="space-y-4">
                <AIInsightBox title="AI Draft Ready">
                  <p>
                    RFQ draft generated for hydraulic equipment order. You can edit the message below before sending.
                  </p>
                </AIInsightBox>
                <Textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  rows={14}
                  className="font-mono text-sm"
                />
                <div className="flex gap-3">
                  <Button className="flex-1 bg-[#e8650a] hover:bg-[#d05a09]">
                    <Send className="mr-2 h-4 w-4" />
                    Send RFQ
                  </Button>
                  <Button variant="outline" onClick={() => setGenerated(false)}>
                    Clear
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Existing RFQs */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Recent RFQs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-gray-500">
                  <th className="pb-3 font-medium">ID</th>
                  <th className="pb-3 font-medium">Title</th>
                  <th className="pb-3 font-medium">Product</th>
                  <th className="pb-3 font-medium">Qty</th>
                  <th className="pb-3 font-medium">Deadline</th>
                  <th className="pb-3 font-medium">Supplier</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {rfqs.map((rfq) => (
                  <tr key={rfq.id} className="border-b last:border-0">
                    <td className="py-3 font-medium text-gray-900">{rfq.id}</td>
                    <td className="py-3 text-gray-700">{rfq.title}</td>
                    <td className="py-3 text-gray-600">{rfq.product}</td>
                    <td className="py-3 text-gray-600">
                      {rfq.quantity.toLocaleString('en-US')}
                    </td>
                    <td className="py-3 text-gray-600">{rfq.deadline}</td>
                    <td className="py-3 text-gray-600">{rfq.supplier}</td>
                    <td className="py-3">
                      <Badge className={statusColor(rfq.status)}>
                        {rfq.status}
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
  );
}
