import { DollarSign, Clock, CheckCircle2, AlertTriangle } from "lucide-react";
import { mockLoads } from "@/data/mockData";
import StatusBadge from "@/components/shared/StatusBadge";

const payments = mockLoads.map((load, i) => ({
  loadId: load.id,
  broker: load.broker,
  carrier: load.carrier,
  amount: load.rate,
  dispatchFee: Math.round(load.rate * 0.05),
  status: ["Funded", "Pending", "Submitted", "Funded", "Pending", "Funded", "Funded", "Pending"][i],
  method: ["Factoring", "ACH", "Factoring", "ACH", "Factoring", "Wire", "Factoring", "ACH"][i],
  dueDate: load.deliveryDate,
}));

const Payments = () => {
  const totalFunded = payments.filter((p) => p.status === "Funded").reduce((s, p) => s + p.amount, 0);
  const totalPending = payments.filter((p) => p.status === "Pending").reduce((s, p) => s + p.amount, 0);
  const totalFees = payments.reduce((s, p) => s + p.dispatchFee, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Payments & Invoicing</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Track dispatch fees, factoring, and payment status
        </p>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Funded", value: `$${totalFunded.toLocaleString()}`, icon: <CheckCircle2 className="h-4 w-4" />, color: "text-success" },
          { label: "Pending", value: `$${totalPending.toLocaleString()}`, icon: <Clock className="h-4 w-4" />, color: "text-warning" },
          { label: "Dispatch Fees", value: `$${totalFees.toLocaleString()}`, icon: <DollarSign className="h-4 w-4" />, color: "text-primary" },
          { label: "Overdue", value: "$0", icon: <AlertTriangle className="h-4 w-4" />, color: "text-foreground" },
        ].map((stat) => (
          <div key={stat.label} className="stat-card p-4 flex items-center gap-3">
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

      <div className="stat-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Load ID</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Broker</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Carrier</th>
              <th className="p-3 text-right text-xs font-medium text-muted-foreground">Amount</th>
              <th className="p-3 text-right text-xs font-medium text-muted-foreground">Dispatch Fee</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Method</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Status</th>
              <th className="p-3 text-left text-xs font-medium text-muted-foreground">Due Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.loadId} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                <td className="p-3 font-mono text-xs font-medium text-primary">{p.loadId}</td>
                <td className="p-3 text-xs text-foreground">{p.broker}</td>
                <td className="p-3 text-xs text-muted-foreground">{p.carrier}</td>
                <td className="p-3 text-right text-xs font-medium text-foreground">${p.amount.toLocaleString()}</td>
                <td className="p-3 text-right text-xs text-primary">${p.dispatchFee.toLocaleString()}</td>
                <td className="p-3 text-xs text-muted-foreground">{p.method}</td>
                <td className="p-3">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    p.status === "Funded" ? "bg-success/10 text-success" :
                    p.status === "Submitted" ? "bg-info/10 text-info" :
                    "bg-warning/10 text-warning"
                  }`}>
                    {p.status}
                  </span>
                </td>
                <td className="p-3 text-xs text-muted-foreground">{p.dueDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payments;
