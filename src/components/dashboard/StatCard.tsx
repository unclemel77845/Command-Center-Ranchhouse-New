import { ReactNode } from "react";
import { ArrowUp, ArrowDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: ReactNode;
  variant?: "default" | "primary" | "accent" | "success";
}

const StatCard = ({ title, value, change, changeLabel, icon, variant = "default" }: StatCardProps) => {
  const isPositive = change && change > 0;

  return (
    <div className="stat-card p-5 animate-fade-up">
      <div className="flex items-start justify-between mb-4">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg ${
            variant === "primary"
              ? "bg-primary/15 text-primary"
              : variant === "accent"
              ? "bg-accent/15 text-accent"
              : variant === "success"
              ? "bg-success/15 text-success"
              : "bg-secondary text-muted-foreground"
          }`}
        >
          {icon}
        </div>
        {change !== undefined && (
          <div
            className={`flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-medium ${
              isPositive
                ? "bg-success/10 text-success"
                : "bg-destructive/10 text-destructive"
            }`}
          >
            {isPositive ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
            {Math.abs(change)}%
          </div>
        )}
      </div>
      <p className="text-2xl font-display font-bold text-foreground animate-count-up">
        {value}
      </p>
      <p className="text-xs text-muted-foreground mt-1">
        {title}
        {changeLabel && <span className="text-muted-foreground/60"> · {changeLabel}</span>}
      </p>
    </div>
  );
};

export default StatCard;
