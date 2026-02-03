"use client";

import { useMemo, useState } from "react";
import { TimelineItem } from "@/lib/mockData";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const statusColors: Record<string, string> = {
  Confirmed: "bg-emerald-500/20 text-emerald-200",
  Pending: "bg-amber-500/20 text-amber-200",
  Completed: "bg-sky-500/20 text-sky-200",
  "No-Show": "bg-rose-500/20 text-rose-200"
};

export function Timeline({ items }: { items: TimelineItem[] }) {
  const [filters, setFilters] = useState({
    appointment: true,
    shift: true,
    task: true,
    payment: true
  });
  const [selected, setSelected] = useState<TimelineItem | null>(null);

  const filtered = useMemo(
    () => items.filter((item) => filters[item.type]),
    [items, filters]
  );

  return (
    <Card className="border-slate-800/80">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-lg">Your Day Ahead</CardTitle>
          <p className="text-sm text-slate-400">9:00am to 9:00pm daily flow</p>
        </div>
        <div className="flex flex-wrap gap-4 text-xs text-slate-300">
          {([
            { key: "appointment", label: "Appointments" },
            { key: "shift", label: "Shifts" },
            { key: "task", label: "Tasks" },
            { key: "payment", label: "Payments" }
          ] as const).map((item) => (
            <label key={item.key} className="flex items-center gap-2">
              <Switch
                checked={filters[item.key]}
                onCheckedChange={(checked) =>
                  setFilters((prev) => ({
                    ...prev,
                    [item.key]: checked
                  }))
                }
              />
              {item.label}
            </label>
          ))}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="timeline-grid rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
          <div className="grid gap-3">
            {filtered.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelected(item)}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-left text-sm transition hover:border-pulse-500/60"
              >
                <div>
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="text-xs text-slate-400">{item.detail}</p>
                </div>
                <div className="flex items-center gap-3">
                  {item.status ? (
                    <span className={`rounded-full px-2 py-1 text-xs ${statusColors[item.status]}`}>
                      {item.status}
                    </span>
                  ) : null}
                  <Badge variant="outline">{item.type}</Badge>
                  <span className="text-xs text-slate-300">{item.time}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </CardContent>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selected?.title}</DialogTitle>
            <DialogDescription>{selected?.detail}</DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <p>
              Time: <span className="text-white">{selected?.time}</span>
            </p>
            <p>
              Owner: <span className="text-white">{selected?.owner ?? "Front Desk"}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="secondary">
                Reschedule
              </Button>
              <Button size="sm" variant="outline">
                Assign Staff
              </Button>
              <Button size="sm" variant="ghost">
                Send Reminder
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
