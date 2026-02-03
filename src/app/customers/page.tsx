"use client";

import { useMemo, useState } from "react";
import { customers } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CustomersPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    return customers.filter((customer) => {
      const matchesQuery = customer.name.toLowerCase().includes(query.toLowerCase());
      if (filter === "loyal") return matchesQuery && customer.visitsLast90Days >= 4;
      if (filter === "risk") return matchesQuery && customer.churnRisk >= 60;
      return matchesQuery;
    });
  }, [query, filter]);

  return (
    <Card className="border-slate-800/80">
      <CardHeader className="space-y-3">
        <CardTitle>Customers</CardTitle>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Input placeholder="Search customers" value={query} onChange={(e) => setQuery(e.target.value)} />
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="loyal">Loyal</TabsTrigger>
              <TabsTrigger value="risk">High Risk</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase text-slate-500">
            <tr>
              <th className="pb-3">Customer</th>
              <th className="pb-3">Visits (90d)</th>
              <th className="pb-3">Last visit</th>
              <th className="pb-3">Lifetime value</th>
              <th className="pb-3">Churn risk</th>
            </tr>
          </thead>
          <tbody className="text-slate-200">
            {filtered.map((customer) => (
              <tr key={customer.id} className="border-t border-slate-800">
                <td className="py-3">
                  <div className="font-semibold text-white">{customer.name}</div>
                  <div className="text-xs text-slate-500">{customer.phone}</div>
                </td>
                <td className="py-3">{customer.visitsLast90Days}</td>
                <td className="py-3">{customer.lastVisit}</td>
                <td className="py-3">₹{customer.lifetimeValue.toLocaleString("en-IN")}</td>
                <td className="py-3">{customer.churnRisk}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
