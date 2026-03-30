import React from 'react';
import Layout from '@/components/Layout';
import { Lightbulb, MapPin, Zap, Target } from 'lucide-react';

const tactics = [
  {
    title: "The 'Bowling Club' Stealth Pitch",
    description: "Randburg bowling clubs are full of grandparents. They are the #1 influencers for their grandkids' activities. Run a 'Grandparents Day' demo.",
    impact: "High"
  },
  {
    title: "The 'Neighborhood Watch' Safety Drill",
    description: "Offer a free 30-minute 'Street Safety' talk at the next Residents Association meeting. Collect every parent's number.",
    impact: "Extreme"
  },
  {
    title: "The 'Cubs/Scouts' Badge Program",
    description: "Create a 'Martial Arts' badge for local scout groups. They come to your dojo for one session to earn it. 20% conversion rate.",
    impact: "Medium"
  },
  {
    title: "The 'Randburg Moms' Facebook Value Bomb",
    description: "Don't pitch. Post a video: '3 ways to stop a bully without throwing a punch'. Link to your free PDF.",
    impact: "High"
  }
];

const Marketing = () => {
  return (
    <Layout>
      <div className="space-y-8">
        <header>
          <h1 className="text-4xl font-black tracking-tighter gold-text-gradient uppercase">Overlooked Tactics</h1>
          <p className="text-primary/60 mt-1">Unconventional South African growth strategies.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tactics.map((tactic, i) => (
            <div key={i} className="p-8 rounded-3xl bg-secondary/30 border border-primary/10 hover:border-primary/30 transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-primary">
                  <Lightbulb size={20} />
                  <span className="text-xs font-black uppercase tracking-widest">Strategy {i + 1}</span>
                </div>
                <div className="px-3 py-1 rounded-full bg-primary/10 text-[10px] font-bold text-primary border border-primary/20">
                  Impact: {tactic.impact}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">{tactic.title}</h3>
              <p className="text-sm text-primary/60 leading-relaxed">{tactic.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Marketing;