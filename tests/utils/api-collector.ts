import { Page, Response } from '@playwright/test';

export interface APIRequest {
  url: string;
  method: string;
  statusCode: number;
  statusText: string;
  resourceType: string;
  timestamp: Date;
  page: string;
}

export interface APIReport {
  totalAPICalls: number;
  uniqueAPIs: number;
  apis: APIRequest[];
  statusCodeSummary: {
    [key: string]: number;
  };
  successRate: number;
  failedAPIs: APIRequest[];
  pageAPIs: { [key: string]: APIRequest[] };
}

export class APICollector {
  private apis: APIRequest[] = [];
  private page: Page;
  private baseUrl: string;
  private currentPage: string = 'home';

  constructor(page: Page, baseUrl: string) {
    this.page = page;
    this.baseUrl = baseUrl.replace(/\/$/, ''); // Remove trailing slash
  }

  async setupMonitoring(): Promise<void> {
    this.page.on('response', (response: Response) => {
      const request = response.request();
      const url = request.url();

      // Only capture APIs from the configured base URL
      if (this.isApplicationAPI(url)) {
        this.apis.push({
          url,
          method: request.method(),
          statusCode: response.status(),
          statusText: response.statusText(),
          resourceType: request.resourceType(),
          timestamp: new Date(),
          page: this.currentPage,
        });
      }
    });
  }

  private isApplicationAPI(url: string): boolean {
    // Only include URLs that match the base URL
    if (!url.startsWith(this.baseUrl)) {
      return false;
    }

    // Exclude static assets and non-API calls
    const excludePatterns = [
      /\.png$/i,
      /\.jpg$/i,
      /\.jpeg$/i,
      /\.gif$/i,
      /\.svg$/i,
      /\.css$/i,
      /\.woff/i,
      /\.woff2/i,
      /\.ttf$/i,
      /\.eot$/i,
      /\.js$/i,
      /\.map$/i,
      /favicon/i,
    ];

    return !excludePatterns.some(pattern => pattern.test(url));
  }

  setCurrentPage(pageName: string): void {
    this.currentPage = pageName;
  }

  getAPIs(): APIRequest[] {
    return this.apis;
  }

  generateReport(): APIReport {
    const uniqueAPIs = new Map<string, APIRequest>();
    const statusCodeSummary: { [key: string]: number } = {};
    const failedAPIs: APIRequest[] = [];
    const pageAPIs: { [key: string]: APIRequest[] } = {};

    this.apis.forEach(api => {
      const key = `${api.method} ${api.url}`;
      uniqueAPIs.set(key, api);

      const statusCode = api.statusCode.toString();
      statusCodeSummary[statusCode] = (statusCodeSummary[statusCode] || 0) + 1;

      if (api.statusCode >= 400) {
        failedAPIs.push(api);
      }

      // Group APIs by page
      if (!pageAPIs[api.page]) {
        pageAPIs[api.page] = [];
      }
      pageAPIs[api.page].push(api);
    });

    const successCount = this.apis.filter(api => api.statusCode < 400).length;
    const successRate = this.apis.length > 0 ? (successCount / this.apis.length) * 100 : 0;

    return {
      totalAPICalls: this.apis.length,
      uniqueAPIs: uniqueAPIs.size,
      apis: Array.from(uniqueAPIs.values()),
      statusCodeSummary,
      successRate: Math.round(successRate * 100) / 100,
      failedAPIs,
      pageAPIs,
    };
  }

  clear(): void {
    this.apis = [];
  }
}
