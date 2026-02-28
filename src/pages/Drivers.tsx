import { useState } from "react";
import { Search, Users, AlertTriangle, Shield, Eye, Edit } from "lucide-react";
import { Input } from "@/components/ui/input";
import StatusBadge from "@/components/shared/StatusBadge";
import { mockDrivers } from "@/data/mockData";

const Drivers = () => {
  const [search, setSearch] = useState("");

  const filtered = mockDrivers.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.carrier.toLowerCase().includes(search.toLowerCase())
  );

  const expiringSoon = mockDrivers.filter((d) => d.status === "Expiring Soon").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Driver Management</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          CDL tracking, medical certifications, and compliance
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        <div className="stat-card p-4 text-center">
          <p className="font-display text-xl font-bold text-foreground">{mockDrivers.length}</p>
          <p className="text-[11px] text-muted-foreground">Total Drivers</p>
        </div>
        <div className="stat-card p-4 text-center">
          <p className="font-display text-xl font-bold text-success">{mockDrivers.filter((d) => d.status === "Active").length}</p>
          <p className="text-[11px] text-muted-foreground">Active</p>
        </div>
        <div className="stat-card p-4 text-center">
          <p className="font-display text-xl font-bold text-warning">{expiringSoon}</p>
          <p className="text-[11px] text-muted-foreground">Certs Expiring</p>
        </div>
        <div className="stat-card p-4 text-center">
          <p className="font-display text-xl font-bold text-foreground">100%</p>
          <p className="text-[11px] text-muted-foreground">CDL Compliance</p>
        </div>
      </div>

      {expiringSoon > 0 && (
        <div className="stat-card p-4 glow-border flex items-center gap-3">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <p className="text-xs text-foreground">
            <span className="font-medium text-warning">{expiringSoon} driver(s)</span> have medical certifications expiring within 30 days
          </p>
        </div>
      )}

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search drivers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <div className="stat-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Driver</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Carrier</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">CDL#</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Med Cert Exp</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Status</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Phone</th>
              <th className="p-3 text-center text-xs font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((driver) => (
              <tr key={driver.id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                <td className="p-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-muted-foreground text-xs font-bold font-display">
                      {driver.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <span className="font-medium text-foreground">{driver.name}</span>
                  </div>
                </td>
                <td className="p-3 text-xs text-muted-foreground">{driver.carrier}</td>
                <td className="p-3 font-mono text-xs text-muted-foreground">{driver.cdl}</td>
                <td className="p-3 text-xs text-foreground">{driver.medCertExp}</td>
                <td className="p-3"><StatusBadge status={driver.status} /></td>
                <td className="p-3 text-xs text-muted-foreground">{driver.phone}</td>
                <td className="p-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <button className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    <button className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Drivers;
