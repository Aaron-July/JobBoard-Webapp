import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";
import { useTranslation } from "react-i18next";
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
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");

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

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) {
      params.set('search', searchQuery.trim());
    }
    if (locationQuery.trim()) {
      params.set('location', locationQuery.trim());
    }
    setLocation(`/jobs${params.toString() ? '?' + params.toString() : ''}`);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section id="hero" className="relative pt-24 pb-20 overflow-hidden">
        {/* Enhanced Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/15 to-primary/10"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 via-transparent to-primary/15"></div>
        <div className="absolute inset-0 bg-dot-pattern opacity-20"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-accent/40 to-primary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-br from-primary/20 to-accent/30 rounded-full blur-2xl animate-pulse delay-500"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl sm:text-7xl font-bold text-foreground mb-6 leading-tight">
              {t('home.heroTitle').split(' ').slice(0, -2).join(' ')}{' '}
              <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                {t('home.heroTitle').split(' ').slice(-2).join(' ')}
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              {t('home.heroSubtitle')}
            </p>
            
            {/* Search Section */}
            <div className="max-w-4xl mx-auto mb-12">
              <div className="bg-background/90 backdrop-blur-lg rounded-3xl border border-primary/20 shadow-2xl shadow-primary/10 p-6 ring-1 ring-primary/10">
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary w-5 h-5" />
                      <input
                        type="text"
                        placeholder="Job title, keywords, or company..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleSearchKeyDown}
                        className="w-full pl-12 pr-4 py-4 text-lg border-2 border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-background/80 backdrop-blur-sm transition-all hover:border-primary/40"
                        data-testid="input-job-search"
                      />
                    </div>
                  </div>
                  <div className="lg:w-64">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Location"
                        value={locationQuery}
                        onChange={(e) => setLocationQuery(e.target.value)}
                        onKeyDown={handleSearchKeyDown}
                        className="w-full pl-4 pr-4 py-4 text-lg border-2 border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-background/80 backdrop-blur-sm transition-all hover:border-primary/40"
                        data-testid="input-location-search"
                      />
                    </div>
                  </div>
                  <Button 
                    size="lg"
                    onClick={handleSearch}
                    className="lg:w-auto w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground px-8 py-4 text-lg font-medium transition-all hover:shadow-xl hover:shadow-primary/25 hover:scale-105 rounded-xl border-0"
                    data-testid="button-search-jobs"
                  >
                    <Search className="w-5 h-5 mr-2" />
                    Search Jobs
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button 
                size="lg" 
                onClick={handleBrowseJobs}
                className="w-full sm:w-auto bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground px-8 py-3 text-lg font-medium transition-all hover:shadow-xl hover:shadow-primary/30 hover:scale-105 rounded-xl border-0"
                data-testid="button-browse-jobs"
              >
                <Search className="w-5 h-5 mr-2" />
                Browse All Jobs
              </Button>
              
              <Button 
                size="lg" 
                variant="outline"
                onClick={handlePostJob}
                className="w-full sm:w-auto border-2 border-accent text-accent hover:bg-gradient-to-r hover:from-accent hover:to-accent/80 hover:text-accent-foreground px-8 py-3 text-lg font-medium transition-all hover:shadow-xl hover:shadow-accent/30 hover:scale-105 rounded-xl hover:border-transparent"
                data-testid="button-post-job"
              >
                <Briefcase className="w-5 h-5 mr-2" />
                Post a Job
              </Button>
            </div>
            
            {/* Enhanced Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center group">
                <div className="bg-background/60 backdrop-blur-lg rounded-2xl border border-primary/30 p-6 transition-all hover:shadow-xl hover:shadow-primary/20 hover:scale-105 hover:border-primary/50 ring-1 ring-primary/10">
                  <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">1000+</div>
                  <div className="text-muted-foreground font-medium">{t('home.stats.activeJobs')}</div>
                </div>
              </div>
              <div className="text-center group">
                <div className="bg-background/60 backdrop-blur-lg rounded-2xl border border-accent/30 p-6 transition-all hover:shadow-xl hover:shadow-accent/20 hover:scale-105 hover:border-accent/50 ring-1 ring-accent/10">
                  <div className="text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">500+</div>
                  <div className="text-muted-foreground font-medium">{t('home.stats.companies')}</div>
                </div>
              </div>
              <div className="text-center group">
                <div className="bg-background/60 backdrop-blur-lg rounded-2xl border border-primary/30 p-6 transition-all hover:shadow-xl hover:shadow-primary/20 hover:scale-105 hover:border-primary/50 ring-1 ring-primary/10">
                  <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">95%</div>
                  <div className="text-muted-foreground font-medium">Success Rate</div>
                </div>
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
              {t('home.features.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('home.features.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border/50 hover:border-primary/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Search className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-semibold">{t('home.features.search.title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {t('home.features.search.description')}
                </p>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border/50 hover:border-primary/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Zap className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-xl font-semibold">{t('home.features.ai.title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {t('home.features.ai.description')}
                </p>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border/50 hover:border-primary/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <CardTitle className="text-xl font-semibold">{t('home.features.tracking.title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {t('home.features.tracking.description')}
                </p>
              </CardContent>
            </Card>

            {/* Feature 4 */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border/50 hover:border-primary/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Shield className="w-8 h-8 text-purple-500" />
                </div>
                <CardTitle className="text-xl font-semibold">{t('home.features.security.title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {t('home.features.security.description')}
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
              {t('home.testimonials.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('home.testimonials.subtitle')}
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
                  "{t('home.testimonials.testimonial1.quote')}"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mr-3">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{t('home.testimonials.testimonial1.name')}</div>
                    <div className="text-sm text-muted-foreground">{t('home.testimonials.testimonial1.role')}</div>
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
                  "{t('home.testimonials.testimonial2.quote')}"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center mr-3">
                    <Award className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{t('home.testimonials.testimonial2.name')}</div>
                    <div className="text-sm text-muted-foreground">{t('home.testimonials.testimonial2.role')}</div>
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
                  "{t('home.testimonials.testimonial3.quote')}"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500/20 to-green-500/10 flex items-center justify-center mr-3">
                    <Target className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{t('home.testimonials.testimonial3.name')}</div>
                    <div className="text-sm text-muted-foreground">{t('home.testimonials.testimonial3.role')}</div>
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
            {t('home.cta.title')}
          </h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            {t('home.cta.subtitle')}
          </p>
          <Button 
            size="lg"
            onClick={handleGetStarted}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 text-lg font-medium transition-all hover:shadow-lg hover:scale-105"
            data-testid="button-get-started-cta"
          >
            {t('home.cta.button')}
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-muted/30 to-muted/50 border-t border-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-foreground bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {t('nav.jobConnect')}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {t('footer.companyDescription')}
                </p>
              </div>
              
              {/* Social Media */}
              <div className="space-y-3">
                <h5 className="text-sm font-semibold text-foreground">{t('footer.followUs')}</h5>
                <div className="flex space-x-3">
                  <Button variant="ghost" size="sm" className="p-3 hover:bg-primary/10 hover:scale-110 transition-all duration-200" data-testid="link-facebook">
                    <Facebook className="w-4 h-4 text-muted-foreground hover:text-primary" />
                  </Button>
                  <Button variant="ghost" size="sm" className="p-3 hover:bg-primary/10 hover:scale-110 transition-all duration-200" data-testid="link-twitter">
                    <Twitter className="w-4 h-4 text-muted-foreground hover:text-primary" />
                  </Button>
                  <Button variant="ghost" size="sm" className="p-3 hover:bg-primary/10 hover:scale-110 transition-all duration-200" data-testid="link-linkedin">
                    <Linkedin className="w-4 h-4 text-muted-foreground hover:text-primary" />
                  </Button>
                  <Button variant="ghost" size="sm" className="p-3 hover:bg-primary/10 hover:scale-110 transition-all duration-200" data-testid="link-instagram">
                    <Instagram className="w-4 h-4 text-muted-foreground hover:text-primary" />
                  </Button>
                </div>
              </div>
            </div>

            {/* For Job Seekers */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide">{t('footer.forJobSeekers')}</h4>
              <div className="space-y-3">
                <div><button onClick={() => setLocation('/jobs')} className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1">{t('footer.browseJobs')}</button></div>
                <div><button onClick={() => setLocation('/dashboard')} className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1">{t('footer.dashboard')}</button></div>
                <div><button onClick={() => setLocation('/profile')} className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1">{t('footer.profile')}</button></div>
                <div><button onClick={() => setLocation('/resume-builder')} className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1">{t('footer.resumeBuilder')}</button></div>
                <div><button className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1">{t('footer.careerAdvice')}</button></div>
              </div>
            </div>

            {/* For Employers */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide">{t('footer.forEmployers')}</h4>
              <div className="space-y-3">
                <div><button onClick={() => setLocation('/employer')} className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1">{t('footer.postJobs')}</button></div>
                <div><button className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1">{t('footer.findCandidates')}</button></div>
                <div><button onClick={() => setLocation('/pricing')} className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1">{t('footer.pricing')}</button></div>
                <div><button className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1">{t('footer.employerResources')}</button></div>
              </div>
            </div>

            {/* Company & Legal */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide">{t('footer.company')}</h4>
              <div className="space-y-3">
                <div><button onClick={() => setLocation('/about-us')} className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1">{t('footer.aboutUs')}</button></div>
                <div><button onClick={() => setLocation('/contact')} className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1">{t('footer.contact')}</button></div>
                <div><button className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1">{t('footer.helpCenter')}</button></div>
                <div><button className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1">{t('footer.privacyPolicy')}</button></div>
                <div><button className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200 hover:translate-x-1">{t('footer.termsOfService')}</button></div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-border mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-sm text-muted-foreground">
                {t('footer.copyright')}
              </div>
              <div className="flex items-center space-x-6 text-sm">
                <button className="text-muted-foreground hover:text-primary transition-colors">{t('footer.privacyPolicy')}</button>
                <button className="text-muted-foreground hover:text-primary transition-colors">{t('footer.termsOfService')}</button>
                <button className="text-muted-foreground hover:text-primary transition-colors">{t('footer.accessibilityStatement')}</button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}