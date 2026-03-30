import { 
  Settings as SettingsIcon, 
  Key, 
  Smartphone, 
  Database, 
  Cloud,
  ShieldCheck
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { showSuccess } from "@/utils/toast";

const Settings = () => {
  return (
    <div className="p-4 md:p-8 space-y-8 pb-24 md:pb-8">
      <header>
        <h1 className="text-3xl font-bold gold-text-gradient">System Settings</h1>
        <p className="text-muted-foreground">Configure your Marketlab engine.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="text-primary" size={20} />
              API Integrations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Twilio API Key (SMS)</Label>
              <Input type="password" placeholder="SK_..." className="bg-black border-primary/20" />
            </div>
            <div className="space-y-2">
              <Label>SendGrid API Key (Email)</Label>
              <Input type="password" placeholder="SG_..." className="bg-black border-primary/20" />
            </div>
            <div className="space-y-2">
              <Label>WhatsApp Business API</Label>
              <Input type="password" placeholder="WA_..." className="bg-black border-primary/20" />
            </div>
            <Button onClick={() => showSuccess("API Keys Saved")} className="w-full bg-primary text-black font-bold">Save Configuration</Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-card border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="text-primary" size={20} />
                PWA & Offline Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-primary/5 border border-primary/10">
                <div className="flex items-center gap-3">
                  <Database className="text-primary" size={18} />
                  <div>
                    <p className="text-sm font-bold">Local Storage</p>
                    <p className="text-[10px] text-muted-foreground">1.2MB Used / 50MB Available</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-green-500 uppercase">Healthy</span>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-lg bg-primary/5 border border-primary/10">
                <div className="flex items-center gap-3">
                  <Cloud className="text-primary" size={18} />
                  <div>
                    <p className="text-sm font-bold">Cloud Sync</p>
                    <p className="text-[10px] text-muted-foreground">Last synced: 2 mins ago</p>
                  </div>
                </div>
                <Switch checked />
              </div>

              <Button variant="outline" className="w-full border-primary/20 text-primary">
                Force Database Re-index
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card border-primary/20 bg-primary/5">
            <CardContent className="p-6 flex items-center gap-4">
              <ShieldCheck className="text-primary" size={40} />
              <div>
                <h3 className="font-bold">Marketlab Pro Active</h3>
                <p className="text-xs text-muted-foreground">Your license is valid until Nov 2026.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;