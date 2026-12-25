const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: 'e2e',
  use: { baseURL: 'http://127.0.0.1:4173', launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {} },
  webServer: { command: 'node server.js', url: 'http://127.0.0.1:4173', reuseExistingServer: false }
});
