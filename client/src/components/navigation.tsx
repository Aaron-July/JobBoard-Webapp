import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "@/components/language-switcher";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface NavigationLink {
  href: string;
  label: string;
  isPrimary?: boolean;
  isDiscrete?: boolean;
}

export default function Navigation() {
  const [location] = useLocation();
  const { user, isAuthenticated, logout, isLoading } = useAuth();
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Handle scroll for navigation visibility and mobile menu
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Close mobile menu on scroll
      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
      
      // Show/hide navigation based on scroll direction
      if (currentScrollY < lastScrollY || currentScrollY < 50) {
        // Scrolling up or near top - show navigation
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past initial threshold - hide navigation
        setIsVisible(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [mobileMenuOpen, lastScrollY]);

  const isActivePage = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  const getUserInitials = (name: string) => {
    return name?.split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'U';
  };

  const handleLogout = async () => {
    try {
      await logout();
      setMobileMenuOpen(false);
      // Redirect handled by auth context
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const getNavigationLinks = (): NavigationLink[] => {
    const baseLinks: NavigationLink[] = [
      { href: "/", label: t('nav.home') },
      { href: "/jobs", label: t('nav.jobs') },
      { href: "/resume-builder", label: t('nav.resumeBuilder') },
      { href: "/about-us", label: t('nav.aboutUs') },
      { href: "/pricing", label: t('nav.pricing') },
      { href: "/dev-access", label: t('nav.developer'), isDiscrete: true }
    ];

    if (!isAuthenticated) {
      return [
        ...baseLinks,
        { href: "/contact", label: t('nav.contact') }
      ];
    }

    const authenticatedLinks = [...baseLinks];

    // Add contact link for authenticated users
    authenticatedLinks.push({ href: "/contact", label: t('nav.contact') });

    if (user?.role === "job_seeker") {
      authenticatedLinks.push(
        { href: "/dashboard", label: t('nav.dashboard') }
      );
    } else if (user?.role === "employer") {
      authenticatedLinks.push(
        { href: "/employer", label: t('nav.dashboard') },
        { href: "/post-job", label: t('nav.postJob'), isPrimary: true }
      );
    }

    return authenticatedLinks;
  };

  const navigationLinks = getNavigationLinks();

  return (
    <nav className={`bg-white/95 backdrop-blur-xl supports-[backdrop-filter]:bg-white/90 border-b border-primary/20 sticky top-0 z-50 shadow-lg shadow-primary/5 transition-transform duration-300 ease-in-out ${
      isVisible ? 'translate-y-0' : '-translate-y-full'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link 
              href="/" 
              className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors" 
              data-testid="link-logo"
            >
              {t('nav.jobConnect')}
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
                    transition-all duration-200
                    ${isActivePage(link.href) && !link.isPrimary
                      ? "bg-secondary text-secondary-foreground" 
                      : ""
                    }
                    ${link.isPrimary 
                      ? "bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground shadow-md hover:shadow-xl hover:shadow-primary/20" 
                      : link.isDiscrete
                      ? "text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                      : "hover:bg-secondary hover:text-foreground"
                    }
                  `}
                  data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </div>

          {/* User Section */}
          <div className="flex items-center space-x-2">
            {/* Language Switcher */}
            <LanguageSwitcher />
            <div className="flex items-center space-x-4">
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
                <span className="text-sm text-muted-foreground">{t('common.loading')}</span>
              </div>
            ) : isAuthenticated && user ? (
              <div className="hidden md:flex md:items-center md:space-x-3">
                {/* User Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      className="flex items-center space-x-2 hover:bg-secondary/60 hover:backdrop-blur-lg transition-all duration-200"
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
                      <Link href="/profile" className="cursor-pointer">
                        {t('nav.profile')}
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600 cursor-pointer">
                      {t('nav.logout')}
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
                    className="hover:bg-secondary hover:text-foreground transition-all duration-200"
                    data-testid="button-sign-in"
                  >
                    {t('nav.signIn')}
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button 
                    size="sm"
                    className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground transition-all duration-200 shadow-md hover:shadow-xl hover:shadow-primary/20"
                    data-testid="button-sign-up"
                  >
                    {t('nav.signUp')}
                  </Button>
                </Link>
              </div>
            )}
            </div>

            {/* Mobile hamburger menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-3 hover:bg-secondary hover:text-foreground transition-all duration-200"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-8 h-8 text-foreground" />
                ) : (
                  <Menu className="w-8 h-8 text-foreground" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`md:hidden border-t border-primary/20 bg-white/98 backdrop-blur-xl transition-all duration-300 ease-in-out ${
          mobileMenuOpen 
            ? "max-h-screen opacity-100 visible" 
            : "max-h-0 opacity-0 invisible overflow-hidden"
        }`}>
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigationLinks.map((link, index) => (
              <Link key={link.href} href={link.href} onClick={handleMobileLinkClick}>
                <Button
                  variant={link.isPrimary ? "default" : isActivePage(link.href) ? "secondary" : "ghost"}
                  size="sm"
                  className={`
                    w-full justify-start transition-all duration-200 transform
                    ${mobileMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}
                    ${isActivePage(link.href) && !link.isPrimary
                      ? "bg-secondary text-secondary-foreground" 
                      : ""
                    }
                    ${link.isPrimary 
                      ? "bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground" 
                      : link.isDiscrete
                      ? "text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                      : "hover:bg-secondary hover:text-foreground"
                    }
                  `}
                  style={{ transitionDelay: mobileMenuOpen ? `${index * 50}ms` : "0ms" }}
                  data-testid={`mobile-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}

            {/* Mobile Language Switcher */}
            <div className={`pt-4 border-t border-primary/20 transition-all duration-300 transform ${
              mobileMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
            }`} style={{ transitionDelay: mobileMenuOpen ? `${navigationLinks.length * 50}ms` : "0ms" }}>
              <div className="px-2">
                <LanguageSwitcher />
              </div>
            </div>

            {/* Mobile User Section */}
            <div className={`pt-4 border-t border-primary/20 transition-all duration-300 transform ${
              mobileMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
            }`} style={{ transitionDelay: mobileMenuOpen ? `${navigationLinks.length * 50 + 150}ms` : "0ms" }}>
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
                    <Button variant="ghost" size="sm" className="w-full justify-start hover:bg-secondary hover:text-foreground transition-all duration-200">
                      {t('nav.profile')}
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
                    data-testid="mobile-button-logout"
                  >
                    {t('nav.logout')}
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Link href="/login" onClick={handleMobileLinkClick}>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="w-full justify-start hover:bg-secondary hover:text-foreground transition-all duration-200"
                      data-testid="mobile-button-sign-in"
                    >
                      {t('nav.signIn')}
                    </Button>
                  </Link>
                  <Link href="/signup" onClick={handleMobileLinkClick}>
                    <Button 
                      size="sm" 
                      className="w-full justify-start bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground transition-all duration-200 shadow-md hover:shadow-xl hover:shadow-primary/20"
                      data-testid="mobile-button-sign-up"
                    >
                      {t('nav.signUp')}
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}