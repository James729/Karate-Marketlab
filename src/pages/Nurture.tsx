import { motion } from "framer-motion";
import { 
  MessageSquare, 
  Send, 
  Copy, 
  Zap, 
  ShieldCheck,
  Flame
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { showSuccess } from "@/utils/toast";

const templates = [
  {
    id: 1,
    title: "The 'Straight Line' Opener",
    style: "Jordan Belfort",
    content: "Hi [Name], it's James from Marketlab. I'm calling because you're a parent at [School] and I've got something that's going to change your child's confidence levels in 30 days. Do you have 60 seconds?",
    type: "SMS/Call"
  },
  {
    id: 2,
    title: "The 'Labeling' Follow-up",
    style: "Chris Voss",
    content: "It seems like you're hesitant about the commitment. It sounds like you're worried about how [Child Name] will balance this with school. Most parents feel that way until they see the focus it brings to their homework.",
    type: "WhatsApp"
  },
  {
    id: 3,
    title: "Value-First Anti-Bullying",
    style: "Jay Abraham",
    content: "Hey [Name], I saw your post in the Randburg group. Here is a 2-minute video on the '3-Step Verbal Shield' every kid needs to stop a bully without throwing a punch. No strings attached, just wanted to help.",
    type: "Email"
  }
];

const Nurture = () => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showSuccess("Template copied to clipboard!");
  };

  return (
    <div className="p-4 md:p-8 space-y-8 pb-24 md:pb-8">
      <header>
        <h1 className="text-3xl font-bold gold-text-gradient">Sales Engine</h1>
        <p className="text-muted-foreground">Psychological influence & value-first nurturing.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="bg-card border border-primary/20">
              <TabsTrigger value="all">All Templates</TabsTrigger>
              <TabsTrigger value="whatsapp">WhatsApp</TabsTrigger>
              <TabsTrigger value="email">Email</TabsTrigger>
              <TabsTrigger value="sms">SMS</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-6 space-y-4">
              {templates.map((template, index) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-card border-primary/10 hover:border-primary/30 transition-all">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <div>
                        <CardTitle className="text-lg text-primary">{template.title}</CardTitle>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Style: {template.style}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="icon" variant="ghost" onClick={() => copyToClipboard(template.content)} className="text-primary">
                          <Copy size={16} />
                        </Button>
                        <Button size="icon" variant="ghost" className="text-primary">
                          <Send size={16} />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="p-4 rounded-lg bg-black/50 border border-primary/5 text-sm italic leading-relaxed">
                        "{template.content}"
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card className="bg-card border-primary/20 gold-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <Zap className="text-primary" size={18} />
                Auto-Nurture Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/10">
                <span className="text-xs font-medium">Active Sequences</span>
                <span className="text-primary font-bold">12</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/10">
                <span className="text-xs font-medium">Messages Sent (24h)</span>
                <span className="text-primary font-bold">142</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/10">
                <span className="text-xs font-medium">Response Rate</span>
                <span className="text-primary font-bold">18.4%</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <Flame className="text-orange-500" size={18} />
                Hot Leads (Joburg)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {["Sarah M.", "David S.", "Thabo N."].map((name) => (
                <div key={name} className="flex items-center justify-between text-xs p-2 border-b border-primary/5">
                  <span>{name}</span>
                  <span className="text-primary font-bold">92% Match</span>
                </div>
              ))}
              <Button className="w-full mt-2 bg-primary text-black text-xs font-bold">Close Them Now</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Nurture;