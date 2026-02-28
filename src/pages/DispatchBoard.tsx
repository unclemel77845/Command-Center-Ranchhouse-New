import { MapPin, Truck, Clock, Package } from "lucide-react";
import StatusBadge from "@/components/shared/StatusBadge";
import { mockLoads } from "@/data/mockData";

const activeLoads = mockLoads.filter(
  (l) => l.status === "En Route" || l.status === "Picked Up" || l.status === "Assigned"
);

const DispatchBoard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Dispatch Board</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Live view of all active dispatches
        </p>
      </div>

      {/* Kanban-style columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: "Assigned", status: "Assigned", color: "text-info" },
          { title: "Picked Up", status: "Picked Up", color: "text-accent" },
          { title: "En Route", status: "En Route", color: "text-primary" },
        ].map((col) => {
          const loads = mockLoads.filter((l) => l.status === col.status);
          return (
            <div key={col.status} className="space-y-3">
              <div className="flex items-center gap-2">
                <h3 className={`font-display text-sm font-semibold ${col.color}`}>{col.title}</h3>
                <span className="text-[10px] rounded-full bg-secondary px-2 py-0.5 text-muted-foreground">
                  {loads.length}
                </span>
              </div>
              {loads.map((load) => (
                <div key={load.id} className="stat-card p-4 space-y-3 hover:border-primary/30 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-primary">{load.id}</span>
                    <StatusBadge status={load.status} />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs">
                      <MapPin className="h-3 w-3 text-success" />
                      <span className="text-foreground">{load.pickup}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <MapPin className="h-3 w-3 text-destructive" />
                      <span className="text-foreground">{load.delivery}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Truck className="h-3 w-3" />
                      <span>{load.driver}</span>
                    </div>
                    <span className="font-medium text-foreground">${load.rate.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                    <span>{load.miles} mi</span>
                    <span>{load.equipment}</span>
                    <span>{load.carrier}</span>
                  </div>
                </div>
              ))}
              {loads.length === 0 && (
                <div className="stat-card p-6 text-center">
                  <p className="text-xs text-muted-foreground">No loads</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Recently Delivered */}
      <div className="stat-card p-5">
        <h3 className="font-display text-sm font-semibold text-foreground mb-3">Recently Delivered</h3>
        <div className="space-y-2">
          {mockLoads
            .filter((l) => l.status === "Delivered" || l.status === "Completed")
            .map((load) => (
              <div key={load.id} className="flex items-center gap-4 rounded-lg bg-secondary/20 p-3">
                <span className="font-mono text-xs font-medium text-primary">{load.id}</span>
                <span className="text-xs text-foreground flex-1">{load.pickup} → {load.delivery}</span>
                <span className="text-xs text-muted-foreground">{load.carrier}</span>
                <StatusBadge status={load.status} />
                <span className="text-xs font-medium text-foreground">${load.rate.toLocaleString()}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default DispatchBoard;
