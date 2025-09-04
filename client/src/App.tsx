import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/lib/auth-context";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/landing-page";
import Jobs from "@/pages/jobs";
import EmployerDashboard from "@/pages/employer-dashboard";
import JobSeekerDashboard from "@/pages/job-seeker-dashboard";
import JobDetail from "@/pages/job-detail";
import AboutUs from "@/pages/about-us";
import Pricing from "@/pages/pricing";
import Contact from "@/pages/contact";
import ResumeBuilder from "@/pages/resume-builder";
import Profile from "@/pages/profile";
import Login from "@/pages/login";
import Signup from "@/pages/signup";
import DevLogin from "@/pages/dev-login";
import DevDashboard from "@/pages/dev-dashboard";
import BlogEditor from "@/pages/blog-editor";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/jobs" component={Jobs} />
      <Route path="/employer" component={EmployerDashboard} />
      <Route path="/dashboard" component={JobSeekerDashboard} />
      <Route path="/jobs/:id" component={JobDetail} />
      <Route path="/about-us" component={AboutUs} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/contact" component={Contact} />
      <Route path="/resume-builder" component={ResumeBuilder} />
      <Route path="/profile" component={Profile} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/dev-access" component={DevLogin} />
      <Route path="/dev-access/dashboard" component={DevDashboard} />
      <Route path="/dev-access/blog/new" component={BlogEditor} />
      <Route path="/dev-access/blog/:id/edit" component={BlogEditor} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </QueryClientProvider>
    </I18nextProvider>
  );
}

export default App;
