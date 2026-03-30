import React from 'react';
import Layout from '@/components/Layout';
import { Settings as SettingsIcon, Key, Bell, Shield, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { showSuccess } from '@/utils/toast';

const Settings = () => {
  return (
    <Layout>
      <div className="space-y-8">
        <header>
          <h1 className="text-4xl font-black tracking-tighter gold-text-gradient uppercase">System Settings</h1>
          <p className="text-primary/60 mt-1">Configure your automation and API integrations.</p>
        </header>

        <div className="max-w-2xl space-y-6">
          <div className="p-8 rounded-3xl bg-secondary/30 border border-primary/10">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Key className="text-primary" />
              API Integrations
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-black uppercase tracking-widest text-primary/40 mb-2 block">Twilio API Key (SMS)</label>
                <Input type="password" placeholder="SK..." className="bg-black border-primary/20 rounded-xl h-12" />
              </div>
              <div>
                <label className="text-xs font-black uppercase tracking-widest text-primary/40 mb-2 block">WhatsApp Business ID</label>
                <Input placeholder="WA_ID_..." className="bg-black border-primary/20 rounded-xl h-12" />
              </div>
              <div>
                <label className="text-xs font-black uppercase tracking-widest text-primary/40 mb-2 block">Gemini AI Key</label>
                <Input type="password" placeholder="AIza..." className="bg-black border-primary/20 rounded-xl h-12" />
              </div>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-secondary/30 border border-primary/10">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Bell className="text-primary" />
              Notifications
            </h2>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-primary/5">
              <span className="text-sm font-medium">New Lead Alerts</span>
              <div className="h-6 w-12 rounded-full bg-primary p-1 flex justify-end">
                <div className="h-4 w-4 bg-black rounded-full" />
              </div>
            </div>
          </div>

          <Button 
            onClick={() => showSuccess('Settings saved successfully!')}
            className="w-full bg-primary text-black font-black rounded-2xl h-14 text-lg shadow-[0_0_30px_rgba(212,175,55,0.3)]"
          >
            <Save className="mr-2" /> Save Configuration
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;