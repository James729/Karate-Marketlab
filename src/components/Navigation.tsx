import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Users, 
  MessageSquare, 
  ShieldAlert, 
  Handshake, 
  Share2, 
  TrendingUp, 
  Settings,
  Target
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Users, label: "Leads", path: "/leads" },
  { icon: MessageSquare, label: "Nurture", path: "/nurture" },
  { icon: ShieldAlert, label: "Workshops", path: "/workshops" },
  { icon: Handshake, label: "Partnerships", path: "/partnerships" },
  { icon: Share2, label: "Referrals", path: "/referrals" },
  { icon: TrendingUp, label: "Marketing", path: "/marketing" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-lg border-t border-primary/20 md:relative md:border-t-0 md:border-r md:w-64 md:h-screen">
      <div className="flex md:flex-col items-center justify-around md:justify-start md:p-6 h-16 md:h-full">
        <div className="hidden md:flex items-center gap-2 mb-10">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <Target className="text-black" size={24} />
          </div>
          <span className="font-bold text-xl gold-text-gradient">MARKETLAB</span>
        </div>
        
        <div className="flex md:flex-col w-full justify-around md:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col md:flex-row items-center gap-1 md:gap-3 p-2 md:px-4 md:py-3 rounded-xl transition-all duration-300",
                  isActive 
                    ? "text-primary bg-primary/10 md:bg-primary/10" 
                    : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                )}
              >
                <Icon size={20} className={isActive ? "animate-pulse" : ""} />
                <span className="text-[10px] md:text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};