import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <Card className="border-slate-800/80">
      <CardHeader>
        <CardTitle>Settings</CardTitle>
        <p className="text-sm text-slate-400">Team access, notifications, and preferences.</p>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-slate-300">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
          <p className="font-semibold text-white">Notifications</p>
          <p className="text-xs text-slate-500">Daily summaries and alert thresholds.</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
          <p className="font-semibold text-white">Team Access</p>
          <p className="text-xs text-slate-500">Invite managers and set permissions.</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
          <p className="font-semibold text-white">Business Profile</p>
          <p className="text-xs text-slate-500">Salon hours, branding, and payment modes.</p>
        </div>
      </CardContent>
    </Card>
  );
}
