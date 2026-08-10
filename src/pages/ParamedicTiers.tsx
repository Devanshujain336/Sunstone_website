import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Trophy, Activity } from "lucide-react";
import pendantIcon from "@/assets/pendant-icon.png";

const ParamedicTiers = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <nav className="glass-nav sticky top-0 z-50">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2 bg-white/80 hover:bg-white border-primary/20 text-primary font-medium shadow-sm transition-all"
              onClick={() => navigate("/paramedic")}
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Console</span>
            </Button>
            <div className="h-6 w-[1px] bg-border hidden sm:block" />
            <img src={pendantIcon} alt="SUNSTONE" className="w-10 h-10" />
            <div>
              <span className="text-xl font-bold gradient-text">SUNSTONE</span>
              <p className="text-sm text-muted-foreground">Quality Scoring Engine</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-border pb-8">
            <div>
              <Badge variant="outline" className="bg-amber-500/10 text-amber-500 border-amber-500/30 mb-4 font-semibold px-3 py-1">
                Section 5: Quality Scoring Framework
              </Badge>
              <h1 className="text-3xl font-extrabold flex items-center gap-3">
                <Trophy className="w-8 h-8 text-amber-500" />
                Sunstone Quality Scoring & Points System
              </h1>
              <p className="text-base text-muted-foreground max-w-3xl mt-3 leading-relaxed">
                Every closed incident feeds a deterministic, weighted score. Points accumulate monthly to elevate responder tiers, unlocking dispatch priority, financial bonuses, and network recognition.
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-amber-500/20 to-amber-600/5 border-2 border-amber-500/40 rounded-2xl text-right min-w-[220px] shadow-lg">
              <span className="text-sm font-semibold text-amber-500 uppercase tracking-wider block mb-1">Current Rank</span>
              <p className="text-4xl font-extrabold text-amber-500">1,250 Pts</p>
              <Badge className="bg-amber-600 text-white text-sm mt-3 px-4 py-1 border-none shadow-sm">Gold Tier (+20% Bonus)</Badge>
            </div>
          </div>

          {/* 5.2 Tiers & Rewards Grid */}
          <section>
            <h3 className="font-bold text-2xl mb-6 flex items-center gap-3">
              <Trophy className="w-6 h-6 text-amber-500" />
              Tier Progression & Benefit Structure
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl border bg-card space-y-3 shadow-sm hover:border-muted-foreground/50 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Tier 1</span>
                  <Badge variant="outline" className="text-xs bg-transparent">Entry Level</Badge>
                </div>
                <h4 className="font-bold text-2xl text-foreground">Bronze Tier</h4>
                <p className="text-3xl font-extrabold text-primary">0 – 499 <span className="text-sm font-normal text-muted-foreground">pts</span></p>
                <ul className="text-sm text-muted-foreground space-y-2.5 pt-4 border-t border-border/50">
                  <li className="flex items-start gap-2">✓ Standard dispatch access</li>
                  <li className="flex items-start gap-2">✓ Base per-incident pay rate</li>
                  <li className="flex items-start gap-2">✓ Access to 14-Day LMS refreshers</li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 space-y-3 shadow-sm hover:border-emerald-500/50 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-emerald-500 uppercase tracking-wider">Tier 2</span>
                  <Badge variant="outline" className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-xs">+10% Bonus</Badge>
                </div>
                <h4 className="font-bold text-2xl text-emerald-500">Silver Tier</h4>
                <p className="text-3xl font-extrabold text-emerald-500">500 – 999 <span className="text-sm font-normal opacity-70">pts</span></p>
                <ul className="text-sm text-emerald-500/80 space-y-2.5 pt-4 border-t border-emerald-500/20">
                  <li className="flex items-start gap-2">✓ <strong className="text-emerald-400">+10% Pay bonus</strong> per incident</li>
                  <li className="flex items-start gap-2">✓ Regional priority dispatch pool</li>
                  <li className="flex items-start gap-2">✓ Silver verified responder badge</li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl border-2 border-amber-500 bg-amber-500/10 space-y-3 shadow-lg relative transform hover:-translate-y-1 transition-all">
                <span className="absolute -top-3 right-6 bg-amber-500 text-amber-950 text-xs uppercase font-extrabold px-3 py-1 rounded-full shadow-md">
                  Active Rank
                </span>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-amber-500 uppercase tracking-wider">Tier 3</span>
                  <Badge className="bg-amber-500 text-amber-950 hover:bg-amber-400 border-none text-xs">+20% Bonus</Badge>
                </div>
                <h4 className="font-bold text-2xl text-amber-500">Gold Tier</h4>
                <p className="text-3xl font-extrabold text-amber-500">1,000 – 1,999 <span className="text-sm font-normal opacity-70">pts</span></p>
                <ul className="text-sm text-amber-500/90 space-y-2.5 pt-4 border-t border-amber-500/30 font-medium">
                  <li className="flex items-start gap-2">✓ <strong className="text-amber-400">+20% Pay bonus</strong> per incident</li>
                  <li className="flex items-start gap-2">✓ High-priority dispatch allocation</li>
                  <li className="flex items-start gap-2">✓ Gold verified badge & spotlight</li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl border border-primary/40 bg-primary/5 space-y-3 shadow-sm hover:border-primary/60 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-primary uppercase tracking-wider">Tier 4 (Max)</span>
                  <Badge className="bg-primary text-primary-foreground border-none text-xs">Top Tier</Badge>
                </div>
                <h4 className="font-bold text-2xl text-primary">Platinum Tier</h4>
                <p className="text-3xl font-extrabold text-primary">2,000+ <span className="text-sm font-normal opacity-70">pts</span></p>
                <ul className="text-sm text-primary/80 space-y-2.5 pt-4 border-t border-primary/20">
                  <li className="flex items-start gap-2">✓ <strong className="text-primary">+30% Pay bonus</strong> per incident</li>
                  <li className="flex items-start gap-2">✓ Top-tier dispatch priority</li>
                  <li className="flex items-start gap-2">✓ Dedicated monthly bonus runs</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 5.1 What Earns Points */}
          <section className="pt-6">
            <h3 className="font-bold text-2xl mb-4 flex items-center gap-3">
              <Activity className="w-6 h-6 text-primary" />
              Quality Scoring Metrics & Weights Breakdown
            </h3>
            <p className="text-base text-muted-foreground mb-8 max-w-4xl">
              Each closed incident generates a 0–100 score based on six weighted components. Scores roll deterministically into monthly tier point totals.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              <div className="p-6 glass-tile space-y-3 border-l-4 border-l-primary hover:bg-white/5 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <h5 className="font-bold text-base">1. Response Time Adherence</h5>
                  <Badge className="bg-primary text-primary-foreground">25% Weight</Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Measures arrival time on-scene after dispatch acceptance versus the zone SLA (Target &lt; 8 mins).
                </p>
                <div className="text-sm font-semibold text-primary bg-primary/10 px-3 py-2 rounded-lg border border-primary/20 mt-4">
                  Your Average: 4.2 mins (Score: 94/100)
                </div>
              </div>

              <div className="p-6 glass-tile space-y-3 border-l-4 border-l-emerald-500 hover:bg-white/5 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <h5 className="font-bold text-base">2. Patient & Family Feedback</h5>
                  <Badge className="bg-emerald-600 text-white">20% Weight</Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Automated post-incident survey sent to the caregiver/family contact rating compassion and care.
                </p>
                <div className="text-sm font-semibold text-emerald-500 bg-emerald-500/10 px-3 py-2 rounded-lg border border-emerald-500/20 mt-4">
                  Your Average: 4.9 / 5.0 (Score: 98/100)
                </div>
              </div>

              <div className="p-6 glass-tile space-y-3 border-l-4 border-l-accent hover:bg-white/5 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <h5 className="font-bold text-base">3. Protocol Adherence</h5>
                  <Badge className="bg-accent text-white">20% Weight</Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Completion of required on-scene medical checklists logged inside the responder app during dispatch.
                </p>
                <div className="text-sm font-semibold text-accent bg-accent/10 px-3 py-2 rounded-lg border border-accent/20 mt-4">
                  Your Average: 95% Checklists Completed
                </div>
              </div>

              <div className="p-6 glass-tile space-y-3 border-l-4 border-l-amber-500 hover:bg-white/5 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <h5 className="font-bold text-base">4. Documentation Quality</h5>
                  <Badge className="bg-amber-600 text-white">15% Weight</Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Completeness, accuracy, and timeliness of clinical incident notes submitted post-incident.
                </p>
                <div className="text-sm font-semibold text-amber-500 bg-amber-500/10 px-3 py-2 rounded-lg border border-amber-500/20 mt-4">
                  Your Average: 92/100 Thoroughness
                </div>
              </div>

              <div className="p-6 glass-tile space-y-3 border-l-4 border-l-blue-500 hover:bg-white/5 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <h5 className="font-bold text-base">5. Communication & Conduct</h5>
                  <Badge className="bg-blue-600 text-white">10% Weight</Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Tone and clarity during family calls, panic-safe communication, and dispatch console updates.
                </p>
                <div className="text-sm font-semibold text-blue-400 bg-blue-500/10 px-3 py-2 rounded-lg border border-blue-500/20 mt-4">
                  Your Average: 96/100 Communication
                </div>
              </div>

              <div className="p-6 glass-tile space-y-3 border-l-4 border-l-purple-500 hover:bg-white/5 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <h5 className="font-bold text-base">6. Reliability & Punctuality</h5>
                  <Badge className="bg-purple-600 text-white">10% Weight</Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Dispatch acceptance rate, punctuality during active shifts, and zero unexcused no-shows.
                </p>
                <div className="text-sm font-semibold text-purple-400 bg-purple-500/10 px-3 py-2 rounded-lg border border-purple-500/20 mt-4">
                  Your Average: 98/100 Reliability
                </div>
              </div>
            </div>

            {/* Theoretical Point Calculation Example */}
            <div className="p-8 rounded-2xl bg-card border border-white/5 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
              <h4 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                <span className="bg-primary/20 text-primary w-8 h-8 rounded-full flex items-center justify-center font-bold">💡</span>
                Example: How Points are Calculated per Incident
              </h4>
              <div className="text-base text-muted-foreground leading-relaxed space-y-4 ml-10">
                <p className="bg-background/50 p-4 rounded-xl border border-white/5 font-mono text-sm">
                  <span className="text-primary font-bold">Score</span> = (Response Time × 0.25) + (Survey × 0.20) + (Protocol × 0.20) + (Docs × 0.15) + (Comm × 0.10) + (Reliability × 0.10)
                </p>
                <p>
                  <strong>Sample Incident Run:</strong> (94 × 0.25) + (98 × 0.20) + (95 × 0.20) + (92 × 0.15) + (96 × 0.10) + (98 × 0.10) = <strong>95.3 Points Earned</strong>.
                </p>
                <p className="text-emerald-500 font-medium flex items-center gap-2 pt-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  All point calculations are transparent, non-black-box, and visible in your responder history immediately after incident closure.
                </p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default ParamedicTiers;
