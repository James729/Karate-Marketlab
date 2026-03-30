import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Phone, 
  Mail, 
  MessageSquare,
  MapPin,
  School
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { useStorage } from "@/hooks/useStorage";
import { showSuccess } from "@/utils/toast";

const Leads = () => {
  const [leads, setLeads] = useStorage<any[]>("leads", [
    { id: 1, name: "Sarah Mokoena", email: "sarah@example.com", phone: "082 123 4567", school: "Randburg Primary", status: "New", source: "RSS: Parenting Group" },
    { id: 2, name: "David Smith", email: "david@example.com", phone: "071 987 6543", school: "Curro Aurora", status: "Nurturing", source: "Manual" },
    { id: 3, name: "Thabo Ndlovu", email: "thabo@example.com", phone: "063 555 0123", school: "Trinityhouse", status: "Hot", source: "RSS: Reddit" },
  ]);

  const [newLead, setNewLead] = useState({
    name: "",
    email: "",
    phone: "",
    school: "",
    notes: ""
  });

  const handleAddLead = () => {
    const lead = {
      ...newLead,
      id: Date.now(),
      status: "New",
      source: "Manual",
      date: new Date().toISOString()
    };
    setLeads([lead, ...leads]);
    setNewLead({ name: "", email: "", phone: "", school: "", notes: "" });
    showSuccess("Lead added successfully!");
  };

  return (
    <div className="p-4 md:p-8 space-y-8 pb-24 md:pb-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold gold-text-gradient">Lead Collector</h1>
          <p className="text-muted-foreground">Real-time data from Randburg & beyond.</p>
        </div>
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-primary text-black hover:bg-primary/90 font-bold">
                <Plus className="mr-2" size={18} /> Add Lead
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-primary/20 text-foreground">
              <DialogHeader>
                <DialogTitle className="text-primary">Manual Lead Entry</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <Input 
                  placeholder="Full Name" 
                  value={newLead.name}
                  onChange={(e) => setNewLead({...newLead, name: e.target.value})}
                  className="bg-black border-primary/20"
                />
                <Input 
                  placeholder="Email Address" 
                  value={newLead.email}
                  onChange={(e) => setNewLead({...newLead, email: e.target.value})}
                  className="bg-black border-primary/20"
                />
                <Input 
                  placeholder="Phone / WhatsApp" 
                  value={newLead.phone}
                  onChange={(e) => setNewLead({...newLead, phone: e.target.value})}
                  className="bg-black border-primary/20"
                />
                <Input 
                  placeholder="School / Company" 
                  value={newLead.school}
                  onChange={(e) => setNewLead({...newLead, school: e.target.value})}
                  className="bg-black border-primary/20"
                />
                <Button onClick={handleAddLead} className="w-full bg-primary text-black font-bold">Save Lead</Button>
              </div>
            </DialogContent>
          </Dialog>
          <Button variant="outline" className="border-primary/20 text-primary hover:bg-primary/10">
            <Download className="mr-2" size={18} /> Export
          </Button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input className="pl-10 bg-card border-primary/20" placeholder="Search leads by name, school, or location..." />
        </div>
        <Button variant="outline" className="border-primary/20 text-primary">
          <Filter className="mr-2" size={18} /> Filter
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {leads.map((lead, index) => (
          <motion.div
            key={lead.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="bg-card border-primary/10 hover:border-primary/40 transition-all group">
              <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                    {lead.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{lead.name}</h3>
                    <div className="flex flex-wrap gap-3 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><School size={14} /> {lead.school}</span>
                      <span className="flex items-center gap-1"><MapPin size={14} /> Randburg</span>
                      <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
                        {lead.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button size="icon" variant="ghost" className="text-primary hover:bg-primary/10">
                    <Phone size={18} />
                  </Button>
                  <Button size="icon" variant="ghost" className="text-primary hover:bg-primary/10">
                    <Mail size={18} />
                  </Button>
                  <Button size="icon" variant="ghost" className="text-primary hover:bg-primary/10">
                    <MessageSquare size={18} />
                  </Button>
                  <div className="h-8 w-[1px] bg-primary/20 mx-2 hidden md:block" />
                  <Button variant="outline" className="border-primary/20 text-primary text-xs h-8">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Leads;