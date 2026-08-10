import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, HeartHandshake, ShieldCheck, Trophy, Sparkles, 
  HelpCircle, CheckCircle2, Award, Clock, MapPin, PhoneCall 
} from "lucide-react";
import pendantIcon from "@/assets/pendant-icon.png";
import { ParamedicApplyModal } from "@/components/ParamedicApplyModal";

const ParamedicRecruitment = () => {
  const navigate = useNavigate();
  const [showApplyModal, setShowApplyModal] = useState(false);

  const faqs = [
    { q: "Who can apply as a Sunstone Paramedic?", a: "Certified EMTs, Nurses (RN), Medical Officers, or First Aid certified personnel with a passion for emergency care." },
    { q: "How long is the training program?", a: "Our standardized LMS & practical field training takes 14–15 days to complete." },
    { q: "How do payouts and tier bonuses work?", a: "Per-incident base pay with +10% bonus for Silver Tier and +20% bonus for Gold/Platinum Tiers." },
    { q: "Can I set my own duty zone and hours?", a: "Yes. You can opt-in to active shifts in your preferred duty zone based on your availability." },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="glass-nav sticky top-0 z-50">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2"
              onClick={() => navigate("/paramedic")}
            >
              <ArrowLeft className="w-4 h-4" />
              Console
            </Button>
            <img src={pendantIcon} alt="" className="w-9 h-9" />
            <span className="text-xl font-bold text-primary">SUNSTONE PARAMEDIC NETWORK</span>
          </div>

          <div className="flex gap-2">
            <Button className="btn-hero text-sm" onClick={() => setShowApplyModal(true)}>
              Apply Now
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-24 text-center relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 max-w-4xl space-y-6">
          <Badge className="bg-primary/10 text-primary border-primary/30 px-3 py-1">
            Section 6.1: Public Recruitment
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight">
            Join India’s First <span className="text-primary">Verified Emergency Responder Network</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Turn your medical knowledge into life-saving action. Be the verified responder who reaches the patient in the critical Golden Hour.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <Button className="btn-hero text-base px-8 py-6 rounded-full" onClick={() => setShowApplyModal(true)}>
              Apply as a Responder Today
            </Button>
          </div>
        </div>
      </section>

      {/* Why Sunstone */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Why Join Sunstone?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="card-elevated p-6 sm:p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-primary-light text-primary flex items-center justify-center font-bold">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Golden Hour Impact</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                75% of emergency deaths occur due to delayed transport. You drop response times from 50 minutes down to 5–10 minutes.
              </p>
            </Card>

            <Card className="card-elevated p-6 sm:p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
                <Trophy className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Transparent Tier Bonuses</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Earn competitive per-incident payouts plus up to +20% Gold Tier bonuses based on response quality and punctuality.
              </p>
            </Card>

            <Card className="card-elevated p-6 sm:p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">14-Day Certified LMS</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Get trained in Sunstone fall & cardiac protocols, non-verbal patient care, and receive a verified responder badge.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12">Applicant Requirements</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="p-6 glass-tile flex items-start gap-4 hover:bg-white/10 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Medical License / Certification</p>
                <p className="text-xs text-muted-foreground">Government-recognized EMT, RN, MBBS, or Paramedic license.</p>
              </div>
            </div>
            <div className="p-6 glass-tile flex items-start gap-4 hover:bg-white/10 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Government ID Proof</p>
                <p className="text-xs text-muted-foreground">Aadhaar card, Passport, or Driving License for background verification.</p>
              </div>
            </div>
            <div className="p-6 glass-tile flex items-start gap-4 hover:bg-white/10 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Smartphone with GPS</p>
                <p className="text-xs text-muted-foreground">Android or iOS device for live dispatch alerts & navigation.</p>
              </div>
            </div>
            <div className="p-6 glass-tile flex items-start gap-4 hover:bg-white/10 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">14-Day LMS Commitment</p>
                <p className="text-xs text-muted-foreground">Completion of self-paced video modules & field simulation drills.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-muted/10">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <details key={f.q} className="group glass-tile p-6 sm:p-8 cursor-pointer hover:bg-white/10 transition-colors">
                <summary className="font-semibold list-none flex justify-between items-center">
                  {f.q}
                  <HelpCircle className="w-4 h-4 text-primary" />
                </summary>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ParamedicApplyModal 
        isOpen={showApplyModal} 
        onClose={() => setShowApplyModal(false)}
        onSuccess={() => setShowApplyModal(false)}
      />
    </div>
  );
};

export default ParamedicRecruitment;
