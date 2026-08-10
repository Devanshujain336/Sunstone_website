import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, ShieldCheck, CheckCircle2, AlertCircle, Users, 
  DollarSign, FileText, Settings, Sparkles 
} from "lucide-react";
import pendantIcon from "@/assets/pendant-icon.png";

interface Applicant {
  id: string;
  name: string;
  phone: string;
  email: string;
  qualification: string;
  licenseNumber: string;
  experienceYears: string;
  preferredCity: string;
  status: string;
  submittedAt: string;
}

const ParamedicAdmin = () => {
  const navigate = useNavigate();
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [activeTab, setActiveTab] = useState<"verification" | "cohorts" | "audit" | "payouts">("verification");

  useEffect(() => {
    fetchApplicants();
  }, []);

  const fetchApplicants = async () => {
    try {
      const res = await fetch("https://sunstone-backend-git-main-garvsharma9s-projects.vercel.app/api/admin/applicants");
      if (res.ok) {
        const data = await res.json();
        setApplicants(data);
      }
    } catch (err) {}
  };

  const handleVerify = async (id: string, newStatus: string) => {
    try {
      await fetch("https://sunstone-backend-git-main-garvsharma9s-projects.vercel.app/api/admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      fetchApplicants();
    } catch (err) {}
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <nav className="glass-nav sticky top-0 z-50">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => navigate("/paramedic")}>
              <ArrowLeft className="w-4 h-4 mr-1" />
              Console
            </Button>
            <img src={pendantIcon} alt="" className="w-9 h-9" />
            <div>
              <span className="text-xl font-bold text-primary">SUNSTONE OPS BACK-OFFICE</span>
              <p className="text-xs text-muted-foreground">Section 6.5 Admin Console</p>
            </div>
          </div>
          <Badge className="bg-primary text-primary-foreground">Ops Admin Active</Badge>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-wrap gap-4 mb-10 border-b pb-6">
          <Button 
            variant={activeTab === "verification" ? "default" : "outline"} 
            onClick={() => setActiveTab("verification")}
          >
            Verification Queue ({applicants.length})
          </Button>
          <Button 
            variant={activeTab === "cohorts" ? "default" : "outline"} 
            onClick={() => setActiveTab("cohorts")}
          >
            Training Cohort Management
          </Button>
          <Button 
            variant={activeTab === "audit" ? "default" : "outline"} 
            onClick={() => setActiveTab("audit")}
          >
            Quality Audit & Appeals
          </Button>
          <Button 
            variant={activeTab === "payouts" ? "default" : "outline"} 
            onClick={() => setActiveTab("payouts")}
          >
            Payout Processing
          </Button>
        </div>

        {/* Verification Queue Tab */}
        {activeTab === "verification" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-6">Applicant Credentials Verification Queue</h2>
            {applicants.map((app) => (
              <Card key={app.id} className="card-elevated p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-bold">{app.name}</h3>
                      <Badge variant="outline">{app.qualification}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      License: <span className="font-mono text-foreground font-semibold">{app.licenseNumber}</span> · Exp: {app.experienceYears} Years · Zone: {app.preferredCity}
                    </p>
                    <p className="text-xs text-primary font-medium mt-1">Status: {app.status}</p>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <Button 
                      size="sm" 
                      className="bg-emerald-600 hover:bg-emerald-700 text-white"
                      onClick={() => handleVerify(app.id, "Verified (Stage 4 Badge Awarded)")}
                    >
                      <CheckCircle2 className="w-4 h-4 mr-1" />
                      Approve & Award Badge
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleVerify(app.id, "Stage 3: Enrolled in 14-Day LMS Cohort #25")}
                    >
                      Enroll in LMS
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Cohorts Tab */}
        {activeTab === "cohorts" && (
          <Card className="card-elevated p-6 sm:p-8 space-y-6">
            <h2 className="text-2xl font-bold">Training Cohort Management</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-xl bg-card">
                <h3 className="font-bold text-lg text-primary">Cohort #24 (Graduated)</h3>
                <p className="text-sm text-muted-foreground">18 Certified Paramedics · 100% Exam Pass Rate</p>
              </div>
              <div className="p-4 border rounded-xl bg-card">
                <h3 className="font-bold text-lg text-accent">Cohort #25 (Active - Day 6)</h3>
                <p className="text-sm text-muted-foreground">12 Enrolled Applicants · Phase A Video Modules</p>
              </div>
            </div>
          </Card>
        )}

        {/* Audit Tab */}
        {activeTab === "audit" && (
          <Card className="card-elevated p-6 sm:p-8 space-y-6">
            <h2 className="text-2xl font-bold">Quality Audit & Scoring Engine</h2>
            <p className="text-sm text-muted-foreground">Review incident scores, responder dispute appeals, and weighted score calculations.</p>
          </Card>
        )}

        {/* Payouts Tab */}
        {activeTab === "payouts" && (
          <Card className="card-elevated p-6 sm:p-8 space-y-6">
            <h2 className="text-2xl font-bold">Payout Processing Console</h2>
            <p className="text-sm text-muted-foreground">Process weekly payout runs with Gold & Silver tier bonuses included.</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ParamedicAdmin;
