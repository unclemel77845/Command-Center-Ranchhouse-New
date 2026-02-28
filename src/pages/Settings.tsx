import { Settings as SettingsIcon, User, Bell, Shield, Database, Globe } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

const Settings = () => {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          System configuration and preferences
        </p>
      </div>

      {/* Company */}
      <div className="stat-card p-5 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Globe className="h-4 w-4 text-primary" />
          <h3 className="font-display text-sm font-semibold text-foreground">Company Profile</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Company Name</Label>
            <Input defaultValue="Ranch House Logistics" className="bg-secondary/50 border-border" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">MC Number</Label>
            <Input defaultValue="MC-XXXXXX" className="bg-secondary/50 border-border" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Primary Email</Label>
            <Input defaultValue="operations@ranchhouselogistics.com" className="bg-secondary/50 border-border" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Phone</Label>
            <Input defaultValue="(555) 000-0000" className="bg-secondary/50 border-border" />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="stat-card p-5 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Bell className="h-4 w-4 text-primary" />
          <h3 className="font-display text-sm font-semibold text-foreground">Notifications</h3>
        </div>
        {[
          { label: "Insurance expiration alerts", desc: "60 and 30 days before expiry", default: true },
          { label: "Medical cert expiration", desc: "30 and 15 days before expiry", default: true },
          { label: "Payment overdue alerts", desc: "After 72 hours past due", default: true },
          { label: "Load status updates", desc: "Pickup, delivery, and POD confirmations", default: false },
          { label: "Broker credit re-check reminders", desc: "Every 90 days", default: true },
        ].map((setting) => (
          <div key={setting.label} className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm text-foreground">{setting.label}</p>
              <p className="text-xs text-muted-foreground">{setting.desc}</p>
            </div>
            <Switch defaultChecked={setting.default} />
          </div>
        ))}
      </div>

      {/* Dispatch */}
      <div className="stat-card p-5 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Database className="h-4 w-4 text-primary" />
          <h3 className="font-display text-sm font-semibold text-foreground">Dispatch Defaults</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Default Dispatch Fee (%)</Label>
            <Input type="number" defaultValue="5" className="bg-secondary/50 border-border" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Min Daily Revenue Target</Label>
            <Input defaultValue="$1,000" className="bg-secondary/50 border-border" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Payment Hold Threshold (days)</Label>
            <Input type="number" defaultValue="72" className="bg-secondary/50 border-border" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Credit Re-Check Interval (days)</Label>
            <Input type="number" defaultValue="90" className="bg-secondary/50 border-border" />
          </div>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          Save Settings
        </Button>
      </div>
    </div>
  );
};

export default Settings;
