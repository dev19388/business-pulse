"use client";

import { useMemo, useState } from "react";
import { appointments } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const statusColor = {
  Confirmed: "success",
  Pending: "warning",
  Completed: "info",
  "No-Show": "danger"
} as const;

export default function AppointmentsPage() {
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    if (filter === "all") return appointments;
    return appointments.filter((appt) => appt.status.toLowerCase() === filter);
  }, [filter]);

  return (
    <Card className="border-slate-800/80">
      <CardHeader className="space-y-3">
        <CardTitle>Appointments</CardTitle>
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="no-show">No-Show</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase text-slate-500">
            <tr>
              <th className="pb-3">Time</th>
              <th className="pb-3">Customer</th>
              <th className="pb-3">Service</th>
              <th className="pb-3">Staff</th>
              <th className="pb-3">Ticket</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody className="text-slate-200">
            {filtered.map((appt) => (
              <tr key={appt.id} className="border-t border-slate-800">
                <td className="py-3 text-white">{appt.time}</td>
                <td className="py-3">{appt.customer}</td>
                <td className="py-3">{appt.service}</td>
                <td className="py-3">{appt.staff}</td>
                <td className="py-3">₹{appt.ticket.toLocaleString("en-IN")}</td>
                <td className="py-3">
                  <Badge variant={statusColor[appt.status]}>{appt.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
