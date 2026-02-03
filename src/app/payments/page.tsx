"use client";

import { useMemo, useState } from "react";
import { receivables, formatCurrency } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const statusColor = {
  Overdue: "danger",
  "Due Today": "warning",
  "Due Soon": "info"
} as const;

export default function PaymentsPage() {
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    if (filter === "all") return receivables;
    return receivables.filter((rec) => rec.status.toLowerCase().replace(" ", "-") === filter);
  }, [filter]);

  return (
    <Card className="border-slate-800/80">
      <CardHeader className="space-y-3">
        <CardTitle>Payments & Receivables</CardTitle>
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="overdue">Overdue</TabsTrigger>
            <TabsTrigger value="due-today">Due Today</TabsTrigger>
            <TabsTrigger value="due-soon">Due Soon</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase text-slate-500">
            <tr>
              <th className="pb-3">Customer</th>
              <th className="pb-3">Amount</th>
              <th className="pb-3">Due date</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody className="text-slate-200">
            {filtered.map((rec) => (
              <tr key={rec.id} className="border-t border-slate-800">
                <td className="py-3 text-white">{rec.customer}</td>
                <td className="py-3">{formatCurrency(rec.amount)}</td>
                <td className="py-3">{rec.dueDate}</td>
                <td className="py-3">
                  <Badge variant={statusColor[rec.status]}>{rec.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
