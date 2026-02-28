import { useState } from "react";
import { Plus, Search, Phone, Mail, Building2, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const contacts = [
  { id: 1, name: "John Patterson", company: "TQL Logistics", role: "Load Planner", email: "john.p@tql.com", phone: "(555) 111-2222", type: "Broker", lastContact: "2 days ago" },
  { id: 2, name: "Maria Garcia", company: "Lone Star Freight LLC", role: "Owner", email: "maria@lonestarfreight.com", phone: "(555) 333-4444", type: "Carrier", lastContact: "Today" },
  { id: 3, name: "Robert Kim", company: "CH Robinson", role: "Account Manager", email: "r.kim@chrobinson.com", phone: "(555) 555-6666", type: "Broker", lastContact: "1 week ago" },
  { id: 4, name: "Lisa Thompson", company: "Triumph Factoring", role: "Account Rep", email: "lisa.t@triumph.com", phone: "(555) 777-8888", type: "Factoring", lastContact: "3 days ago" },
  { id: 5, name: "Carlos Rodriguez", company: "Ranch House Logistics", role: "Senior Dispatcher", email: "carlos@rhl.com", phone: "(555) 999-0000", type: "Internal", lastContact: "Today" },
  { id: 6, name: "Sarah Williams", company: "High Plains Hauling", role: "Operations Contact", email: "sarah@highplains.com", phone: "(555) 222-3333", type: "Carrier", lastContact: "5 days ago" },
];

const CRM = () => {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");

  const filtered = contacts.filter(
    (c) =>
      (tab === "all" || c.type.toLowerCase() === tab) &&
      (c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.company.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">CRM & Contacts</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage all business relationships in one place
          </p>
        </div>
        <Button className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          Add Contact
        </Button>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="bg-secondary/50 border border-border">
          <TabsTrigger value="all" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">All</TabsTrigger>
          <TabsTrigger value="broker" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Brokers</TabsTrigger>
          <TabsTrigger value="carrier" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Carriers</TabsTrigger>
          <TabsTrigger value="internal" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Internal</TabsTrigger>
          <TabsTrigger value="factoring" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Factoring</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search contacts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((contact) => (
          <div key={contact.id} className="stat-card p-4 hover:border-primary/30 transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold font-display flex-shrink-0">
                {contact.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground text-sm">{contact.name}</p>
                <p className="text-xs text-muted-foreground">{contact.role}</p>
                <p className="text-xs text-primary mt-0.5">{contact.company}</p>
              </div>
              <span className={`text-[10px] font-medium rounded-full px-2 py-0.5 ${
                contact.type === "Broker" ? "bg-accent/10 text-accent" :
                contact.type === "Carrier" ? "bg-primary/10 text-primary" :
                contact.type === "Internal" ? "bg-info/10 text-info" :
                "bg-success/10 text-success"
              }`}>
                {contact.type}
              </span>
            </div>
            <div className="mt-3 space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Mail className="h-3 w-3" />
                <span className="truncate">{contact.email}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Phone className="h-3 w-3" />
                <span>{contact.phone}</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground">Last contact: {contact.lastContact}</span>
              <div className="flex gap-1">
                <button className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
                  <Phone className="h-3.5 w-3.5" />
                </button>
                <button className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
                  <Mail className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CRM;
