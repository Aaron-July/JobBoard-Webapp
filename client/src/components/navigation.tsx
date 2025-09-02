import { Link, useLocation } from "wouter";

export default function Navigation() {
  const [location] = useLocation();

  return (
    <nav className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <div className="flex-shrink-0">
              <Link href="/" className="text-2xl font-bold text-primary" data-testid="link-logo">
                JobConnect
              </Link>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link 
                  href="/" 
                  className={`px-3 py-2 rounded-md text-sm font-medium border-b-2 transition-colors ${
                    location === "/" 
                      ? "text-foreground border-primary" 
                      : "text-muted-foreground hover:text-primary border-transparent"
                  }`}
                  data-testid="link-find-jobs"
                >
                  Find Jobs
                </Link>
                <Link 
                  href="/employer" 
                  className={`px-3 py-2 rounded-md text-sm font-medium border-b-2 transition-colors ${
                    location === "/employer" 
                      ? "text-foreground border-primary" 
                      : "text-muted-foreground hover:text-primary border-transparent"
                  }`}
                  data-testid="link-employers"
                >
                  For Employers
                </Link>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              className="bg-secondary hover:bg-secondary/80 text-secondary-foreground px-4 py-2 rounded-md text-sm font-medium transition-colors"
              data-testid="button-sign-in"
            >
              Sign In
            </button>
            <button 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-md text-sm font-medium transition-colors"
              data-testid="button-sign-up"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
