import { motion } from "framer-motion";
import { 
  ShieldAlert, 
  Presentation, 
  FileVideo, 
  Download, 
  Play,
  CheckCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Workshops = () => {
  return (
    <div className="p-4 md:p-8 space-y-8 pb-24 md:pb-8">
      <header>
        <h1 className="text-3xl font-bold gold-text-gradient">Workshop Pitcher</h1>
        <p className="text-muted-foreground">Automated school outreach & presentation assets.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-card border-primary/20 overflow-hidden">
          <div className="aspect-video bg-black flex items-center justify-center relative group cursor-pointer">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552072092-7f9b8d63efcb?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity" />
            <div className="relative z-10 w-16 h-16 rounded-full bg-primary flex items-center justify-center text-black shadow-xl group-hover:scale-110 transition-transform">
              <Play fill="currentColor" size={24} />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
              <p className="text-sm font-bold">Preview: The Verbal Shield Workshop</p>
            </div>
          </div>
          <CardContent className="p-6 space-y-4">
            <h3 className="text-xl font-bold text-primary">Anti-Bullying Masterclass</h3>
            <p className="text-sm text-muted-foreground">
              A 45-minute high-energy workshop designed for SA schools. Includes psychological drills, physical boundary setting, and the "Marketlab Confidence Loop".
            </p>
            <div className="grid grid-cols-2 gap-4">
              <Button className="bg-primary text-black font-bold">
                <Download className="mr-2" size={18} /> Export PPT
              </Button>
              <Button variant="outline" className="border-primary/20 text-primary">
                <Presentation className="mr-2" size={18} /> Live Mode
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg">Pitch Strategy: Randburg Schools</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase text-primary">Step 1: The Free Value</h4>
                <p className="text-sm">Send the '3-Step Anti-Bullying Checklist' to the PTA head. No pitch yet.</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase text-primary">Step 2: The Social Proof</h4>
                <p className="text-sm">Share the video testimonial from the Randburg Primary principal.</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase text-primary">Step 3: The Close</h4>
                <p className="text-sm">Offer a free 15-minute assembly demo. 90% conversion to full workshop.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg">Included Assets</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2">
              {[
                "Animated Slides",
                "Sound Effects Pack",
                "Video Scripts",
                "Parent Handouts",
                "Dojo Footage",
                "Principal Letter"
              ].map((asset) => (
                <div key={asset} className="flex items-center gap-2 text-xs p-2 rounded bg-white/5">
                  <CheckCircle size={14} className="text-primary" />
                  {asset}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Workshops;