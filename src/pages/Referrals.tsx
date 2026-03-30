import React from 'react';
import Layout from '@/components/Layout';
import { Trophy, Star, Gift, Users, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const systems = [
  {
    title: "The Student Ambassador",
    reward: "Free Belt Grading + Custom Gi",
    requirement: "Refer 3 friends who join for 3 months.",
    icon: Trophy
  },
  {
    title: "The Parent VIP Circle",
    reward: "R500 Cash Back per Referral",
    requirement: "Refer a new family to the dojo.",
    icon: Star
  },
  {
    title: "The Online Affiliate",
    reward: "30% Recurring Commission",
    requirement: "Share online course link to social groups.",
    icon: Gift
  },
  {
    title: "The School Champion",
    reward: "Free Private Lessons",
    requirement: "Get dojo mentioned in school newsletter.",
    icon: Users
  }
];

const Referrals = () => {
  return (
    <Layout>
      <div className="space-y-8">
        <header>
          <h1 className="text-4xl font-black tracking-tighter gold-text-gradient uppercase">Referral Systems</h1>
          <p className="text-primary/60 mt-1">Automated viral growth for the dojo and online courses.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {systems.map((sys, i) => (
            <div key={i} className="p-8 rounded-3xl bg-secondary/30 border border-primary/10 hover:border-primary/30 transition-all group">
              <div className="flex items-start justify-between mb-6">
                <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                  <sys.icon size={32} />
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary/40">Reward</p>
                  <p className="font-bold text-primary">{sys.reward}</p>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">{sys.title}</h3>
              <p className="text-sm text-primary/60 mb-6">{sys.requirement}</p>
              <Button className="w-full bg-primary/10 border border-primary/20 text-primary hover:bg-primary hover:text-black font-bold rounded-2xl">
                Track Referrals <ArrowUpRight size={16} className="ml-2" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Referrals;