import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";

import { Load } from "@/data/mockData";

interface LoadFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  load?: Load | null; // Add load prop
}

const LoadFormDialog = ({ open, onOpenChange, load }: LoadFormDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-lg">{load ? "Edit Load" : "Create New Load"}</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="shipment" className="mt-2">
          <TabsList className="bg-secondary/50 border border-border">
            <TabsTrigger value="shipment" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Shipment</TabsTrigger>
            <TabsTrigger value="broker" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Broker & Rate</TabsTrigger>
            <TabsTrigger value="carrier" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Carrier & Driver</TabsTrigger>
            <TabsTrigger value="checklist" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">12-Point Check</TabsTrigger>
          </TabsList>

          <TabsContent value="shipment" className="space-y-4 mt-4">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Commodity / Freight Type *</Label>
              <Input className="bg-secondary/50 border-border" placeholder="e.g., Frozen produce, Dry goods" />
            </div>
            <div className="rounded-lg border border-border p-4 space-y-3">
              <p className="text-xs font-semibold text-foreground">📦 Pickup</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Pickup Address *</Label>
                  <Input className="bg-secondary/50 border-border" placeholder="Full address" defaultValue={load?.pickup} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Shipper Name *</Label>
                  <Input className="bg-secondary/50 border-border" placeholder="Shipper name" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Shipper Phone *</Label>
                  <Input className="bg-secondary/50 border-border" placeholder="(555) 123-4567" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Pickup Date/Time</Label>
                  <Input type="datetime-local" className="bg-secondary/50 border-border" />
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-border p-4 space-y-3">
              <p className="text-xs font-semibold text-foreground">📍 Delivery</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Delivery Address *</Label>
                  <Input className="bg-secondary/50 border-border" placeholder="Full address" defaultValue={load?.delivery} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Receiver Name *</Label>
                  <Input className="bg-secondary/50 border-border" placeholder="Receiver name" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Receiver Phone *</Label>
                  <Input className="bg-secondary/50 border-border" placeholder="(555) 123-4567" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Delivery Date/Time</Label>
                  <Input type="datetime-local" className="bg-secondary/50 border-border" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Loaded Miles *</Label>
                <Input type="number" className="bg-secondary/50 border-border" placeholder="0" defaultValue={load?.miles} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Equipment Required</Label>
                <Select defaultValue={load?.equipment}>
                  <SelectTrigger className="bg-secondary/50 border-border">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {["Reefer", "Van", "Flatbed", "Step Deck", "Power Only"].map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <Checkbox id="hazmat-load" />
                <Label htmlFor="hazmat-load" className="text-xs text-foreground">Hazmat</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="lumper" />
                <Label htmlFor="lumper" className="text-xs text-foreground">Requires Lumper</Label>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="broker" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Broker *</Label>
                <Select defaultValue={load?.broker}>
                  <SelectTrigger className="bg-secondary/50 border-border">
                    <SelectValue placeholder="Select broker" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {["TQL Logistics", "CH Robinson", "XPO Logistics", "Coyote Logistics", "Echo Global", "Landstar"].map((b) => (
                      <SelectItem key={b} value={b}>{b}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Gross Line-Haul Rate *</Label>
                <Input type="number" className="bg-secondary/50 border-border" placeholder="$0.00" defaultValue={load?.rate} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Payment Terms</Label>
                <Input className="bg-secondary/50 border-border" placeholder="e.g., Net 30" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Factorability Status</Label>
                <Select>
                  <SelectTrigger className="bg-secondary/50 border-border">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {["Factored", "Direct Pay", "Pending", "Not Factorable"].map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Special Instructions</Label>
              <Textarea className="bg-secondary/50 border-border min-h-[80px]" placeholder="Any special load requirements..." />
            </div>
          </TabsContent>

          <TabsContent value="carrier" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Assign Carrier *</Label>
                <Select defaultValue={load?.carrier}>
                  <SelectTrigger className="bg-secondary/50 border-border">
                    <SelectValue placeholder="Select carrier" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {["Lone Star Freight LLC", "High Plains Hauling", "Midwest Express Carriers", "Great Basin Trucking"].map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Assign Driver *</Label>
                <Select defaultValue={load?.driver}>
                  <SelectTrigger className="bg-secondary/50 border-border">
                    <SelectValue placeholder="Select driver" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {["Mike Johnson", "Tom Williams", "Alex Rivera", "Sarah Chen", "James Brown"].map((d) => (
                      <SelectItem key={d} value={d}>{d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="checklist" className="space-y-3 mt-4">
            <p className="text-xs text-muted-foreground mb-2">Complete the 12-point compliance checklist before dispatch:</p>
            {[
              "HOS Sufficient - Driver has available hours",
              "Daily Revenue Meets Minimum ($1,000/transit day)",
              "Direction Has Reload Potential",
              "Mileage Verified (within 25mi of RC)",
              "Appointment Achievable with HOS",
              "Shipper Address Verified",
              "Detention Risk Assessed",
              "Driver Assist Confirmed",
              "Lumper Authorization (if required)",
              "Factorability Verified (A/B-rated)",
              "Route Safety Assessed",
              "Documentation Complete (RC accurate)",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2.5 rounded-lg border border-border/50 bg-secondary/20 px-3 py-2">
                <Checkbox id={`check-${i}`} />
                <Label htmlFor={`check-${i}`} className="text-xs text-foreground flex-1">
                  {i + 1}. {item}
                </Label>
              </div>
            ))}
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-border">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="border-border text-foreground hover:bg-secondary">
            Cancel
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => onOpenChange(false)}>
            {load ? "Save Changes" : "Create Load"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LoadFormDialog;
