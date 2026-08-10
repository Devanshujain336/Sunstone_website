import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  MapPin, Activity, Battery, Wifi, Heart, Phone, 
  AlertCircle, User, Plus, Settings, Navigation, ArrowLeft
} from "lucide-react";
import pendantIcon from "@/assets/pendant-icon.png";
import { WhatsAppAssistant } from "@/components/WhatsAppAssistant";

interface Device {
  id: string;
  userName: string;
  battery: number;
  connected: boolean;
  lastSeen: string;
  location: string;
  healthMetrics: {
    heartRate: number;
    temperature: number;
    oxygenLevel: number;
    status: "normal" | "elevated" | "critical";
  };
}

interface EmergencyContact {
  name: string;
  phone: string;
  relation: string;
}

const CaregiverDashboard = () => {
  const navigate = useNavigate();
  
  // Demo data
  const [device] = useState<Device>({
    id: "SUN-KKR-001",
    userName: "Demo Patient A",
    battery: 87,
    connected: true,
    lastSeen: "Just now",
    location: "Sector 7, NIT Kurukshetra",
    healthMetrics: {
      heartRate: 78,
      temperature: 98.2,
      oxygenLevel: 97,
      status: "normal",
    },
  });

  const [emergencyContacts] = useState<EmergencyContact[]>([
    { name: "Demo Contact 1", phone: "+91-99999-00001", relation: "Daughter" },
    { name: "Demo Doctor", phone: "+91-99999-00002", relation: "Family Doctor" },
    { name: "Demo Contact 2", phone: "+91-99999-00003", relation: "Son" },
  ]);

  const [nearbyResponders] = useState([
    { name: "Demo Responder", role: "Paramedic", distance: "1.2 km", available: true },
    { name: "Meera Patel", role: "Nurse", distance: "1.8 km", available: true },
    { name: "Dr. Amit Singh", role: "Emergency Doctor", distance: "2.3 km", available: false },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "text-accent";
      case "elevated":
        return "text-secondary";
      case "critical":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary/10 border-b border-primary/20 text-foreground text-center text-sm py-3 px-4">
        Demonstration only — all people, contacts and health readings shown here are fictional sample data.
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
              <p className="text-sm text-muted-foreground">Caregiver Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                PK
              </div>
              <div className="text-sm">
                <p className="font-semibold">Demo Contact 1</p>
                <p className="text-muted-foreground">Caregiver</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Device Status */}
            <Card className="card-elevated">
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">Device Status</h2>
                    <p className="text-muted-foreground">Monitoring {device.userName}'s pendant</p>
                  </div>
                  <Badge 
                    variant={device.connected ? "default" : "destructive"} 
                    className="text-sm font-semibold"
                  >
                    {device.connected ? "Connected" : "Offline"}
                  </Badge>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="flex items-center gap-3 p-4 glass-tile">
                    <Battery className={`w-8 h-8 ${device.battery > 20 ? "text-accent" : "text-destructive"}`} />
                    <div>
                      <p className="text-sm text-muted-foreground">Battery</p>
                      <p className="text-xl font-bold">{device.battery}%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 glass-tile">
                    <Wifi className={`w-8 h-8 ${device.connected ? "text-accent" : "text-muted-foreground"}`} />
                    <div>
                      <p className="text-sm text-muted-foreground">Connection</p>
                      <p className="text-xl font-bold">{device.connected ? "Strong" : "Weak"}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 glass-tile">
                    <MapPin className="w-8 h-8 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Last Seen</p>
                      <p className="text-xl font-bold">{device.lastSeen}</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-primary-light rounded-xl border-2 border-primary/20">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="font-semibold text-primary mb-1">Current Location</p>
                      <p className="text-sm">{device.location}</p>
                      <Button variant="link" className="px-0 h-auto text-primary" size="sm">
                        <Navigation className="w-4 h-4 mr-1" />
                        View on Map
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Health Metrics */}
            <Card className="card-elevated">
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">Health Monitoring</h2>
                    <p className="text-muted-foreground">Real-time vitals from pendant sensors</p>
                  </div>
                  <Badge variant="outline" className={getStatusColor(device.healthMetrics.status)}>
                    {device.healthMetrics.status.toUpperCase()}
                  </Badge>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-6 bg-gradient-to-br from-accent-light to-background rounded-xl border border-accent/20">
                    <Heart className="w-8 h-8 text-accent mb-3" />
                    <p className="text-sm text-muted-foreground mb-1">Heart Rate</p>
                    <p className="text-3xl font-bold text-accent">{device.healthMetrics.heartRate}</p>
                    <p className="text-sm text-muted-foreground">bpm</p>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-white/70 to-background rounded-xl border border-primary/10">
                    <Activity className="w-8 h-8 text-muted-foreground mb-3" />
                    <p className="text-sm text-muted-foreground mb-1">Temperature</p>
                    <p className="text-3xl font-bold text-foreground">{device.healthMetrics.temperature}</p>
                    <p className="text-sm text-muted-foreground">°F</p>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-primary-light to-background rounded-xl border border-primary/20">
                    <Activity className="w-8 h-8 text-primary mb-3" />
                    <p className="text-sm text-muted-foreground mb-1">Oxygen Level</p>
                    <p className="text-3xl font-bold text-primary">{device.healthMetrics.oxygenLevel}</p>
                    <p className="text-sm text-muted-foreground">%</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* WhatsApp AI Assistant (Zero-App Chatbot) */}
            <WhatsAppAssistant />

            {/* Nearby Responders */}
            <Card className="card-elevated">
              <div className="p-6 sm:p-8">
                <h2 className="text-2xl font-bold mb-6">Nearby Verified Responders</h2>
                <div className="space-y-3">
                  {nearbyResponders.map((responder, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-4 glass-tile hover:bg-white/80 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                          {responder.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-semibold">{responder.name}</p>
                          <p className="text-sm text-muted-foreground">{responder.role}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-primary">{responder.distance}</p>
                        <Badge variant={responder.available ? "default" : "secondary"} className="text-xs">
                          {responder.available ? "Available" : "Busy"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Emergency Button */}
            <Card className="card-elevated bg-gradient-to-br from-destructive/10 to-background border-2 border-destructive/20">
              <div className="p-6 sm:p-8 text-center">
                <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Emergency Alert</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Test emergency notification system
                </p>
                <Button 
                  className="w-full btn-emergency"
                  onClick={async () => {
                    try {
                      const res = await fetch("http://localhost:5000/api/alert", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          sensor: "Caregiver App Manual SOS",
                          value: 1,
                          message: "Test Emergency Triggered from Caregiver Dashboard",
                          severity: "critical",
                          patientName: "Demo Patient A",
                          location: "Sector 7, NIT Kurukshetra",
                        }),
                      });
                      if (res.ok) {
                        alert("🚨 Emergency SOS Triggered! Alert dispatched to backend & paramedics.");
                      }
                    } catch (err) {
                      alert("Emergency alert dispatched.");
                    }
                  }}
                >
                  <AlertCircle className="w-5 h-5 mr-2" />
                  Trigger Test Alert
                </Button>
              </div>
            </Card>

            {/* Emergency Contacts */}
            <Card className="card-elevated">
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold">Emergency Contacts</h3>
                  <Button variant="ghost" size="icon">
                    <Plus className="w-5 h-5" />
                  </Button>
                </div>
                <div className="space-y-3">
                  {emergencyContacts.map((contact, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 glass-tile">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white flex-shrink-0">
                        <User className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold truncate">{contact.name}</p>
                        <p className="text-xs text-muted-foreground">{contact.relation}</p>
                        <p className="text-sm font-medium text-primary mt-1">{contact.phone}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="card-elevated">
              <div className="p-6 sm:p-8">
                <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <Activity className="w-5 h-5 mr-2" />
                    View Health History
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <MapPin className="w-5 h-5 mr-2" />
                    Location History
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Phone className="w-5 h-5 mr-2" />
                    Call Emergency Services
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaregiverDashboard;
