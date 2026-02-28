import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CloudRain, Map, AlertTriangle, CheckCircle2 } from "lucide-react";

import { Load } from "@/data/mockData";

interface AIInsightsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  load: Load | null;
}

const AIInsightsDialog = ({ open, onOpenChange, load }: AIInsightsDialogProps) => {
  if (!load) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-lg flex items-center gap-2">
            <span className="text-primary">✨ AI Insights</span> for {load.id}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-border p-4 bg-secondary/30">
              <div className="flex items-center gap-2 mb-3">
                <CloudRain className="h-4 w-4 text-info" />
                <h3 className="font-semibold text-sm">Weather Forecast</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Expected heavy rain along I-80 near the delivery location tomorrow afternoon. 
                Recommend adjusting arrival time by +2 hours to ensure safety.
              </p>
            </div>

            <div className="rounded-lg border border-border p-4 bg-secondary/30">
              <div className="flex items-center gap-2 mb-3">
                <Map className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-sm">Routing Optimization</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Current route has a 15% higher fuel consumption due to elevation changes. 
                Alternate route via US-30 saves approximately $45 in fuel costs.
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-border p-4 bg-secondary/30">
            <h3 className="font-semibold text-sm mb-3">Risk Assessment</h3>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-warning shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium">Detention Risk: High</p>
                  <p className="text-[11px] text-muted-foreground">Historical data shows this receiver averages 3.5 hours for unloading on Fridays.</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium">Carrier Reliability: Excellent</p>
                  <p className="text-[11px] text-muted-foreground">{load.carrier} has a 98% on-time delivery rate for similar routes.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AIInsightsDialog;
