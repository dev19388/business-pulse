import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function AttentionCard({
  title,
  detail,
  severity,
  cta,
  onClick
}: {
  title: string;
  detail: string;
  severity: "High" | "Medium" | "Low";
  cta: string;
  onClick: () => void;
}) {
  return (
    <Card className="border-slate-800/80">
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold">{title}</h3>
            <p className="text-xs text-slate-400">{detail}</p>
          </div>
          <Badge variant={severity === "High" ? "danger" : severity === "Medium" ? "warning" : "info"}>
            {severity}
          </Badge>
        </div>
        <Button size="sm" variant="outline" onClick={onClick}>
          {cta}
        </Button>
      </CardContent>
    </Card>
  );
}
