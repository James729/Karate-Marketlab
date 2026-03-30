import { motion } from "framer-motion";
import { 
  Users, 
  Globe, 
  TrendingUp, 
  DollarSign, 
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useStorage } from "@/hooks/useStorage";
import { cn } from "@/lib/utils";

const Index = () => {
  const [leads] = useStorage<any[]>("leads", []);
  
  const stats = [
    { 
      label: "Offline Dojo Students", 
      current: 142, 
      target: 500, 
      icon: Users, 
      color: "text-primary",
      suffix: "Students"
    },
    { 
      label: "Online Course Students", 
      current: 850, 
      target: 5000, 
      icon: Globe, 
      color: "text-blue-400",
      suffix: "Students"
    },
    { 
      label: "Monthly Revenue (Net)", 
      current: 42000, 
      target: 100000, 
      icon: DollarSign, 
      color: "text-green-400",
      prefix: "R"
    },
    { 
      label: "Private Classes", 
      current: 12, 
      target: 30, 
      icon: TrendingUp, 
      color: "text-purple-400",
      suffix: "/ week"
    }
  ];

  const dailyTasks = [
    { id: 1, task: "Call 5 leads from Randburg Primary", completed: false },
    { id: 2, task: "Follow up with Curro Aurora partnership", completed: true },
    { id: 3, task: "Post anti-bullying tip to Moms of Joburg", completed: false },
    { id: 4, task: "Review conversion for online course", completed: false },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 pb-24 md:pb-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold gold-text-gradient">Osu, James!</h1>
          <p className="text-muted-foreground">Your path to R100k/month starts here.</p>
        </div>
        <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-medium text-primary uppercase tracking-wider">System Online (Randburg Node)</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-card border-primary/20 hover:border-primary/50 transition-all duration-500 gold-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <stat.icon className={stat.color} size={20} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">
                  {stat.prefix}{stat.current.toLocaleString()}{stat.suffix && ` ${stat.suffix}`}
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-[10px] uppercase tracking-tighter">
                    <span>Progress</span>
                    <span>{Math.round((stat.current / stat.target) * 100)}%</span>
                  </div>
                  <Progress value={(stat.current / stat.target) * 100} className="h-1 bg-primary/10" />
                  <p className="text-[10px] text-muted-foreground text-right">
                    Target: {stat.prefix}{stat.target.toLocaleString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="text-primary" />
              Daily Dojo Tasks
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {dailyTasks.map((item) => (
              <div 
                key={item.id} 
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all cursor-pointer group"
              >
                <div className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                  item.completed ? "bg-primary border-primary" : "border-primary/30 group-hover:border-primary"
                )}>
                  {item.completed && <CheckCircle2 size={14} className="text-black" />}
                </div>
                <span className={cn(
                  "flex-1 text-sm",
                  item.completed ? "text-muted-foreground line-through" : "text-foreground"
                )}>
                  {item.task}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-card border-primary/20 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <AlertCircle size={120} className="text-primary" />
          </div>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="text-primary" />
              AI Intelligence
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 relative z-10">
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
              <p className="text-sm italic text-primary">
                "James, conversion from Randburg Primary leads is up 15%. I suggest pitching the 'Anti-Bullying Workshop' to Trinityhouse Little Falls this week to capitalize on the momentum."
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase text-muted-foreground">Bottleneck Identified</h4>
              <p className="text-sm text-foreground">Lead follow-up time is averaging 14 hours. Reducing this to 2 hours could increase conversion by 40%.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Index;