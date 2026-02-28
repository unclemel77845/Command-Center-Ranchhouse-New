import { Shield, AlertTriangle, CheckCircle2, Clock, FileText } from "lucide-react";
import { mockCarriers, mockDrivers } from "@/data/mockData";

const complianceItems = [
  { type: "Medical Cert", entity: "Sarah Chen", carrier: "High Plains Hauling", expDate: "2026-03-10", daysLeft: 10, severity: "critical" },
  { type: "Insurance Renewal", entity: "Summit Line Transport", carrier: "Summit Line Transport", expDate: "2026-04-15", daysLeft: 46, severity: "warning" },
  { type: "SAFER Re-Pull", entity: "Lone Star Freight LLC", carrier: "Lone Star Freight LLC", expDate: "2026-03-15", daysLeft: 15, severity: "warning" },
  { type: "CDL Expiration", entity: "Tom Williams", carrier: "Midwest Express Carriers", expDate: "2026-06-20", daysLeft: 112, severity: "info" },
  { type: "W-9 Verification", entity: "Pacific Ridge Transport", carrier: "Pacific Ridge Transport", expDate: "—", daysLeft: 0, severity: "pending" },
  { type: "DSA Renewal", entity: "Great Basin Trucking", carrier: "Great Basin Trucking", expDate: "2026-05-01", daysLeft: 62, severity: "info" },
];

const Compliance = () => {
  const critical = complianceItems.filter((c) => c.severity === "critical").length;
  const warnings = complianceItems.filter((c) => c.severity === "warning").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Compliance Center</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Insurance, certifications, and regulatory tracking
        </p>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <div className="stat-card p-4 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-destructive/15 text-destructive">
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div>
            <p className="font-display text-lg font-bold text-destructive">{critical}</p>
            <p className="text-[11px] text-muted-foreground">Critical</p>
          </div>
        </div>
        <div className="stat-card p-4 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/15 text-warning">
            <Clock className="h-4 w-4" />
          </div>
          <div>
            <p className="font-display text-lg font-bold text-warning">{warnings}</p>
            <p className="text-[11px] text-muted-foreground">Warnings</p>
          </div>
        </div>
        <div className="stat-card p-4 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/15 text-success">
            <CheckCircle2 className="h-4 w-4" />
          </div>
          <div>
            <p className="font-display text-lg font-bold text-success">{mockCarriers.filter((c) => c.status === "Active").length}</p>
            <p className="text-[11px] text-muted-foreground">Compliant</p>
          </div>
        </div>
        <div className="stat-card p-4 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
            <FileText className="h-4 w-4" />
          </div>
          <div>
            <p className="font-display text-lg font-bold text-foreground">{complianceItems.length}</p>
            <p className="text-[11px] text-muted-foreground">Total Items</p>
          </div>
        </div>
      </div>

      <div className="stat-card overflow-hidden">
        <div className="p-4 border-b border-border bg-secondary/20">
          <h3 className="font-display text-sm font-semibold text-foreground">Compliance Alerts</h3>
        </div>
        <div className="divide-y divide-border/50">
          {complianceItems.map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-4 hover:bg-secondary/20 transition-colors">
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg flex-shrink-0 ${
                item.severity === "critical" ? "bg-destructive/15 text-destructive" :
                item.severity === "warning" ? "bg-warning/15 text-warning" :
                item.severity === "pending" ? "bg-muted text-muted-foreground" :
                "bg-info/15 text-info"
              }`}>
                {item.severity === "critical" ? <AlertTriangle className="h-4 w-4" /> :
                 item.severity === "warning" ? <Clock className="h-4 w-4" /> :
                 item.severity === "pending" ? <FileText className="h-4 w-4" /> :
                 <Shield className="h-4 w-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-foreground">{item.type}</p>
                  <span className={`text-[10px] font-medium rounded-full px-2 py-0.5 ${
                    item.severity === "critical" ? "bg-destructive/10 text-destructive" :
                    item.severity === "warning" ? "bg-warning/10 text-warning" :
                    item.severity === "pending" ? "bg-muted text-muted-foreground" :
                    "bg-info/10 text-info"
                  }`}>
                    {item.severity}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{item.entity} — {item.carrier}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs text-foreground">{item.expDate}</p>
                {item.daysLeft > 0 && (
                  <p className={`text-[11px] ${
                    item.daysLeft <= 15 ? "text-destructive" :
                    item.daysLeft <= 60 ? "text-warning" : "text-muted-foreground"
                  }`}>
                    {item.daysLeft} days left
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Compliance;
