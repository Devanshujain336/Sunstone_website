import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  Bell, MapPin, Clock, User, Phone, Activity, 
  CheckCircle, XCircle, Navigation, AlertCircle 
} from "lucide-react";
import pendantIcon from "@/assets/pendant-icon.png";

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
  const [activeTab, setActiveTab] = useState<"pending" | "active" | "history">("pending");
  
  // Demo data - would come from backend
  const [emergencies] = useState<Emergency[]>([
    {
      id: "EMG001",
      patientName: "Demo Patient A",
      age: 72,
      location: "Sector 7, NIT Kurukshetra",
      exactLocation: "Sample Building, Floor 1",
      distance: "1.2 km",
      time: "2 minutes ago",
      healthInfo: {
        heartRate: "110 bpm (elevated)",
        bloodPressure: "150/95",
        conditions: ["Diabetes", "Hypertension"],
      },
      status: "pending",
      caregiverPhone: "+91-99999-00001",
    },
    {
      id: "EMG002",
      patientName: "Demo Patient B",
      age: 68,
      location: "Sector 12, NIT Kurukshetra",
      exactLocation: "Behind Library, Faculty Quarters",
      distance: "2.5 km",
      time: "5 minutes ago",
      healthInfo: {
        heartRate: "95 bpm",
        bloodPressure: "140/90",
        conditions: ["Arthritis"],
      },
      status: "pending",
      caregiverPhone: "+91-99999-00002",
    },
  ]);

  const [activeEmergencies] = useState<Emergency[]>([
    {
      id: "EMG003",
      patientName: "Demo Patient C",
      age: 75,
      location: "Sector 3, NIT Kurukshetra",
      exactLocation: "Near Main Gate, Security Office",
      distance: "0.8 km",
      time: "15 minutes ago",
      healthInfo: {
        heartRate: "105 bpm",
        bloodPressure: "145/92",
        conditions: ["Heart Disease"],
      },
      status: "accepted",
      caregiverPhone: "+91-99999-00003",
    },
  ]);

  const handleAccept = (emergencyId: string) => {
    console.log("Accepting emergency:", emergencyId);
    // Would update backend and show navigation
  };

  const handleReject = (emergencyId: string) => {
    console.log("Rejecting emergency:", emergencyId);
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
    <div className="min-h-screen">
      <div className="bg-white/55 backdrop-blur-xl border-b border-white/60 text-foreground text-center text-sm py-2 px-4">
        Demonstration only — all people, contacts and health readings shown here are fictional sample data.
      </div>
      {/* Header */}
      <nav className="glass-nav sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={pendantIcon} alt="SUNSTONE" className="w-10 h-10" />
            <div>
              <span className="text-xl font-bold gradient-text">SUNSTONE</span>
              <p className="text-sm text-muted-foreground">Paramedic Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
              {emergencies.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full animate-pulse" />
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                AK
              </div>
              <div className="text-sm">
                <p className="font-semibold">Demo Responder</p>
                <p className="text-muted-foreground">Paramedic</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="glass-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-3xl font-bold text-destructive">{emergencies.length}</p>
              </div>
              <AlertCircle className="w-10 h-10 text-destructive/20" />
            </div>
          </Card>
          <Card className="glass-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-3xl font-bold text-primary">{activeEmergencies.length}</p>
              </div>
              <Activity className="w-10 h-10 text-primary/20" />
            </div>
          </Card>
          <Card className="glass-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed Today</p>
                <p className="text-3xl font-bold text-accent">5</p>
              </div>
              <CheckCircle className="w-10 h-10 text-accent/20" />
            </div>
          </Card>
          <Card className="glass-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Response</p>
                <p className="text-3xl font-bold">4.2m</p>
              </div>
              <Clock className="w-10 h-10 text-muted-foreground/20" />
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={activeTab === "pending" ? "default" : "outline"}
            onClick={() => setActiveTab("pending")}
          >
            Pending ({emergencies.length})
          </Button>
          <Button
            variant={activeTab === "active" ? "default" : "outline"}
            onClick={() => setActiveTab("active")}
          >
            Active ({activeEmergencies.length})
          </Button>
          <Button
            variant={activeTab === "history" ? "default" : "outline"}
            onClick={() => setActiveTab("history")}
          >
            History
          </Button>
        </div>

        {/* Emergency List */}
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
            <Card className="glass-card p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <Bell className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">No Emergencies</h3>
              <p className="text-muted-foreground">
                {activeTab === "pending" 
                  ? "You're all caught up! New emergencies will appear here." 
                  : activeTab === "active"
                  ? "No active emergencies at the moment."
                  : "Your response history will appear here."}
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default ParamedicDashboard;
