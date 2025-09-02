import type { Job } from "@shared/schema";
import { Building, MapPin, Clock, DollarSign, Heart } from "lucide-react";

interface JobCardProps {
  job: Job;
  onApply: () => void;
}

export default function JobCard({ job, onApply }: JobCardProps) {
  const getCompanyIcon = (company: string) => {
    if (company.toLowerCase().includes('startup')) return "laptop-code";
    if (company.toLowerCase().includes('app')) return "mobile-alt";
    return "building";
  };

  const getCompanyColor = (company: string) => {
    if (company.toLowerCase().includes('startup')) return "bg-accent/10 text-accent";
    if (company.toLowerCase().includes('app')) return "bg-orange-100 text-orange-600";
    return "bg-primary/10 text-primary";
  };

  return (
    <div className="bg-card rounded-lg shadow-sm border border-border p-6 hover:shadow-md transition-shadow cursor-pointer" data-testid={`card-job-${job.id}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getCompanyColor(job.company)}`}>
              <i className={`fas fa-${getCompanyIcon(job.company)}`}></i>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground hover:text-primary transition-colors" data-testid={`text-job-title-${job.id}`}>
                {job.title}
              </h3>
              <p className="text-muted-foreground" data-testid={`text-company-${job.id}`}>{job.company}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
            <span className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              <span data-testid={`text-location-${job.id}`}>{job.location}</span>
            </span>
            <span className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              <span data-testid={`text-type-${job.id}`}>{job.type}</span>
            </span>
            {job.salaryRange && (
              <span className="flex items-center">
                <DollarSign className="w-4 h-4 mr-1" />
                <span data-testid={`text-salary-${job.id}`}>{job.salaryRange}</span>
              </span>
            )}
          </div>
          <p className="text-foreground mb-4" data-testid={`text-description-${job.id}`}>
            {job.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {job.requiredSkills.map((skill, index) => (
              <span 
                key={index}
                className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-medium"
                data-testid={`badge-skill-${job.id}-${index}`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col space-y-2 ml-6">
          <button 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-md text-sm font-medium transition-colors"
            onClick={onApply}
            data-testid={`button-apply-${job.id}`}
          >
            Apply Now
          </button>
          <button 
            className="border border-border hover:bg-secondary text-foreground px-4 py-2 rounded-md text-sm font-medium transition-colors"
            data-testid={`button-save-${job.id}`}
          >
            <Heart className="w-4 h-4 mr-1 inline" />
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
