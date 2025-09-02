import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth-context";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, MapPin, Calendar, Clock, DollarSign, Lock } from "lucide-react";
import type { Application, Job } from "@shared/schema";

interface ApplicationWithJob extends Application {
  job?: Job;
}

export default function JobSeekerDashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  // Redirect if not authenticated or not a job seeker
  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.role !== "job_seeker")) {
      setLocation("/login");
    }
  }, [isAuthenticated, user, isLoading, setLocation]);

  const { data: applications, isLoading: applicationsLoading } = useQuery<ApplicationWithJob[]>({
    queryKey: ['/api/user', user?.id, 'applications'],
    queryFn: async () => {
      const response = await fetch(`/api/user/${user?.id}/applications`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch applications');
      const apps = await response.json();
      
      // Fetch job details for each application
      const appsWithJobs = await Promise.all(
        apps.map(async (app: Application) => {
          try {
            const jobResponse = await fetch(`/api/jobs/${app.jobId}`);
            if (jobResponse.ok) {
              const job = await jobResponse.json();
              return { ...app, job };
            }
            return app;
          } catch (error) {
            return app;
          }
        })
      );
      
      return appsWithJobs;
    },
    enabled: isAuthenticated && user?.role === "job_seeker",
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

  // Show access denied if not authenticated job seeker
  if (!isAuthenticated || user?.role !== "job_seeker") {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center py-12">
          <div className="text-center max-w-md">
            <Lock className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-4">Access Restricted</h2>
            <p className="text-muted-foreground mb-6">
              You need to be logged in as a job seeker to access this dashboard.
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'reviewed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'accepted': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Dashboard Header */}
      <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground mb-2">Welcome, {user.name}</h2>
            <p className="text-base text-muted-foreground mb-8">Track your job applications and application status</p>
            <Button 
              onClick={() => setLocation("/")}
              data-testid="button-browse-jobs"
              size="lg"
            >
              Browse More Jobs
            </Button>
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-4">Your Applications</h3>
          
          {applicationsLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Loading applications...</p>
            </div>
          ) : applications && applications.length > 0 ? (
            <div className="grid gap-6">
              {applications.map((application) => (
                <Card key={application.id} className="hover:shadow-md transition-shadow" data-testid={`card-application-${application.id}`}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg" data-testid={`text-job-title-${application.id}`}>
                          {application.job?.title || 'Job Not Found'}
                        </CardTitle>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-2">
                          <span className="flex items-center">
                            <Building className="w-4 h-4 mr-1" />
                            <span data-testid={`text-company-${application.id}`}>
                              {application.job?.company || 'Unknown Company'}
                            </span>
                          </span>
                          <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            <span data-testid={`text-location-${application.id}`}>
                              {application.job?.location || 'Unknown Location'}
                            </span>
                          </span>
                          {application.job?.salaryRange && (
                            <span className="flex items-center">
                              <DollarSign className="w-4 h-4 mr-1" />
                              <span data-testid={`text-salary-${application.id}`}>
                                {application.job.salaryRange}
                              </span>
                            </span>
                          )}
                        </div>
                      </div>
                      <Badge 
                        className={getStatusColor(application.status)}
                        data-testid={`badge-status-${application.id}`}
                      >
                        {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>Applied on {new Date(application.appliedDate!).toLocaleDateString()}</span>
                      </div>
                      
                      {application.job?.type && (
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="w-4 h-4 mr-2" />
                          <span className="capitalize">{application.job.type}</span>
                        </div>
                      )}
                      
                      {application.coverLetter && (
                        <div className="pt-2">
                          <h4 className="font-medium text-sm text-foreground mb-2">Cover Letter:</h4>
                          <p className="text-sm text-muted-foreground bg-secondary/50 p-3 rounded-md">
                            {application.coverLetter.length > 200 
                              ? `${application.coverLetter.substring(0, 200)}...`
                              : application.coverLetter
                            }
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <h4 className="text-lg font-medium text-foreground mb-2">No Applications Yet</h4>
                <p className="text-muted-foreground mb-6">
                  You haven't applied for any jobs yet. Start browsing and apply to jobs that interest you.
                </p>
                <Button 
                  onClick={() => setLocation("/")}
                  data-testid="button-browse-jobs-empty"
                >
                  Browse Jobs
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Quick Stats */}
        {applications && applications.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-foreground">{applications.length}</div>
                <div className="text-sm text-muted-foreground">Total Applications</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-foreground">
                  {applications.filter(app => app.status === 'pending').length}
                </div>
                <div className="text-sm text-muted-foreground">Pending</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-foreground">
                  {applications.filter(app => app.status === 'reviewed').length}
                </div>
                <div className="text-sm text-muted-foreground">Under Review</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-foreground">
                  {applications.filter(app => app.status === 'accepted').length}
                </div>
                <div className="text-sm text-muted-foreground">Accepted</div>
              </CardContent>
            </Card>
          </div>
        )}
      </section>
    </div>
  );
}