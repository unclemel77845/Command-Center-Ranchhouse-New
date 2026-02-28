import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { revenueData, mockBrokers, mockCarriers } from "@/data/mockData";

const carrierPerformance = mockCarriers
  .filter((c) => c.status === "Active")
  .map((c) => ({ name: c.name.split(" ").slice(0, 2).join(" "), otp: c.onTimeRate, loads: c.loads }));

const brokerVolume = mockBrokers.map((b) => ({
  name: b.name.split(" ").slice(0, 2).join(" "),
  volume: b.volume / 1000,
  loads: b.totalLoads,
}));

const chartStyle = {
  backgroundColor: "hsl(220, 18%, 13%)",
  border: "1px solid hsl(220, 14%, 18%)",
  borderRadius: "8px",
  fontSize: "12px",
  color: "hsl(210, 20%, 92%)",
};

const Analytics = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Performance metrics and business intelligence
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Revenue Trend */}
        <div className="stat-card p-5">
          <h3 className="font-display text-sm font-semibold text-foreground mb-4">Revenue Trend (6M)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 18%)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(215, 12%, 55%)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(215, 12%, 55%)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip contentStyle={chartStyle} formatter={(v: number) => [`$${v.toLocaleString()}`]} />
              <Line type="monotone" dataKey="revenue" stroke="hsl(38, 92%, 50%)" strokeWidth={2} dot={{ r: 4, fill: "hsl(38, 92%, 50%)" }} />
              <Line type="monotone" dataKey="profit" stroke="hsl(142, 60%, 45%)" strokeWidth={2} dot={{ r: 4, fill: "hsl(142, 60%, 45%)" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Loads by Month */}
        <div className="stat-card p-5">
          <h3 className="font-display text-sm font-semibold text-foreground mb-4">Load Volume (6M)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 18%)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(215, 12%, 55%)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(215, 12%, 55%)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartStyle} />
              <Bar dataKey="loads" fill="hsl(175, 60%, 40%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Carrier On-Time Performance */}
        <div className="stat-card p-5">
          <h3 className="font-display text-sm font-semibold text-foreground mb-4">Carrier On-Time %</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={carrierPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 18%)" />
              <XAxis type="number" tick={{ fontSize: 11, fill: "hsl(215, 12%, 55%)" }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: "hsl(215, 12%, 55%)" }} axisLine={false} tickLine={false} width={120} />
              <Tooltip contentStyle={chartStyle} />
              <Bar dataKey="otp" fill="hsl(38, 92%, 50%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Broker Volume */}
        <div className="stat-card p-5">
          <h3 className="font-display text-sm font-semibold text-foreground mb-4">Broker Volume ($K)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={brokerVolume} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 18%)" />
              <XAxis type="number" tick={{ fontSize: 11, fill: "hsl(215, 12%, 55%)" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: "hsl(215, 12%, 55%)" }} axisLine={false} tickLine={false} width={100} />
              <Tooltip contentStyle={chartStyle} />
              <Bar dataKey="volume" fill="hsl(175, 60%, 40%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
