import axios from 'axios';
import * as cheerio from 'cheerio';
import { storage } from './storage';

interface ScrapedJob {
  title: string;
  company: string;
  location: string;
  description: string;
  applyLink?: string;
  salaryRange?: string;
  type: string;
  experienceLevel: string;
}

export class JobScraper {
  private premiumCounter = 0;

  // Classification logic for job location types
  private classifyLocation(location: string): 'local' | 'foreign' {
    const locationLower = location.toLowerCase();
    
    // Local (Nigeria) keywords
    const nigerianKeywords = [
      'nigeria', 'lagos', 'abuja', 'kano', 'ibadan', 'port harcourt',
      'kaduna', 'benin city', 'maiduguri', 'zaria', 'aba', 'jos',
      'ilorin', 'oyo', 'enugu', 'abeokuta', 'sokoto', 'onitsha',
      'warri', 'calabar', 'ng', 'naira', '₦'
    ];

    // Foreign country keywords
    const foreignKeywords = [
      'japan', 'usa', 'united states', 'america', 'canada', 'uk', 'united kingdom',
      'germany', 'france', 'australia', 'netherlands', 'singapore', 'dubai',
      'uae', 'south africa', 'kenya', 'ghana', 'remote', 'worldwide', 'global',
      'europe', 'asia', 'north america', 'tokyo', 'new york', 'london', 'toronto',
      'berlin', 'paris', 'sydney', 'amsterdam', 'singapore', '$', '€', '£', '¥'
    ];

    // Check for Nigerian indicators first
    for (const keyword of nigerianKeywords) {
      if (locationLower.includes(keyword)) {
        return 'local';
      }
    }

    // Check for foreign indicators
    for (const keyword of foreignKeywords) {
      if (locationLower.includes(keyword)) {
        return 'foreign';
      }
    }

    // Default to local if unclear
    return 'local';
  }

  // Mark every 3rd job as premium
  private shouldMarkAsPremium(): boolean {
    this.premiumCounter++;
    return this.premiumCounter % 3 === 0;
  }

  // Demo scraper - replace with actual job source
  private async scrapeJobsFromSource(): Promise<ScrapedJob[]> {
    // This is a demo implementation with sample data
    // Replace this with actual scraping logic for your chosen job source
    
    const sampleJobs: ScrapedJob[] = [
      {
        title: "Senior Full Stack Developer",
        company: "Tech Solutions Nigeria",
        location: "Lagos, Nigeria",
        description: "We are looking for an experienced full stack developer to join our growing team...",
        applyLink: "https://example.com/apply/1",
        salaryRange: "₦2,000,000 - ₦3,500,000",
        type: "full-time",
        experienceLevel: "senior"
      },
      {
        title: "Frontend Developer",
        company: "Global Tech Inc",
        location: "Remote, USA",
        description: "Join our remote team as a frontend developer specializing in React and TypeScript...",
        applyLink: "https://example.com/apply/2",
        salaryRange: "$80,000 - $120,000",
        type: "full-time",
        experienceLevel: "mid"
      },
      {
        title: "Data Scientist",
        company: "Innovation Hub",
        location: "Abuja, Nigeria",
        description: "We're seeking a data scientist to help us build machine learning solutions...",
        applyLink: "https://example.com/apply/3",
        salaryRange: "₦1,800,000 - ₦2,800,000",
        type: "full-time",
        experienceLevel: "mid"
      },
      {
        title: "DevOps Engineer",
        company: "CloudTech Solutions",
        location: "Toronto, Canada",
        description: "Looking for a DevOps engineer with experience in AWS and Kubernetes...",
        applyLink: "https://example.com/apply/4",
        salaryRange: "CAD $90,000 - $130,000",
        type: "full-time",
        experienceLevel: "senior"
      },
      {
        title: "Mobile App Developer",
        company: "StartupNG",
        location: "Lagos, Nigeria",
        description: "Join our mobile development team to build the next generation of fintech apps...",
        applyLink: "https://example.com/apply/5",
        salaryRange: "₦1,500,000 - ₦2,500,000",
        type: "full-time",
        experienceLevel: "mid"
      },
      {
        title: "AI/ML Engineer",
        company: "TechCorp Japan",
        location: "Tokyo, Japan",
        description: "We're looking for an AI/ML engineer to work on cutting-edge projects...",
        applyLink: "https://example.com/apply/6",
        salaryRange: "¥8,000,000 - ¥12,000,000",
        type: "full-time",
        experienceLevel: "senior"
      },
      {
        title: "Backend Developer",
        company: "Nigerian Fintech",
        location: "Ibadan, Nigeria",
        description: "Backend developer needed for our growing fintech platform...",
        applyLink: "https://example.com/apply/7",
        salaryRange: "₦1,200,000 - ₦2,000,000",
        type: "full-time",
        experienceLevel: "entry"
      },
      {
        title: "Product Manager",
        company: "Silicon Valley Startup",
        location: "San Francisco, USA",
        description: "Product manager role for a fast-growing SaaS company...",
        applyLink: "https://example.com/apply/8",
        salaryRange: "$130,000 - $180,000",
        type: "full-time",
        experienceLevel: "senior"
      }
    ];

    return sampleJobs;
  }

