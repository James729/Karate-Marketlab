import { motion } from "framer-motion";
import { 
  Lightbulb, 
  MapPin, 
  Zap, 
  Search
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const tactics = [
  {
    title: "The 'Scout Hall' Takeover",
    location: "Randburg / Linden",
    tactic: "Partner with local Scout groups. Offer a 'Self-Defense Badge' workshop. 100% conversion to regular classes for the whole troop."
  },
  {
    title: "Neighborhood Watch WhatsApp",
    location: "Gauteng Residents",
    tactic: "Don't pitch. Share a 'Safety Tip of the Week' video. Become the local authority. When parents ask for lessons, you're the only choice."
  },
  {
    title: "The PTA 'Silent Auction'",
    location: "Private Schools",
    tactic: "Donate a '1-Year Black Belt Scholarship' to school auctions. The winner becomes your best ambassador, and you get the contact list of everyone who bid."
  },
  {
    title: "Bowling Club Synergy",
    location: "Randburg Bowls",
    tactic: "Older members have grandkids. Offer a 'Grandparents & Grandkids' Saturday morning session. High emotional value, zero competition."
  }
];

const Marketing = () => {
  return (
    <div className="p-4 md:p-8 space-y-8 pb-24 md:pb-8">
      <header>
        <h1 className="text-3xl font-bold gold-text-gradient">Overlooked Tactics</h1>
        <p className="text-muted-foreground">Unconventional ways to dominate the SA market.</p>
      </header>

      <div className="space-y-6">
        {tactics.map((t, i) => (
          <motion.div
            key={t.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="bg-card border-primary/20 overflow-hidden">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/3 bg-primary/5 p-6 flex flex-col justify-center border-b md:border-b-0 md:border-r border-primary/20">
                  <div className="flex items-center gap-2 text-primary mb-2">
                    <MapPin size={16} />
                    <span className="text-xs font-bold uppercase tracking-widest">{t.location}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{t.title}</h3>
                </div>
                <CardContent className="p-6 flex-1">
                  <div className="flex items-start gap-4">
                    <div className="mt-1">
                      <Lightbulb className="text-primary" size={20} />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed italic">
                      "{t.tactic}"
                    </p>
                  </div>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Marketing;