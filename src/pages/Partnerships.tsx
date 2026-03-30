import React from 'react';
import Layout from '@/components/Layout';
import { Handshake, Zap, Target, Users, ArrowRight, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { showSuccess } from '@/utils/toast';

const templates = [
  {
    title: "The Gym Triangulation",
    description: "Partner with local Randburg gyms. They give their members a free 'Karate Focus' month, you get the leads, they get added value for members.",
    template: "Hi [Gym Owner], I've noticed a lot of your members have kids waiting in the lobby. I want to offer your members a 'VIP Family Confidence' pass—completely free for them, sponsored by my dojo. It makes your gym look like a hero. Interested?"
  },
  {
    title: "The School PTA Fundraiser",
    description: "Donate 100% of the first month's tuition for any student from a specific school back to their PTA fund.",
    template: "Hi [PTA Head], I want to help [School] raise funds for the new [Project]. For every student that joins our 'Focus Program' this month, I'll donate R500 directly to your fund. Can we announce this in the newsletter?"
  },
  {
    title: "The Church/Community Hall",
    description: "Free venue in exchange for teaching their youth group once a month.",
    template: "Hi [Pastor/Manager], I'm looking for a space to run a community anti-bullying workshop. In exchange for using the hall, I'll provide free weekly training for your youth outreach program. It's a win-win for the community."
  }
];

const Partnerships = () => {
  return (
    <Layout>
      <div className="space-y-8">
        <header>
          <h1 className="text-4xl font-black tracking-tighter gold-text-gradient uppercase">Partnership Engine</h1>
          <p className="text-primary/60 mt-1">Jay Abraham style triangulation for rapid growth.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-primary/10 border border-primary/30 flex flex-col items-center text-center">
            <Users className="text-primary mb-4" size={40} />
            <h3 className="text-2xl font-black text-primary">500</h3>
            <p className="text-xs font-bold uppercase tracking-widest text-primary/60">Offline Target</p>
          </div>
          <div className="p-6 rounded-3xl bg-primary/10 border border-primary/30 flex flex-col items-center text-center">
            <Target className="text-primary mb-4" size={40} />
            <h3 className="text-2xl font-black text-primary">5000</h3>
            <p className="text-xs font-bold uppercase tracking-widest text-primary/60">Online Target</p>
          </div>
          <div className="p-6 rounded-3xl bg-primary/10 border border-primary/30 flex flex-col items-center text-center">
            <Zap className="text-primary mb-4" size={40} />
            <h3 className="text-2xl font-black text-primary">R100k</h3>
            <p className="text-xs font-bold uppercase tracking-widest text-primary/60">Monthly Revenue</p>
          </div>
        </div>

        <div className="space-y-6">
          {templates.map((item, i) => (
            <div key={i} className="p-8 rounded-3xl bg-secondary/30 border border-primary/10 hover:border-primary/30 transition-all">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Handshake className="text-primary" />
                    <h3 className="text-xl font-bold text-primary">{item.title}</h3>
                  </div>
                  <p className="text-primary/60 text-sm mb-4">{item.description}</p>
                  <div className="p-4 rounded-2xl bg-black/50 border border-primary/5 italic text-sm text-primary/80">
                    "{item.template}"
                  </div>
                </div>
                <div className="flex flex-col gap-3 shrink-0">
                  <Button 
                    onClick={() => {
                      navigator.clipboard.writeText(item.template);
                      showSuccess('Template copied!');
                    }}
                    variant="outline" 
                    className="rounded-xl border-primary/20"
                  >
                    <Copy size={16} className="mr-2" /> Copy Pitch
                  </Button>
                  <Button className="bg-primary text-black font-bold rounded-xl">
                    Send Proposal <ArrowRight size={16} className="ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Partnerships;