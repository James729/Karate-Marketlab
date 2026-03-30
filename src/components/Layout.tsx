import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  MessageSquare, 
  ShieldAlert, 
  Handshake, 
  Trophy, 
  Settings, 
  Menu, 
  X,
  Zap,
  Target
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Users, label: 'Leads', path: '/leads' },
  { icon: MessageSquare, label: 'Nurture', path: '/nurture' },
  { icon: ShieldAlert, label: 'Workshops', path: '/workshops' },
  { icon: Handshake, label: 'Partnerships', path: '/partnerships' },
  { icon: Trophy, label: 'Referrals', path: '/referrals' },
  { icon: Target, label: 'Marketing', path: '/marketing' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-black text-primary flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-primary/20 bg-black/90 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Zap className="text-primary fill-primary" size={24} />
          <span className="font-bold text-xl tracking-tighter gold-text-gradient">MARKETLAB</span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-black border-r border-primary/20 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-full flex flex-col p-6">
          <div className="hidden md:flex items-center gap-3 mb-10">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/30">
              <Zap className="text-primary fill-primary" size={28} />
            </div>
            <span className="font-black text-2xl tracking-tighter gold-text-gradient">MARKETLAB</span>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                  location.pathname === item.path 
                    ? "bg-primary text-black font-bold shadow-[0_0_15px_rgba(212,175,55,0.3)]" 
                    : "hover:bg-primary/10 text-primary/70 hover:text-primary"
                )}
              >
                <item.icon size={20} className={cn(
                  "transition-transform group-hover:scale-110",
                  location.pathname === item.path ? "text-black" : "text-primary"
                )} />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-primary/10">
            <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20">
              <p className="text-xs text-primary/50 uppercase tracking-widest mb-1">Current Goal</p>
              <p className="text-sm font-bold text-primary">R100,000 / Month</p>
              <div className="mt-2 h-1.5 w-full bg-primary/10 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-1/3 shadow-[0_0_10px_#D4AF37]" />
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;