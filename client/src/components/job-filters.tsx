import { useState } from "react";
import { useTranslation } from "react-i18next";

interface JobFiltersProps {
  onFiltersChange: (filters: {
    type?: string[];
    experienceLevel?: string[];
    salaryRange?: string;
  }) => void;
}

export default function JobFilters({ onFiltersChange }: JobFiltersProps) {
  const { t } = useTranslation();
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [salaryRange, setSalaryRange] = useState("");

  const handleTypeChange = (type: string, checked: boolean) => {
    const newTypes = checked 
      ? [...selectedTypes, type]
      : selectedTypes.filter(t => t !== type);
    setSelectedTypes(newTypes);
    onFiltersChange({ 
      type: newTypes.length > 0 ? newTypes : undefined,
      experienceLevel: selectedLevels.length > 0 ? selectedLevels : undefined,
      salaryRange: salaryRange || undefined
    });
  };

  const handleLevelChange = (level: string, checked: boolean) => {
    const newLevels = checked 
      ? [...selectedLevels, level]
      : selectedLevels.filter(l => l !== level);
    setSelectedLevels(newLevels);
    onFiltersChange({ 
      type: selectedTypes.length > 0 ? selectedTypes : undefined,
      experienceLevel: newLevels.length > 0 ? newLevels : undefined,
      salaryRange: salaryRange || undefined
    });
  };

  const handleSalaryChange = (value: string) => {
    setSalaryRange(value);
    onFiltersChange({ 
      type: selectedTypes.length > 0 ? selectedTypes : undefined,
      experienceLevel: selectedLevels.length > 0 ? selectedLevels : undefined,
      salaryRange: value || undefined
    });
  };

  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedLevels([]);
    setSalaryRange("");
    onFiltersChange({});
  };

  return (
    <aside className="lg:w-64 flex-shrink-0">
      <div className="bg-card rounded-lg shadow-sm border border-border p-6 sticky top-24">
        <h3 className="text-lg font-semibold text-foreground mb-4">{t('jobs.filtersLabel')}</h3>
        
        {/* Job Type Filter */}
        <div className="mb-6">
          <h4 className="font-medium text-foreground mb-3">{t('jobs.jobType')}</h4>
          <div className="space-y-2">
            {[
              { value: "full-time", label: t('jobs.filters.fullTime') },
              { value: "part-time", label: t('jobs.filters.partTime') },
              { value: "contract", label: t('jobs.filters.contract') },
              { value: "remote", label: t('jobs.filters.remote') }
            ].map(({ value, label }) => (
              <label key={value} className="flex items-center">
                <input 
                  type="checkbox" 
                  className="rounded border-border text-primary focus:ring-ring"
                  checked={selectedTypes.includes(value)}
                  onChange={(e) => handleTypeChange(value, e.target.checked)}
                  data-testid={`checkbox-type-${value}`}
                />
                <span className="ml-2 text-sm text-foreground">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Experience Level */}
        <div className="mb-6">
          <h4 className="font-medium text-foreground mb-3">{t('jobs.experienceLevel')}</h4>
          <div className="space-y-2">
            {[
              { value: "entry", label: t('jobs.filters.entry') },
              { value: "mid", label: t('jobs.filters.mid') },
              { value: "senior", label: t('jobs.filters.senior') }
            ].map(({ value, label }) => (
              <label key={value} className="flex items-center">
                <input 
                  type="checkbox" 
                  className="rounded border-border text-primary focus:ring-ring"
                  checked={selectedLevels.includes(value)}
                  onChange={(e) => handleLevelChange(value, e.target.checked)}
                  data-testid={`checkbox-level-${value}`}
                />
                <span className="ml-2 text-sm text-foreground">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Salary Range */}
        <div className="mb-6">
          <h4 className="font-medium text-foreground mb-3">{t('jobs.salaryRange')}</h4>
          <select 
            className="w-full border border-border rounded-md px-3 py-2 bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
            value={salaryRange}
            onChange={(e) => handleSalaryChange(e.target.value)}
            data-testid="select-salary-range"
          >
            <option value="">{t('jobs.any')}</option>
            <option value="40k-60k">$40k - $60k</option>
            <option value="60k-80k">$60k - $80k</option>
            <option value="80k-100k">$80k - $100k</option>
            <option value="100k+">$100k+</option>
          </select>
        </div>

        <button 
          className="w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground py-2 rounded-md text-sm font-medium transition-colors"
          onClick={clearFilters}
          data-testid="button-clear-filters"
        >
          {t('jobs.clearFilters')}
        </button>
      </div>
    </aside>
  );
}
