import type { Job } from "@shared/schema";
import { Building, MapPin, Clock, DollarSign, Heart, Calendar, Crown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useLocation } from "wouter";
import { useTranslation } from "react-i18next";

interface JobCardProps {
  job: Job;
  onApply: () => void;
}

export default function JobCard({ job, onApply }: JobCardProps) {
  const [, setLocation] = useLocation();
  const { t } = useTranslation();
  const getExperienceBadgeColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'entry': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'mid': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'senior': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      case 'executive': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'full-time': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300';
      case 'part-time': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'contract': return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300';
      case 'remote': return 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <Card 
      className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20 bg-gradient-to-br from-card to-card/50 cursor-pointer" 
      onClick={(e) => {
        // Don't navigate if clicking on buttons
        if ((e.target as HTMLElement).closest('button')) return;
        setLocation(`/jobs/${job.id}`);
      }}
      data-testid={`card-job-${job.id}`}
    >
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Building className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-tight" data-testid={`text-job-title-${job.id}`}>
                  {job.title}
                </h3>
                {job.isPremium === "true" && (
                  <Crown className="w-5 h-5 text-yellow-500 fill-yellow-400" data-testid={`icon-premium-${job.id}`} />
                )}
              </div>
              <p className="text-base font-medium text-muted-foreground mt-1" data-testid={`text-company-${job.id}`}>
                {job.company}
              </p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="opacity-0 group-hover:opacity-100 transition-opacity"
            data-testid={`button-save-${job.id}`}
          >
            <Heart className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Job Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span data-testid={`text-location-${job.id}`} className="truncate">{job.location}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className={getTypeBadgeColor(job.type)} data-testid={`badge-type-${job.id}`}>
              <Clock className="w-3 h-3 mr-1" />
              {(() => {
                const typeMap: Record<string, string> = {
                  'full-time': 'jobs.filters.fullTime',
                  'part-time': 'jobs.filters.partTime',
                  'contract': 'jobs.filters.contract',
                  'remote': 'jobs.filters.remote'
                };
                return t(typeMap[job.type] || job.type);
              })()}
            </Badge>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className={getExperienceBadgeColor(job.experienceLevel)} data-testid={`badge-experience-${job.id}`}>
              {(() => {
                const levelMap: Record<string, string> = {
                  'entry': 'jobs.filters.entry',
                  'mid': 'jobs.filters.mid',
                  'senior': 'jobs.filters.senior'
                };
                return t(levelMap[job.experienceLevel] || job.experienceLevel);
              })()} {t('jobs.level')}
            </Badge>
          </div>
        </div>

        {/* Salary */}
        {job.salaryRange && (
          <div className="flex items-center space-x-2 text-lg font-semibold text-primary">
            <DollarSign className="w-5 h-5" />
            <span data-testid={`text-salary-${job.id}`}>{job.salaryRange}</span>
          </div>
        )}

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed" data-testid={`text-description-${job.id}`}>
          {job.description.length > 150 ? `${job.description.substring(0, 150)}...` : job.description}
        </p>

        {/* Skills */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-foreground">{t('jobs.requiredSkills')}</h4>
          <div className="flex flex-wrap gap-2">
            {(job.requiredSkills || []).slice(0, 6).map((skill, index) => (
              <Badge 
                key={index}
                variant="secondary"
                className="text-xs font-medium px-2 py-1 bg-secondary/60 hover:bg-secondary transition-colors"
                data-testid={`badge-skill-${job.id}-${index}`}
              >
                {skill}
              </Badge>
            ))}
            {(job.requiredSkills || []).length > 6 && (
              <Badge variant="outline" className="text-xs">
                +{(job.requiredSkills || []).length - 6} {t('jobs.more')}
              </Badge>
            )}
          </div>
        </div>

        {/* Posted Date */}
        {job.postedDate && (
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Calendar className="w-3 h-3" />
            <span>{t('jobs.posted')} {new Date(job.postedDate).toLocaleDateString()}</span>
          </div>
        )}

        {/* Action Button */}
        <div className="pt-2">
          <Button 
            onClick={onApply}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2.5 rounded-lg transition-all hover:shadow-md"
            data-testid={`button-apply-${job.id}`}
          >
            {t('jobs.applyNow')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
