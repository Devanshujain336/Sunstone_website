import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, ShieldCheck, Clock, Trophy, Award, Heart, CheckCircle2, Users, MapPin 
} from "lucide-react";
import pendantIcon from "@/assets/pendant-icon.png";

const ParamedicTrust = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    verifiedRespondersCount: "1,420+",
    avgResponseTime: "4.2 Mins",
    goldenHourSaved: "3,850+",
    activeZones: "42 Cities Across India",
    topResponderSpotlights: [
      { name: "Akash K.", city: "Kurukshetra Zone", tier: "Gold Tier", score: 98, dispatches: 48 },
      { name: "Priya S.", city: "Bengaluru South Zone", tier: "Platinum Tier", score: 99, dispatches: 62 },
      { name: "Rohan M.", city: "Pune East Zone", tier: "Gold Tier", score: 97, dispatches: 41 },
    ],
  });

  useEffect(() => {
    fetchTrustStats();
  }, []);

  const fetchTrustStats = async () => {
    try {
      const res = await fetch("https://sunstone-backend-git-main-garvsharma9s-projects.vercel.app/api/trust/stats");
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {}
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="glass-nav sticky top-0 z-50">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => navigate("/")}>
              <ArrowLeft className="w-4 h-4 mr-1" />
              Home
            </Button>
            <img src={pendantIcon} alt="" className="w-9 h-9" />
            <span className="text-xl font-bold text-primary">SUNSTONE TRUST NETWORK</span>
          </div>

          <Button className="btn-hero text-sm" onClick={() => navigate("/paramedic/recruitment")}>
            Join Network
          </Button>
        </div>
      </nav>

      {/* Hero Header */}
      <section className="py-24 text-center bg-gradient-to-b from-primary/10 via-background to-background">
        <div className="container mx-auto px-6 max-w-4xl space-y-6">
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 px-3 py-1">
            Section 6.6: Public Trust Page
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold">
            Public Transparency & Verified Responder Network Stats
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Anonymized real-time network performance proving rapid Golden Hour response times.
          </p>
        </div>
      </section>

      {/* Aggregate Network Stats */}
      <section className="py-16 container mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <Card className="card-elevated p-6 sm:p-8 text-center border-t-4 border-t-primary">
            <Users className="w-10 h-10 text-primary mx-auto mb-3" />
            <p className="text-4xl font-extrabold text-primary">{stats.verifiedRespondersCount}</p>
            <p className="text-sm font-semibold text-muted-foreground mt-1">Verified Certified Paramedics</p>
          </Card>

          <Card className="card-elevated p-6 sm:p-8 text-center border-t-4 border-t-emerald-500">
            <Clock className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
            <p className="text-4xl font-extrabold text-emerald-600">{stats.avgResponseTime}</p>
            <p className="text-sm font-semibold text-muted-foreground mt-1">Average Response Arrival Time</p>
          </Card>

          <Card className="card-elevated p-6 sm:p-8 text-center border-t-4 border-t-accent">
            <Heart className="w-10 h-10 text-accent mx-auto mb-3" />
            <p className="text-4xl font-extrabold text-accent">{stats.goldenHourSaved}</p>
            <p className="text-sm font-semibold text-muted-foreground mt-1">Golden Hour Dispatches Closed</p>
          </Card>

          <Card className="card-elevated p-6 sm:p-8 text-center border-t-4 border-t-amber-500">
            <MapPin className="w-10 h-10 text-amber-600 mx-auto mb-3" />
            <p className="text-4xl font-extrabold text-amber-600">{stats.activeZones}</p>
            <p className="text-sm font-semibold text-muted-foreground mt-1">Active Paramedic Duty Zones</p>
          </Card>
        </div>

        {/* Top Responder Spotlights */}
        <h2 className="text-3xl font-bold text-center mb-10">Top-Tier Responder Spotlights</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {stats.topResponderSpotlights.map((spot, idx) => (
            <Card key={idx} className="card-elevated p-6 sm:p-8 space-y-4 relative overflow-hidden border-2 border-primary/20">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent text-white flex items-center justify-center font-bold text-lg">
                  {spot.name[0]}
                </div>
                <Badge className="bg-amber-600 text-white text-xs">{spot.tier}</Badge>
              </div>
              <h3 className="font-bold text-xl">{spot.name}</h3>
              <p className="text-sm text-muted-foreground">{spot.city}</p>
              <div className="pt-3 border-t border-border flex justify-between text-xs font-semibold">
                <span>Quality Score: {spot.score}/100</span>
                <span>{spot.dispatches} Dispatches Completed</span>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ParamedicTrust;
