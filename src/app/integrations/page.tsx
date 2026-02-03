"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { useIntegrations } from "@/lib/useIntegrations";

export default function IntegrationsPage() {
  const { integrations, connect } = useIntegrations();
  const [selected, setSelected] = useState<null | (typeof integrations)[number]>(null);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <Card className="border-slate-800/80">
        <CardHeader>
          <CardTitle>Integrations</CardTitle>
          <p className="text-sm text-slate-400">
            Simulate connecting data sources to unlock richer insights.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {integrations.map((integration) => (
            <div
              key={integration.key}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4"
            >
              <div>
                <p className="font-semibold text-white">{integration.label}</p>
                <p className="text-xs text-slate-500">
                  {integration.connected ? `Last sync ${integration.lastSync}` : "Not connected"}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-xs text-slate-300">
                  {integration.connected ? `${integration.coverageScore}% data coverage` : "Locked"}
                </div>
                <Button
                  size="sm"
                  variant={integration.connected ? "secondary" : "gradient"}
                  onClick={() => setSelected(integration)}
                >
                  {integration.connected ? "Manage" : "Connect"}
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-slate-800/80">
        <CardHeader>
          <CardTitle>Integration Moat</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-300">
          <p>POS + CRM unlocks churn prediction and VIP lifecycle insights.</p>
          <p>POS + Accounting unlocks cash collection gap detection.</p>
          <p>Inventory + POS enables auto-reorder suggestions.</p>
        </CardContent>
      </Card>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selected?.label}</DialogTitle>
            <DialogDescription>
              {selected?.connected
                ? "Manage your connection settings and sync cadence."
                : "Authorize Jio Business Pulse to read your data securely."}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-4 text-sm text-slate-300">
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
              <p className="font-semibold text-white">OAuth Connection</p>
              <p className="text-xs text-slate-500">Simulated authentication flow.</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
              <p className="font-semibold text-white">Data Coverage</p>
              <p className="text-xs text-slate-500">
                {selected?.connected ? `${selected?.coverageScore}% of fields mapped.` : "Connect to start mapping fields."}
              </p>
            </div>
            <div className="flex gap-2">
              {selected?.connected ? (
                <>
                  <Button size="sm" variant="secondary">
                    Refresh sync
                  </Button>
                  <Button size="sm" variant="outline">
                    Disconnect
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  variant="gradient"
                  onClick={() => {
                    if (selected) connect(selected.key);
                    setSelected(null);
                  }}
                >
                  Connect now
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
