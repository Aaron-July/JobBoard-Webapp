import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth-context";
import { X, Upload } from "lucide-react";
import type { Job, InsertApplication } from "@shared/schema";

interface ApplicationFormProps {
  job: Job;
  onClose: () => void;
}

export default function ApplicationForm({ job, onClose }: ApplicationFormProps) {
  const { toast } = useToast();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    applicantName: "",
    applicantEmail: "",
    applicantPhone: "",
    coverLetter: "",
    portfolioUrl: "",
    resumeUrl: "" // In a real app, this would be handled by file upload
  });

  const submitApplicationMutation = useMutation({
    mutationFn: async (applicationData: InsertApplication) => {
      const response = await apiRequest("POST", "/api/applications", applicationData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Application Submitted",
        description: "Your application has been submitted successfully!",
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit application. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitApplicationMutation.mutate({
      ...formData,
      jobId: job.id,
      applicantId: user?.id // Include authenticated user ID
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" data-testid="modal-application">
      <div className="bg-card rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-screen overflow-y-auto">
        <div className="px-6 py-4 border-b border-border flex justify-between items-center">
          <h3 className="text-lg font-semibold text-foreground">Apply for Job</h3>
          <button 
            className="text-muted-foreground hover:text-foreground"
            onClick={onClose}
            data-testid="button-close-application-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">
          <div className="mb-6">
            <h4 className="text-lg font-medium text-foreground mb-2" data-testid="text-selected-job-title">{job.title}</h4>
            <p className="text-muted-foreground" data-testid="text-selected-job-company">{job.company} • {job.location}</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="applicant-name" className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                <input 
                  type="text" 
                  id="applicant-name" 
                  required
                  value={formData.applicantName}
                  onChange={(e) => setFormData({ ...formData, applicantName: e.target.value })}
                  className="w-full border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
                  data-testid="input-applicant-name"
                />
              </div>
              <div>
                <label htmlFor="applicant-email" className="block text-sm font-medium text-foreground mb-2">Email Address *</label>
                <input 
                  type="email" 
                  id="applicant-email" 
                  required
                  value={formData.applicantEmail}
                  onChange={(e) => setFormData({ ...formData, applicantEmail: e.target.value })}
                  className="w-full border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
                  data-testid="input-applicant-email"
                />
              </div>
            </div>

            <div>
              <label htmlFor="applicant-phone" className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
              <input 
                type="tel" 
                id="applicant-phone" 
                value={formData.applicantPhone}
                onChange={(e) => setFormData({ ...formData, applicantPhone: e.target.value })}
                className="w-full border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
                data-testid="input-applicant-phone"
              />
            </div>

            <div>
              <label htmlFor="resume-upload" className="block text-sm font-medium text-foreground mb-2">Resume *</label>
              <div className="border-2 border-dashed border-border rounded-md p-6 text-center">
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground mb-2">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground">PDF, DOC, DOCX (max 5MB)</p>
                <input 
                  type="file" 
                  id="resume-upload" 
                  className="hidden" 
                  accept=".pdf,.doc,.docx"
                  data-testid="input-resume-upload"
                />
              </div>
            </div>

            <div>
              <label htmlFor="cover-letter" className="block text-sm font-medium text-foreground mb-2">Cover Letter</label>
              <textarea 
                id="cover-letter" 
                rows={6} 
                value={formData.coverLetter}
                onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                className="w-full border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent" 
                placeholder="Tell us why you're the perfect fit for this role..."
                data-testid="textarea-cover-letter"
              />
            </div>

            <div>
              <label htmlFor="portfolio-url" className="block text-sm font-medium text-foreground mb-2">Portfolio/LinkedIn URL</label>
              <input 
                type="url" 
                id="portfolio-url" 
                value={formData.portfolioUrl}
                onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                className="w-full border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent" 
                placeholder="https://"
                data-testid="input-portfolio-url"
              />
            </div>

            <div className="flex justify-end space-x-4">
              <button 
                type="button" 
                className="px-6 py-2 border border-border rounded-md text-foreground hover:bg-secondary transition-colors"
                onClick={onClose}
                data-testid="button-cancel-application"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-6 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md transition-colors"
                disabled={submitApplicationMutation.isPending}
                data-testid="button-submit-application"
              >
                {submitApplicationMutation.isPending ? "Submitting..." : "Submit Application"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
