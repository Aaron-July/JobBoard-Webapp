import { useQuery } from "@tanstack/react-query";
import { Briefcase, Users, Eye } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface EmployerStatsProps {
  employerId: string;
}

export default function EmployerStats({ employerId }: EmployerStatsProps) {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['/api/employer', employerId, 'stats'],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="bg-card rounded-lg shadow-sm border border-border p-6">
            <div className="flex items-center">
              <Skeleton className="w-12 h-12 rounded-full mr-4" />
              <div>
                <Skeleton className="h-4 w-20 mb-2" />
                <Skeleton className="h-8 w-12" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  const statItems = [
    {
      icon: Briefcase,
      label: "Active Jobs",
      value: stats?.activeJobs || 0,
      color: "bg-primary/10 text-primary",
      testId: "stat-active-jobs"
    },
    {
      icon: Users,
      label: "Applications", 
      value: stats?.applications || 0,
      color: "bg-accent/10 text-accent",
      testId: "stat-applications"
    },
    {
      icon: Eye,
      label: "Job Views",
      value: stats?.views || 0,
      color: "bg-orange-100 text-orange-600",
      testId: "stat-views"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {statItems.map(({ icon: Icon, label, value, color, testId }) => (
        <div key={label} className="bg-card rounded-lg shadow-sm border border-border p-6">
          <div className="flex items-center">
            <div className={`p-3 rounded-full mr-4 ${color}`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="text-2xl font-bold text-foreground" data-testid={testId}>{value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
