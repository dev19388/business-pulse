"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { AttentionCard } from "@/components/dashboard/AttentionCard";
import { InsightCard } from "@/components/dashboard/InsightCard";
import { Timeline } from "@/components/dashboard/Timeline";
import { Copilot } from "@/components/dashboard/Copilot";
import { EmployeeCheckins } from "@/components/dashboard/EmployeeCheckins";
import {
  formatCurrency,
  getAppointmentStats,
  getInsights,
  getLowStockCount,
  getReceivablesSummary,
  getSalesSeries,
  getSameWeekdayLastWeek,
  getTimelineItems,
  getTodaySales,
  getUtilization,
  getYesterdaySales
} from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useIntegrations } from "@/lib/useIntegrations";

export default function DashboardPage() {
  const [booting, setBooting] = useState(true);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const { integrations } = useIntegrations();

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const todaySales = getTodaySales();
  const yesterdaySales = getYesterdaySales();
  const lastWeekSales = getSameWeekdayLastWeek();
  const salesSeries = getSalesSeries().map((item) => ({ value: item.total }));
  const appointmentStats = getAppointmentStats();
  const utilization = getUtilization();
  const receivables = getReceivablesSummary();
  const lowStock = getLowStockCount();
  const insights = useMemo(() => getInsights(integrations), [integrations]);

  const revenueDelta = Math.round(((todaySales.total - yesterdaySales.total) / yesterdaySales.total) * 100);
  const weekdayDelta = Math.round(((todaySales.total - lastWeekSales.total) / lastWeekSales.total) * 100);

  const attentionItems = [
    {
      title: "Two pending confirmations",
      detail: "10:30am and 3:00pm slots are still unconfirmed.",
      severity: "High" as const,
      cta: "Send reminders",
      message: "Queued SMS + WhatsApp reminders for pending appointments."
    },
    {
      title: "Color Protect Cream running low",
      detail: "Projected to finish in 5 days.",
      severity: "Medium" as const,
      cta: "Create reorder",
      message: "Drafted reorder for Chromix supplies."
    },
    {
      title: "VIP churn risk rising",
      detail: "3 loyal customers haven’t visited in 45+ days.",
      severity: "Low" as const,
      cta: "Call VIPs",
      message: "Created call list for loyal customers."
    }
  ];

  return (
    <>
      <AnimatePresence>
        {booting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950"
          >
            <div className="text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Booting</p>
              <p className="mt-2 text-2xl font-semibold text-white">Jio Business Pulse…</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900/90 to-slate-950/80 p-6 shadow-soft">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Welcome, Asha</p>
            <h1 className="mt-2 text-2xl font-semibold">Your salon pulse for Tuesday, Feb 3</h1>
            <p className="mt-2 text-sm text-slate-400">
              Revenue is tracking slightly below last week. Let’s fix today’s gaps early.
            </p>
          </div>

          <section className="space-y-4">
            <SectionHeader
              title="Your Business Today"
              subtitle="Glanceable KPIs with context and comparisons"
              action={<Button variant="outline" size="sm">Download report</Button>}
            />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <KpiCard
                title="Today’s Earnings"
                value={formatCurrency(todaySales.total)}
                delta={revenueDelta}
                comparison="vs yesterday"
                insight={`You’re ${weekdayDelta >= 0 ? "ahead" : "behind"} ${Math.abs(weekdayDelta)}% vs last Tuesday.`}
                data={salesSeries}
              />
              <KpiCard
                title="Appointments Today"
                value={`${appointmentStats.confirmed}/${appointmentStats.total}`}
                delta={Math.round((appointmentStats.confirmed / appointmentStats.total) * 100)}
                comparison="confirmed rate"
                insight="Fill two pending slots to hit 100% confirmation."
                data={salesSeries.slice(4)}
              />
              <KpiCard
                title="Utilization"
                value={`${utilization.percent}%`}
                delta={utilization.percent - 78}
                comparison="vs target"
                insight={`${utilization.booked}h booked of ${utilization.available}h available.`}
                data={salesSeries.slice(2)}
              />
              <KpiCard
                title="Receivables Due"
                value={formatCurrency(receivables.total)}
                delta={-12}
                comparison="vs last week"
                insight={`${formatCurrency(receivables.overdue)} overdue, ${formatCurrency(receivables.dueToday)} due today.`}
                data={salesSeries.slice(5)}
              />
              <KpiCard
                title="Low Stock Alerts"
                value={`${lowStock} items`}
                delta={-5}
                comparison="vs last week"
                insight="Color + wax supplies need reorder to avoid stockouts."
                data={salesSeries.slice(1)}
              />
            </div>
          </section>

          <section className="space-y-4">
            <SectionHeader
              title="What Needs Your Attention"
              subtitle="Actionable moments to keep the day on track"
              action={<Button size="sm" variant="secondary">Create task</Button>}
            />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {attentionItems.map((item) => (
                <AttentionCard
                  key={item.title}
                  title={item.title}
                  detail={item.detail}
                  severity={item.severity}
                  cta={item.cta}
                  onClick={() => setActionMessage(item.message)}
                />
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <SectionHeader
              title="Insights Engine"
              subtitle="Rules-driven insights that get richer as you connect data"
              action={<Button size="sm" variant="outline">Review all</Button>}
            />
            <div className="grid gap-4 lg:grid-cols-2">
              {insights.map((insight) => (
                <InsightCard
                  key={insight.id}
                  insight={insight}
                  onAction={(id) => setActionMessage(`Action triggered for ${id}. Task created in your queue.`)}
                />
              ))}
            </div>
          </section>

          <Timeline items={getTimelineItems()} />
        </div>

        <div className="space-y-6">
          <div className="h-[calc(100vh-220px)]">
            <Copilot className="h-full" />
          </div>
          <EmployeeCheckins />
        </div>
      </div>

      <Dialog open={!!actionMessage} onOpenChange={(open) => !open && setActionMessage(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Action queued</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-slate-300">{actionMessage}</p>
          <div className="mt-4 flex gap-2">
            <Button size="sm" variant="secondary">View tasks</Button>
            <Button size="sm" variant="outline" onClick={() => setActionMessage(null)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
