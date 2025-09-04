import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import JobSearch from "@/components/job-search";
import JobFilters from "@/components/job-filters";
import JobCard from "@/components/job-card";
import ApplicationForm from "@/components/application-form";
import { SubscriptionModal } from "@/components/subscription-modal";
import { useAuth } from "@/lib/auth-context";
import { useQuery } from "@tanstack/react-query";
import type { Job } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import Footer from "@/components/footer";

export default function Jobs() {
  const [location] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const { t } = useTranslation();
  
  const [searchFilters, setSearchFilters] = useState<{
    search?: string;
    location?: string;
    type?: string[];
    experienceLevel?: string[];
    salaryRange?: string;
  }>({});
  
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [activeJobType, setActiveJobType] = useState<"local" | "foreign">("local");

  // Check URL params for job type
  useEffect(() => {
    const urlParams = new URLSearchParams(location.split("?")[1] || "");
    const jobType = urlParams.get("type");
    if (jobType === "foreign") {
      setActiveJobType("foreign");
    } else {
      setActiveJobType("local");
    }
  }, [location]);

  const { data: jobs, isLoading, error, refetch } = useQuery<Job[]>({
    queryKey: ['/api/jobs', searchFilters, activeJobType],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchFilters.search) params.append('search', searchFilters.search);
      if (searchFilters.location) params.append('location', searchFilters.location);
      if (searchFilters.type?.length) params.append('type', searchFilters.type.join(','));
      if (searchFilters.experienceLevel?.length) params.append('experienceLevel', searchFilters.experienceLevel.join(','));
      if (searchFilters.salaryRange) params.append('salaryRange', searchFilters.salaryRange);
      params.append('locationType', activeJobType);
      
      const response = await fetch(`/api/jobs?${params}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      
      if (response.status === 403) {
        const errorData = await response.json();
        if (errorData.code === 'SUBSCRIPTION_REQUIRED') {
          throw new Error('SUBSCRIPTION_REQUIRED');
        }
      }
      
      if (!response.ok) throw new Error('Failed to fetch jobs');
      return response.json();
    }
  });

  const handleApplyClick = (job: Job) => {
    setSelectedJob(job);
    setShowApplicationModal(true);
  };

  const handleJobTypeChange = (jobType: "local" | "foreign") => {
    if (jobType === "foreign" && (!isAuthenticated || user?.isSubscribed !== "true")) {
      setShowSubscriptionModal(true);
      return;
    }
    setActiveJobType(jobType);
  };

  // Handle subscription requirement error
  useEffect(() => {
    if (error?.message === 'SUBSCRIPTION_REQUIRED') {
      setShowSubscriptionModal(true);
      setActiveJobType("local");
      toast({
        title: t('jobs.subscriptionRequired'),
        description: t('jobs.subscriptionRequiredDesc'),
        variant: "destructive",
      });
    }
  }, [error, toast]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section with Search */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">{t('jobs.title')}</h1>
          <p className="text-xl text-muted-foreground mb-8">{t('jobs.subtitle')}</p>
          <JobSearch onSearch={setSearchFilters} />
        </div>
      </section>

      {/* Job Type Tabs */}
      <section className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <Button
              variant="ghost"
              onClick={() => handleJobTypeChange("local")}
              className={`py-4 px-6 border-b-2 transition-colors ${
                activeJobType === "local"
                  ? "border-primary text-primary bg-primary/5"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
              data-testid="button-local-jobs"
            >
              {t('home.localJobs')}
            </Button>
            <Button
              variant="ghost"
              onClick={() => handleJobTypeChange("foreign")}
              className={`py-4 px-6 border-b-2 transition-colors ${
                activeJobType === "foreign"
                  ? "border-primary text-primary bg-primary/5"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
              data-testid="button-foreign-jobs"
            >
              {t('home.foreignJobs')}
              {!isAuthenticated || user?.isSubscribed !== "true" ? (
                <span className="ml-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                  {t('jobs.premium')}
                </span>
              ) : null}
            </Button>
          </div>
        </div>
      </section>

      {/* Filters and Results */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row gap-8">
          <JobFilters onFiltersChange={setSearchFilters} />
          
          {/* Job Listings */}
          <main className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground" data-testid="text-job-count">
                  {jobs ? `${jobs.length} ${activeJobType} ${t('jobs.jobsFound')}` : `${t('jobs.loadingJobs')}`}
                </h2>
                <p className="text-muted-foreground">
                  {searchFilters.search || searchFilters.location 
                    ? `${t('jobs.showingResults')} "${searchFilters.search || 'all jobs'}" ${searchFilters.location ? `in "${searchFilters.location}"` : ''}`
                    : `${t('jobs.showingAllPositions')}`
                  }
                </p>
              </div>
              <select 
                className="border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
                data-testid="select-sort"
              >
                <option value="recent">{t('jobs.sortRecent')}</option>
                <option value="relevant">{t('jobs.sortRelevant')}</option>
                <option value="salary-high">{t('jobs.sortSalaryHigh')}</option>
                <option value="salary-low">{t('jobs.sortSalaryLow')}</option>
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
                  <p className="text-muted-foreground text-lg">{t('jobs.noJobsFound')}</p>
                  <p className="text-muted-foreground mt-2">{t('jobs.adjustFilters')}</p>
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

      {/* Subscription Modal */}
      <SubscriptionModal 
        open={showSubscriptionModal}
        onOpenChange={setShowSubscriptionModal}
      />
      
      <Footer />
    </div>
  );
}