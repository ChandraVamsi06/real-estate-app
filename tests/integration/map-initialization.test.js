const puppeteer = require('puppeteer');

const APP_URL = process.env.APP_URL || 'http://localhost:5173'; // Vite's default local port

describe('Map Initialization', () => {
  let browser;
  let page;

  beforeAll(async () => {
    // Launch a headless browser
    browser = await puppeteer.launch({
      headless: "new",
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  it('should load the map and display the map-loaded indicator', async () => {
    await page.goto(`${APP_URL}/properties`);
    
    // Wait for our hidden map-loaded div to appear in the DOM
    await page.waitForSelector('[data-testid="map-loaded"]', { timeout: 10000 });
    
    const mapLoadedIndicator = await page.$('[data-testid="map-loaded"]');
    expect(mapLoadedIndicator).not.toBeNull();
  });

  it('should display property markers on the map', async () => {
    // Check if at least one marker exists (e.g., marker for ID 1)
    await page.waitForSelector('[data-testid="map-marker-1"]');
    
    const marker = await page.$('[data-testid="map-marker-1"]');
    expect(marker).not.toBeNull();
  });
});