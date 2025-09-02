import { useState } from "react";
import Navigation from "@/components/navigation";
import JobSearch from "@/components/job-search";
import JobFilters from "@/components/job-filters";
import JobCard from "@/components/job-card";
import ApplicationForm from "@/components/application-form";
import { useQuery } from "@tanstack/react-query";
import type { Job } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const [searchFilters, setSearchFilters] = useState<{
    search?: string;
    location?: string;
    type?: string[];
    experienceLevel?: string[];
    salaryRange?: string;
  }>({});
  
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);

  const { data: jobs, isLoading } = useQuery<Job[]>({
    queryKey: ['/api/jobs', searchFilters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchFilters.search) params.append('search', searchFilters.search);
      if (searchFilters.location) params.append('location', searchFilters.location);
      if (searchFilters.type?.length) params.append('type', searchFilters.type.join(','));
      if (searchFilters.experienceLevel?.length) params.append('experienceLevel', searchFilters.experienceLevel.join(','));
      if (searchFilters.salaryRange) params.append('salaryRange', searchFilters.salaryRange);
      
      const response = await fetch(`/api/jobs?${params}`);
      if (!response.ok) throw new Error('Failed to fetch jobs');
      return response.json();
    }
  });

  const handleApplyClick = (job: Job) => {
    setSelectedJob(job);
    setShowApplicationModal(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section with Search */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">Find Your Dream Job</h2>
          <p className="text-xl text-muted-foreground mb-8">Discover thousands of job opportunities from top companies</p>
          <JobSearch onSearch={setSearchFilters} />
        </div>
      </section>

      {/* Filters and Results */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <JobFilters onFiltersChange={setSearchFilters} />
          
          {/* Job Listings */}
          <main className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground" data-testid="text-job-count">
                  {jobs ? `${jobs.length} jobs found` : 'Loading jobs...'}
                </h2>
                <p className="text-muted-foreground">
                  {searchFilters.search || searchFilters.location 
                    ? `Showing results for "${searchFilters.search || 'all jobs'}" ${searchFilters.location ? `in "${searchFilters.location}"` : ''}`
                    : 'Showing all available positions'
                  }
                </p>
              </div>
              <select 
                className="border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
                data-testid="select-sort"
              >
                <option value="recent">Most Recent</option>
                <option value="relevant">Most Relevant</option>
                <option value="salary-high">Salary: High to Low</option>
                <option value="salary-low">Salary: Low to High</option>
              </select>
            </div>

            {/* Job Cards */}
            <div className="space-y-4">
              {isLoading ? (
                // Loading skeleton
                Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="bg-card rounded-lg shadow-sm border border-border p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <Skeleton className="w-12 h-12 rounded-lg" />
                          <div>
                            <Skeleton className="h-6 w-64 mb-2" />
                            <Skeleton className="h-4 w-32" />
                          </div>
                        </div>
                        <Skeleton className="h-4 w-full mb-2" />
                        <Skeleton className="h-4 w-3/4 mb-4" />
                        <div className="flex gap-2">
                          <Skeleton className="h-6 w-16 rounded-full" />
                          <Skeleton className="h-6 w-20 rounded-full" />
                          <Skeleton className="h-6 w-18 rounded-full" />
                        </div>
                      </div>
                      <div className="flex flex-col space-y-2 ml-6">
                        <Skeleton className="h-10 w-24 rounded-md" />
                        <Skeleton className="h-10 w-24 rounded-md" />
                      </div>
                    </div>
                  </div>
                ))
              ) : jobs && jobs.length > 0 ? (
                jobs.map((job) => (
                  <JobCard 
                    key={job.id} 
                    job={job} 
                    onApply={() => handleApplyClick(job)} 
                  />
                ))
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">No jobs found matching your criteria.</p>
                  <p className="text-muted-foreground mt-2">Try adjusting your search filters.</p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {jobs && jobs.length > 0 && (
              <div className="flex justify-center mt-8">
                <nav className="flex items-center space-x-2">
                  <button 
                    className="px-3 py-2 border border-border rounded-md text-sm hover:bg-secondary transition-colors disabled:opacity-50" 
                    disabled
                    data-testid="button-prev-page"
                  >
                    <i className="fas fa-chevron-left"></i>
                  </button>
                  <button className="px-3 py-2 bg-primary text-primary-foreground rounded-md text-sm" data-testid="button-page-1">1</button>
                  <button className="px-3 py-2 border border-border rounded-md text-sm hover:bg-secondary transition-colors" data-testid="button-page-2">2</button>
                  <button className="px-3 py-2 border border-border rounded-md text-sm hover:bg-secondary transition-colors" data-testid="button-page-3">3</button>
                  <span className="px-3 py-2 text-muted-foreground text-sm">...</span>
                  <button className="px-3 py-2 border border-border rounded-md text-sm hover:bg-secondary transition-colors" data-testid="button-page-10">10</button>
                  <button 
                    className="px-3 py-2 border border-border rounded-md text-sm hover:bg-secondary transition-colors"
                    data-testid="button-next-page"
                  >
                    <i className="fas fa-chevron-right"></i>
                  </button>
                </nav>
              </div>
            )}
          </main>
        </div>
      </section>

      {/* Application Modal */}
      {showApplicationModal && selectedJob && (
        <ApplicationForm 
          job={selectedJob}
          onClose={() => setShowApplicationModal(false)}
        />
      )}
    </div>
  );
}
