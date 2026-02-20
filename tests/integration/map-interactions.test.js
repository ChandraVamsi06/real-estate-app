const puppeteer = require('puppeteer');
const APP_URL = process.env.APP_URL || 'http://localhost:5173';

describe('Map Interactions', () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({ headless: "new", args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  it('should interact with property card when marker is clicked', async () => {
    await page.goto(`${APP_URL}/properties`);
    
    // Wait for the map to load and the marker to exist
    await page.waitForSelector('[data-testid="map-loaded"]', { timeout: 10000 });
    await page.waitForSelector('[data-testid="map-marker-1"]');
    
    // Click the marker
    await page.click('[data-testid="map-marker-1"]');
    
    // Verify the corresponding property card exists on the screen
    const card = await page.$('[data-testid="property-card-1"]');
    expect(card).not.toBeNull();
  });
});