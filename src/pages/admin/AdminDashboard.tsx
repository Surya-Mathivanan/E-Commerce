import { useDashboardStats } from "@/hooks/useOrders";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ShoppingBag, Package, Truck } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

export default function AdminDashboard() {
  const { data, isLoading } = useDashboardStats();
  const formatter = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

  if (isLoading || !data) {
    return <div className="animate-pulse">Loading dashboard...</div>;
  }

  const PIE_COLORS = ['#D4AF37', '#FF4FA3', '#4ade80', '#60a5fa', '#f87171'];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-serif text-[#D4AF37] uppercase tracking-widest">Command Center</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-[#111111] border-white/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Total Revenue</CardTitle>
            <DollarSign className="w-4 h-4 text-[#D4AF37]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-serif text-white">{formatter.format(data.total_revenue)}</div>
          </CardContent>
        </Card>
        
        <Card className="bg-[#111111] border-white/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Total Orders</CardTitle>
            <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-serif text-white">{data.total_orders}</div>
          </CardContent>
        </Card>
        
        <Card className="bg-[#111111] border-white/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Pending</CardTitle>
            <Package className="w-4 h-4 text-[#FF4FA3]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-serif text-white">{data.pending_orders}</div>
          </CardContent>
        </Card>

        <Card className="bg-[#111111] border-white/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Delivered</CardTitle>
            <Truck className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-serif text-white">{data.delivered_orders}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-[#111111] border-white/10">
          <CardHeader>
            <CardTitle className="text-sm uppercase tracking-widest text-white font-serif">Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.monthly_revenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="month" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                <Tooltip 
                  cursor={{fill: '#222'}} 
                  contentStyle={{ backgroundColor: '#111', borderColor: '#333', color: '#fff' }} 
                  formatter={(val: number) => formatter.format(val)} 
                />
                <Bar dataKey="revenue" fill="#D4AF37" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-[#111111] border-white/10">
          <CardHeader>
            <CardTitle className="text-sm uppercase tracking-widest text-white font-serif">Orders by Status</CardTitle>
          </CardHeader>
          <CardContent className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.orders_by_status}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="count"
                  nameKey="status"
                >
                  {data.orders_by_status.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111', borderColor: '#333', color: '#fff', textTransform: 'capitalize' }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-[#111111] border-white/10 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm uppercase tracking-widest text-white font-serif">Daily Order Volume (30 Days)</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.daily_orders}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="date" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111', borderColor: '#333', color: '#fff' }} 
                />
                <Line type="monotone" dataKey="count" stroke="#D4AF37" strokeWidth={2} dot={false} activeDot={{r: 6, fill: '#D4AF37'}} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
