import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  User, Phone, Mail, Award, MapPin, CheckCircle, X, FileText, Sparkles 
} from "lucide-react";

interface ParamedicApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (appData: any) => void;
}

export const ParamedicApplyModal = ({ isOpen, onClose, onSuccess }: ParamedicApplyModalProps) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    qualification: "Certified EMT / Paramedic",
    licenseNumber: "",
    experienceYears: "2",
    preferredCity: "Kurukshetra",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("https://sunstone-backend-git-main-garvsharma9s-projects.vercel.app/api/paramedic/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        onSuccess(data.application || formData);
      }, 1500);
    } catch (err) {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        onSuccess(formData);
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <Card className="glass-card max-w-xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto border-2 border-primary/30 shadow-2xl">
        <Button 
          variant="ghost" 
          size="icon" 
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
          onClick={onClose}
        >
          <X className="w-5 h-5" />
        </Button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold">Application Submitted!</h3>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Your application has entered <span className="font-semibold text-primary">Stage 2: Verification Pending</span>. Our credentialing system is reviewing your ID & paramedic license.
            </p>
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 px-3 py-1">
              Enrolled in 14-Day Training Cohort #25
            </Badge>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Join Sunstone Paramedic Network</h2>
                <p className="text-sm text-muted-foreground">Stage 1: Apply to become a Certified Responder</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-medium text-foreground">Full Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Dr. Rajesh Sharma"
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-primary"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-medium text-foreground">Phone Number *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
                    <input 
                      type="tel" 
                      required
                      placeholder="+91-98765-43210"
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-primary"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-medium text-foreground">Email Address *</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
                    <input 
                      type="email" 
                      required
                      placeholder="rajesh@example.com"
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-primary"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-medium text-foreground">Medical License # *</label>
                  <div className="relative">
                    <Award className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. REG-PARAM-9921"
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-primary"
                      value={formData.licenseNumber}
                      onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-medium text-foreground">Qualification</label>
                  <select 
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-primary"
                    value={formData.qualification}
                    onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                  >
                    <option value="Certified EMT / Paramedic">Certified EMT / Paramedic</option>
                    <option value="Registered Nurse (RN)">Registered Nurse (RN)</option>
                    <option value="MBBS / Medical Officer">MBBS / Medical Officer</option>
                    <option value="First Aid Certified Responder">First Aid Certified Responder</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-medium text-foreground">Preferred Duty Zone / City</label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
                    <input 
                      type="text" 
                      required
                      placeholder="Kurukshetra / Sector 7"
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-primary"
                      value={formData.preferredCity}
                      onChange={(e) => setFormData({ ...formData, preferredCity: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  By applying, you agree to complete Sunstone's 14-day training cohort.
                </p>
                <div className="flex gap-2">
                  <Button type="button" variant="outline" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button type="submit" className="btn-hero" disabled={loading}>
                    {loading ? "Submitting..." : "Submit Application"}
                  </Button>
                </div>
              </div>
            </form>
          </div>
        )}
      </Card>
    </div>
  );
};
