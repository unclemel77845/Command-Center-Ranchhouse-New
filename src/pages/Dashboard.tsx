import {
  Package,
  Truck,
  DollarSign,
  TrendingUp,
  Users,
  AlertTriangle,
  Clock,
  CheckCircle2,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import StatCard from "@/components/dashboard/StatCard";
import StatusBadge from "@/components/shared/StatusBadge";
import {
  revenueData,
  loadStatusDistribution,
  mockLoads,
  recentActivity,
} from "@/data/mockData";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Command Center
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Real-time operations overview · Feb 28, 2026
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Active Loads"
          value="47"
          change={12}
          changeLabel="vs last week"
          icon={<Package className="h-5 w-5" />}
          variant="primary"
        />
        <StatCard
          title="Revenue (MTD)"
          value="$178,400"
          change={8}
          changeLabel="vs last month"
          icon={<DollarSign className="h-5 w-5" />}
          variant="success"
        />
        <StatCard
          title="Active Carriers"
          value="34"
          change={5}
          changeLabel="2 onboarding"
          icon={<Truck className="h-5 w-5" />}
          variant="accent"
        />
        <StatCard
          title="On-Time Rate"
          value="93.2%"
          change={-1.4}
          changeLabel="90-day avg"
          icon={<TrendingUp className="h-5 w-5" />}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 stat-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display text-sm font-semibold text-foreground">
                Revenue & Load Volume
              </h3>
              <p className="text-xs text-muted-foreground">Last 6 months</p>
            </div>
            <div className="flex gap-3 text-[11px]">
              <span className="flex items-center gap-1.5 text-primary">
                <span className="h-2 w-2 rounded-full bg-primary" /> Revenue
              </span>
              <span className="flex items-center gap-1.5 text-success">
                <span className="h-2 w-2 rounded-full bg-success" /> Profit
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(38, 92%, 50%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(38, 92%, 50%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(142, 60%, 45%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(142, 60%, 45%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 18%)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(215, 12%, 55%)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(215, 12%, 55%)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(220, 18%, 13%)",
                  border: "1px solid hsl(220, 14%, 18%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "hsl(210, 20%, 92%)",
                }}
                formatter={(value: number) => [`$${(value).toLocaleString()}`, undefined]}
              />
              <Area type="monotone" dataKey="revenue" stroke="hsl(38, 92%, 50%)" fill="url(#colorRevenue)" strokeWidth={2} />
              <Area type="monotone" dataKey="profit" stroke="hsl(142, 60%, 45%)" fill="url(#colorProfit)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Load Status Distribution */}
        <div className="stat-card p-5">
          <h3 className="font-display text-sm font-semibold text-foreground mb-1">
            Load Status
          </h3>
          <p className="text-xs text-muted-foreground mb-4">Current distribution</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={loadStatusDistribution}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
              >
                {loadStatusDistribution.map((entry, index) => (
                  <Cell key={index} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(220, 18%, 13%)",
                  border: "1px solid hsl(220, 14%, 18%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "hsl(210, 20%, 92%)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
            {loadStatusDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5 text-[11px]">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.fill }} />
                <span className="text-muted-foreground">{item.name}</span>
                <span className="ml-auto font-medium text-foreground">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Active Loads Table */}
        <div className="lg:col-span-2 stat-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-sm font-semibold text-foreground">
              Active Loads
            </h3>
            <a href="/loads" className="text-xs text-primary hover:underline">
              View all →
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-2 text-left font-medium text-muted-foreground">Load ID</th>
                  <th className="pb-2 text-left font-medium text-muted-foreground">Route</th>
                  <th className="pb-2 text-left font-medium text-muted-foreground">Carrier</th>
                  <th className="pb-2 text-left font-medium text-muted-foreground">Status</th>
                  <th className="pb-2 text-right font-medium text-muted-foreground">Rate</th>
                </tr>
              </thead>
              <tbody>
                {mockLoads.slice(0, 6).map((load) => (
                  <tr key={load.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="py-2.5 font-mono font-medium text-primary">{load.id}</td>
                    <td className="py-2.5">
                      <div className="text-foreground">{load.pickup}</div>
                      <div className="text-muted-foreground">→ {load.delivery}</div>
                    </td>
                    <td className="py-2.5 text-foreground">{load.carrier}</td>
                    <td className="py-2.5">
                      <StatusBadge status={load.status} />
                    </td>
                    <td className="py-2.5 text-right font-medium text-foreground">
                      ${load.rate.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="stat-card p-5">
          <h3 className="font-display text-sm font-semibold text-foreground mb-4">
            Recent Activity
          </h3>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex gap-3 rounded-lg p-2 hover:bg-secondary/30 transition-colors"
              >
                <span className="text-lg flex-shrink-0">{activity.icon}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-foreground leading-relaxed">
                    {activity.message}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts Bar */}
      <div className="stat-card p-4 glow-border">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-warning/15">
            <AlertTriangle className="h-4 w-4 text-warning" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium text-foreground">
              3 items need attention
            </p>
            <p className="text-[11px] text-muted-foreground">
              1 medical cert expiring · 1 insurance renewal · 1 payment overdue
            </p>
          </div>
          <a href="/compliance" className="text-xs text-primary hover:underline flex-shrink-0">
            Review →
          </a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
