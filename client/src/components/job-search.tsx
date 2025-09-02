import { useState } from "react";
import { Search, MapPin } from "lucide-react";

interface JobSearchProps {
  onSearch: (filters: { search?: string; location?: string }) => void;
}

export default function JobSearch({ onSearch }: JobSearchProps) {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ search: search || undefined, location: location || undefined });
  };

  return (
    <div className="bg-card rounded-lg shadow-lg p-6 max-w-3xl mx-auto">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label htmlFor="job-search" className="sr-only">Job title or keywords</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input 
                type="text" 
                id="job-search" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Job title, keywords, or company" 
                className="w-full pl-10 pr-4 py-3 border border-border rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background"
                data-testid="input-job-search"
              />
            </div>
          </div>
          <div className="flex-1">
            <label htmlFor="location-search" className="sr-only">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input 
                type="text" 
                id="location-search" 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, state, or remote" 
                className="w-full pl-10 pr-4 py-3 border border-border rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background"
                data-testid="input-location-search"
              />
            </div>
          </div>
          <button 
            type="submit"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-md font-medium transition-colors"
            data-testid="button-search"
          >
            <Search className="w-5 h-5 mr-2 inline" />
            Search Jobs
          </button>
        </div>
      </form>
    </div>
  );
}
