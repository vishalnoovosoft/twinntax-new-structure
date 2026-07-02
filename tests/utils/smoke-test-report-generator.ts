import * as fs from 'fs';
import * as path from 'path';
import { ReportCleanup } from './report-cleanup';

export interface UITestResult {
  pageName: string;
  menuLabel: string;
  elementCount: number;
  visibleElements: number;
  status: 'PASS' | 'FAIL' | 'HOLD';
  timestamp: Date;
  screenshotPath?: string;
  loadTime?: number;
}

export interface UITestReport {
  totalTests: number;
  passedTests: number;
  failedTests: number;
  passRate: number;
  results: UITestResult[];
  testDuration?: number;
}

export class SmokeTestReportGenerator {
  static generateHTMLReport(report: UITestReport, outputPath: string): string {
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
    console.log(`✅ UI Smoke Test Report generated: ${timestampedPath}`);

    // Cleanup old reports
    ReportCleanup.cleanupOldReports(dir);

    return timestampedPath;
  }

  private static createHTMLContent(report: UITestReport): string {
    const resultRows = report.results
      .map((result, index) => {
        const statusColor = result.status === 'PASS' ? '#4CAF50' : '#f44336';
        const statusText = result.status === 'PASS' ? '✅ PASS' : '❌ FAIL';
        return `
        <tr class="status-${result.status.toLowerCase()}">
          <td>${index + 1}</td>
          <td>${result.menuLabel}</td>
          <td>${result.pageName}</td>
          <td>${result.visibleElements}</td>
          <td><span class="status-badge" style="background-color: ${statusColor};">${statusText}</span></td>
          <td>${new Date(result.timestamp).toLocaleTimeString()}</td>
        </tr>
      `;
      })
      .join('');

    const passColor = report.passRate === 100 ? '#4CAF50' : report.passRate >= 80 ? '#FFC107' : '#f44336';

    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>UI Smoke Test Report</title>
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
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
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

    .pass-rate {
      background: white;
      padding: 25px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      text-align: center;
    }

    .pass-rate h3 {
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
      background: ${passColor};
      border-radius: 4px;
      width: ${report.passRate}%;
      transition: width 0.3s ease;
    }

    .pass-rate .value {
      font-size: 28px;
      font-weight: bold;
      color: ${passColor};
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

    .status-pass {
      border-left: 4px solid #4CAF50;
    }

    .status-fail {
      border-left: 4px solid #f44336;
      background-color: #fff0f0;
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

    .stats-row {
      display: flex;
      gap: 20px;
      margin-top: 20px;
      padding: 15px;
      background: #f9f9f9;
      border-radius: 8px;
    }

    .stat-item {
      flex: 1;
      text-align: center;
    }

    .stat-item .label {
      color: #666;
      font-size: 12px;
      text-transform: uppercase;
      margin-bottom: 5px;
    }

    .stat-item .number {
      font-size: 24px;
      font-weight: bold;
      color: #333;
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
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🧪 UI Smoke Test Report</h1>
      <p>Generated on ${new Date().toLocaleString()}</p>
    </div>

    <div class="summary-grid">
      <div class="summary-card">
        <h3>Total Tests</h3>
        <div class="value">${report.totalTests}</div>
      </div>
      <div class="summary-card">
        <h3>Passed</h3>
        <div class="value" style="color: #4CAF50;">${report.passedTests}</div>
      </div>
      <div class="summary-card">
        <h3>Failed</h3>
        <div class="value" style="color: #f44336;">${report.failedTests}</div>
      </div>
      <div class="pass-rate">
        <h3>Pass Rate</h3>
        <div class="progress-bar">
          <div class="progress-fill"></div>
        </div>
        <div class="value">${report.passRate}%</div>
      </div>
    </div>

    <div class="content">
      <div class="section">
        <h2>📋 Test Results</h2>
        ${report.totalTests === 0
          ? '<div class="no-data">No test results available</div>'
          : `<table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Menu</th>
                  <th>Page Name</th>
                  <th>Visible Elements</th>
                  <th>Status</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                ${resultRows}
              </tbody>
            </table>`
        }
      </div>

      <div class="section">
        <h2>📊 Detailed Statistics</h2>
        <div class="stats-row">
          <div class="stat-item">
            <div class="label">Total Duration</div>
            <div class="number">${report.testDuration ? (report.testDuration / 1000).toFixed(1) + 's' : 'N/A'}</div>
          </div>
          <div class="stat-item">
            <div class="label">Avg Per Test</div>
            <div class="number">${report.testDuration ? ((report.testDuration / report.totalTests) / 1000).toFixed(2) + 's' : 'N/A'}</div>
          </div>
          <div class="stat-item">
            <div class="label">Success Rate</div>
            <div class="number" style="color: ${passColor};">${report.passRate}%</div>
          </div>
        </div>
      </div>

      ${report.failedTests > 0 ? `
      <div class="section">
        <h2>⚠️ Failed Tests (${report.failedTests})</h2>
        <table>
          <thead>
            <tr>
              <th>Menu</th>
              <th>Page Name</th>
              <th>Visible Elements</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${report.results
              .filter(r => r.status === 'FAIL')
              .map(result => `
                <tr class="status-fail">
                  <td>${result.menuLabel}</td>
                  <td>${result.pageName}</td>
                  <td>${result.visibleElements}</td>
                  <td><span class="status-badge" style="background-color: #f44336;">❌ FAIL</span></td>
                </tr>
              `).join('')
            }
          </tbody>
        </table>
      </div>
      ` : ''}
    </div>

    <div class="footer">
      <p>UI Smoke Test Report • ${new Date().toLocaleString()}</p>
    </div>
  </div>
</body>
</html>
    `;
  }

  static generateJSONReport(report: UITestReport, outputPath: string): string {
    const dir = path.dirname(outputPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    // Add timestamp to filename
    const baseFilename = path.basename(outputPath);
    const timestampedFilename = ReportCleanup.getTimestampedFilename(baseFilename);
    const timestampedPath = path.join(dir, timestampedFilename);

    fs.writeFileSync(timestampedPath, JSON.stringify(report, null, 2));
    console.log(`✅ UI Smoke Test JSON Report generated: ${timestampedPath}`);

    return timestampedPath;
  }
}
