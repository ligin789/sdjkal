import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import ProcessGroup from "./pages/ProcessGroup";
import {
  Dashboard,
  Notifications,
  Templates,
  Workflow,
  BusinessRules,
  Registry,
  AnotherApp,
  Runtime,
  Monitoring,
  Metrics,
  KPIs,
  GlobalSettings,
  ExecutionSettings,
  Event,
  Configuration,
  SecuritySettings,
  NotificationSettings,
  Users,
  Tenants,
  Partners,
  Documentation,
  Support,
  About
} from "./pages/GenericPages";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          
          {/* Home Menu */}
          <Route path="/home/home" element={<Home />} />
          <Route path="/home/dashboard" element={<Dashboard />} />
          <Route path="/home/notifications" element={<Notifications />} />
          
          {/* Designer Menu */}
          <Route path="/designer/process-group" element={<ProcessGroup />} />
          <Route path="/designer/templates" element={<Templates />} />
          <Route path="/designer/workflow" element={<Workflow />} />
          <Route path="/designer/business-rules" element={<BusinessRules />} />
          <Route path="/designer/registry" element={<Registry />} />
          
          {/* Project Group Menu */}
          <Route path="/project-group/another-app" element={<AnotherApp />} />
          
          {/* Kernel Menu */}
          <Route path="/kernel/runtime" element={<Runtime />} />
          <Route path="/kernel/monitoring" element={<Monitoring />} />
          
          {/* Performance Menu */}
          <Route path="/performance/metrics" element={<Metrics />} />
          <Route path="/performance/kpis" element={<KPIs />} />
          
          {/* Configuration Menu */}
          <Route path="/configuration/global-settings" element={<GlobalSettings />} />
          <Route path="/configuration/execution-settings" element={<ExecutionSettings />} />
          <Route path="/configuration/event" element={<Event />} />
          <Route path="/configuration/configuration" element={<Configuration />} />
          <Route path="/configuration/security-settings" element={<SecuritySettings />} />
          <Route path="/configuration/notification-settings" element={<NotificationSettings />} />
          
          {/* Administration Menu */}
          <Route path="/administration/users" element={<Users />} />
          <Route path="/administration/tenants" element={<Tenants />} />
          <Route path="/administration/partners" element={<Partners />} />
          
          {/* Help Menu */}
          <Route path="/help/documentation" element={<Documentation />} />
          <Route path="/help/support" element={<Support />} />
          <Route path="/help/about" element={<About />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
