import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useParams, Link } from "wouter";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Building, 
  MapPin, 
  Clock, 
  DollarSign, 
  Calendar, 
  ArrowLeft, 
  Share2, 
  Bookmark,
  Users,
  Award,
  ChevronRight
} from "lucide-react";
import Navigation from "@/components/navigation";
import ApplicationForm from "@/components/application-form";
import type { Job } from "@shared/schema";

interface JobDetailParams {
  id: string;
}

export default function JobDetail() {
  const { t } = useTranslation();
  const params = useParams<JobDetailParams>();
  const [, setLocation] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  const { data: job, isLoading, error } = useQuery<Job>({
    queryKey: ['/api/jobs', params.id],
    queryFn: async () => {
      const response = await fetch(`/api/jobs/${params.id}`);
      if (!response.ok) {
        throw new Error('Job not found');
      }
      return response.json();
    },
    enabled: !!params.id,
  });

  const { data: recommendations, isLoading: recommendationsLoading } = useQuery<Job[]>({
    queryKey: ['/api/jobs/recommendations', params.id],
    queryFn: async () => {
      const response = await fetch(`/api/jobs/recommendations/${params.id}?limit=4`);
      if (!response.ok) {
        throw new Error('Failed to fetch recommendations');
      }
      return response.json();
    },
    enabled: !!params.id,
  });

  const getExperienceBadgeColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'entry': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'mid': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'senior': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      case 'executive': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'full-time': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300';
      case 'part-time': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'contract': return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300';
      case 'remote': return 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading job details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <div className="text-center max-w-md">
            <h2 className="text-2xl font-bold text-foreground mb-4">Job Not Found</h2>
            <p className="text-muted-foreground mb-6">
              The job you're looking for doesn't exist or has been removed.
            </p>
            <Button onClick={() => setLocation('/')} data-testid="button-back-to-jobs">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Jobs
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header Section */}
      <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 mb-6">
            <Button 
              variant="ghost" 
              onClick={() => setLocation('/')}
              data-testid="button-back"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t('jobs.backToJobs')}
            </Button>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-primary">{t('nav.jobs')}</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground">{job.title}</span>
            </div>
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center">
                  <Building className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-foreground" data-testid="text-job-title">
                    {job.title}
                  </h1>
                  <p className="text-xl text-muted-foreground mt-1" data-testid="text-company">
                    {job.company}
                  </p>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5" />
                  <span data-testid="text-location">{job.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>{t('jobs.posted')} {new Date(job.postedDate!).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                {t('jobs.share')}
              </Button>
              <Button variant="outline" size="sm">
                <Bookmark className="w-4 h-4 mr-2" />
                {t('jobs.save')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Job Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Overview Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>{t('jobs.jobOverview')}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{t('jobs.jobType')}</p>
                    <Badge className={getTypeBadgeColor(job.type)} data-testid="badge-type">
                      <Clock className="w-3 h-3 mr-1" />
                      {job.type.charAt(0).toUpperCase() + job.type.slice(1)}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{t('jobs.experienceRequired')}</p>
                    <Badge className={getExperienceBadgeColor(job.experienceLevel)} data-testid="badge-experience">
                      <Award className="w-3 h-3 mr-1" />
                      {job.experienceLevel.charAt(0).toUpperCase() + job.experienceLevel.slice(1)}
                    </Badge>
                  </div>
                  {job.salaryRange && (
                    <div className="col-span-2">
                      <p className="text-sm font-medium text-muted-foreground">{t('jobs.salaryRange')}</p>
                      <div className="flex items-center space-x-2 text-lg font-semibold text-primary">
                        <DollarSign className="w-5 h-5" />
                        <span data-testid="text-salary">{job.salaryRange}</span>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Job Description */}
            <Card>
              <CardHeader>
                <CardTitle>{t('jobs.jobDescription')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-gray dark:prose-invert max-w-none">
                  <p className="text-foreground leading-relaxed" data-testid="text-description">
                    {job.description}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Required Skills */}
            <Card>
              <CardHeader>
                <CardTitle>{t('jobs.requiredSkills')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {(job.requiredSkills || []).map((skill, index) => (
                    <Badge 
                      key={index}
                      variant="secondary"
                      className="text-sm font-medium px-3 py-1.5 bg-secondary/60 hover:bg-secondary transition-colors"
                      data-testid={`badge-skill-${index}`}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Section */}
            <Card className="sticky top-6">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {isAuthenticated && user?.role === 'job_seeker' ? (
                    <Button 
                      onClick={() => setShowApplicationForm(true)}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 rounded-lg transition-all hover:shadow-md"
                      data-testid="button-apply"
                    >
                      {t('jobs.apply')}
                    </Button>
                  ) : !isAuthenticated ? (
                    <div className="text-center space-y-3">
                      <p className="text-sm text-muted-foreground">
                        {t('jobs.signInToApply')}
                      </p>
                      <Button 
                        onClick={() => setLocation('/login')}
                        className="w-full"
                        data-testid="button-sign-in-to-apply"
                      >
                        {t('jobs.signInToApplyButton')}
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">
                        {t('jobs.onlyJobSeekersCanApply')}
                      </p>
                    </div>
                  )}
                  
                  <Separator />
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('jobs.company')}:</span>
                      <span className="font-medium">{job.company}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('jobs.location')}:</span>
                      <span className="font-medium">{job.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('jobs.posted')}:</span>
                      <span className="font-medium">{new Date(job.postedDate!).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Other Jobs You May Like */}
        {recommendations && recommendations.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">{t('jobs.otherJobsYouMayLike')}</h2>
            
            {recommendationsLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-muted-foreground">Loading recommendations...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {recommendations.map((recommendedJob) => (
                  <Card 
                    key={recommendedJob.id}
                    className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20 cursor-pointer"
                    onClick={() => setLocation(`/jobs/${recommendedJob.id}`)}
                    data-testid={`card-recommendation-${recommendedJob.id}`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                          <Building className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors leading-tight truncate" data-testid={`text-rec-title-${recommendedJob.id}`}>
                            {recommendedJob.title}
                          </h3>
                          <p className="text-sm text-muted-foreground truncate" data-testid={`text-rec-company-${recommendedJob.id}`}>
                            {recommendedJob.company}
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-3">
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate" data-testid={`text-rec-location-${recommendedJob.id}`}>
                          {recommendedJob.location}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        <Badge className={`text-xs ${getTypeBadgeColor(recommendedJob.type)}`}>
                          {recommendedJob.type}
                        </Badge>
                        <Badge className={`text-xs ${getExperienceBadgeColor(recommendedJob.experienceLevel)}`}>
                          {recommendedJob.experienceLevel}
                        </Badge>
                      </div>
                      
                      {recommendedJob.salaryRange && (
                        <div className="flex items-center space-x-1 text-sm font-medium text-primary">
                          <DollarSign className="w-3 h-3" />
                          <span className="truncate">{recommendedJob.salaryRange}</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Application Form Modal */}
      {showApplicationForm && job && (
        <ApplicationForm
          job={job}
          onClose={() => setShowApplicationForm(false)}
        />
      )}
    </div>
  );
}