import { useState } from "react";
import { Plus, Search, MapPin, Clock, DollarSign, Eye, Edit, Sparkles, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import StatusBadge from "@/components/shared/StatusBadge";
import { mockLoads, Load } from "@/data/mockData";
import LoadFormDialog from "@/components/loads/LoadFormDialog";
import AIInsightsDialog from "@/components/loads/AIInsightsDialog";
import DocumentManagementDialog from "@/components/loads/DocumentManagementDialog";

const Loads = () => {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [showAIInsights, setShowAIInsights] = useState(false);
  const [showDocuments, setShowDocuments] = useState(false);
  const [selectedLoad, setSelectedLoad] = useState<Load | null>(null);
  const [filterStatus, setFilterStatus] = useState("All");

  const handleEdit = (load: Load) => {
    setSelectedLoad(load);
    setShowForm(true);
  };

  const handleAIInsights = (load: Load) => {
    setSelectedLoad(load);
    setShowAIInsights(true);
  };

  const handleDocuments = (load: Load) => {
    setSelectedLoad(load);
    setShowDocuments(true);
  };

  const handleCreateNew = () => {
    setSelectedLoad(null);
    setShowForm(true);
  };

  const statuses = ["All", "Pending", "Assigned", "Picked Up", "En Route", "Delivered", "Completed"];
  const filtered = mockLoads.filter(
    (l) =>
      (filterStatus === "All" || l.status === filterStatus) &&
      (l.id.toLowerCase().includes(search.toLowerCase()) ||
        l.broker.toLowerCase().includes(search.toLowerCase()) ||
        l.carrier.toLowerCase().includes(search.toLowerCase()))
  );

  const totalRevenue = mockLoads.reduce((sum, l) => sum + l.rate, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Load Management</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Track and manage all loads through their lifecycle
          </p>
        </div>
        <Button onClick={handleCreateNew} className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          Create Load
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Loads", value: mockLoads.length, icon: <MapPin className="h-4 w-4" />, color: "text-foreground", filter: "All" },
          { label: "In Transit", value: mockLoads.filter((l) => l.status === "En Route" || l.status === "Picked Up").length, icon: <Clock className="h-4 w-4" />, color: "text-primary", filter: "En Route" },
          { label: "Pending Dispatch", value: mockLoads.filter((l) => l.status === "Pending").length, icon: <MapPin className="h-4 w-4" />, color: "text-info", filter: "Pending" },
          { label: "Total Revenue", value: `$${totalRevenue.toLocaleString()}`, icon: <DollarSign className="h-4 w-4" />, color: "text-success", filter: "All" },
        ].map((stat) => (
          <div 
            key={stat.label} 
            className="stat-card p-4 flex items-center gap-3 cursor-pointer hover:bg-secondary/50 transition-colors"
            onClick={() => setFilterStatus(stat.filter)}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
              {stat.icon}
            </div>
            <div>
              <p className={`font-display text-lg font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-[11px] text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by load ID, broker, or carrier..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex gap-1 overflow-x-auto">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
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
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Load ID</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Route</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Broker</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Carrier / Driver</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Equipment</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Status</th>
              <th className="p-3 text-right text-xs font-medium text-muted-foreground">Miles</th>
              <th className="p-3 text-right text-xs font-medium text-muted-foreground">Rate</th>
              <th className="p-3 text-center text-xs font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((load) => (
              <tr key={load.id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                <td className="p-3 font-mono text-xs font-medium text-primary">{load.id}</td>
                <td className="p-3">
                  <div className="text-xs text-foreground">{load.pickup}</div>
                  <div className="text-[11px] text-muted-foreground">→ {load.delivery}</div>
                </td>
                <td className="p-3 text-xs text-foreground">{load.broker}</td>
                <td className="p-3">
                  <div className="text-xs text-foreground">{load.carrier}</div>
                  <div className="text-[11px] text-muted-foreground">{load.driver}</div>
                </td>
                <td className="p-3 text-xs text-muted-foreground">{load.equipment}</td>
                <td className="p-3"><StatusBadge status={load.status} /></td>
                <td className="p-3 text-right text-xs text-muted-foreground">{load.miles}</td>
                <td className="p-3 text-right text-xs font-medium text-foreground">${load.rate.toLocaleString()}</td>
                <td className="p-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <button 
                      onClick={() => handleAIInsights(load)}
                      className="rounded p-1 text-primary hover:bg-primary/10 transition-colors"
                      title="AI Insights"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                    </button>
                    <button 
                      onClick={() => handleDocuments(load)}
                      className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                      title="Documents"
                    >
                      <FileText className="h-3.5 w-3.5" />
                    </button>
                    <button 
                      onClick={() => handleEdit(load)}
                      className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                      title="Edit Load"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <LoadFormDialog open={showForm} onOpenChange={setShowForm} load={selectedLoad} />
      <AIInsightsDialog open={showAIInsights} onOpenChange={setShowAIInsights} load={selectedLoad} />
      <DocumentManagementDialog open={showDocuments} onOpenChange={setShowDocuments} load={selectedLoad} />
    </div>
  );
};

export default Loads;
