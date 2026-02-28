import { FileText, Upload, Search, Download, Eye, Trash2 } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const documents = [
  { id: 1, name: "Lone Star Freight - DSA.pdf", type: "Dispatch Agreement", carrier: "Lone Star Freight LLC", date: "2025-11-15", size: "245 KB" },
  { id: 2, name: "TQL Logistics - SAFER Report.pdf", type: "SAFER Report", carrier: "TQL Logistics", date: "2026-02-20", size: "128 KB" },
  { id: 3, name: "Midwest Express - COI Auto.pdf", type: "Insurance COI", carrier: "Midwest Express Carriers", date: "2026-01-10", size: "312 KB" },
  { id: 4, name: "High Plains - W9.pdf", type: "W-9 Form", carrier: "High Plains Hauling", date: "2025-12-05", size: "89 KB" },
  { id: 5, name: "Great Basin - ACH Auth.pdf", type: "ACH Authorization", carrier: "Great Basin Trucking", date: "2025-10-22", size: "156 KB" },
  { id: 6, name: "Pacific Ridge - Application.pdf", type: "Carrier Application", carrier: "Pacific Ridge Transport", date: "2026-02-25", size: "421 KB" },
  { id: 7, name: "Load LD-10427 - BOL.pdf", type: "Bill of Lading", carrier: "Great Basin Trucking", date: "2026-02-24", size: "178 KB" },
  { id: 8, name: "Load LD-10424 - POD.pdf", type: "Proof of Delivery", carrier: "High Plains Hauling", date: "2026-02-27", size: "234 KB" },
];

const Documents = () => {
  const [search, setSearch] = useState("");

  const filtered = documents.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.type.toLowerCase().includes(search.toLowerCase()) ||
      d.carrier.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Document Center</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            All carrier, broker, and load documents
          </p>
        </div>
        <Button className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90">
          <Upload className="h-4 w-4" />
          Upload Document
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Documents", value: documents.length },
          { label: "Agreements", value: documents.filter((d) => d.type.includes("Agreement") || d.type.includes("Dispatch")).length },
          { label: "Insurance", value: documents.filter((d) => d.type.includes("Insurance") || d.type.includes("COI")).length },
          { label: "Load Docs", value: documents.filter((d) => d.type.includes("BOL") || d.type.includes("POD") || d.type.includes("Lading") || d.type.includes("Delivery")).length },
        ].map((stat) => (
          <div key={stat.label} className="stat-card p-4 text-center">
            <p className="font-display text-xl font-bold text-foreground">{stat.value}</p>
            <p className="text-[11px] text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search documents..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <div className="stat-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Document</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Type</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Entity</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Date</th>
              <th className="p-3 text-right text-xs font-medium text-muted-foreground">Size</th>
              <th className="p-3 text-center text-xs font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((doc) => (
              <tr key={doc.id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                <td className="p-3">
                  <div className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-foreground text-xs font-medium">{doc.name}</span>
                  </div>
                </td>
                <td className="p-3 text-xs text-muted-foreground">{doc.type}</td>
                <td className="p-3 text-xs text-foreground">{doc.carrier}</td>
                <td className="p-3 text-xs text-muted-foreground">{doc.date}</td>
                <td className="p-3 text-right text-xs text-muted-foreground">{doc.size}</td>
                <td className="p-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <button className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    <button className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
                      <Download className="h-3.5 w-3.5" />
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

export default Documents;
