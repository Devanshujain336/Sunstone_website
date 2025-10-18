import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Shield, Activity, MapPin, Users, Phone, Zap, Sun, Heart } from "lucide-react";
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
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-light via-background to-accent-light opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-secondary-light text-secondary px-4 py-2 rounded-full text-sm font-semibold">
                <Zap className="w-4 h-4" />
                <span>Solar-Powered Emergency Care</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Instant Help for Your <span className="gradient-text">Loved Ones</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                SUNSTONE connects elderly individuals with verified paramedics in seconds through 
                an IoT-powered emergency necklace. Real-time alerts, GPS tracking, and health monitoring 
                in one solar-powered device.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button 
                  size="lg" 
                  className="btn-hero text-lg"
                  onClick={() => navigate("/caregiver")}
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Get Started for Family
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-lg border-2"
                  onClick={() => navigate("/paramedic")}
                >
                  <Shield className="w-5 h-5 mr-2" />
                  Join as Paramedic
                </Button>
              </div>
              <div className="flex gap-8 pt-4 text-sm text-muted-foreground">
                <div>
                  <div className="text-2xl font-bold text-primary">500+</div>
                  <div>Verified Responders</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent">2000+</div>
                  <div>Active Users</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-secondary">24/7</div>
                  <div>Emergency Support</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-20 blur-3xl rounded-full" />
              <img 
                src={heroImage} 
                alt="SUNSTONE Emergency Pendant" 
                className="relative rounded-3xl shadow-2xl w-full"
              />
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
