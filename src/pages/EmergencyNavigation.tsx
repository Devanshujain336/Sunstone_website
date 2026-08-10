import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect, useRef } from "react";
import { 
  ArrowLeft, MapPin, Navigation, Phone, Activity, 
  Clock, ShieldAlert, CheckCircle2, User, AlertCircle,
  Play, Pause, RotateCcw
} from "lucide-react";
import pendantIcon from "@/assets/pendant-icon.png";

const ROUTE_COORDINATES: [number, number][] = [
  [29.9482, 76.8164], // Start: Sector 7 Main Road
  [29.9485, 76.8180], // Go straight east
  [29.9500, 76.8185], // Curve north on local avenue
  [29.9515, 76.8189], // Go north
  [29.9532, 76.8191], // Pass Sector 7 market
  [29.9548, 76.8193], // Approach Kessel Mall turn
  [29.9565, 76.8195], // Turn right onto Campus Access road
  [29.9575, 76.8198], // Approach main entrance roundabout
  [29.9583, 76.8206], // Destination: NIT Kurukshetra Main Entrance Gate
];

const ROUTE_INSTRUCTIONS = [
  { text: "GPS signal established. Dispatched from Sector 7 Station.", distance: "850m" },
  { text: "Go straight on Sector 7 Main Road. Traffic is clear.", distance: "700m" },
  { text: "Turn left onto Kurukshetra University Rd.", distance: "580m" },
  { text: "Continue north past Sector 7 Commercial Market.", distance: "450m" },
  { text: "Approaching Kessel Mall junction. Maintain speed.", distance: "320m" },
  { text: "Turn right onto Campus Main Access Road.", distance: "200m" },
  { text: "Approaching NIT Kurukshetra Main Roundabout. Slow down.", distance: "80m" },
  { text: "Enter campus gate. Arriving at patient location.", distance: "20m" },
  { text: "Arrived at destination! Patient secured.", distance: "0m" },
];

