import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  Bell, MapPin, Clock, User, Phone, Activity, 
  CheckCircle, XCircle, Navigation, AlertCircle, ArrowLeft,
  Award, BookOpen, ShieldCheck, Trophy, Sparkles, UserPlus, CheckCircle2
} from "lucide-react";
import pendantIcon from "@/assets/pendant-icon.png";
import { ParamedicApplyModal } from "@/components/ParamedicApplyModal";

interface Emergency {
  id: string;
  patientName: string;
  age: number;
  location: string;
  exactLocation: string;
  distance: string;
  time: string;
  healthInfo: {
    heartRate: string;
    bloodPressure: string;
    conditions: string[];
  };
  status: "pending" | "accepted" | "completed";
  caregiverPhone: string;
}

const ParamedicDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"pending" | "active">("pending");
  const [allEmergencies, setAllEmergencies] = useState<Emergency[]>([]);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [dutyZone, setDutyZone] = useState<string>("Detecting location via GPS...");
  const [geoStatus, setGeoStatus] = useState<"loading" | "success" | "fallback">("loading");

  // Paramedic Profile & Lifecycle State (Section 2 Alignment)
  const [paramedicProfile, setParamedicProfile] = useState<any>(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/paramedic/profile")
      .then((res) => res.json())
      .then((data) => setParamedicProfile(data))
      .catch((err) => console.error("Failed to load profile", err));
  }, []);

  // Stage 5: Geolocation & IP Location Detection for Duty Zone Allocation
  const detectLocation = async () => {
    setDutyZone("Detecting location via GPS & IP...");
    setGeoStatus("loading");

    const fallbackIPLocation = async () => {
      try {
        const ipRes = await fetch("https://ipapi.co/json/");
        if (ipRes.ok) {
          const ipData = await ipRes.json();
          if (ipData.city) {
            const locName = `${ipData.city}, ${ipData.region || ipData.country_name}`;
            const serverRes = await fetch("http://localhost:5000/api/paramedic/location", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ city: ipData.city, locationName: locName }),
            });
            if (serverRes.ok) {
              const data = await serverRes.json();
              setDutyZone(data.dutyZone);
              setGeoStatus("success");
              return;
            }
          }
        }
      } catch (err) {}
      setDutyZone("Sector 7 North Zone, Kurukshetra");
      setGeoStatus("fallback");
    };

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            // Reverse geocode lat/lng via Nominatim OpenStreetMap
            const geoRes = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            );
            let placeName = "";
            if (geoRes.ok) {
              const geoData = await geoRes.json();
              placeName = geoData.address.suburb || geoData.address.city || geoData.address.town || geoData.address.county || "";
            }

            const serverRes = await fetch("http://localhost:5000/api/paramedic/location", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ 
                latitude, 
                longitude, 
                locationName: placeName ? `${placeName} Response` : undefined 
              }),
            });

            if (serverRes.ok) {
              const data = await serverRes.json();
              setDutyZone(data.dutyZone);
              setGeoStatus("success");
            } else {
              await fallbackIPLocation();
            }
          } catch (err) {
            await fallbackIPLocation();
          }
        },
        async () => {
          await fallbackIPLocation();
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
      );
    } else {
      await fallbackIPLocation();
    }
  };

  useEffect(() => {
    detectLocation();
  }, []);

  // Fetch live alerts from Sunstone backend (running on port 5000)
  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/alerts");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            setAllEmergencies(data);
          }
        }
      } catch (err) {
        // Silent fallback
      }
    };

    fetchAlerts();
    const interval = setInterval(fetchAlerts, 3000);
    return () => clearInterval(interval);
  }, []);

  const emergencies = allEmergencies.filter((e) => e.status === "pending");
  const activeEmergencies = allEmergencies.filter((e) => e.status === "accepted");

  const handleAccept = async (emergencyId: string) => {
    try {
      await fetch(`http://localhost:5000/api/alerts/${emergencyId}/accept`, { method: "POST" });
      setAllEmergencies((prev) =>
        prev.map((e) => (e.id === emergencyId ? { ...e, status: "accepted" } : e))
      );
    } catch (err) {
      setAllEmergencies((prev) =>
        prev.map((e) => (e.id === emergencyId ? { ...e, status: "accepted" } : e))
      );
    }
  };

  const handleReject = async (emergencyId: string) => {
    setAllEmergencies((prev) => prev.filter((e) => e.id !== emergencyId));
  };

  const EmergencyCard = ({ emergency }: { emergency: Emergency }) => (
    <Card className="card-elevated mb-4">
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-destructive" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{emergency.patientName}</h3>
              <p className="text-sm text-muted-foreground">Age: {emergency.age} years</p>
            </div>
          </div>
          <Badge variant={emergency.status === "pending" ? "destructive" : "default"} className="font-semibold">
            {emergency.status.toUpperCase()}
          </Badge>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <MapPin className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="font-semibold">Location</p>
                <p className="text-sm text-muted-foreground">{emergency.location}</p>
                <p className="text-sm font-medium text-primary">{emergency.exactLocation}</p>
                <p className="text-sm text-muted-foreground">Distance: {emergency.distance}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              <div>
                <p className="font-semibold">Time</p>
                <p className="text-sm text-muted-foreground">{emergency.time}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-primary" />
              <div>
                <p className="font-semibold">Caregiver</p>
                <p className="text-sm text-muted-foreground">{emergency.caregiverPhone}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <Activity className="w-5 h-5 text-accent mt-0.5" />
              <div className="flex-1">
                <p className="font-semibold">Health Information</p>
                <div className="space-y-1 mt-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Heart Rate:</span>
                    <span className="font-medium">{emergency.healthInfo.heartRate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">BP:</span>
                    <span className="font-medium">{emergency.healthInfo.bloodPressure}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-muted-foreground">Conditions:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {emergency.healthInfo.conditions.map((condition, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {condition}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {emergency.status === "pending" && (
          <div className="flex gap-3 pt-4">
            <Button 
              className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90"
              onClick={() => handleAccept(emergency.id)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Accept Emergency
            </Button>
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => handleReject(emergency.id)}
            >
              <XCircle className="w-5 h-5 mr-2" />
              Decline
            </Button>
          </div>
        )}

        {emergency.status === "accepted" && (
          <Button 
            className="w-full btn-emergency"
            onClick={() => navigate(`/emergency/${emergency.id}`)}
          >
            <Navigation className="w-5 h-5 mr-2" />
            Navigate to Patient
          </Button>
        )}
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary/10 border-b border-primary/20 text-foreground text-center text-sm py-3 px-4 flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4 text-primary" />
        Demonstration Mode — Real-time telemetry synced with HW-827 Heart Rate & ADXL345 Fall Sensors
      </div>

      {/* Header */}
      <nav className="glass-nav sticky top-0 z-50">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2 bg-white/80 hover:bg-white border-primary/20 text-primary font-medium shadow-sm transition-all"
              onClick={() => navigate("/")}
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Home</span>
            </Button>
            <div className="h-6 w-[1px] bg-border hidden sm:block" />
            <img src={pendantIcon} alt="SUNSTONE" className="w-10 h-10" />
            <div>
              <span className="text-xl font-bold gradient-text">SUNSTONE</span>
              <p className="text-sm text-muted-foreground">Paramedic Ecosystem Console</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-xs font-semibold hidden lg:inline-flex"
              onClick={() => navigate("/paramedic/recruitment")}
            >
              Public Recruitment
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-xs font-semibold hidden lg:inline-flex"
              onClick={() => navigate("/paramedic/trust")}
            >
              Public Trust Stats
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="text-xs font-semibold hidden md:inline-flex border-primary/30 text-primary"
              onClick={() => navigate("/paramedic/admin")}
            >
              Ops Back-Office
            </Button>
            <Button 
              className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm font-semibold rounded-full shadow-md"
              onClick={() => setShowApplyModal(true)}
            >
              <UserPlus className="w-4 h-4" />
              Join Network
            </Button>

            <div className="flex items-center gap-2 pl-2 border-l border-border">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                {paramedicProfile?.name?.[0] || "P"}
              </div>
              <div className="text-sm hidden md:block">
                <p className="font-semibold">{paramedicProfile?.name || "Loading..."}</p>
                <p className="text-xs text-amber-600 font-bold">{paramedicProfile?.tier || ""} ({paramedicProfile?.points || 0} pts)</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="container mx-auto px-6 py-12">

        {/* Section 2 Stage 5: Live Allocated Geolocation Duty Zone */}
        <Card className="glass-panel p-6 sm:p-8 mb-10 bg-gradient-to-r from-primary/10 via-background to-accent/10 border-2 border-primary/20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-md">
                <MapPin className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Allocated Duty Zone (GPS Location Detected)</p>
                <p className="text-lg font-bold text-primary flex items-center gap-2">
                  {dutyZone}
                  {geoStatus === "success" && (
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/30 text-xs">
                      Live GPS Active
                    </Badge>
                  )}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-1.5 bg-white/80 border-primary/30 text-primary font-medium text-xs hover:bg-white"
                onClick={detectLocation}
              >
                <MapPin className="w-3.5 h-3.5" />
                {geoStatus === "loading" ? "Detecting..." : "Re-detect Location"}
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-xs text-muted-foreground hover:text-foreground"
                onClick={() => {
                  const customLoc = prompt("Enter your duty city or zone:", "Sector 7 North Zone, Kurukshetra");
                  if (customLoc) {
                    fetch("http://localhost:5000/api/paramedic/location", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ locationName: customLoc }),
                    }).then(() => {
                      setDutyZone(`${customLoc} Zone`);
                      setGeoStatus("success");
                    });
                  }
                }}
              >
                Set Custom Zone
              </Button>
              <Badge variant="outline" className="bg-white/80 border-primary/30 hidden sm:inline-flex">
                <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                License Verified
              </Badge>
              <Badge variant="outline" className="bg-amber-500/10 text-amber-700 border-amber-500/30 font-bold hidden sm:inline-flex">
                <Trophy className="w-3.5 h-3.5 mr-1" />
                {paramedicProfile?.tier || "Rank"} ({paramedicProfile?.points || 0} Pts)
              </Badge>
            </div>
          </div>
        </Card>

        {/* Quick Links / Lifecycle Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="p-5 glass-card text-center border-t-4 border-t-primary shadow-sm hover:border-primary/50 transition-colors">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Stage 1 & 2</p>
            <p className="text-sm font-bold text-foreground">Verified Responder</p>
            <Badge variant="outline" className="mt-3 bg-primary/10 text-primary border-primary/20">#PARAM-88219</Badge>
          </div>
          <div 
            className="p-5 glass-card text-center border-t-4 border-t-emerald-500 shadow-sm hover:border-emerald-500/50 transition-colors cursor-pointer group"
            onClick={() => navigate("/paramedic/training")}
          >
            <BookOpen className="w-6 h-6 text-emerald-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Stage 3: LMS</p>
            <p className="text-sm font-bold text-emerald-600">Training Curriculum</p>
          </div>
          <div 
            className="p-5 glass-card text-center border-t-4 border-t-amber-500 shadow-sm hover:border-amber-500/50 transition-colors cursor-pointer group"
            onClick={() => navigate("/paramedic/tiers")}
          >
            <Trophy className="w-6 h-6 text-amber-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Stage 6: Tiers</p>
            <p className="text-sm font-bold text-amber-600">Quality Scoring Engine</p>
          </div>
          <div className="p-5 glass-card text-center border-t-4 border-t-accent shadow-sm hover:border-accent/50 transition-colors">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Stage 7</p>
            <p className="text-sm font-bold text-foreground">Recertification</p>
            <Badge variant="outline" className="mt-3 bg-accent/10 text-accent border-accent/20">Due in 240 Days</Badge>
          </div>
        </div>

        {/* Operational Dispatch Tabs */}
        <div className="flex flex-wrap gap-4 mb-8 border-b border-border pb-4">
          <Button
            variant={activeTab === "pending" ? "default" : "outline"}
            onClick={() => setActiveTab("pending")}
            className="gap-2 px-6"
          >
            <AlertCircle className="w-4 h-4" />
            Pending Dispatches ({emergencies.length})
          </Button>
          <Button
            variant={activeTab === "active" ? "default" : "outline"}
            onClick={() => setActiveTab("active")}
            className="gap-2 px-6"
          >
            <Activity className="w-4 h-4" />
            Active Incident ({activeEmergencies.length})
          </Button>
        </div>

        {/* TAB CONTENTS */}

        {/* Active Dispatch Queue Tab */}
        {(activeTab === "pending" || activeTab === "active") && (
          <div>
            {activeTab === "pending" && emergencies.length > 0 ? (
              emergencies.map((emergency) => (
                <EmergencyCard key={emergency.id} emergency={emergency} />
              ))
            ) : activeTab === "active" && activeEmergencies.length > 0 ? (
              activeEmergencies.map((emergency) => (
                <EmergencyCard key={emergency.id} emergency={emergency} />
              ))
            ) : (
              <Card className="glass-card p-16 text-center shadow-lg border border-white/5">
                <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                  <Bell className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">No Active Emergencies</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  {activeTab === "pending" 
                    ? `Your allocated duty zone (${dutyZone}) is quiet. Incoming hardware SOS signals will stream here automatically.` 
                    : "No active responder dispatches currently assigned."}
                </p>
              </Card>
            )}
          </div>
        )}



      </div>

      {/* Application Form Modal */}
      <ParamedicApplyModal 
        isOpen={showApplyModal} 
        onClose={() => setShowApplyModal(false)}
        onSuccess={() => setShowApplyModal(false)}
      />
    </div>
  );
};

export default ParamedicDashboard;
