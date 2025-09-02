import { useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/navigation";
import { 
  Users, 
  Target, 
  Heart, 
  Briefcase, 
  Award,
  ChevronRight,
  Mail,
  Linkedin,
  Github
} from "lucide-react";

export default function AboutUs() {
  const [, setLocation] = useLocation();

  // SEO optimization
  useEffect(() => {
    document.title = "About Us - JobConnect | Your Premier Job Search Platform";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Learn about JobConnect\'s mission to revolutionize job searching and talent hiring. Discover our story, team, and commitment to connecting careers with opportunities.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Learn about JobConnect\'s mission to revolutionize job searching and talent hiring. Discover our story, team, and commitment to connecting careers with opportunities.';
      document.head.appendChild(meta);
    }

    // Add keywords meta tag
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'job search, career opportunities, hiring platform, employment, talent acquisition, job seekers, employers, career development, professional networking');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = 'job search, career opportunities, hiring platform, employment, talent acquisition, job seekers, employers, career development, professional networking';
      document.head.appendChild(meta);
    }

    // Cleanup function to reset title when component unmounts
    return () => {
      document.title = "JobConnect - Find Your Dream Job or Hire Top Talent";
    };
  }, []);

  const handleBrowseJobs = () => {
    setLocation('/jobs');
  };

  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "CEO & Co-Founder",
      bio: "Former tech recruiter with 10+ years of experience in talent acquisition and career development.",
      initials: "SJ",
      email: "sarah@jobconnect.com",
      linkedin: "#"
    },
    {
      name: "Michael Chen",
      role: "CTO & Co-Founder",
      bio: "Full-stack developer and AI enthusiast, passionate about building technology that connects people.",
      initials: "MC",
      email: "michael@jobconnect.com",
      linkedin: "#"
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Product",
      bio: "UX designer and product strategist focused on creating intuitive experiences for job seekers.",
      initials: "ER",
      email: "emily@jobconnect.com",
      linkedin: "#"
    },
    {
      name: "David Kim",
      role: "Head of Engineering",
      bio: "Software architect with expertise in scalable systems and machine learning algorithms.",
      initials: "DK",
      email: "david@jobconnect.com",
      linkedin: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5"></div>
        <div className="absolute inset-0 bg-dot-pattern opacity-20"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-6 leading-tight">
            About{' '}
            <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              JobConnect
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            We're revolutionizing the way people find careers and companies discover talent. 
            Our mission is to create meaningful connections that drive success for everyone.
          </p>
          
          <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-primary" />
              <span>10,000+ Users</span>
            </div>
            <div className="flex items-center space-x-2">
              <Briefcase className="w-5 h-5 text-primary" />
              <span>5,000+ Jobs Posted</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-primary" />
              <span>95% Success Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Mission */}
            <Card className="hover:shadow-lg transition-shadow border-border/50">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center">
                    <Target className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">Our Mission</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  To democratize access to career opportunities by creating an intelligent, 
                  user-friendly platform that connects talented individuals with companies 
                  that value their skills. We believe everyone deserves a job they love and 
                  every company deserves the right talent to grow.
                </p>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card className="hover:shadow-lg transition-shadow border-border/50">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/10 flex items-center justify-center">
                    <Heart className="w-8 h-8 text-accent" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">Our Vision</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  To become the world's most trusted career platform, where AI-powered 
                  matching creates perfect synergies between talent and opportunity. 
                  We envision a future where job searching is seamless, hiring is efficient, 
                  and career growth is accessible to all.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Our Story</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8"></div>
          </div>
          
          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
            <p className="text-lg mb-6">
              JobConnect was born from a simple frustration: the job search process was broken. 
              Our founders, Sarah and Michael, experienced firsthand how difficult it was to find 
              the right opportunities and connect with the right people.
            </p>
            
            <p className="text-lg mb-6">
              In 2023, they decided to build something better. Starting in a small coffee shop in 
              San Francisco, they created the first version of JobConnect with a clear goal: 
              make job searching and hiring more human, more intelligent, and more effective.
            </p>
            
            <p className="text-lg mb-6">
              What started as a weekend project quickly grew into a mission. We assembled a team 
              of passionate individuals who shared our vision of transforming the employment 
              landscape through technology and genuine care for user experience.
            </p>
            
            <p className="text-lg">
              Today, we're proud to serve thousands of job seekers and hundreds of companies, 
              facilitating meaningful career connections every day. Our journey is just beginning, 
              and we're excited to continue building the future of work.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The passionate individuals working every day to revolutionize how people find careers and companies discover talent.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border/50 hover:border-primary/20">
                <CardContent className="p-6 text-center">
                  {/* Avatar */}
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-2xl font-bold text-primary group-hover:scale-105 transition-transform">
                    {member.initials}
                  </div>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-2">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{member.bio}</p>
                  
                  {/* Contact */}
                  <div className="flex justify-center space-x-3">
                    <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/10" data-testid={`team-email-${index}`}>
                      <Mail className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/10" data-testid={`team-linkedin-${index}`}>
                      <Linkedin className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at JobConnect.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Human-Centered</h3>
              <p className="text-muted-foreground leading-relaxed">
                We put people first in everything we design and build, ensuring technology serves humanity, not the other way around.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/10 flex items-center justify-center">
                <Target className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Results-Driven</h3>
              <p className="text-muted-foreground leading-relaxed">
                We measure our success by the success of our users - every job match and career advancement drives us forward.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/10 flex items-center justify-center">
                <Heart className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Authentic</h3>
              <p className="text-muted-foreground leading-relaxed">
                We believe in transparency, honesty, and building genuine relationships between job seekers and employers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Join thousands of professionals who have already discovered their next opportunity through JobConnect.
          </p>
          <Button 
            size="lg"
            onClick={handleBrowseJobs}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 text-lg font-medium transition-all hover:shadow-lg hover:scale-105"
            data-testid="button-browse-jobs-cta"
          >
            Browse Jobs
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}