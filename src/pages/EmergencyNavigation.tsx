import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, MapPin, Navigation, Phone, Activity, 
  Clock, ShieldAlert, CheckCircle2, User, AlertCircle
} from "lucide-react";
import pendantIcon from "@/assets/pendant-icon.png";

const EmergencyNavigation = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-destructive/10 border-b border-destructive/20 text-destructive text-center text-sm py-2 px-4 font-medium flex items-center justify-center gap-2">
        <AlertCircle className="w-4 h-4 animate-pulse" />
        ACTIVE EMERGENCY RESPONSE — DISPATCHED UNIT #PARAMEDIC-01 (ID: {id || "EMG003"})
      </div>

      {/* Header with Back Button */}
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
              Back to Dashboard
            </Button>
            <div className="h-6 w-[1px] bg-border hidden sm:block" />
            <img src={pendantIcon} alt="SUNSTONE" className="w-10 h-10" />
            <div>
              <span className="text-xl font-bold gradient-text">SUNSTONE</span>
              <p className="text-sm text-muted-foreground">Emergency Dispatch</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="destructive" className="animate-pulse px-3 py-1 text-xs uppercase tracking-wider">
              En Route
            </Badge>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex items-center gap-2 mb-8">
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-muted-foreground hover:text-foreground gap-1"
            onClick={() => navigate("/paramedic")}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Paramedic Dashboard
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map & Live Navigation */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="card-elevated overflow-hidden border-2 border-primary/30">
              <div className="p-6 bg-primary/5 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-primary animate-bounce" />
                  <h2 className="font-bold text-lg">Live GPS Navigation</h2>
                </div>
                <Badge variant="outline" className="bg-background">
                  ETA: 3 Mins (0.8 km)
                </Badge>
              </div>

              {/* Simulated Map View */}
              <div className="relative h-[380px] bg-slate-900 text-white flex flex-col justify-between p-6 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px]">
                {/* Route Header */}
                <div className="flex justify-between items-start z-10">
                  <div className="bg-slate-800/90 backdrop-blur border border-slate-700 p-3 rounded-xl max-w-xs">
                    <p className="text-xs text-slate-400">Target Location</p>
                    <p className="font-bold text-sm text-emerald-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-4 h-4 shrink-0" />
                      Sector 3, NIT Kurukshetra
                    </p>
                    <p className="text-xs text-slate-300 mt-1">Near Main Gate, Security Office</p>
                  </div>

                  <div className="bg-slate-800/90 backdrop-blur border border-slate-700 p-3 rounded-xl text-right">
                    <p className="text-xs text-slate-400">Current Speed</p>
                    <p className="font-bold text-lg text-amber-400">42 km/h</p>
                  </div>
                </div>

                {/* Simulated GPS Path */}
                <div className="my-auto flex flex-col items-center justify-center space-y-3 py-6 z-10">
                  <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center animate-pulse">
                    <Navigation className="w-8 h-8 text-primary rotate-45" />
                  </div>
                  <div className="bg-slate-800/90 px-4 py-2 rounded-full border border-slate-700 text-sm font-medium text-slate-200">
                    Turn right in 150m onto Campus Main Road
                  </div>
                </div>

                {/* Map Bottom Actions */}
                <div className="flex items-center justify-between z-10">
                  <Button 
                    className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
                    onClick={() => {
                      alert("Opening external map navigation...");
                    }}
                  >
                    <Navigation className="w-4 h-4" />
                    Open in Google Maps
                  </Button>
                  <span className="text-xs text-slate-400">GPS Signal: Strong (HD Live)</span>
                </div>
              </div>
            </Card>

            {/* Patient Vitals & Health Info */}
            <Card className="card-elevated p-6 sm:p-8">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-accent" />
                Patient Health Summary
              </h3>
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-muted/40 rounded-xl border">
                  <p className="text-xs text-muted-foreground">Heart Rate</p>
                  <p className="text-2xl font-bold text-destructive">105 bpm</p>
                  <p className="text-xs text-destructive mt-1 font-medium">Elevated</p>
                </div>
                <div className="p-4 bg-muted/40 rounded-xl border">
                  <p className="text-xs text-muted-foreground">Blood Pressure</p>
                  <p className="text-2xl font-bold">145/92</p>
                  <p className="text-xs text-amber-600 mt-1 font-medium">Stage 1 Hypertensive</p>
                </div>
                <div className="p-4 bg-muted/40 rounded-xl border">
                  <p className="text-xs text-muted-foreground">Known Medical Conditions</p>
                  <p className="text-sm font-semibold mt-1">Heart Disease</p>
                  <p className="text-xs text-muted-foreground">Penicillin Allergy</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar Info & Controls */}
          <div className="space-y-8">
            <Card className="card-elevated p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary-light text-primary flex items-center justify-center font-bold text-lg">
                  C
                </div>
                <div>
                  <h3 className="font-bold text-lg">Demo Patient C</h3>
                  <p className="text-xs text-muted-foreground">Age: 75 years · Male</p>
                </div>
              </div>

              <div className="space-y-3 border-t border-border pt-4 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>Alert Triggered: 15 mins ago</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-destructive" />
                  <span>Trigger Type: Manual Pendant SOS</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" />
                  <span>Caregiver: +91-99999-00003</span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <a href="tel:+919999900003" className="block w-full">
                  <Button variant="outline" className="w-full gap-2">
                    <Phone className="w-4 h-4 text-emerald-600" />
                    Call Caregiver
                  </Button>
                </a>
                <Button 
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
                  onClick={() => {
                    alert("Emergency marked as Completed! Returning to dashboard.");
                    navigate("/paramedic");
                  }}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Mark as Arrived & Safe
                </Button>
              </div>
            </Card>

            <Card className="glass-card p-6 sm:p-8 text-center">
              <h4 className="font-semibold text-sm mb-2">Need Back to Dashboard?</h4>
              <p className="text-xs text-muted-foreground mb-4">
                You can return to your main responder queue anytime.
              </p>
              <Button 
                variant="outline" 
                className="w-full gap-2"
                onClick={() => navigate("/paramedic")}
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyNavigation;
