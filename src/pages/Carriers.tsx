import { useState } from "react";
import { Plus, Search, Filter, MoreHorizontal, Eye, Edit, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import StatusBadge from "@/components/shared/StatusBadge";
import { mockCarriers } from "@/data/mockData";
import CarrierFormDialog from "@/components/carriers/CarrierFormDialog";

const Carriers = () => {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState("All");

  const statuses = ["All", "Active", "Onboarding", "Suspended"];
  const filtered = mockCarriers.filter(
    (c) =>
      (filterStatus === "All" || c.status === filterStatus) &&
      (c.name.toLowerCase().includes(search.toLowerCase()) || c.mc.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Carriers</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage carrier onboarding, compliance, and operations
          </p>
        </div>
        <Button onClick={() => setShowForm(true)} className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          Add Carrier
        </Button>
      </div>

      {/* Pipeline Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Carriers", value: mockCarriers.length, color: "text-foreground" },
          { label: "Active", value: mockCarriers.filter((c) => c.status === "Active").length, color: "text-success" },
          { label: "Onboarding", value: mockCarriers.filter((c) => c.status === "Onboarding").length, color: "text-primary" },
          { label: "Suspended", value: mockCarriers.filter((c) => c.status === "Suspended").length, color: "text-destructive" },
        ].map((stat) => (
          <div key={stat.label} className="stat-card p-4 text-center">
            <p className={`font-display text-xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-[11px] text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search carriers by name or MC#..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex gap-1">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                filterStatus === s
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "text-muted-foreground hover:bg-secondary"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="stat-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Carrier</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">MC#</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Status</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Equipment</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Trucks</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Region</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Dispatcher</th>
              <th className="p-3 text-center text-xs font-medium text-muted-foreground">OTP</th>
              <th className="p-3 text-right text-xs font-medium text-muted-foreground">Loads</th>
              <th className="p-3 text-center text-xs font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((carrier) => (
              <tr key={carrier.id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                <td className="p-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Truck className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{carrier.name}</p>
                      <p className="text-[11px] text-muted-foreground">{carrier.id}</p>
                    </div>
                  </div>
                </td>
                <td className="p-3 font-mono text-xs text-muted-foreground">{carrier.mc}</td>
                <td className="p-3"><StatusBadge status={carrier.status} /></td>
                <td className="p-3 text-xs text-foreground">{carrier.equipment}</td>
                <td className="p-3 text-xs text-foreground">{carrier.trucks}</td>
                <td className="p-3 text-xs text-muted-foreground">{carrier.region}</td>
                <td className="p-3 text-xs text-foreground">{carrier.dispatcher}</td>
                <td className="p-3 text-center">
                  {carrier.onTimeRate > 0 ? (
                    <span className={`text-xs font-medium ${carrier.onTimeRate >= 90 ? "text-success" : carrier.onTimeRate >= 80 ? "text-warning" : "text-destructive"}`}>
                      {carrier.onTimeRate}%
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </td>
                <td className="p-3 text-right text-xs font-medium text-foreground">{carrier.loads}</td>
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

      <CarrierFormDialog open={showForm} onOpenChange={setShowForm} />
    </div>
  );
};

export default Carriers;
