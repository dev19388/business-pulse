"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Line, LineChart, ResponsiveContainer } from "recharts";

type KpiCardProps = {
  title: string;
  value: string;
  delta: number;
  comparison: string;
  insight: string;
  data: { value: number }[];
};

export function KpiCard({ title, value, delta, comparison, insight, data }: KpiCardProps) {
  const positive = delta >= 0;
  return (
    <Card className="kpi-gradient border-slate-800/80 shadow-soft">
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{title}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
            <div className="mt-2 flex items-center gap-2 text-xs text-slate-400">
              {positive ? (
                <ArrowUpRight className="h-3 w-3 text-emerald-400" />
              ) : (
                <ArrowDownRight className="h-3 w-3 text-rose-400" />
              )}
              <span className={positive ? "text-emerald-300" : "text-rose-300"}>
                {Math.abs(delta)}% {positive ? "up" : "down"}
              </span>
              <span>{comparison}</span>
            </div>
          </div>
          <div className="h-16 w-20">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={positive ? "#34d399" : "#fb7185"}
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <p className="text-xs text-slate-300">{insight}</p>
      </CardContent>
    </Card>
  );
}
