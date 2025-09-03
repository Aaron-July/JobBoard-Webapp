import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navigation from "@/components/navigation";
import { 
  Check, 
  X, 
  Crown, 
  Star, 
  Zap,
  Users,
  Briefcase,
  Target,
  ChevronRight,
  Shield,
  Sparkles
} from "lucide-react";

export default function Pricing() {
  const [, setLocation] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("seekers");
  const { t } = useTranslation();

  // SEO optimization
  useEffect(() => {
    document.title = "Pricing Plans - JobConnect | Affordable Job Search & Hiring Solutions";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Choose the perfect JobConnect plan for your needs. Free and premium options for job seekers and employers. Transparent pricing with powerful features to accelerate your career or hiring goals.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Choose the perfect JobConnect plan for your needs. Free and premium options for job seekers and employers. Transparent pricing with powerful features to accelerate your career or hiring goals.';
      document.head.appendChild(meta);
    }

    // Add keywords meta tag
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'job search pricing, hiring plans, employment platform cost, career subscription, recruiter pricing, job seeker plans, talent acquisition pricing');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = 'job search pricing, hiring plans, employment platform cost, career subscription, recruiter pricing, job seeker plans, talent acquisition pricing';
      document.head.appendChild(meta);
    }

    // Cleanup function to reset title when component unmounts
    return () => {
      document.title = "JobConnect - Find Your Dream Job or Hire Top Talent";
    };
  }, []);

  const handleSubscribe = (planType: string) => {
    if (!isAuthenticated) {
      setLocation('/signup');
    } else {
      // In a real app, this would integrate with a payment processor
      alert(`Subscribing to ${planType} plan (Payment integration would happen here)`);
    }
  };

  const seekerPlans = [
    {
      name: t('pricing.free.name'),
      price: t('pricing.free.price'),
      period: "forever",
      description: t('pricing.free.description'),
      popular: false,
      features: [
        "Browse all job listings",
        "Apply to up to 5 jobs per month",
        "Basic profile creation",
        "Email notifications",
        "Standard customer support"
      ],
      limitations: [
        "Limited applications",
        "No priority support",
        "Basic recommendations"
      ],
      buttonText: "Get Started Free",
      buttonVariant: "outline" as const
    },
    {
      name: "Pro",
      price: "$19",
      period: "per month",
      description: "Accelerate your job search with premium features",
      popular: true,
      features: [
        "Unlimited job applications",
        "AI-powered job recommendations",
        "Premium profile features",
        "Application tracking & analytics",
        "Direct messaging with recruiters",
        "Priority customer support",
        "Resume optimization tips",
        "Interview scheduling tools",
        "Advanced search filters",
        "Career insights & trends"
      ],
      limitations: [],
      buttonText: "Upgrade to Pro",
      buttonVariant: "default" as const
    }
  ];

  const employerPlans = [
    {
      name: "Basic",
      price: "$99",
      period: "per month",
      description: "Essential tools for small businesses and startups",
      popular: false,
      features: [
        "Post up to 5 jobs per month",
        "Access to candidate database",
        "Basic applicant tracking",
        "Email support",
        "Standard job promotion"
      ],
      limitations: [
        "Limited job postings",
        "Basic analytics",
        "No priority listing"
      ],
      buttonText: "Start Basic Plan",
      buttonVariant: "outline" as const
    },
    {
      name: "Pro",
      price: "$299",
      period: "per month",
      description: "Advanced hiring tools for growing companies",
      popular: true,
      features: [
        "Unlimited job postings",
        "AI-powered candidate matching",
        "Advanced applicant tracking",
        "Team collaboration tools",
        "Priority job listing",
        "Detailed analytics & reporting",
        "Branded company page",
        "Direct candidate messaging",
        "Interview scheduling integration",
        "Dedicated account manager",
        "Custom screening questions",
        "Bulk candidate actions"
      ],
      limitations: [],
      buttonText: "Upgrade to Pro",
      buttonVariant: "default" as const
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact us",
      description: "Complete solution for large organizations",
      popular: false,
      features: [
        "Everything in Pro plan",
        "Custom integrations",
        "Single Sign-On (SSO)",
        "Advanced security features",
        "Custom reporting",
        "API access",
        "White-label solutions",
        "24/7 priority support",
        "Dedicated success manager",
        "Custom training sessions",
        "SLA guarantees"
      ],
      limitations: [],
      buttonText: "Contact Sales",
      buttonVariant: "outline" as const
    }
  ];

  const renderPlanCard = (plan: any, index: number) => (
    <Card 
      key={index}
      className={`relative transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${
        plan.popular 
          ? 'border-primary/50 shadow-lg ring-2 ring-primary/20' 
          : 'border-border/50 hover:border-primary/20'
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-primary text-primary-foreground px-4 py-1 font-medium">
            <Star className="w-4 h-4 mr-1" />
            Most Popular
          </Badge>
        </div>
      )}
      
      <CardHeader className="text-center pb-4">
        <div className="flex items-center justify-center mb-4">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
            plan.popular 
              ? 'bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/20'
              : 'bg-gradient-to-br from-muted to-muted/50 border border-border'
          }`}>
            {plan.name === 'Free' && <Users className="w-8 h-8 text-muted-foreground" />}
            {plan.name === 'Pro' && <Crown className="w-8 h-8 text-primary" />}
            {plan.name === 'Basic' && <Briefcase className="w-8 h-8 text-muted-foreground" />}
            {plan.name === 'Enterprise' && <Shield className="w-8 h-8 text-muted-foreground" />}
          </div>
        </div>
        
        <CardTitle className="text-2xl font-bold text-foreground">{plan.name}</CardTitle>
        <p className="text-muted-foreground text-sm">{plan.description}</p>
        
        <div className="mt-4">
          <div className="flex items-baseline justify-center space-x-2">
            <span className="text-4xl font-bold text-foreground">{plan.price}</span>
            <span className="text-muted-foreground">/{plan.period}</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Features */}
        <div className="space-y-3">
          {plan.features.map((feature: string, featureIndex: number) => (
            <div key={featureIndex} className="flex items-start space-x-3">
              <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-foreground">{feature}</span>
            </div>
          ))}
          
          {plan.limitations.map((limitation: string, limitIndex: number) => (
            <div key={limitIndex} className="flex items-start space-x-3 opacity-60">
              <X className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
              <span className="text-sm text-muted-foreground line-through">{limitation}</span>
            </div>
          ))}
        </div>
        
        {/* CTA Button */}
        <Button
          variant={plan.buttonVariant}
          size="lg"
          onClick={() => handleSubscribe(plan.name)}
          className={`w-full transition-all ${
            plan.popular 
              ? 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg' 
              : ''
          }`}
          data-testid={`button-subscribe-${plan.name.toLowerCase()}`}
        >
          {plan.buttonText}
          {plan.buttonVariant === 'default' && <ChevronRight className="w-4 h-4 ml-2" />}
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5"></div>
        <div className="absolute inset-0 bg-dot-pattern opacity-20"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-6 leading-tight">
            Choose Your{' '}
            <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Perfect Plan
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Whether you're searching for your dream job or looking to hire top talent, 
            we have the right plan to accelerate your success.
          </p>
          
          <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span>No Setup Fees</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-primary" />
              <span>Cancel Anytime</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-primary" />
              <span>30-Day Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="grid w-full max-w-md grid-cols-2 bg-muted/50 p-1">
                <TabsTrigger 
                  value="seekers" 
                  className="flex items-center space-x-2 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                >
                  <Users className="w-4 h-4" />
                  <span>Job Seekers</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="employers"
                  className="flex items-center space-x-2 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Employers</span>
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Job Seeker Plans */}
            <TabsContent value="seekers" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">Plans for Job Seekers</h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Find your dream job with tools designed to accelerate your career growth.
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {seekerPlans.map((plan, index) => renderPlanCard(plan, index))}
              </div>
            </TabsContent>

            {/* Employer Plans */}
            <TabsContent value="employers" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">Plans for Employers</h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Discover and hire the best talent with our comprehensive hiring platform.
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {employerPlans.map((plan, index) => renderPlanCard(plan, index))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">
              Get answers to common questions about our pricing and features.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Can I change plans anytime?</h3>
              <p className="text-muted-foreground">
                Yes! You can upgrade, downgrade, or cancel your subscription at any time. 
                Changes take effect at the next billing cycle.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Is there a free trial?</h3>
              <p className="text-muted-foreground">
                Job seekers can use our Free plan indefinitely. Employers get a 14-day free trial 
                of our Pro plan to test all premium features.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">What payment methods do you accept?</h3>
              <p className="text-muted-foreground">
                We accept all major credit cards, PayPal, and bank transfers for Enterprise plans. 
                All transactions are secure and encrypted.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Do you offer refunds?</h3>
              <p className="text-muted-foreground">
                Yes, we offer a 30-day money-back guarantee for all paid plans. 
                If you're not satisfied, we'll provide a full refund.
              </p>
            </div>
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
            Join thousands of professionals who have already accelerated their careers and hiring success with JobConnect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => setActiveTab("seekers")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-medium transition-all hover:shadow-lg"
              data-testid="button-start-job-seeking"
            >
              Start Job Searching
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => setActiveTab("employers")}
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-lg font-medium transition-all hover:shadow-lg"
              data-testid="button-start-hiring"
            >
              Start Hiring
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}