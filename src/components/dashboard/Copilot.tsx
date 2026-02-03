"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getCopilotResponse } from "@/lib/mockData";
import { Bot, ChevronRight, MessageCircle, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const suggestionChips = [
  "Why are sales down?",
  "Who should I call today?",
  "What to reorder?",
  "Summarize today"
];

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  actions?: string[];
};

const storageKey = "jio-pulse-copilot";

export function Copilot({ className }: { className?: string }) {
  const [collapsed, setCollapsed] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const stored = sessionStorage.getItem(storageKey);
    if (stored) {
      setMessages(JSON.parse(stored));
    } else {
      setMessages([
        {
          id: "welcome",
          role: "assistant",
          content:
            "Welcome, Asha. I’m tracking sales, appointments, inventory, and receivables. What would you like to check?"
        }
      ]);
    }
  }, []);

  useEffect(() => {
    if (messages.length) {
      sessionStorage.setItem(storageKey, JSON.stringify(messages));
    }
  }, [messages]);

  const sendMessage = (text: string) => {
    const userMessage: Message = { id: `${Date.now()}-u`, role: "user", content: text };
    const response = getCopilotResponse(text);
    const assistantMessage: Message = {
      id: `${Date.now()}-a`,
      role: "assistant",
      content: response.text,
      actions: response.actions
    };
    setMessages((prev) => [...prev, userMessage, assistantMessage]);
  };

  const quickActions = useMemo(
    () =>
      messages
        .slice()
        .reverse()
        .find((msg) => msg.role === "assistant" && msg.actions)?.actions ?? [],
    [messages]
  );

  return (
    <Card className={cn("flex h-full flex-col border-slate-800/80", collapsed && "max-h-20", className)}>
      <div className="flex items-center justify-between border-b border-slate-800/70 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-pulse-500 to-saffron-400 text-white">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold">Business Co-Pilot</p>
            <p className="text-[11px] text-slate-400">Context-aware salon assistant</p>
          </div>
        </div>
        <Button size="sm" variant="ghost" onClick={() => setCollapsed((prev) => !prev)}>
          {collapsed ? "Expand" : "Collapse"}
        </Button>
      </div>

      {!collapsed ? (
        <>
          <div className="flex flex-wrap gap-2 px-4 pt-3">
            {suggestionChips.map((chip) => (
              <button
                key={chip}
                onClick={() => sendMessage(chip)}
                className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-[11px] text-slate-200 hover:border-pulse-400"
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "max-w-[90%] rounded-2xl px-3 py-2 text-xs leading-relaxed",
                  message.role === "assistant"
                    ? "bg-slate-900/80 text-slate-100"
                    : "ml-auto bg-pulse-500 text-white"
                )}
              >
                {message.content}
              </div>
            ))}
          </div>

          {quickActions.length ? (
            <div className="flex flex-wrap gap-2 px-4 pb-2 text-xs">
              {quickActions.map((action) => (
                <Button key={action} size="sm" variant="outline">
                  {action}
                </Button>
              ))}
            </div>
          ) : null}

          <div className="px-4 pb-6">
            <div className="flex items-center gap-2 rounded-2xl border border-pulse-400/40 bg-slate-900/80 px-3 py-2 shadow-glow">
              <MessageCircle className="h-4 w-4 text-slate-400" />
              <Input
                className="h-10 border-none bg-transparent text-xs text-slate-100 placeholder:text-slate-400 focus-visible:ring-0"
                placeholder="Ask about sales, customers, inventory"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && input.trim()) {
                    sendMessage(input.trim());
                    setInput("");
                  }
                }}
              />
              <Button
                size="sm"
                variant="gradient"
                onClick={() => {
                  if (input.trim()) {
                    sendMessage(input.trim());
                    setInput("");
                  }
                }}
              >
                <Sparkles className="h-4 w-4" />
                Ask
              </Button>
            </div>
          </div>
        </>
      ) : (
        <div className="flex items-center justify-between px-4 py-3 text-xs text-slate-400">
          <span>Co-Pilot is docked. Tap expand to chat.</span>
          <ChevronRight className="h-4 w-4" />
        </div>
      )}
    </Card>
  );
}
