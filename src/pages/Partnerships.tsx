import { motion } from "framer-motion";
import { 
  Handshake, 
  Zap, 
  Target, 
  Users,
  ArrowRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const partnerships = [
  {
    title: "The School-Gym Triangulation",
    description: "Partner with a local gym (Virgin Active Randburg) and a nearby school. Gym provides space, you provide instruction, school provides students. Everyone splits the profit.",
    potential: "R15,000 - R30,000 / month"
  },
  {
    title: "The Church Youth Outreach",
    description: "Offer free character-building seminars at local churches. Use their hall for free in exchange for a 'community service' discount for members.",
    potential: "50+ Leads / event"
  },
  {
    title: "The Corporate Wellness Pivot",
    description: "Pitch 'Executive Self-Defense' to companies in Sandton. High-ticket privates (R1,500/hr) for CEOs and staff safety training.",
    potential: "R5,000 / session"
  }
];

const Partnerships = () => {
  return (
    <div className="p-4 md:p-8 space-y-8 pb-24 md:pb-8">
      <header>
        <h1 className="text-3xl font-bold gold-text-gradient">Partnership Engine</h1>
        <p className="text-muted-foreground">Jay Abraham style creative triangulation.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {partnerships.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="bg-card border-primary/20 h-full flex flex-col hover:border-primary/50 transition-all">
              <CardHeader>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                  <Handshake className="text-primary" size={20} />
                </div>
                <CardTitle className="text-lg text-primary">{p.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between gap-4">
                <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                <div className="space-y-4">
                  <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground block mb-1">Revenue Potential</span>
                    <span className="text-primary font-bold">{p.potential}</span>
                  </div>
                  <Button className="w-full bg-primary text-black font-bold group">
                    Get Proposal Template <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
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

export default Partnerships;