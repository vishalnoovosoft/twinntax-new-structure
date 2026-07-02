import * as fs from 'fs';
import * as path from 'path';

export class ReportCleanup {
  private static readonly DAYS_TO_KEEP = 3;
  private static readonly MS_PER_DAY = 24 * 60 * 60 * 1000;

  static cleanupOldReports(reportsDir: string): void {
    if (!fs.existsSync(reportsDir)) {
      return;
    }

    try {
      const files = fs.readdirSync(reportsDir);
      const now = Date.now();
      const cutoffTime = now - (this.DAYS_TO_KEEP * this.MS_PER_DAY);

      let deletedCount = 0;

      files.forEach(file => {
        const filePath = path.join(reportsDir, file);
        const stats = fs.statSync(filePath);

        if (stats.isFile() && stats.mtime.getTime() < cutoffTime) {
          try {
            fs.unlinkSync(filePath);
            console.log(`🗑️  Deleted old report: ${file}`);
            deletedCount++;
          } catch (error) {
            console.warn(`⚠️  Failed to delete: ${file}`);
          }
        }
      });

      if (deletedCount > 0) {
        console.log(`\n🧹 Cleanup: Removed ${deletedCount} report(s) older than ${this.DAYS_TO_KEEP} days`);
      }
    } catch (error) {
      console.warn(`⚠️  Report cleanup error:`, error);
    }
  }

  static getTimestampedFilename(baseFilename: string): string {
    const timestamp = this.getFormattedTimestamp();
    const extension = path.extname(baseFilename);
    const nameWithoutExt = baseFilename.slice(0, -extension.length);
    return `${nameWithoutExt}-${timestamp}${extension}`;
  }

  private static getFormattedTimestamp(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    return `${year}-${month}-${day}-${hours}-${minutes}-${seconds}`;
  }
}
