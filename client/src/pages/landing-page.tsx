import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Briefcase, 
  TrendingUp, 
  Users, 
  Target, 
  Star,
  ChevronRight,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Menu,
  X,
  CheckCircle,
  Zap,
  Shield,
  Award
} from "lucide-react";
import Navigation from "@/components/navigation";

export default function LandingPage() {
  const [, setLocation] = useLocation();
  const { isAuthenticated, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Smooth scrolling function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Handle navigation based on user role
  const handleGetStarted = () => {
    if (!isAuthenticated) {
      setLocation('/signup');
    } else if (user?.role === 'job_seeker') {
      setLocation('/dashboard');
    } else {
      setLocation('/employer');
    }
  };

  const handleBrowseJobs = () => {
    setLocation('/jobs');
  };

  const handlePostJob = () => {
    if (!isAuthenticated) {
      setLocation('/signup');
    } else if (user?.role === 'employer') {
      setLocation('/employer');
    } else {
      setLocation('/signup');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section id="hero" className="relative pt-20 pb-16 overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5"></div>
        <div className="absolute inset-0 bg-dot-pattern opacity-30"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-6 leading-tight">
              Find Your Dream Job or{' '}
              <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Hire Top Talent
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Connect with opportunities that matter. Our AI-powered platform makes job searching 
              and talent hiring effortless, efficient, and effective.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button 
                size="lg" 
                onClick={handleBrowseJobs}
                className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-medium transition-all hover:shadow-lg hover:scale-105"
                data-testid="button-browse-jobs"
              >
                <Search className="w-5 h-5 mr-2" />
                Browse Jobs
              </Button>
              
              <Button 
                size="lg" 
                variant="outline"
                onClick={handlePostJob}
                className="w-full sm:w-auto border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-lg font-medium transition-all hover:shadow-lg hover:scale-105"
                data-testid="button-post-job"
              >
                <Briefcase className="w-5 h-5 mr-2" />
                Post a Job
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">1000+</div>
                <div className="text-muted-foreground">Active Jobs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">95%</div>
                <div className="text-muted-foreground">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Why Choose JobConnect?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover the features that make our platform the preferred choice for job seekers and employers alike.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border/50 hover:border-primary/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Search className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-semibold">Smart Job Search</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed">
                  Advanced filters and AI-powered search help you find the perfect job opportunities that match your skills and preferences.
                </p>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border/50 hover:border-primary/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Zap className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-xl font-semibold">AI-Powered Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed">
                  Get personalized job recommendations based on your profile, experience, and career goals using our intelligent matching system.
                </p>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border/50 hover:border-primary/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <CardTitle className="text-xl font-semibold">Application Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed">
                  Keep track of all your job applications in one place. Monitor status updates and never miss an opportunity.
                </p>
              </CardContent>
            </Card>

            {/* Feature 4 */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border/50 hover:border-primary/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Shield className="w-8 h-8 text-purple-500" />
                </div>
                <CardTitle className="text-xl font-semibold">Secure & Trusted</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed">
                  Your data is protected with enterprise-grade security. All employers are verified to ensure legitimate opportunities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              What Our Users Say
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Hear from job seekers and employers who have found success through our platform.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <Card className="hover:shadow-lg transition-shadow border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "JobConnect made my job search incredibly easy. The AI recommendations were spot-on, and I found my dream job within two weeks!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mr-3">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Sarah Johnson</div>
                    <div className="text-sm text-muted-foreground">Software Developer</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 2 */}
            <Card className="hover:shadow-lg transition-shadow border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "As an employer, this platform has been a game-changer. We've hired 5 amazing candidates and the quality of applicants is outstanding."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center mr-3">
                    <Award className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Mike Chen</div>
                    <div className="text-sm text-muted-foreground">HR Director, TechCorp</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 3 */}
            <Card className="hover:shadow-lg transition-shadow border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "The application tracking feature is brilliant! I can manage all my job applications in one place and never miss any updates."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500/20 to-green-500/10 flex items-center justify-center mr-3">
                    <Target className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Emily Rodriguez</div>
                    <div className="text-sm text-muted-foreground">Marketing Manager</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Join thousands of professionals who have already found success on our platform.
          </p>
          <Button 
            size="lg"
            onClick={handleGetStarted}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 text-lg font-medium transition-all hover:shadow-lg hover:scale-105"
            data-testid="button-get-started-cta"
          >
            Get Started Today
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">JobConnect</h3>
              <p className="text-muted-foreground">
                The leading platform for connecting talent with opportunities. Find your next career move or discover your next hire.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/10" data-testid="link-facebook">
                  <Facebook className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/10" data-testid="link-twitter">
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/10" data-testid="link-linkedin">
                  <Linkedin className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/10" data-testid="link-instagram">
                  <Instagram className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* For Job Seekers */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">For Job Seekers</h4>
              <div className="space-y-2">
                <div><button onClick={() => setLocation('/jobs')} className="text-muted-foreground hover:text-primary transition-colors">Browse Jobs</button></div>
                <div><button onClick={() => setLocation('/dashboard')} className="text-muted-foreground hover:text-primary transition-colors">Dashboard</button></div>
                <div><button onClick={() => setLocation('/profile')} className="text-muted-foreground hover:text-primary transition-colors">Profile</button></div>
                <div><button className="text-muted-foreground hover:text-primary transition-colors">Career Advice</button></div>
              </div>
            </div>

            {/* For Employers */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">For Employers</h4>
              <div className="space-y-2">
                <div><button onClick={() => setLocation('/employer')} className="text-muted-foreground hover:text-primary transition-colors">Post Jobs</button></div>
                <div><button className="text-muted-foreground hover:text-primary transition-colors">Find Candidates</button></div>
                <div><button className="text-muted-foreground hover:text-primary transition-colors">Pricing</button></div>
                <div><button className="text-muted-foreground hover:text-primary transition-colors">Employer Resources</button></div>
              </div>
            </div>

            {/* Legal */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Company</h4>
              <div className="space-y-2">
                <div><button className="text-muted-foreground hover:text-primary transition-colors">About Us</button></div>
                <div><button className="text-muted-foreground hover:text-primary transition-colors">Contact</button></div>
                <div><button className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</button></div>
                <div><button className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</button></div>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 JobConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}