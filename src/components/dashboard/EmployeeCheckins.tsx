import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { employeeCheckins } from "@/lib/mockData";

export function EmployeeCheckins() {
  return (
    <Card className="border-slate-800/80">
      <CardHeader>
        <CardTitle className="text-lg">Employee Check-ins</CardTitle>
        <p className="text-sm text-slate-400">Live status for today’s team</p>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid gap-2">
          {employeeCheckins.map((employee) => (
            <div
              key={employee.id}
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    employee.status === "Checked-in" ? "bg-emerald-400" : "bg-rose-400"
                  }`}
                />
                <div>
                  <p className="font-semibold text-white">{employee.name}</p>
                  <p className="text-xs text-slate-500">{employee.role}</p>
                </div>
              </div>
              <div className="text-xs text-slate-300">
                {employee.time ? employee.time : "Not checked in"}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
