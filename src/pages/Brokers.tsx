import { useState } from "react";
import { Plus, Search, Building2, Shield, Eye, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import StatusBadge from "@/components/shared/StatusBadge";
import { mockBrokers } from "@/data/mockData";

const Brokers = () => {
  const [search, setSearch] = useState("");

  const filtered = mockBrokers.filter(
    (b) =>
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.mc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Broker Management</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Verification, credit checks, and broker relationships
          </p>
        </div>
        <Button className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          Add Broker
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Brokers", value: mockBrokers.length },
          { label: "A-Rated", value: mockBrokers.filter((b) => b.creditRating === "A").length },
          { label: "Avg Pay Days", value: Math.round(mockBrokers.reduce((s, b) => s + b.avgPayDays, 0) / mockBrokers.length) },
          { label: "Total Volume", value: `$${(mockBrokers.reduce((s, b) => s + b.volume, 0) / 1000).toFixed(0)}k` },
        ].map((stat) => (
          <div key={stat.label} className="stat-card p-4 text-center">
            <p className="font-display text-xl font-bold text-foreground">{stat.value}</p>
            <p className="text-[11px] text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search brokers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground"
        />
      </div>

      {/* Table */}
      <div className="stat-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Broker</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">MC#</th>
              <th className="p-3 text-center text-xs font-medium text-muted-foreground">Credit</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Status</th>
              <th className="p-3 text-right text-xs font-medium text-muted-foreground">Loads</th>
              <th className="p-3 text-right text-xs font-medium text-muted-foreground">Avg Pay Days</th>
              <th className="p-3 text-right text-xs font-medium text-muted-foreground">Volume</th>
              <th className="p-3 text-center text-xs font-medium text-muted-foreground">Risk</th>
              <th className="p-3 text-center text-xs font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((broker) => (
              <tr key={broker.id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                <td className="p-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <span className="font-medium text-foreground">{broker.name}</span>
                  </div>
                </td>
                <td className="p-3 font-mono text-xs text-muted-foreground">{broker.mc}</td>
                <td className="p-3 text-center">
                  <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                    broker.creditRating === "A"
                      ? "bg-success/15 text-success"
                      : broker.creditRating === "B"
                      ? "bg-warning/15 text-warning"
                      : "bg-destructive/15 text-destructive"
                  }`}>
                    {broker.creditRating}
                  </span>
                </td>
                <td className="p-3"><StatusBadge status={broker.status} /></td>
                <td className="p-3 text-right text-xs text-foreground">{broker.totalLoads}</td>
                <td className="p-3 text-right text-xs text-muted-foreground">{broker.avgPayDays}d</td>
                <td className="p-3 text-right text-xs font-medium text-foreground">${(broker.volume / 1000).toFixed(0)}k</td>
                <td className="p-3 text-center">
                  <span className={`text-xs font-medium ${
                    broker.riskScore <= 3 ? "text-success" : broker.riskScore <= 6 ? "text-warning" : "text-destructive"
                  }`}>
                    {broker.riskScore}/10
                  </span>
                </td>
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

export default Brokers;
