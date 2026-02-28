interface StatusBadgeProps {
  status: string;
  size?: "sm" | "md";
}

const statusStyles: Record<string, string> = {
  "Active": "bg-success/10 text-success border-success/20",
  "En Route": "bg-primary/10 text-primary border-primary/20",
  "Picked Up": "bg-accent/10 text-accent border-accent/20",
  "Pending": "bg-info/10 text-info border-info/20",
  "Assigned": "bg-info/10 text-info border-info/20",
  "Delivered": "bg-success/10 text-success border-success/20",
  "Completed": "bg-muted text-muted-foreground border-border",
  "Onboarding": "bg-primary/10 text-primary border-primary/20",
  "Suspended": "bg-destructive/10 text-destructive border-destructive/20",
  "Approved": "bg-success/10 text-success border-success/20",
  "Under Review": "bg-warning/10 text-warning border-warning/20",
  "Blacklisted": "bg-destructive/10 text-destructive border-destructive/20",
  "Expiring Soon": "bg-warning/10 text-warning border-warning/20",
  "Hold": "bg-destructive/10 text-destructive border-destructive/20",
};

const StatusBadge = ({ status, size = "sm" }: StatusBadgeProps) => {
  const style = statusStyles[status] || "bg-secondary text-secondary-foreground border-border";

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium ${style} ${
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs"
      }`}
    >
      <span
        className={`mr-1.5 inline-block rounded-full ${
          size === "sm" ? "h-1.5 w-1.5" : "h-2 w-2"
        } ${
          status === "Active" || status === "Delivered" || status === "Completed" || status === "Approved"
            ? "bg-success"
            : status === "En Route" || status === "Onboarding" || status === "Picked Up"
            ? "bg-primary"
            : status === "Pending" || status === "Assigned"
            ? "bg-info"
            : status === "Suspended" || status === "Blacklisted" || status === "Hold"
            ? "bg-destructive"
            : status === "Under Review" || status === "Expiring Soon"
            ? "bg-warning"
            : "bg-muted-foreground"
        }`}
      />
      {status}
    </span>
  );
};

export default StatusBadge;
