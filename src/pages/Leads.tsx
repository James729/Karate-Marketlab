import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Lead } from '@/lib/db';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  MoreVertical, 
  Phone, 
  Mail, 
  MessageCircle,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { showSuccess } from '@/utils/toast';

const Leads = () => {
  const leads = useLiveQuery(() => db.leads.reverse().toArray());
  const [isAdding, setIsAdding] = useState(false);
  const [newLead, setNewLead] = useState<Partial<Lead>>({
    name: '',
    email: '',
    phone: '',
    whatsapp: '',
    source: 'Manual Entry',
    status: 'new'
  });

  const handleAddLead = async (e: React.FormEvent) => {
    e.preventDefault();
    await db.leads.add({
      ...newLead as Lead,
      createdAt: Date.now()
    });
    setIsAdding(false);
    setNewLead({ name: '', email: '', phone: '', whatsapp: '', source: 'Manual Entry', status: 'new' });
    showSuccess('Lead added successfully!');
  };

  const simulateScrape = async () => {
    const mockLeads = [
      { name: 'Sarah Johnson', email: 'sarah@pinnacle.co.za', phone: '0821234567', whatsapp: '0821234567', source: 'Pinnacle College RSS', status: 'new', createdAt: Date.now() },
      { name: 'David Miller', email: 'david@randburgmoms.com', phone: '0719876543', whatsapp: '0719876543', source: 'Reddit r/johannesburg', status: 'new', createdAt: Date.now() },
      { name: 'Randburg Primary PTA', email: 'pta@randburgprimary.edu.za', phone: '0114567890', whatsapp: '0114567890', source: 'School Directory Scrape', status: 'new', createdAt: Date.now() },
    ];
    
    for (const lead of mockLeads) {
      await db.leads.add(lead as Lead);
    }
    showSuccess('Scraped 3 new high-intent leads!');
  };

  return (
    <Layout>
      <div className="space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tighter gold-text-gradient uppercase">Lead Intelligence</h1>
            <p className="text-primary/60 mt-1">Manage and acquire high-intent students.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              onClick={simulateScrape}
              className="bg-primary/10 border border-primary/30 text-primary hover:bg-primary hover:text-black font-bold rounded-2xl px-6"
            >
              <Zap size={18} className="mr-2" /> Run Scraper
            </Button>
            <Button 
              onClick={() => setIsAdding(true)}
              className="bg-primary text-black font-bold rounded-2xl px-6 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
            >
              <Plus size={18} className="mr-2" /> Add Lead
            </Button>
          </div>
        </header>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/40" size={18} />
            <Input 
              placeholder="Search leads by name, school, or source..." 
              className="pl-12 bg-secondary/30 border-primary/20 rounded-2xl h-12 focus:ring-primary"
            />
          </div>
          <Button variant="outline" className="rounded-2xl border-primary/20 h-12 px-6">
            <Filter size={18} className="mr-2" /> Filter
          </Button>
          <Button variant="outline" className="rounded-2xl border-primary/20 h-12 px-6">
            <Download size={18} className="mr-2" /> Export
          </Button>
        </div>

        {/* Leads Table */}
        <div className="rounded-3xl border border-primary/10 bg-secondary/20 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary/5 border-b border-primary/10">
                  <th className="p-6 text-xs font-black uppercase tracking-widest text-primary/60">Lead Details</th>
                  <th className="p-6 text-xs font-black uppercase tracking-widest text-primary/60">Source</th>
                  <th className="p-6 text-xs font-black uppercase tracking-widest text-primary/60">Status</th>
                  <th className="p-6 text-xs font-black uppercase tracking-widest text-primary/60">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary/5">
                {leads?.map((lead) => (
                  <tr key={lead.id} className="hover:bg-primary/5 transition-colors group">
                    <td className="p-6">
                      <div className="font-bold text-primary text-lg">{lead.name}</div>
                      <div className="flex items-center gap-4 mt-1 text-sm text-primary/40">
                        <span className="flex items-center gap-1"><Mail size={12} /> {lead.email}</span>
                        <span className="flex items-center gap-1"><Phone size={12} /> {lead.phone}</span>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="text-sm font-medium text-primary/60">{lead.source}</span>
                    </td>
                    <td className="p-6">
                      <div className={cn(
                        "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border",
                        lead.status === 'new' ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
                        lead.status === 'converted' ? "bg-green-500/10 text-green-400 border-green-500/20" :
                        "bg-primary/10 text-primary border-primary/20"
                      )}>
                        {lead.status}
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-2">
                        <Button size="icon" variant="ghost" className="rounded-xl hover:bg-primary hover:text-black">
                          <MessageCircle size={18} />
                        </Button>
                        <Button size="icon" variant="ghost" className="rounded-xl hover:bg-primary hover:text-black">
                          <MoreVertical size={18} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Lead Modal (Simplified) */}
        {isAdding && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="w-full max-w-lg bg-secondary border border-primary/30 rounded-3xl p-8 shadow-[0_0_50px_rgba(212,175,55,0.2)]">
              <h2 className="text-2xl font-black gold-text-gradient mb-6 uppercase">New Lead Entry</h2>
              <form onSubmit={handleAddLead} className="space-y-4">
                <Input 
                  placeholder="Full Name" 
                  required
                  value={newLead.name}
                  onChange={e => setNewLead({...newLead, name: e.target.value})}
                  className="bg-black border-primary/20 rounded-xl h-12"
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input 
                    placeholder="Email" 
                    type="email"
                    value={newLead.email}
                    onChange={e => setNewLead({...newLead, email: e.target.value})}
                    className="bg-black border-primary/20 rounded-xl h-12"
                  />
                  <Input 
                    placeholder="Phone" 
                    value={newLead.phone}
                    onChange={e => setNewLead({...newLead, phone: e.target.value})}
                    className="bg-black border-primary/20 rounded-xl h-12"
                  />
                </div>
                <Input 
                  placeholder="WhatsApp Number" 
                  value={newLead.whatsapp}
                  onChange={e => setNewLead({...newLead, whatsapp: e.target.value})}
                  className="bg-black border-primary/20 rounded-xl h-12"
                />
                <Input 
                  placeholder="Source (e.g. Randburg Primary)" 
                  value={newLead.source}
                  onChange={e => setNewLead({...newLead, source: e.target.value})}
                  className="bg-black border-primary/20 rounded-xl h-12"
                />
                <div className="flex gap-3 pt-4">
                  <Button type="button" variant="ghost" onClick={() => setIsAdding(false)} className="flex-1 rounded-xl h-12">Cancel</Button>
                  <Button type="submit" className="flex-1 bg-primary text-black font-bold rounded-xl h-12">Save Lead</Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Leads;