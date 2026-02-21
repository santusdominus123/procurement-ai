import { Bot } from "lucide-react";

interface AIInsightBoxProps {
  title?: string;
  children: React.ReactNode;
}

export function AIInsightBox({ title = "AI Recommendation", children }: AIInsightBoxProps) {
  return (
    <div className="rounded-xl border border-orange-200 bg-orange-50/60 p-4">
      <div className="mb-2 flex items-center gap-2">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#1a1a2e] text-white">
          <Bot className="h-3.5 w-3.5" />
        </div>
        <span className="text-sm font-semibold text-[#1a1a2e]">{title}</span>
      </div>
      <div className="text-sm leading-relaxed text-gray-700">{children}</div>
    </div>
  );
}
