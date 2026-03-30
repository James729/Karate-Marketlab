import { motion } from "framer-motion";
import { 
  Share2, 
  Gift, 
  Trophy, 
  Star,
  Users
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const referralSystems = [
  { title: "Student Ambassador Program", reward: "Free Belt Grading", icon: Trophy },
  { title: "Parent VIP Network", reward: "R500 Cash Back", icon: Star },
  { title: "Gym Cross-Referral", reward: "1 Month Free Gym", icon: Users },
  { title: "School Champion Bonus", reward: "Dojo Equipment", icon: Gift },
  { title: "Online Affiliate System", reward: "20% Commission", icon: Share2 },
  { title: "The 'Bring a Buddy' Week", reward: "Limited Edition Gi", icon: Users },
  { title: "Corporate Referral Tier", reward: "Team Building Event", icon: Trophy },
  { title: "Social Media Influencer", reward: "Sponsorship", icon: Star },
  { title: "Neighborhood Watch Partner", reward: "Safety Seminar", icon: Gift },
  { title: "The 'Family Pack' Upgrade", reward: "30% Discount", icon: Users },
];

const Referrals = () => {
  return (
    <div className="p-4 md:p-8 space-y-8 pb-24 md:pb-8">
      <header>
        <h1 className="text-3xl font-bold gold-text-gradient">Referral Systems</h1>
        <p className="text-muted-foreground">10 automated ways to grow without ads.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {referralSystems.map((sys, i) => (
          <motion.div
            key={sys.title}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="bg-card border-primary/10 hover:border-primary/40 transition-all">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <sys.icon className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">{sys.title}</h3>
                    <p className="text-xs text-primary font-medium">Reward: {sys.reward}</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10 text-xs">
                  Setup
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Referrals;