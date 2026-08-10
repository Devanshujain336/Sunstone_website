import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, BookOpen, CheckCircle2 } from "lucide-react";
import pendantIcon from "@/assets/pendant-icon.png";

const ParamedicTraining = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <nav className="glass-nav sticky top-0 z-50">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <Button variant="outline" size="sm" className="gap-2 bg-white/80 hover:bg-white border-primary/20 text-primary font-medium shadow-sm transition-all" onClick={() => navigate("/paramedic")}>
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Console</span>
          </Button>
          <div className="h-6 w-[1px] bg-border hidden sm:block" />
          <img src={pendantIcon} alt="SUNSTONE" className="w-10 h-10" />
          <div>
            <span className="text-xl font-bold gradient-text">SUNSTONE</span>
            <p className="text-sm text-muted-foreground">Paramedic Training</p>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <Card className="glass-card p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6" />
            14‑Day LMS Curriculum
          </h2>
          <p className="text-muted-foreground mb-4">
            This page will host the Paramedic Learning Management System curriculum. Content is under development.
          </p>
          <Button variant="outline" className="gap-2" onClick={() => alert('Training content coming soon!')}>
            <CheckCircle2 className="w-4 h-4" />
            View Curriculum (Coming Soon)
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default ParamedicTraining;
