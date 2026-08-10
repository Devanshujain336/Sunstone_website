import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ParamedicDashboard from "./pages/ParamedicDashboard";
import ParamedicTraining from "./pages/ParamedicTraining";
import ParamedicTiers from "./pages/ParamedicTiers";
import CaregiverDashboard from "./pages/CaregiverDashboard";
import EmergencyNavigation from "./pages/EmergencyNavigation";
import ParamedicRecruitment from "./pages/ParamedicRecruitment";
import ParamedicAdmin from "./pages/ParamedicAdmin";
import ParamedicTrust from "./pages/ParamedicTrust";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/paramedic" element={<ParamedicDashboard />} />
          <Route path="/paramedic/training" element={<ParamedicTraining />} />
          <Route path="/paramedic/tiers" element={<ParamedicTiers />} />
          <Route path="/paramedic/recruitment" element={<ParamedicRecruitment />} />
          <Route path="/paramedic/admin" element={<ParamedicAdmin />} />
          <Route path="/paramedic/trust" element={<ParamedicTrust />} />
          <Route path="/caregiver" element={<CaregiverDashboard />} />
          <Route path="/emergency/:id" element={<EmergencyNavigation />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
