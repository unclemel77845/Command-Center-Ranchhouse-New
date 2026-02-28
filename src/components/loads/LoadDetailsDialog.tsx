import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, Truck, DollarSign, CalendarDays, Clock, Gauge } from "lucide-react";
import { Load } from "@/data/mockData";

interface LoadDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  load: Load | null;
}

const LoadDetailsDialog = ({ open, onOpenChange, load }: LoadDetailsDialogProps) => {
  if (!load) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-lg">Load Details: {load.id}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-4 text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-muted-foreground mb-1">Broker</p>
              <p className="font-medium text-foreground">{load.broker}</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">Carrier</p>
              <p className="font-medium text-foreground">{load.carrier}</p>
            </div>
          </div>

          <Separator className="bg-border" />

          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <div>
              <p className="font-medium text-foreground">{load.pickup}</p>
              <p className="text-xs text-muted-foreground">Pickup Location</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <div>
              <p className="font-medium text-foreground">{load.delivery}</p>
              <p className="text-xs text-muted-foreground">Delivery Location</p>
            </div>
          </div>

          <Separator className="bg-border" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-muted-foreground mb-1">Status</p>
              <Badge variant="outline" className={`text-xs font-medium ${
                load.status === "En Route" ? "bg-yellow-100 text-yellow-800" :
                load.status === "Picked Up" ? "bg-blue-100 text-blue-800" :
                load.status === "Pending" ? "bg-gray-100 text-gray-800" :
                load.status === "Delivered" ? "bg-green-100 text-green-800" :
                load.status === "Completed" ? "bg-purple-100 text-purple-800" :
                "bg-gray-100 text-gray-800"
              }`}>
                {load.status}
              </Badge>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">Equipment</p>
              <p className="font-medium text-foreground flex items-center gap-1">
                <Truck className="h-3.5 w-3.5 text-muted-foreground" /> {load.equipment}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-muted-foreground mb-1">Pickup Date</p>
              <p className="font-medium text-foreground flex items-center gap-1">
                <CalendarDays className="h-3.5 w-3.5 text-muted-foreground" /> {load.pickupDate}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">Delivery Date</p>
              <p className="font-medium text-foreground flex items-center gap-1">
                <CalendarDays className="h-3.5 w-3.5 text-muted-foreground" /> {load.deliveryDate}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-muted-foreground mb-1">Miles</p>
              <p className="font-medium text-foreground flex items-center gap-1">
                <Gauge className="h-3.5 w-3.5 text-muted-foreground" /> {load.miles}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">Rate</p>
              <p className="font-medium text-foreground flex items-center gap-1">
                <DollarSign className="h-3.5 w-3.5 text-muted-foreground" /> ${load.rate.toLocaleString()}
              </p>
            </div>
          </div>

          <Separator className="bg-border" />

          <div>
            <p className="text-muted-foreground mb-1">Driver</p>
            <p className="font-medium text-foreground">{load.driver}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LoadDetailsDialog;
