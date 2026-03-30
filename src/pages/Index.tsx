import React, { useEffect } from 'react';
import Layout from '@/components/Layout';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, initDefaults } from '@/lib/db';
import { 
  TrendingUp, 
  Users, 
  Globe, 
  DollarSign, 
  CheckCircle2, 
  ArrowUpRight,
  Calendar
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

const Index = () => {
  const goals = useLiveQuery(() => db.goals.toArray());
  const leads = useLiveQuery(() => db.leads.limit(5).reverse().toArray());

  useEffect(() => {
    initDefaults();
  }, []);

  const stats = [
    { label: 'Offline Students', value: goals?.[0]?.current || 0, target: 500, icon: Users, color: '#D4AF37' },
    { label: 'Online Students', value: goals?.[1]?.current || 0, target: 5000, icon: Globe, color: '#D4AF37' },
    { label: 'Monthly Revenue', value: `R${(goals?.[2]?.current || 0).toLocaleString()}`, target: 'R100k', icon: DollarSign, color: '#D4AF37' },
    { label: 'Privates/Month', value: goals?.[3]?.current || 0, target: 100, icon: CheckCircle2, color: '#D4AF37' },
  ];

  const chartData = goals?.map(g => ({
    name: g.label.split(' ')[0],
    current: g.current,
    target: g.target,
    percentage: Math.round((g.current / g.target) * 100)
  })) || [];

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-700">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tighter gold-text-gradient uppercase">Dojo Command Center</h1>
            <p className="text-primary/60 mt-1">Welcome back, James. Let's hit that R100k target.</p>
          </div>
          <div className="flex items-center gap-3 bg-primary/10 border border-primary/20 px-4 py-2 rounded-2xl">
            <Calendar size={18} className="text-primary" />
            <span className="text-sm font-bold">{new Date().toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' })}</span>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="p-6 rounded-3xl bg-secondary/50 border border-primary/20 hover:border-primary/50 transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-2xl bg-primary/10 group-hover:bg-primary group-hover:text-black transition-colors">
                  <stat.icon size={24} />
                </div>
                <span className="text-xs font-bold text-primary/40 uppercase tracking-widest">Target: {stat.target}</span>
              </div>
              <h3 className="text-3xl font-black text-primary">{stat.value}</h3>
              <p className="text-sm text-primary/60 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Progress Chart */}
          <div className="lg:col-span-2 p-8 rounded-3xl bg-secondary/30 border border-primary/10">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <TrendingUp className="text-primary" />
                Growth Analytics
              </h2>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="name" stroke="#D4AF37" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#000', border: '1px solid #D4AF37', borderRadius: '12px' }}
                    itemStyle={{ color: '#D4AF37' }}
                  />
                  <Bar dataKey="percentage" radius={[10, 10, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill="#D4AF37" fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="p-8 rounded-3xl bg-secondary/30 border border-primary/10">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Users className="text-primary" />
              Recent Leads
            </h2>
            <div className="space-y-4">
              {leads && leads.length > 0 ? leads.map((lead) => (
                <div key={lead.id} className="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-primary/5 hover:border-primary/20 transition-colors">
                  <div>
                    <p className="font-bold text-primary">{lead.name}</p>
                    <p className="text-xs text-primary/40">{lead.source}</p>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-primary/10 text-[10px] font-bold uppercase tracking-tighter border border-primary/20">
                    {lead.status}
                  </div>
                </div>
              )) : (
                <div className="text-center py-10 text-primary/40 italic">
                  No leads yet. Start scraping!
                </div>
              )}
              <button className="w-full py-3 rounded-2xl border border-primary/20 text-sm font-bold hover:bg-primary hover:text-black transition-all flex items-center justify-center gap-2">
                View All Leads <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Daily Tasks */}
        <div className="p-8 rounded-3xl bg-primary/5 border border-primary/20">
          <h2 className="text-xl font-bold mb-6">James's Daily High-Impact Tasks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Call 5 high-intent school leads in Randburg",
              "Send Anti-Bullying pitch to 3 local PTAs",
              "Follow up with gym partnership proposals",
              "Post 1 value-first drill video to parents group",
              "Review conversion metrics for online course"
            ].map((task, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-black/60 border border-primary/10">
                <div className="mt-1 h-5 w-5 rounded-full border-2 border-primary flex items-center justify-center shrink-0">
                  <div className="h-2 w-2 bg-primary rounded-full opacity-0 hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-sm font-medium text-primary/80">{task}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;