const EmergencyNavigation = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  // Dynamic Leaflet Load State
  const [leafletLoaded, setLeafletLoaded] = useState(false);
  const [simulationIndex, setSimulationIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1); // 1x, 2x, 5x
  const [hasArrived, setHasArrived] = useState(false);

  // Dynamic patient vitals
  const [patientVitals, setPatientVitals] = useState({
    heartRate: 105,
    bloodPressure: "145/92",
    oxygen: 94,
    status: "Elevated Distress",
  });

  const mapRef = useRef<any>(null);
  const ambulanceMarkerRef = useRef<any>(null);
  const mapContainerId = "map-leaflet-container";

  // 1. Inject Leaflet CDN Assets Dynamically
  useEffect(() => {
    const cssId = "leaflet-cdn-css";
    if (!document.getElementById(cssId)) {
      const link = document.createElement("link");
      link.id = cssId;
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }

    const jsId = "leaflet-cdn-js";
    if (!document.getElementById(jsId)) {
      const script = document.createElement("script");
      script.id = jsId;
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.async = true;
      script.onload = () => setLeafletLoaded(true);
      document.body.appendChild(script);
    } else {
      if ((window as any).L) {
        setLeafletLoaded(true);
      } else {
        const scriptEl = document.getElementById(jsId);
        if (scriptEl) {
          scriptEl.addEventListener("load", () => setLeafletLoaded(true));
        }
      }
    }
  }, []);

  // 2. Initialize Leaflet Map
  useEffect(() => {
    if (!leafletLoaded) return;
    const L = (window as any).L;
    if (!L) return;

    // Create Leaflet Map instance
    const map = L.map(mapContainerId, {
      zoomControl: false,
      scrollWheelZoom: true,
    }).setView([29.9530, 76.8185], 15);

    mapRef.current = map;

    // Use CartoDB Dark Matter tile layer for a sleek dark HUD style map matching Sunstone index.css dark theme
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: "abcd",
      maxZoom: 20,
    }).addTo(map);

    L.control.zoom({ position: "bottomright" }).addTo(map);

    // Glowing Neon Route Path
    L.polyline(ROUTE_COORDINATES, { color: "#14b8a6", weight: 8, opacity: 0.25 }).addTo(map);
    L.polyline(ROUTE_COORDINATES, { color: "#14b8a6", weight: 3, opacity: 0.85, dashArray: "6, 8" }).addTo(map);

    // Destination / Patient SOS marker
    const patientIcon = L.divIcon({
      html: `
        <div class="relative flex items-center justify-center w-10 h-10 bg-destructive rounded-full border-2 border-white shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="text-white animate-pulse">
            <path d="M12 2L2 22h20L12 2z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <circle cx="12" cy="17" r="1"/>
          </svg>
          <div class="absolute -inset-2 rounded-full bg-destructive/30 animate-ping -z-10"></div>
        </div>
      `,
      className: "custom-div-icon",
      iconSize: [40, 40],
      iconAnchor: [20, 20],
    });

    const destCoords = ROUTE_COORDINATES[ROUTE_COORDINATES.length - 1];
    L.marker(destCoords, { icon: patientIcon })
      .addTo(map)
      .bindPopup("<b>Patient Location</b><br/>Sector 3, NIT Kurukshetra<br/>Manual Pendant SOS Alert");

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [leafletLoaded]);

  // 3. Move Paramedic Ambulance Marker on Index Update
  useEffect(() => {
    if (!leafletLoaded || !mapRef.current) return;
    const L = (window as any).L;
    if (!L) return;

    const coords = ROUTE_COORDINATES[simulationIndex];

    if (!ambulanceMarkerRef.current) {
      const ambulanceIcon = L.divIcon({
        html: `
          <div class="relative flex items-center justify-center w-10 h-10 bg-primary rounded-full border-2 border-white shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="text-primary-foreground">
              <rect x="1" y="3" width="15" height="13" rx="2" ry="2"/>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
              <circle cx="5.5" cy="18.5" r="2.5"/>
              <circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
            <div class="absolute -inset-1.5 rounded-full bg-primary/40 animate-ping -z-10"></div>
          </div>
        `,
        className: "custom-div-icon",
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });

      ambulanceMarkerRef.current = L.marker(coords, { icon: ambulanceIcon }).addTo(mapRef.current);
    } else {
      ambulanceMarkerRef.current.setLatLng(coords);
    }

    // Centering Map on Responder
    mapRef.current.panTo(coords, { animate: true, duration: 0.5 });

    // Mark Arrived
    if (simulationIndex === ROUTE_COORDINATES.length - 1) {
      setIsPlaying(false);
      setHasArrived(true);
      setPatientVitals({
        heartRate: 78,
        bloodPressure: "122/80",
        oxygen: 98,
        status: "Stable / Care Administered",
      });
    }
  }, [simulationIndex, leafletLoaded]);

  // 4. Tick Simulation index
  useEffect(() => {
    if (!isPlaying) return;

    const intervalTime = 1600 / speed;
    const interval = setInterval(() => {
      setSimulationIndex(prev => {
        if (prev < ROUTE_COORDINATES.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          return prev;
        }
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  // 5. Fluctuating vitals prior to arrival
  useEffect(() => {
    if (!isPlaying || hasArrived) return;

    const interval = setInterval(() => {
      setPatientVitals(prev => {
        const hrOffset = Math.floor(Math.random() * 5) - 2;
        const oxOffset = Math.floor(Math.random() * 3) - 1;
        return {
          ...prev,
          heartRate: Math.max(101, Math.min(112, prev.heartRate + hrOffset)),
          oxygen: Math.max(92, Math.min(95, prev.oxygen + oxOffset)),
        };
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [isPlaying, hasArrived]);

  const currentDistanceValue = ROUTE_COORDINATES.length - 1 - simulationIndex;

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
              {hasArrived ? "Arrived" : "En Route"}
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
            <Card className="card-elevated overflow-hidden border-2 border-primary/30 relative">
              <div className="p-6 bg-primary/5 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-primary animate-bounce" />
                  <h2 className="font-bold text-lg">Rapido-Style Live Tracking</h2>
                </div>
                <Badge variant="outline" className="bg-background font-mono text-xs">
                  {hasArrived ? "Arrived at Target" : `ETA: ${Math.ceil(currentDistanceValue * 20 / speed)}s (${(currentDistanceValue * 0.1).toFixed(1)} km)`}
                </Badge>
              </div>

              {/* Map Canvas and Overlays */}
              <div className="relative h-[450px] w-full bg-slate-950">
                {/* 1. Leaflet Container */}
                <div id={mapContainerId} className="h-full w-full z-0"></div>

                {/* 2. Loading State */}
                {!leafletLoaded && (
                  <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center text-slate-300 z-10">
                    <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-3"></div>
                    <p className="text-sm font-medium">Initializing Live GPS Tracking Engine...</p>
                  </div>
                )}

                {/* 3. Turn-by-Turn Instruction Overlay */}
                {leafletLoaded && (
                  <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur border border-slate-700/80 p-3.5 rounded-xl max-w-[280px] z-[1000] shadow-2xl">
                    <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Next Step</p>
                    <p className="font-bold text-xs text-primary flex items-start gap-1.5 mt-1">
                      <Navigation className="w-4 h-4 text-primary shrink-0 rotate-45 animate-pulse mt-0.5" />
                      {ROUTE_INSTRUCTIONS[simulationIndex].text}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" />
                      Patient at Sector 3, NIT Kurukshetra
                    </p>
                  </div>
                )}

                {/* 4. Speed & GPS Stats Overlay */}
                {leafletLoaded && (
                  <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur border border-slate-700/80 p-3 rounded-xl text-right z-[1000] shadow-2xl">
                    <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">GPS Speed</p>
                    <p className="font-mono font-bold text-base text-amber-400 mt-0.5">
                      {hasArrived ? "0" : (38 + (simulationIndex % 3) * 4)} km/h
                    </p>
                    <span className="text-[9px] text-emerald-400 font-semibold block mt-1">Live Signal: Strong</span>
                  </div>
                )}

                {/* 5. Simulation Action controls panel */}
                {leafletLoaded && (
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-900/95 backdrop-blur border border-slate-700/80 p-3 rounded-xl flex flex-wrap items-center justify-between gap-3 z-[1000] shadow-2xl">
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        className={isPlaying ? "bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs" : "bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs"}
                        onClick={() => {
                          if (hasArrived) {
                            setSimulationIndex(0);
                            setHasArrived(false);
                            setPatientVitals({
                              heartRate: 105,
                              bloodPressure: "145/92",
                              oxygen: 94,
                              status: "Elevated Distress",
                            });
                            setIsPlaying(true);
                          } else {
                            setIsPlaying(!isPlaying);
                          }
                        }}
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="w-3.5 h-3.5 mr-1.5" /> Pause
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 mr-1.5" /> {hasArrived ? "Restart Journey" : "Start Journey"}
                          </>
                        )}
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-600 text-slate-300 hover:bg-slate-800 text-xs"
                        onClick={() => {
                          setSimulationIndex(0);
                          setHasArrived(false);
                          setIsPlaying(false);
                          setPatientVitals({
                            heartRate: 105,
                            bloodPressure: "145/92",
                            oxygen: 94,
                            status: "Elevated Distress",
                          });
                        }}
                      >
                        <RotateCcw className="w-3.5 h-3.5 mr-1.5" /> Reset
                      </Button>
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-slate-400 font-semibold uppercase mr-1">Time Warp:</span>
                      {[1, 2, 5].map(s => (
                        <Button
                          key={s}
                          size="sm"
                          variant={speed === s ? "default" : "outline"}
                          className={`h-7 w-9 p-0 text-xs font-bold ${speed === s ? "bg-primary text-primary-foreground" : "border-slate-600 text-slate-300 hover:bg-slate-800"}`}
                          onClick={() => setSpeed(s)}
                        >
                          {s}x
                        </Button>
                      ))}
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[9px] text-slate-400 uppercase font-semibold block">Track Mode</span>
                      <span className={`text-[11px] font-bold ${hasArrived ? "text-emerald-400" : isPlaying ? "text-primary animate-pulse" : "text-amber-400"}`}>
                        {hasArrived ? "Arrived" : isPlaying ? "Active Tracking" : "Monitoring"}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* Patient Vitals & Health Info */}
            <Card className="card-elevated p-6 sm:p-8">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-accent" />
                Patient Health Summary (Live Telemetry Linked)
              </h3>
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-muted/40 rounded-xl border border-white/5 transition-all duration-300">
                  <p className="text-xs text-muted-foreground">Heart Rate</p>
                  <p className={`text-2xl font-bold font-mono transition-colors duration-300 ${patientVitals.heartRate > 100 ? "text-destructive" : "text-emerald-400"}`}>
                    {patientVitals.heartRate} bpm
                  </p>
                  <p className={`text-xs mt-1 font-semibold ${patientVitals.heartRate > 100 ? "text-destructive animate-pulse" : "text-emerald-400"}`}>
                    {patientVitals.heartRate > 100 ? "Elevated / Distress" : "Normal / Stable"}
                  </p>
                </div>
                <div className="p-4 bg-muted/40 rounded-xl border border-white/5">
                  <p className="text-xs text-muted-foreground">Blood Pressure</p>
                  <p className="text-2xl font-bold font-mono">{patientVitals.bloodPressure}</p>
                  <p className="text-xs text-amber-600 mt-1 font-semibold">
                    {hasArrived ? "Optimal / Stabilized" : "Stage 1 Hypertensive"}
                  </p>
                </div>
                <div className="p-4 bg-muted/40 rounded-xl border border-white/5">
                  <p className="text-xs text-muted-foreground">Oxygen Level (SpO2)</p>
                  <p className={`text-2xl font-bold font-mono ${patientVitals.oxygen < 95 ? "text-amber-500" : "text-emerald-400"}`}>
                    {patientVitals.oxygen}%
                  </p>
                  <p className={`text-xs mt-1 font-semibold ${patientVitals.oxygen < 95 ? "text-amber-500" : "text-emerald-400"}`}>
                    {patientVitals.oxygen < 95 ? "Mild Hypoxia Risk" : "Excellent SpO2"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-xl border border-white/5 text-xs text-muted-foreground">
                <ShieldAlert className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Active Diagnosis Protocol</p>
                  <p className="mt-0.5">Known medical conditions: Heart Disease, Penicillin Allergy. Prepare standard ECG and emergency defibrillator upon boarding.</p>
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
                  className={`w-full gap-2 transition-all duration-300 ${
                    hasArrived 
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white animate-bounce shadow-emerald-500/40 shadow-lg" 
                      : "bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed hover:bg-slate-800"
                  }`}
                  disabled={!hasArrived}
                  onClick={() => {
                    alert("Emergency marked as Completed! Returning to dashboard.");
                    navigate("/paramedic");
                  }}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {hasArrived ? "Mark as Arrived & Safe" : "Arrive at Patient First"}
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
