import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  const { t } = useTranslation();

  return (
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
              <Link href="/jobs" className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200" data-testid="link-browse-jobs">
                {t('footer.browseJobs')}
              </Link>
              <Link href="/jobs?type=remote" className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200" data-testid="link-remote-jobs">
                {t('footer.remoteJobs')}
              </Link>
              <Link href="/resume-builder" className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200" data-testid="link-resume-builder">
                {t('footer.resumeBuilder')}
              </Link>
              <Link href="/dashboard" className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200" data-testid="link-dashboard">
                {t('footer.dashboard')}
              </Link>
              <Link href="/profile" className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200" data-testid="link-profile">
                {t('footer.profile')}
              </Link>
            </div>
          </div>

          {/* For Employers */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide">{t('footer.forEmployers')}</h4>
            <div className="space-y-3">
              <Link href="/employer" className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200" data-testid="link-post-jobs">
                {t('footer.postJobs')}
              </Link>
              <Link href="/employer?tab=candidates" className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200" data-testid="link-find-candidates">
                {t('footer.findCandidates')}
              </Link>
              <Link href="/pricing" className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200" data-testid="link-employer-pricing">
                {t('footer.employerPricing')}
              </Link>
              <Link href="/employer?tab=analytics" className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200" data-testid="link-employer-analytics">
                {t('footer.employerAnalytics')}
              </Link>
            </div>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide">{t('footer.company')}</h4>
            <div className="space-y-3">
              <Link href="/about-us" className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200" data-testid="link-about-us">
                {t('footer.aboutUs')}
              </Link>
              <Link href="/contact" className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200" data-testid="link-contact">
                {t('footer.contact')}
              </Link>
              <Link href="/pricing" className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200" data-testid="link-pricing">
                {t('footer.pricing')}
              </Link>
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200" data-testid="link-privacy">
                {t('footer.privacy')}
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200" data-testid="link-terms">
                {t('footer.terms')}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-sm text-muted-foreground">
              © 2025 {t('nav.jobConnect')}. {t('footer.allRightsReserved')}
            </div>
            <div className="flex items-center space-x-6 text-xs text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors duration-200" data-testid="link-footer-privacy">
                {t('footer.privacyPolicy')}
              </a>
              <a href="#" className="hover:text-foreground transition-colors duration-200" data-testid="link-footer-terms">
                {t('footer.termsOfService')}
              </a>
              <a href="#" className="hover:text-foreground transition-colors duration-200" data-testid="link-footer-cookies">
                {t('footer.cookiePolicy')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}