  // Example scraper using Cheerio (adapt this for your specific source)
  private async scrapeWithCheerio(url: string): Promise<ScrapedJob[]> {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        },
        timeout: 10000
      });

      const $ = cheerio.load(response.data);
      const jobs: ScrapedJob[] = [];

      // Example selectors - adapt these to your target site
      $('.job-item').each((index, element) => {
        const $el = $(element);
        
        const title = $el.find('.job-title').text().trim();
        const company = $el.find('.company-name').text().trim();
        const location = $el.find('.job-location').text().trim();
        const description = $el.find('.job-description').text().trim();
        const applyLink = $el.find('.apply-link').attr('href');
        const salaryRange = $el.find('.salary').text().trim();

        if (title && company && location) {
          jobs.push({
            title,
            company,
            location,
            description: description || 'No description available',
            applyLink: applyLink ? new URL(applyLink, url).href : undefined,
            salaryRange: salaryRange || undefined,
            type: 'full-time', // Default or parse from content
            experienceLevel: 'mid' // Default or parse from content
          });
        }
      });

      return jobs;
    } catch (error) {
      console.error('Error scraping with Cheerio:', error);
      return [];
    }
  }

  // Process and save scraped jobs to database
  async scrapeAndSaveJobs(): Promise<{ saved: number; errors: number }> {
    console.log('🔍 Starting job scraping...');
    
    try {
      // Get scraped jobs (using demo data)
      const scrapedJobs = await this.scrapeJobsFromSource();
      
      // You can also use the Cheerio scraper for a specific URL:
      // const scrapedJobs = await this.scrapeWithCheerio('https://your-job-site.com/jobs');
      
      let saved = 0;
      let errors = 0;

      // Create a system user for scraped jobs
      const systemEmployerId = 'system-scraper';

      for (const scrapedJob of scrapedJobs) {
        try {
          const locationType = this.classifyLocation(scrapedJob.location);
          const isPremium = this.shouldMarkAsPremium();

          const jobData = {
            title: scrapedJob.title,
            company: scrapedJob.company,
            location: scrapedJob.location,
            type: scrapedJob.type,
            experienceLevel: scrapedJob.experienceLevel,
            salaryRange: scrapedJob.salaryRange || null,
            description: scrapedJob.description,
            requiredSkills: [], // Parse from description if needed
            status: 'active' as const,
            locationType,
            isPremium: isPremium ? 'true' : 'false',
            applyLink: scrapedJob.applyLink || null,
            employerId: systemEmployerId
          };

          await storage.createJob(jobData);
          saved++;
          
          console.log(`✅ Saved: ${scrapedJob.title} at ${scrapedJob.company} (${locationType}${isPremium ? ' - Premium' : ''})`);
        } catch (error) {
          console.error(`❌ Error saving job "${scrapedJob.title}":`, error);
          errors++;
        }
      }

      console.log(`🎉 Scraping completed: ${saved} jobs saved, ${errors} errors`);
      return { saved, errors };
    } catch (error) {
      console.error('❌ Fatal error during scraping:', error);
      return { saved: 0, errors: 1 };
    }
  }

  // Manual trigger for scraping
  async performScraping(): Promise<void> {
    const result = await this.scrapeAndSaveJobs();
    console.log('Scraping result:', result);
  }
}

export const jobScraper = new JobScraper();