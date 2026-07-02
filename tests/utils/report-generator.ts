import * as fs from 'fs';
import * as path from 'path';
import { APIReport } from './api-collector';
import { ReportCleanup } from './report-cleanup';

export class ReportGenerator {
  static generateHTMLReport(report: APIReport, outputPath: string): string {
    const html = this.createHTMLContent(report);

    const dir = path.dirname(outputPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    // Add timestamp to filename
    const baseFilename = path.basename(outputPath);
    const timestampedFilename = ReportCleanup.getTimestampedFilename(baseFilename);
    const timestampedPath = path.join(dir, timestampedFilename);

    fs.writeFileSync(timestampedPath, html);
    console.log(`✅ API Report generated: ${timestampedPath}`);

    // Cleanup old reports
    ReportCleanup.cleanupOldReports(dir);

    return timestampedPath;
  }

  private static createHTMLContent(report: APIReport): string {
    const statusCodeRows = Object.entries(report.statusCodeSummary)
      .sort((a, b) => parseInt(a[0]) - parseInt(b[0]))
      .map(([code, count]) => `
        <tr>
          <td class="code-${code.charAt(0)}">${code}</td>
          <td>${count}</td>
        </tr>
      `).join('');

    const apiRows = report.apis
      .sort((a, b) => a.statusCode - b.statusCode)
      .map((api, index) => {
        const isSuccess = api.statusCode < 400;
        const statusColor = isSuccess ? '#4CAF50' : '#f44336';
        const statusBadge = isSuccess ? '✅ PASS' : '❌ FAIL';
        return `
        <tr class="api-row status-${api.statusCode.toString().charAt(0)}">
          <td>${index + 1}</td>
          <td>${api.method}</td>
          <td class="url-cell" title="${api.url}">${this.truncateUrl(api.url)}</td>
          <td>${api.page}</td>
          <td class="status-${api.statusCode.toString().charAt(0)}">${api.statusCode} ${api.statusText}</td>
          <td><span class="status-badge" style="background-color: ${statusColor};">${statusBadge}</span></td>
          <td>${new Date(api.timestamp).toLocaleTimeString()}</td>
        </tr>
      `;
      }).join('');

    const failedApiRows = report.failedAPIs
      .map((api, index) => `
        <tr class="failed-api">
          <td>${index + 1}</td>
          <td>${api.method}</td>
          <td class="url-cell" title="${api.url}">${this.truncateUrl(api.url)}</td>
          <td class="status-fail">${api.statusCode} ${api.statusText}</td>
        </tr>
      `).join('');

    const pageAPIRows = Object.entries(report.pageAPIs)
      .map(([pageName, apis]) => `
        <div class="page-section">
          <h4>${pageName.charAt(0).toUpperCase() + pageName.slice(1)} (${apis.length} calls)</h4>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Method</th>
                <th>Endpoint</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${apis.map((api, idx) => `
                <tr class="api-row status-${api.statusCode.toString().charAt(0)}">
                  <td>${idx + 1}</td>
                  <td>${api.method}</td>
                  <td class="url-cell" title="${api.url}">${api.url.replace(new RegExp('^' + this.escapeRegex(this.getBaseUrl(api.url))), '')}</td>
                  <td class="status-${api.statusCode.toString().charAt(0)}">${api.statusCode} ${api.statusText}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `).join('');

    const successRateColor = report.successRate === 100 ? '#4CAF50' : report.successRate >= 90 ? '#FFC107' : '#f44336';

    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>API Smoke Test Report</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
      min-height: 100vh;
    }

    .container {
      max-width: 1400px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }

    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 40px;
      text-align: center;
    }

    .header h1 {
      font-size: 32px;
      margin-bottom: 10px;
    }

    .header p {
      font-size: 16px;
      opacity: 0.9;
    }

    .summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      padding: 40px;
      background: #f5f5f5;
    }

    .summary-card {
      background: white;
      padding: 25px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      text-align: center;
    }

    .summary-card h3 {
      color: #666;
      font-size: 14px;
      text-transform: uppercase;
      margin-bottom: 10px;
      letter-spacing: 1px;
    }

    .summary-card .value {
      font-size: 36px;
      font-weight: bold;
      color: #667eea;
    }

    .success-rate {
      background: white;
      padding: 25px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      text-align: center;
    }

    .success-rate h3 {
      color: #666;
      font-size: 14px;
      text-transform: uppercase;
      margin-bottom: 15px;
      letter-spacing: 1px;
    }

    .progress-bar {
      width: 100%;
      height: 8px;
      background: #eee;
      border-radius: 4px;
      overflow: hidden;
      margin-bottom: 10px;
    }

    .progress-fill {
      height: 100%;
      background: ${successRateColor};
      border-radius: 4px;
      width: ${report.successRate}%;
      transition: width 0.3s ease;
    }

    .success-rate .value {
      font-size: 28px;
      font-weight: bold;
      color: ${successRateColor};
    }

    .content {
      padding: 40px;
    }

    .section {
      margin-bottom: 40px;
    }

    .section h2 {
      color: #333;
      font-size: 24px;
      margin-bottom: 20px;
      padding-bottom: 10px;
      border-bottom: 3px solid #667eea;
    }

    .section h3 {
      color: #555;
      font-size: 18px;
      margin-bottom: 15px;
      margin-top: 20px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
      background: white;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
      border-radius: 8px;
      overflow: hidden;
    }

    thead {
      background: #667eea;
      color: white;
    }

    th {
      padding: 15px;
      text-align: left;
      font-weight: 600;
    }

    td {
      padding: 12px 15px;
      border-bottom: 1px solid #eee;
    }

    tbody tr:hover {
      background: #f9f9f9;
    }

    .code-2 {
      color: #4CAF50;
      font-weight: 600;
    }

    .code-3 {
      color: #2196F3;
      font-weight: 600;
    }

    .code-4 {
      color: #FFC107;
      font-weight: 600;
    }

    .code-5 {
      color: #f44336;
      font-weight: 600;
    }

    .status-2, .status-3 {
      color: #4CAF50;
      font-weight: 600;
    }

    .status-4 {
      color: #FFC107;
      font-weight: 600;
    }

    .status-5 {
      color: #f44336;
      font-weight: 600;
    }

    .status-fail {
      color: #f44336;
      font-weight: 600;
    }

    .url-cell {
      max-width: 300px;
      word-break: break-word;
      font-family: 'Courier New', monospace;
      font-size: 12px;
      color: #666;
    }

    .api-row.status-2 td,
    .api-row.status-3 td {
      background-color: #f0f7ff;
    }

    .api-row.status-4 td {
      background-color: #fffbf0;
    }

    .api-row.status-5 td {
      background-color: #fff0f0;
    }

    .failed-api {
      background-color: #fff0f0;
    }

    .page-section {
      margin-bottom: 30px;
      border-left: 4px solid #667eea;
      padding-left: 20px;
    }

    .page-section h4 {
      color: #555;
      font-size: 16px;
      margin-bottom: 15px;
      margin-left: -20px;
      padding-left: 16px;
    }

    .page-section table {
      margin-top: 10px;
    }

    .status-badge {
      display: inline-block;
      padding: 6px 12px;
      border-radius: 20px;
      color: white;
      font-weight: 600;
      font-size: 12px;
    }

    .no-data {
      text-align: center;
      padding: 40px;
      color: #999;
      font-size: 16px;
    }

    .footer {
      background: #f5f5f5;
      padding: 20px;
      text-align: center;
      color: #999;
      font-size: 14px;
      border-top: 1px solid #eee;
    }

    @media (max-width: 768px) {
      .summary-grid {
        grid-template-columns: 1fr;
      }

      .header {
        padding: 20px;
      }

      .header h1 {
        font-size: 24px;
      }

      th, td {
        padding: 10px;
        font-size: 14px;
      }

      .url-cell {
        max-width: 150px;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🔍 API Smoke Test Report</h1>
      <p>Generated on ${new Date().toLocaleString()}</p>
    </div>

    <div class="summary-grid">
      <div class="summary-card">
        <h3>Total API Calls</h3>
        <div class="value">${report.totalAPICalls}</div>
      </div>
      <div class="summary-card">
        <h3>Unique APIs</h3>
        <div class="value">${report.uniqueAPIs}</div>
      </div>
      <div class="success-rate">
        <h3>Success Rate</h3>
        <div class="progress-bar">
          <div class="progress-fill"></div>
        </div>
        <div class="value">${report.successRate}%</div>
      </div>
    </div>

    <div class="content">
      <div class="section">
        <h2>📊 Status Code Summary</h2>
        ${report.totalAPICalls === 0
          ? '<div class="no-data">No API calls recorded</div>'
          : `<table>
              <thead>
                <tr>
                  <th>Status Code</th>
                  <th>Count</th>
                </tr>
              </thead>
              <tbody>
                ${statusCodeRows}
              </tbody>
            </table>`
        }
      </div>

      <div class="section">
        <h2>📋 All API Calls</h2>
        ${report.apis.length === 0
          ? '<div class="no-data">No API calls recorded</div>'
          : `<table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Method</th>
                  <th>Endpoint</th>
                  <th>Page</th>
                  <th>Status Code</th>
                  <th>Status</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                ${apiRows}
              </tbody>
            </table>`
        }
      </div>

      ${report.failedAPIs.length > 0 ? `
      <div class="section">
        <h2>⚠️ Failed API Calls (${report.failedAPIs.length})</h2>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Method</th>
              <th>URL</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${failedApiRows}
          </tbody>
        </table>
      </div>
      ` : ''}

      <div class="section">
        <h2>📑 APIs by Page/Menu</h2>
        ${pageAPIRows}
      </div>
    </div>

    <div class="footer">
      <p>API Smoke Test Report • ${new Date().toLocaleString()}</p>
    </div>
  </div>
</body>
</html>
    `;
  }

  private static truncateUrl(url: string): string {
    const maxLength = 80;
    if (url.length <= maxLength) return url;
    return url.substring(0, maxLength) + '...';
  }

  private static getBaseUrl(url: string): string {
    try {
      const urlObj = new URL(url);
      return urlObj.origin;
    } catch {
      return '';
    }
  }

  private static escapeRegex(str: string): string {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  static generateJSONReport(report: APIReport, outputPath: string): string {
    const dir = path.dirname(outputPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    // Add timestamp to filename
    const baseFilename = path.basename(outputPath);
    const timestampedFilename = ReportCleanup.getTimestampedFilename(baseFilename);
    const timestampedPath = path.join(dir, timestampedFilename);

    fs.writeFileSync(timestampedPath, JSON.stringify(report, null, 2));
    console.log(`✅ JSON Report generated: ${timestampedPath}`);

    return timestampedPath;
  }
}
