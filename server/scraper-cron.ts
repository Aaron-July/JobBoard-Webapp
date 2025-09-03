import cron from 'node-cron';
import { jobScraper } from './job-scraper';

export function startScrapingSchedule() {
  // Run job scraping every day at 2 AM
  cron.schedule('0 2 * * *', async () => {
    console.log('🕐 Starting scheduled job scraping...');
    try {
      await jobScraper.performScraping();
    } catch (error) {
      console.error('❌ Scheduled scraping failed:', error);
    }
  });

  // Run job scraping every 6 hours (optional - adjust as needed)
  cron.schedule('0 */6 * * *', async () => {
    console.log('🕐 Starting periodic job scraping...');
    try {
      await jobScraper.performScraping();
    } catch (error) {
      console.error('❌ Periodic scraping failed:', error);
    }
  });

  console.log('⏰ Job scraping schedule started');
}

export function stopScrapingSchedule() {
  cron.getTasks().forEach(task => task.stop());
  console.log('⏹️ Job scraping schedule stopped');
}