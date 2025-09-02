import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Job } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

interface JobManagementTableProps {
  employerId: string;
  jobs?: Job[];
  onJobUpdate: () => void;
}

export default function JobManagementTable({ employerId, jobs, onJobUpdate }: JobManagementTableProps) {
  const { toast } = useToast();

  const deleteJobMutation = useMutation({
    mutationFn: async (jobId: string) => {
      const response = await apiRequest("DELETE", `/api/jobs/${jobId}`);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Job deleted successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/employer', employerId, 'jobs'] });
      onJobUpdate();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete job. Please try again.",
        variant: "destructive",
      });
    }
  });

  const updateJobStatusMutation = useMutation({
    mutationFn: async ({ jobId, status }: { jobId: string; status: string }) => {
      const response = await apiRequest("PUT", `/api/jobs/${jobId}`, { status });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Job status updated successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/employer', employerId, 'jobs'] });
      onJobUpdate();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update job status. Please try again.",
        variant: "destructive",
      });
    }
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return "inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-accent/10 text-accent";
      case 'draft':
        return "inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-800";
      case 'closed':
        return "inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-destructive/10 text-destructive";
      default:
        return "inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-secondary text-secondary-foreground";
    }
  };

  if (!jobs || jobs.length === 0) {
    return (
      <div className="bg-card rounded-lg shadow-sm border border-border p-8 text-center">
        <h3 className="text-lg font-semibold text-foreground mb-2">No job postings yet</h3>
        <p className="text-muted-foreground">Start by posting your first job opening!</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Your Job Postings</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Job Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Applications</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Posted</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {jobs.map((job) => (
              <tr key={job.id} data-testid={`row-job-${job.id}`}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-foreground" data-testid={`text-job-title-${job.id}`}>{job.title}</div>
                  <div className="text-sm text-muted-foreground" data-testid={`text-job-location-${job.id}`}>{job.location}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={getStatusBadge(job.status)} data-testid={`badge-status-${job.id}`}>
                    {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground" data-testid={`text-applications-${job.id}`}>
                  0 {/* This would be fetched from applications API */}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-posted-date-${job.id}`}>
                  {job.postedDate ? formatDistanceToNow(new Date(job.postedDate), { addSuffix: true }) : 'Unknown'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <button 
                    className="text-primary hover:text-primary/80"
                    data-testid={`button-view-${job.id}`}
                  >
                    View
                  </button>
                  <button 
                    className="text-muted-foreground hover:text-foreground"
                    data-testid={`button-edit-${job.id}`}
                  >
                    Edit
                  </button>
                  {job.status === 'draft' && (
                    <button 
                      className="text-accent hover:text-accent/80"
                      onClick={() => updateJobStatusMutation.mutate({ jobId: job.id, status: 'active' })}
                      disabled={updateJobStatusMutation.isPending}
                      data-testid={`button-publish-${job.id}`}
                    >
                      Publish
                    </button>
                  )}
                  <button 
                    className="text-destructive hover:text-destructive/80"
                    onClick={() => deleteJobMutation.mutate(job.id)}
                    disabled={deleteJobMutation.isPending}
                    data-testid={`button-delete-${job.id}`}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
