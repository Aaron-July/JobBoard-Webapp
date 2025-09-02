import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { User, LogOut } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();
  const { user, isAuthenticated, logout, isLoading } = useAuth();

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
                  data-testid="link-home"
                >
                  Home
                </Link>
                <Link 
                  href="/" 
                  className={`px-3 py-2 rounded-md text-sm font-medium border-b-2 transition-colors ${
                    location === "/" 
                      ? "text-foreground border-primary" 
                      : "text-muted-foreground hover:text-primary border-transparent"
                  }`}
                  data-testid="link-jobs"
                >
                  Jobs
                </Link>
                {isAuthenticated && (
                  <Link 
                    href={user?.role === "employer" ? "/employer" : "/dashboard"}
                    className={`px-3 py-2 rounded-md text-sm font-medium border-b-2 transition-colors ${
                      (location === "/employer" && user?.role === "employer") || (location === "/dashboard" && user?.role === "job_seeker")
                        ? "text-foreground border-primary" 
                        : "text-muted-foreground hover:text-primary border-transparent"
                    }`}
                    data-testid="link-dashboard"
                  >
                    Dashboard
                  </Link>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {isLoading ? (
              <div className="text-sm text-muted-foreground">Loading...</div>
            ) : isAuthenticated && user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground" data-testid="text-user-name">
                    {user.name}
                  </span>
                  {user.role === "employer" && user.companyName && (
                    <span className="text-xs text-muted-foreground">
                      ({user.companyName})
                    </span>
                  )}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  className="flex items-center space-x-1"
                  data-testid="button-logout"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </Button>
              </div>
            ) : (
              <>
                <Link href="/login">
                  <Button 
                    variant="ghost"
                    size="sm"
                    data-testid="button-sign-in"
                  >
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button 
                    size="sm"
                    data-testid="button-sign-up"
                  >
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
