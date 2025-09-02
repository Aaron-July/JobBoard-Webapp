import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";

interface NavigationLink {
  href: string;
  label: string;
  icon: React.ComponentType<any>;
  isPrimary?: boolean;
}
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  User, 
  LogOut, 
  Menu, 
  X, 
  Home,
  Briefcase,
  LayoutDashboard,
  UserCircle,
  PlusCircle,
  Info,
  Mail,
  ChevronDown,
  DollarSign
} from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();
  const { user, isAuthenticated, logout, isLoading } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [mobileMenuOpen]);

  // Helper function to check if a link is active
  const isActivePage = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  // Close mobile menu when clicking a link
  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  // Handle logout
  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  // Get user initials for avatar
  const getUserInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Navigation links based on user role
  const getNavigationLinks = (): NavigationLink[] => {
    const baseLinks = [
      { href: "/", label: "Home", icon: Home },
      { href: "/jobs", label: "Jobs", icon: Briefcase },
      { href: "/about-us", label: "About", icon: Info },
      { href: "/pricing", label: "Pricing", icon: DollarSign }
    ];

    if (!isAuthenticated) {
      return [
        ...baseLinks,
        { href: "/contact", label: "Contact", icon: Mail }
      ];
    }

    const authenticatedLinks = [...baseLinks];

    // Add contact link for authenticated users
    authenticatedLinks.push({ href: "/contact", label: "Contact", icon: Mail });

    if (user?.role === "job_seeker") {
      authenticatedLinks.push(
        { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard }
      );
    } else if (user?.role === "employer") {
      authenticatedLinks.push(
        { href: "/employer", label: "Dashboard", icon: LayoutDashboard },
        { href: "/post-job", label: "Post a Job", icon: PlusCircle, isPrimary: true }
      );
    }

    return authenticatedLinks;
  };

  const navigationLinks = getNavigationLinks();

  return (
    <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border/40 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link 
              href="/" 
              className="flex items-center space-x-2 text-2xl font-bold text-primary hover:text-primary/80 transition-colors" 
              data-testid="link-logo"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-primary-foreground" />
              </div>
              <span>JobConnect</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-1">
            {navigationLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={link.isPrimary ? "default" : isActivePage(link.href) ? "secondary" : "ghost"}
                  size="sm"
                  className={`
                    flex items-center space-x-2 transition-all duration-200
                    ${isActivePage(link.href) && !link.isPrimary
                      ? "bg-secondary text-secondary-foreground" 
                      : ""
                    }
                    ${link.isPrimary 
                      ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg" 
                      : "hover:bg-secondary/80"
                    }
                  `}
                  data-testid={`link-${link.label.toLowerCase().replace(' ', '-')}`}
                >
                  <link.icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Button>
              </Link>
            ))}
          </div>

          {/* User Section */}
          <div className="flex items-center space-x-4">
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
                <span className="text-sm text-muted-foreground">Loading...</span>
              </div>
            ) : isAuthenticated && user ? (
              <div className="hidden md:flex md:items-center md:space-x-3">
                {/* User Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      className="flex items-center space-x-2 hover:bg-secondary/80 transition-colors"
                      data-testid="button-user-menu"
                    >
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary/10 text-primary font-medium text-sm">
                          {getUserInitials(user.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="text-left">
                        <div className="text-sm font-medium text-foreground">{user.name}</div>
                        {user.role === "employer" && user.companyName && (
                          <div className="text-xs text-muted-foreground">{user.companyName}</div>
                        )}
                      </div>
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                          {user.email}
                        </p>
                        <p className="text-xs leading-none text-muted-foreground capitalize">
                          {user.role?.replace('_', ' ')}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="flex items-center cursor-pointer">
                        <UserCircle className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600 cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Logout</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <div className="hidden md:flex md:items-center md:space-x-3">
                <Link href="/login">
                  <Button 
                    variant="ghost"
                    size="sm"
                    className="hover:bg-secondary/80 transition-colors"
                    data-testid="button-sign-in"
                  >
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button 
                    size="sm"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg transition-all"
                    data-testid="button-sign-up"
                  >
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2"
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigationLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={handleMobileLinkClick}>
                  <Button
                    variant={link.isPrimary ? "default" : isActivePage(link.href) ? "secondary" : "ghost"}
                    size="sm"
                    className={`
                      w-full justify-start space-x-3 transition-all duration-200
                      ${isActivePage(link.href) && !link.isPrimary
                        ? "bg-secondary text-secondary-foreground" 
                        : ""
                      }
                      ${link.isPrimary 
                        ? "bg-primary hover:bg-primary/90 text-primary-foreground" 
                        : "hover:bg-secondary/80"
                      }
                    `}
                    data-testid={`mobile-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    <link.icon className="w-5 h-5" />
                    <span>{link.label}</span>
                  </Button>
                </Link>
              ))}

              {/* Mobile User Section */}
              <div className="pt-4 border-t border-border/40">
                {isAuthenticated && user ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 px-3 py-2">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-primary/10 text-primary font-medium">
                          {getUserInitials(user.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="text-sm font-medium text-foreground">{user.name}</div>
                        <div className="text-xs text-muted-foreground">{user.email}</div>
                        {user.role === "employer" && user.companyName && (
                          <div className="text-xs text-muted-foreground">{user.companyName}</div>
                        )}
                      </div>
                    </div>
                    <Link href="/profile" onClick={handleMobileLinkClick}>
                      <Button variant="ghost" size="sm" className="w-full justify-start space-x-3">
                        <UserCircle className="w-5 h-5" />
                        <span>Profile</span>
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleLogout}
                      className="w-full justify-start space-x-3 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                      data-testid="mobile-button-logout"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Logout</span>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link href="/login" onClick={handleMobileLinkClick}>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="w-full justify-start space-x-3"
                        data-testid="mobile-button-sign-in"
                      >
                        <User className="w-5 h-5" />
                        <span>Sign In</span>
                      </Button>
                    </Link>
                    <Link href="/signup" onClick={handleMobileLinkClick}>
                      <Button 
                        size="sm" 
                        className="w-full justify-start space-x-3 bg-primary hover:bg-primary/90 text-primary-foreground"
                        data-testid="mobile-button-sign-up"
                      >
                        <PlusCircle className="w-5 h-5" />
                        <span>Sign Up</span>
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}