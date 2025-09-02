import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import Navigation from "@/components/navigation";
import { 
  jobSeekerProfileSchema, 
  employerProfileSchema,
  type JobSeekerProfileUpdate,
  type EmployerProfileUpdate,
  type User
} from "@shared/schema";
import { 
  User as UserIcon,
  Briefcase, 
  MapPin,
  Globe,
  Upload,
  Save,
  X,
  Plus,
  Building2,
  Mail,
  Calendar,
  Award,
  Link as LinkIcon
} from "lucide-react";

export default function Profile() {
  const [, setLocation] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [newSkill, setNewSkill] = useState("");
  const [skills, setSkills] = useState<string[]>([]);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setLocation('/login');
    }
  }, [isAuthenticated, setLocation]);

  // SEO optimization
  useEffect(() => {
    document.title = "My Profile - JobConnect | Manage Your Profile Information";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Manage your JobConnect profile. Update your information, skills, and preferences to get better job matches or attract top candidates.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Manage your JobConnect profile. Update your information, skills, and preferences to get better job matches or attract top candidates.';
      document.head.appendChild(meta);
    }

    return () => {
      document.title = "JobConnect - Find Your Dream Job or Hire Top Talent";
    };
  }, []);

  // Fetch current profile data
  const { data: profileData, isLoading } = useQuery<User>({
    queryKey: ['/api/profile'],
    enabled: isAuthenticated && !!user?.id,
  });

  // Update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: async (data: JobSeekerProfileUpdate | EmployerProfileUpdate) => {
      return apiRequest('/api/profile', {
        method: 'PUT',
        body: data,
      });
    },
    onSuccess: () => {
      toast({
        title: "Profile updated successfully!",
        description: "Your profile information has been saved.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/profile'] });
    },
    onError: (error: any) => {
      toast({
        title: "Error updating profile",
        description: error.message || "Please try again later",
        variant: "destructive",
      });
    },
  });

  // Job Seeker Profile Form
  const jobSeekerForm = useForm<JobSeekerProfileUpdate>({
    resolver: zodResolver(jobSeekerProfileSchema),
    defaultValues: {
      username: "",
      email: "",
      headline: "",
      location: "",
      skills: [],
      resumeUrl: "",
      experienceYears: 0,
    },
  });

  // Employer Profile Form
  const employerForm = useForm<EmployerProfileUpdate>({
    resolver: zodResolver(employerProfileSchema),
    defaultValues: {
      username: "",
      email: "",
      companyName: "",
      companyLogoUrl: "",
      companyWebsite: "",
      companyLocation: "",
      companyAbout: "",
    },
  });

  // Update forms when profile data loads
  useEffect(() => {
    if (profileData) {
      if (user?.role === "job_seeker") {
        jobSeekerForm.reset({
          username: profileData.username || "",
          email: profileData.email || "",
          headline: profileData.headline || "",
          location: profileData.location || "",
          skills: profileData.skills || [],
          resumeUrl: profileData.resumeUrl || "",
          experienceYears: profileData.experienceYears || 0,
        });
        setSkills(profileData.skills || []);
      } else if (user?.role === "employer") {
        employerForm.reset({
          username: profileData.username || "",
          email: profileData.email || "",
          companyName: profileData.companyName || "",
          companyLogoUrl: profileData.companyLogoUrl || "",
          companyWebsite: profileData.companyWebsite || "",
          companyLocation: profileData.companyLocation || "",
          companyAbout: profileData.companyAbout || "",
        });
      }
    }
  }, [profileData, user?.role, jobSeekerForm, employerForm]);

  const onSubmitJobSeeker = async (data: JobSeekerProfileUpdate) => {
    const submitData = { ...data, skills };
    await updateProfileMutation.mutateAsync(submitData);
  };

  const onSubmitEmployer = async (data: EmployerProfileUpdate) => {
    await updateProfileMutation.mutateAsync(data);
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      const updatedSkills = [...skills, newSkill.trim()];
      setSkills(updatedSkills);
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <section className="pt-20 pb-8 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
              {user.role === "job_seeker" ? (
                <UserIcon className="w-8 h-8 text-primary" />
              ) : (
                <Building2 className="w-8 h-8 text-primary" />
              )}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">My Profile</h1>
              <p className="text-muted-foreground">
                {user.role === "job_seeker" 
                  ? "Update your information to get better job matches"
                  : "Manage your company profile and attract top talent"
                }
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {user.role === "job_seeker" ? (
          // Job Seeker Profile Form
          <Form {...jobSeekerForm}>
            <form onSubmit={jobSeekerForm.handleSubmit(onSubmitJobSeeker)} className="space-y-8">
              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <UserIcon className="w-5 h-5 text-primary" />
                    <span>Basic Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={jobSeekerForm.control}
                      name="username"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Your full name" 
                              {...field}
                              data-testid="input-profile-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={jobSeekerForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="your.email@example.com" 
                              {...field}
                              data-testid="input-profile-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={jobSeekerForm.control}
                    name="headline"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Professional Headline</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="e.g., Senior Frontend Developer with 5+ years experience" 
                            {...field}
                            data-testid="input-profile-headline"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={jobSeekerForm.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Location</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="City, State/Country" 
                              {...field}
                              data-testid="input-profile-location"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={jobSeekerForm.control}
                      name="experienceYears"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Years of Experience</FormLabel>
                          <FormControl>
                            <Input 
                              type="number"
                              min="0"
                              max="50"
                              placeholder="0"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                              data-testid="input-profile-experience"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Skills */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="w-5 h-5 text-primary" />
                    <span>Skills</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Add a skill (e.g., React, Python, Project Management)"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={handleKeyPress}
                      data-testid="input-profile-skill"
                    />
                    <Button 
                      type="button" 
                      onClick={addSkill}
                      variant="outline"
                      size="icon"
                      data-testid="button-add-skill"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <Badge 
                        key={index} 
                        variant="secondary" 
                        className="text-sm py-1 px-3 flex items-center space-x-2"
                      >
                        <span>{skill}</span>
                        <X 
                          className="w-3 h-3 cursor-pointer hover:text-destructive" 
                          onClick={() => removeSkill(skill)}
                        />
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Resume */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Upload className="w-5 h-5 text-primary" />
                    <span>Resume</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={jobSeekerForm.control}
                    name="resumeUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Resume URL</FormLabel>
                        <FormControl>
                          <Input 
                            type="url"
                            placeholder="https://example.com/my-resume.pdf" 
                            {...field}
                            data-testid="input-profile-resume"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Submit Button */}
              <div className="flex justify-end">
                <Button 
                  type="submit" 
                  size="lg"
                  disabled={updateProfileMutation.isPending}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  data-testid="button-save-profile"
                >
                  {updateProfileMutation.isPending ? (
                    <>
                      <div className="w-4 h-4 mr-2 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Profile
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        ) : (
          // Employer Profile Form
          <Form {...employerForm}>
            <form onSubmit={employerForm.handleSubmit(onSubmitEmployer)} className="space-y-8">
              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <UserIcon className="w-5 h-5 text-primary" />
                    <span>Contact Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={employerForm.control}
                      name="username"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Contact Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Your full name" 
                              {...field}
                              data-testid="input-employer-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={employerForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="contact@company.com" 
                              {...field}
                              data-testid="input-employer-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Company Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Building2 className="w-5 h-5 text-primary" />
                    <span>Company Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={employerForm.control}
                    name="companyName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company Name</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Your company name" 
                            {...field}
                            data-testid="input-company-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={employerForm.control}
                      name="companyWebsite"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company Website</FormLabel>
                          <FormControl>
                            <Input 
                              type="url"
                              placeholder="https://company.com" 
                              {...field}
                              data-testid="input-company-website"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={employerForm.control}
                      name="companyLocation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company Location</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="City, State/Country" 
                              {...field}
                              data-testid="input-company-location"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={employerForm.control}
                    name="companyLogoUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company Logo URL</FormLabel>
                        <FormControl>
                          <Input 
                            type="url"
                            placeholder="https://company.com/logo.png" 
                            {...field}
                            data-testid="input-company-logo"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={employerForm.control}
                    name="companyAbout"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>About Company</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell candidates about your company, culture, and what makes it a great place to work..."
                            className="min-h-[120px]"
                            {...field}
                            data-testid="textarea-company-about"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Submit Button */}
              <div className="flex justify-end">
                <Button 
                  type="submit" 
                  size="lg"
                  disabled={updateProfileMutation.isPending}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  data-testid="button-save-employer-profile"
                >
                  {updateProfileMutation.isPending ? (
                    <>
                      <div className="w-4 h-4 mr-2 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Profile
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        )}
      </div>
    </div>
  );
}