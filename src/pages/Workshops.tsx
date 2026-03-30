import React from 'react';
import Layout from '@/components/Layout';
import { 
  ShieldAlert, 
  Presentation, 
  FileText, 
  Video, 
  Download,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const Workshops = () => {
  return (
    <Layout>
      <div className="space-y-8">
        <header>
          <h1 className="text-4xl font-black tracking-tighter gold-text-gradient uppercase">Workshop Pitcher</h1>
          <p className="text-primary/60 mt-1">Automated school outreach and presentation assets.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Pitch Assets */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-8 rounded-3xl bg-secondary/30 border border-primary/10">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Presentation className="text-primary" />
                Anti-Bullying Workshop Package
              </h2>
              <p className="text-primary/70 mb-8 leading-relaxed">
                A complete, ready-to-present workshop designed for South African schools. 
                Focuses on immediate actionable steps for students and teachers.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-black/50 border border-primary/10 hover:border-primary/30 transition-all group">
                  <Video className="text-primary mb-4 group-hover:scale-110 transition-transform" size={32} />
                  <h3 className="font-bold mb-2">Video Scripts</h3>
                  <p className="text-xs text-primary/50">High-energy scripts for dojo footage and drills.</p>
                  <Button variant="link" className="p-0 h-auto text-primary mt-4 font-bold">Download PDF <ArrowRight size={14} className="ml-1" /></Button>
                </div>
                <div className="p-6 rounded-2xl bg-black/50 border border-primary/10 hover:border-primary/30 transition-all group">
                  <Presentation className="text-primary mb-4 group-hover:scale-110 transition-transform" size={32} />
                  <h3 className="font-bold mb-2">Animated Slides</h3>
                  <p className="text-xs text-primary/50">Black & Gold themed slides with sound effect cues.</p>
                  <Button variant="link" className="p-0 h-auto text-primary mt-4 font-bold">Export HTML <ArrowRight size={14} className="ml-1" /></Button>
                </div>
                <div className="p-6 rounded-2xl bg-black/50 border border-primary/10 hover:border-primary/30 transition-all group">
                  <FileText className="text-primary mb-4 group-hover:scale-110 transition-transform" size={32} />
                  <h3 className="font-bold mb-2">Teacher Handouts</h3>
                  <p className="text-xs text-primary/50">Immediate steps for classroom management.</p>
                  <Button variant="link" className="p-0 h-auto text-primary mt-4 font-bold">Download PDF <ArrowRight size={14} className="ml-1" /></Button>
                </div>
                <div className="p-6 rounded-2xl bg-black/50 border border-primary/10 hover:border-primary/30 transition-all group">
                  <ShieldAlert className="text-primary mb-4 group-hover:scale-110 transition-transform" size={32} />
                  <h3 className="font-bold mb-2">Parent Guide</h3>
                  <p className="text-xs text-primary/50">The 'Value-First' lead magnet for the dojo.</p>
                  <Button variant="link" className="p-0 h-auto text-primary mt-4 font-bold">Download PDF <ArrowRight size={14} className="ml-1" /></Button>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-primary/5 border border-primary/20">
              <h2 className="text-xl font-bold mb-6">The 'Randburg School' Pitch Strategy</h2>
              <div className="space-y-4">
                {[
                  "Identify the PTA head or Life Orientation teacher.",
                  "Send the 'Value-First' anti-bullying step via WhatsApp.",
                  "Offer a 15-minute 'Demo Assembly' for free.",
                  "Collect parent leads during the assembly via QR code.",
                  "Upsell the 4-week 'Confidence Course' at the dojo."
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <CheckCircle2 className="text-primary shrink-0" size={20} />
                    <p className="text-sm text-primary/80">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Target Schools */}
          <div className="space-y-6">
            <div className="p-8 rounded-3xl bg-secondary/30 border border-primary/10">
              <h2 className="text-xl font-bold mb-6">High-Intent Targets</h2>
              <div className="space-y-4">
                {[
                  { name: "Randburg Primary", status: "Not Contacted" },
                  { name: "Pinnacle College", status: "Pitch Sent" },
                  { name: "Spark Schools", status: "Meeting Booked" },
                  { name: "Curro Aurora", status: "Not Contacted" },
                  { name: "St Stithians", status: "Researching" }
                ].map((school, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-black/40 border border-primary/5 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-sm">{school.name}</p>
                      <p className="text-[10px] text-primary/40 uppercase tracking-widest">{school.status}</p>
                    </div>
                    <Button size="icon" variant="ghost" className="rounded-xl hover:bg-primary hover:text-black">
                      <ArrowRight size={16} />
                    </Button>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-6 bg-primary/10 border border-primary/20 text-primary hover:bg-primary hover:text-black font-bold rounded-2xl">
                Add Target School
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Workshops;