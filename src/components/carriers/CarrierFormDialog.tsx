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

interface CarrierFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CarrierFormDialog = ({ open, onOpenChange }: CarrierFormDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-lg">New Carrier Application</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="company" className="mt-2">
          <TabsList className="bg-secondary/50 border border-border">
            <TabsTrigger value="company" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Company</TabsTrigger>
            <TabsTrigger value="equipment" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Equipment</TabsTrigger>
            <TabsTrigger value="insurance" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Insurance</TabsTrigger>
            <TabsTrigger value="payment" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Payment</TabsTrigger>
          </TabsList>

          <TabsContent value="company" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Legal Company Name *</Label>
                <Input className="bg-secondary/50 border-border" placeholder="Enter company name" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">FMCSA MC Number *</Label>
                <Input className="bg-secondary/50 border-border" placeholder="MC-XXXXXX" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">EIN / Tax ID *</Label>
                <Input className="bg-secondary/50 border-border" placeholder="XX-XXXXXXX" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">State of Formation *</Label>
                <Select>
                  <SelectTrigger className="bg-secondary/50 border-border">
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {["TX", "CA", "FL", "IL", "OH", "CO", "GA", "WA"].map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Business Address *</Label>
              <Input className="bg-secondary/50 border-border" placeholder="Street address, City, State ZIP" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Owner / Principal Name *</Label>
                <Input className="bg-secondary/50 border-border" placeholder="Full name" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Owner Email *</Label>
                <Input type="email" className="bg-secondary/50 border-border" placeholder="email@company.com" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Main Phone *</Label>
                <Input className="bg-secondary/50 border-border" placeholder="(555) 123-4567" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Preferred Contact Method</Label>
                <Select>
                  <SelectTrigger className="bg-secondary/50 border-border">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="phone">Phone</SelectItem>
                    <SelectItem value="text">Text</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="equipment" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Number of Active Trucks *</Label>
                <Input type="number" className="bg-secondary/50 border-border" placeholder="0" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Primary Equipment Type *</Label>
                <Select>
                  <SelectTrigger className="bg-secondary/50 border-border">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {["Reefer", "Van", "Flatbed", "Step Deck", "Power Only"].map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Home Base City/State *</Label>
                <Input className="bg-secondary/50 border-border" placeholder="City, ST" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Days Available Per Week</Label>
                <Input type="number" className="bg-secondary/50 border-border" placeholder="5" />
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <Checkbox id="hazmat" />
                <Label htmlFor="hazmat" className="text-xs text-foreground">Hazmat Certified</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="team" />
                <Label htmlFor="team" className="text-xs text-foreground">Team Driving Available</Label>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="insurance" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Auto Liability Insurance Company *</Label>
                <Input className="bg-secondary/50 border-border" placeholder="Insurance company name" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Auto Liability Coverage Limit *</Label>
                <Input className="bg-secondary/50 border-border" placeholder="$750,000 minimum" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Cargo Insurance Company *</Label>
                <Input className="bg-secondary/50 border-border" placeholder="Insurance company name" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Cargo Coverage Limit *</Label>
                <Input className="bg-secondary/50 border-border" placeholder="$100,000 minimum" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Insurance Expiration Date *</Label>
                <Input type="date" className="bg-secondary/50 border-border" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">FMCSA Authority Status *</Label>
                <Select>
                  <SelectTrigger className="bg-secondary/50 border-border">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {["Active", "Pending", "Expired"].map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <p className="text-[11px] text-muted-foreground">
              Upload COI documents, SAFER report, and W-9 after submission.
            </p>
          </TabsContent>

          <TabsContent value="payment" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Payment Method *</Label>
                <Select>
                  <SelectTrigger className="bg-secondary/50 border-border">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {["Factoring", "ACH", "Wire"].map((m) => (
                      <SelectItem key={m} value={m}>{m}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Dispatch Fee Rate (%) *</Label>
                <Input type="number" className="bg-secondary/50 border-border" placeholder="5" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Bank Name</Label>
                <Input className="bg-secondary/50 border-border" placeholder="Bank name (if ACH)" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Factoring Company</Label>
                <Input className="bg-secondary/50 border-border" placeholder="Factoring company (if applicable)" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Minimum Daily Revenue Target</Label>
              <Input className="bg-secondary/50 border-border" placeholder="$1,000" />
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-border">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="border-border text-foreground hover:bg-secondary">
            Cancel
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Submit Application
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CarrierFormDialog;
