import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Shield, Activity, MapPin, Users, Phone, Zap, Sun, Heart, PhoneCall, Clock, CheckCircle2 } from "lucide-react";
import heroImage from "@/assets/hero-elderly-care.jpg";
import pendantIcon from "@/assets/pendant-icon.png";

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Emergency Alert",
      description: "One-touch SOS button instantly alerts nearby verified paramedics and caregivers",
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Real-Time Location",
      description: "GPS tracking shows exact location to responders, enabling faster emergency response",
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Health Monitoring",
      description: "Track heart rate, temperature, and fall detection for complete health awareness",
    },
    {
      icon: <Sun className="w-8 h-8" />,
      title: "Solar Powered",
      description: "Eco-friendly solar charging ensures the pendant works even during power outages",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Verified Network",
      description: "Connect with certified paramedics, chemists, ambulances, and hospitals nearby",
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: "Instant Alerts",
      description: "Up to 5 emergency contacts receive notifications within seconds of alert",
    },
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Press the Button",
      description: "Elderly person presses the emergency button on their SUNSTONE pendant",
    },
    {
      step: "2",
      title: "Alert Sent",
      description: "Signal sent to nearby paramedics and all registered emergency contacts",
    },
    {
      step: "3",
      title: "Track Response",
      description: "Caregivers see live location of responders approaching the emergency",
    },
    {
      step: "4",
      title: "Help Arrives",
      description: "Verified paramedic reaches the location with full medical history access",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-lg border-b border-border z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={pendantIcon} alt="SUNSTONE" className="w-10 h-10" />
            <span className="text-2xl font-bold gradient-text">SUNSTONE</span>
          </div>
          <div className="flex gap-4">
            <Button variant="ghost" onClick={() => navigate("/paramedic")}>
              For Paramedics
            </Button>
            <Button variant="default" onClick={() => navigate("/caregiver")}>
              Caregiver Login
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-28 pb-24 overflow-hidden">
        {/* soft, off-center wash — not the usual full gradient */}
        <div className="absolute -top-32 -right-40 w-[640px] h-[640px] rounded-full bg-primary-light opacity-60 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-32 w-[520px] h-[520px] rounded-full bg-secondary-light opacity-50 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left: copy */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2 text-secondary text-sm font-medium">
                <span className="w-8 h-px bg-secondary" />
                <span className="uppercase tracking-[0.18em]">Made in India · for our parents</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-foreground">
                When Ma presses the button,
                <br className="hidden sm:block" />
                <span className="text-primary">someone is already on the way.</span>
              </h1>

              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl">
                SUNSTONE is a small solar-charged pendant your parent wears every day.
                One press — and a trained paramedic nearby, plus everyone in the family,
                knows exactly where they are and what they need. No app for them to learn.
                No phone to find. Just help, fast.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  size="lg"
                  className="btn-hero text-base h-12 px-6"
                  onClick={() => navigate("/caregiver")}
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Set it up for my family
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  className="text-base h-12 px-6 hover:bg-muted"
                  onClick={() => navigate("/paramedic")}
                >
                  I'm a paramedic →
                </Button>
              </div>

              {/* small, honest trust row instead of inflated stats */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                  <span>Works without Wi-Fi</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-accent" />
                  <span>Avg. response under 8 min</span>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-accent" />
                  <span>Free helpline · 1800-SUNSTONE</span>
                </div>
              </div>
            </div>

            {/* Right: photo with a real, human caption */}
            <div className="lg:col-span-5 relative">
              <div className="relative">
                <img
                  src={heroImage}
                  alt="An elderly woman wearing the SUNSTONE pendant at home"
                  className="relative rounded-2xl shadow-strong w-full object-cover aspect-[4/5]"
                />

                {/* floating quote card — feels like a real family note */}
                <div className="absolute -bottom-6 -left-4 sm:-left-8 max-w-[18rem] bg-card border border-border rounded-xl shadow-medium p-4">
                  <p className="text-sm leading-relaxed text-foreground">
                    "Papa fell in the bathroom at 2am. The paramedic
                    reached us before I could even get dressed."
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-7 h-7 rounded-full bg-primary-light text-primary flex items-center justify-center font-semibold">
                      A
                    </div>
                    <span>Anjali, Pune · daughter</span>
                  </div>
                </div>

                {/* small status chip — the device feels alive, not a render */}
                <div className="absolute top-4 right-4 bg-card/95 backdrop-blur border border-border rounded-full px-3 py-1.5 flex items-center gap-2 shadow-soft">
                  <span className="relative flex w-2 h-2">
                    <span className="animate-ping absolute inline-flex w-full h-full rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex w-2 h-2 rounded-full bg-accent" />
                  </span>
                  <span className="text-xs font-medium text-foreground">Pendant online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose SUNSTONE?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive emergency care powered by IoT technology and solar energy
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="card-elevated hover:scale-105 transition-transform">
                <div className="p-6 space-y-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How SUNSTONE Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Emergency response in 4 simple steps
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <div key={index} className="relative text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-secondary to-accent -translate-x-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary via-accent to-secondary">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to Protect Your Loved Ones?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of families across India who trust SUNSTONE for elderly emergency care
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg font-semibold"
              onClick={() => navigate("/caregiver")}
            >
              Start Free Trial
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg font-semibold bg-white/10 border-white text-white hover:bg-white hover:text-primary"
              onClick={() => navigate("/paramedic")}
            >
              Become a Responder
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={pendantIcon} alt="SUNSTONE" className="w-8 h-8" />
                <span className="text-xl font-bold">SUNSTONE</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Solar-powered emergency care for elderly individuals across India
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">For Users</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Caregiver Portal</li>
                <li>Device Setup</li>
                <li>Emergency Contacts</li>
                <li>Pricing</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">For Responders</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Paramedic Registration</li>
                <li>Verification Process</li>
                <li>Dashboard</li>
                <li>FAQs</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2025 SUNSTONE. Made with ❤️ for elderly care in India.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
