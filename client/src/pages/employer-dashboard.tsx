import Navigation from "@/components/navigation";
import EmployerStats from "@/components/employer-stats";
import JobManagementTable from "@/components/job-management-table";
import JobPostingForm from "@/components/job-posting-form";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Job } from "@shared/schema";

export default function EmployerDashboard() {
  const [showJobPostingModal, setShowJobPostingModal] = useState(false);
  
  // Mock employer ID - in a real app this would come from authentication
  const employerId = "mock-employer-id";

  const { data: jobs, refetch: refetchJobs } = useQuery<Job[]>({
    queryKey: ['/api/employer', employerId, 'jobs'],
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Employer Dashboard Header */}
      <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Employer Dashboard</h2>
            <p className="text-lg text-muted-foreground mb-8">Manage your job postings and find the perfect candidates</p>
            <button 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-md font-medium transition-colors"
              onClick={() => setShowJobPostingModal(true)}
              data-testid="button-post-job"
            >
              <i className="fas fa-plus mr-2"></i>Post New Job
            </button>
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <EmployerStats employerId={employerId} />
        <JobManagementTable employerId={employerId} jobs={jobs} onJobUpdate={refetchJobs} />
      </section>

      {/* Job Posting Form Modal */}
      {showJobPostingModal && (
        <JobPostingForm 
          employerId={employerId}
          onClose={() => setShowJobPostingModal(false)}
          onJobCreated={refetchJobs}
        />
      )}
    </div>
  );
}
