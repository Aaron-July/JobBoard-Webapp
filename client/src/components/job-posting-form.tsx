import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { X } from "lucide-react";
import type { InsertJob } from "@shared/schema";

interface JobPostingFormProps {
  employerId: string;
  onClose: () => void;
  onJobCreated: () => void;
}

export default function JobPostingForm({ employerId, onClose, onJobCreated }: JobPostingFormProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    type: "full-time",
    experienceLevel: "mid",
    salaryRange: "",
    description: "",
    requiredSkills: "",
    status: "active"
  });

  const createJobMutation = useMutation({
    mutationFn: async (jobData: InsertJob) => {
      const response = await apiRequest("POST", "/api/jobs", jobData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Job posted successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/employer', employerId, 'jobs'] });
      onJobCreated();
      onClose();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to post job. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const skillsArray = formData.requiredSkills
      .split(',')
      .map(skill => skill.trim())
      .filter(skill => skill.length > 0);

    createJobMutation.mutate({
      ...formData,
      requiredSkills: skillsArray,
      employerId
    });
  };

  const handleSaveDraft = () => {
    const skillsArray = formData.requiredSkills
      .split(',')
      .map(skill => skill.trim())
      .filter(skill => skill.length > 0);

    createJobMutation.mutate({
      ...formData,
      requiredSkills: skillsArray,
      employerId,
      status: "draft"
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" data-testid="modal-job-posting">
      <div className="bg-card rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-screen overflow-y-auto">
        <div className="px-6 py-4 border-b border-border flex justify-between items-center">
          <h3 className="text-lg font-semibold text-foreground">Post New Job</h3>
          <button 
            className="text-muted-foreground hover:text-foreground"
            onClick={onClose}
            data-testid="button-close-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="job-title" className="block text-sm font-medium text-foreground mb-2">Job Title *</label>
              <input 
                type="text" 
                id="job-title" 
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent" 
                placeholder="e.g. Senior Software Engineer"
                data-testid="input-job-title"
              />
            </div>
            <div>
              <label htmlFor="company-name" className="block text-sm font-medium text-foreground mb-2">Company Name *</label>
              <input 
                type="text" 
                id="company-name" 
                required
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent" 
                placeholder="e.g. TechCorp Inc."
                data-testid="input-company-name"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="job-location" className="block text-sm font-medium text-foreground mb-2">Location *</label>
            <input 
              type="text" 
              id="job-location" 
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent" 
              placeholder="e.g. San Francisco, CA or Remote"
              data-testid="input-job-location"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="job-type" className="block text-sm font-medium text-foreground mb-2">Job Type *</label>
              <select 
                id="job-type" 
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
                data-testid="select-job-type"
              >
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="freelance">Freelance</option>
              </select>
            </div>
            <div>
              <label htmlFor="experience-level" className="block text-sm font-medium text-foreground mb-2">Experience Level *</label>
              <select 
                id="experience-level" 
                value={formData.experienceLevel}
                onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                className="w-full border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
                data-testid="select-experience-level"
              >
                <option value="entry">Entry Level</option>
                <option value="mid">Mid Level</option>
                <option value="senior">Senior Level</option>
                <option value="executive">Executive</option>
              </select>
            </div>
            <div>
              <label htmlFor="salary-range" className="block text-sm font-medium text-foreground mb-2">Salary Range</label>
              <input 
                type="text" 
                id="salary-range" 
                value={formData.salaryRange}
                onChange={(e) => setFormData({ ...formData, salaryRange: e.target.value })}
                className="w-full border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent" 
                placeholder="e.g. $80k - $120k"
                data-testid="input-salary-range"
              />
            </div>
          </div>

          <div>
            <label htmlFor="job-description" className="block text-sm font-medium text-foreground mb-2">Job Description *</label>
            <textarea 
              id="job-description" 
              rows={6} 
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent" 
              placeholder="Describe the role, responsibilities, and what you're looking for..."
              data-testid="textarea-job-description"
            />
          </div>

          <div>
            <label htmlFor="required-skills" className="block text-sm font-medium text-foreground mb-2">Required Skills</label>
            <input 
              type="text" 
              id="required-skills" 
              value={formData.requiredSkills}
              onChange={(e) => setFormData({ ...formData, requiredSkills: e.target.value })}
              className="w-full border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent" 
              placeholder="e.g. React, Node.js, Python (comma separated)"
              data-testid="input-required-skills"
            />
            <p className="text-xs text-muted-foreground mt-1">Separate skills with commas</p>
          </div>

          <div className="flex justify-end space-x-4">
            <button 
              type="button" 
              className="px-4 py-2 border border-border rounded-md text-foreground hover:bg-secondary transition-colors"
              onClick={onClose}
              data-testid="button-cancel"
            >
              Cancel
            </button>
            <button 
              type="button" 
              className="px-4 py-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-md transition-colors"
              onClick={handleSaveDraft}
              disabled={createJobMutation.isPending}
              data-testid="button-save-draft"
            >
              Save as Draft
            </button>
            <button 
              type="submit" 
              className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md transition-colors"
              disabled={createJobMutation.isPending}
              data-testid="button-publish"
            >
              {createJobMutation.isPending ? "Publishing..." : "Publish Job"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
