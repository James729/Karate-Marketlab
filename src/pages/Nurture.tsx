import React from 'react';
import Layout from '@/components/Layout';
import { 
  MessageSquare, 
  Copy, 
  Send, 
  Zap, 
  ShieldCheck, 
  Trophy,
  Flame
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { showSuccess } from '@/utils/toast';

const templates = [
  {
    title: "The 'Anti-Bully' Value First (WhatsApp)",
    style: "Chris Voss / Labeling",
    content: "Hi [Name], it seems like you're concerned about the rising bullying reports at [School]. Most parents feel helpless when their child is targeted. I've put together a 3-step 'Immediate Response' PDF for Randburg students. Would you like me to send it over? No charge, just want to help the community.",
    icon: ShieldCheck
  },
  {
    title: "The 'Straight Line' Dojo Pitch (Email)",
    style: "Jordan Belfort / Certainty",
    content: "Subject: A quick question about [Child's Name]'s confidence...\n\nHi [Name], James here from Karate Marketlab. Look, I'll be brief. We're opening 5 private slots for our Randburg dojo this month. We don't just teach 'kicking'—we build unbreakable focus. If you're looking to transform [Child's Name]'s discipline in 30 days, let's chat. Are you open to a 5-minute call?",
    icon: Flame
  },
  {
    title: "The 'Jay Abraham' Partnership (SMS)",
    style: "Value Triangulation",
    content: "Hi [Name], I'm working with [Local Gym] to give their members' kids a free 'Confidence Workshop' this Saturday. Since you're a regular there, I wanted to invite you personally. It's high-energy, zero-pressure. Want the booking link?",
    icon: Zap
  },
  {
    title: "The 'Referral Champion' (WhatsApp)",
    style: "Social Proof",
    content: "Hey [Name]! [Child's Name] crushed it in class today. We're launching our 'Student Ambassador' program—if you know one other Randburg parent who wants their kid to have this kind of focus, I'll give you both 50% off next month. Who comes to mind?",
    icon: Trophy
  }
];

const Nurture = () => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showSuccess('Template copied to clipboard!');
  };

  return (
    <Layout>
      <div className="space-y-8">
        <header>
          <h1 className="text-4xl font-black tracking-tighter gold-text-gradient uppercase">Sales Engine</h1>
          <p className="text-primary/60 mt-1">High-conversion, value-first messaging templates.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {templates.map((template, i) => (
            <div key={i} className="p-8 rounded-3xl bg-secondary/30 border border-primary/10 hover:border-primary/30 transition-all flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                    <template.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary">{template.title}</h3>
                    <p className="text-xs font-black uppercase tracking-widest text-primary/40">{template.style}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex-1 p-6 rounded-2xl bg-black/50 border border-primary/5 text-sm text-primary/80 leading-relaxed italic mb-6">
                "{template.content}"
              </div>

              <div className="flex gap-3">
                <Button 
                  onClick={() => copyToClipboard(template.content)}
                  variant="outline" 
                  className="flex-1 rounded-xl border-primary/20 hover:bg-primary/10"
                >
                  <Copy size={16} className="mr-2" /> Copy
                </Button>
                <Button className="flex-1 bg-primary text-black font-bold rounded-xl">
                  <Send size={16} className="mr-2" /> Send Now
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-8 rounded-3xl bg-primary/5 border border-primary/20">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <MessageSquare className="text-primary" />
            Automated Sequence Logic
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/40 border border-primary/5">
              <div className="h-8 w-8 rounded-full bg-primary text-black flex items-center justify-center font-black">1</div>
              <p className="text-sm text-primary/70"><span className="font-bold text-primary">Day 1:</span> Value-first PDF/Video (No pitch)</p>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/40 border border-primary/5">
              <div className="h-8 w-8 rounded-full bg-primary text-black flex items-center justify-center font-black">2</div>
              <p className="text-sm text-primary/70"><span className="font-bold text-primary">Day 3:</span> Case study / Social proof from Randburg parents</p>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/40 border border-primary/5">
              <div className="h-8 w-8 rounded-full bg-primary text-black flex items-center justify-center font-black">3</div>
              <p className="text-sm text-primary/70"><span className="font-bold text-primary">Day 5:</span> The 'Straight Line' invitation to a trial</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Nurture;