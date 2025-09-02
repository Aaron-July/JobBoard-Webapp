import Navigation from "@/components/navigation";
import EmployerStats from "@/components/employer-stats";
import JobManagementTable from "@/components/job-management-table";
import JobPostingForm from "@/components/job-posting-form";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth-context";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";
import type { Job } from "@shared/schema";

export default function EmployerDashboard() {
  const [showJobPostingModal, setShowJobPostingModal] = useState(false);
  const { user, isAuthenticated, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  // Redirect if not authenticated or not an employer
  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.role !== "employer")) {
      setLocation("/login");
    }
  }, [isAuthenticated, user, isLoading, setLocation]);

  const { data: jobs, refetch: refetchJobs } = useQuery<Job[]>({
    queryKey: ['/api/employer', user?.id, 'jobs'],
    enabled: isAuthenticated && user?.role === "employer",
  });

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show access denied if not authenticated employer
  if (!isAuthenticated || user?.role !== "employer") {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center py-12">
          <div className="text-center max-w-md">
            <Lock className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-4">Access Restricted</h2>
            <p className="text-muted-foreground mb-6">
              You need to be logged in as an employer to access this dashboard.
            </p>
            <Button 
              onClick={() => setLocation("/login")}
              data-testid="button-go-to-login"
            >
              Go to Login
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Employer Dashboard Header */}
      <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground mb-2">Welcome, {user.name}</h2>
            {user.companyName && (
              <p className="text-lg text-muted-foreground mb-4">{user.companyName}</p>
            )}
            <p className="text-base text-muted-foreground mb-8">Manage your job postings and find the perfect candidates</p>
            <Button 
              onClick={() => setShowJobPostingModal(true)}
              data-testid="button-post-job"
              size="lg"
            >
              Post New Job
            </Button>
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <EmployerStats employerId={user.id} />
        <JobManagementTable employerId={user.id} jobs={jobs} onJobUpdate={refetchJobs} />
      </section>

      {/* Job Posting Form Modal */}
      {showJobPostingModal && (
        <JobPostingForm 
          employerId={user.id}
          onClose={() => setShowJobPostingModal(false)}
          onJobCreated={refetchJobs}
        />
      )}
    </div>
  );
}
