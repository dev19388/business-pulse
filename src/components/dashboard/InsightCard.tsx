import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Insight } from "@/lib/mockData";

const severityMap = {
  High: "danger",
  Medium: "warning",
  Low: "info"
} as const;

export function InsightCard({ insight, onAction }: { insight: Insight; onAction: (id: string) => void }) {
  return (
    <Card className="border-slate-800/70">
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-white">{insight.title}</h3>
            <p className="text-xs text-slate-400">{insight.why}</p>
          </div>
          <Badge variant={severityMap[insight.severity]}>{insight.severity}</Badge>
        </div>
        <div className="flex items-center justify-between gap-3">
          <Button size="sm" variant="secondary" onClick={() => onAction(insight.id)}>
            {insight.actionLabel}
          </Button>
          <Link href={insight.link} className="text-xs text-pulse-300 hover:text-pulse-200">
            Drill down
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
