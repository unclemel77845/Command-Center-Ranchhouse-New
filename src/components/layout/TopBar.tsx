import { Bell, Plus, Wifi, WifiOff } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const TopBar = () => {
  const [isOnline, setIsOnline] = useState(true);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background/80 backdrop-blur-xl px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setIsOnline(!isOnline)}
          className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
            isOnline
              ? "bg-success/10 text-success"
              : "bg-destructive/10 text-destructive"
          }`}
        >
          {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
          {isOnline ? "Online" : "Offline"}
        </button>
      </div>

      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" className="h-8 gap-1.5 text-xs border-border bg-secondary/50 text-foreground hover:bg-secondary">
          <Plus className="h-3.5 w-3.5" />
          New Load
        </Button>
        <button className="relative flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
            3
          </span>
        </button>
      </div>
    </header>
  );
};

export default TopBar;
