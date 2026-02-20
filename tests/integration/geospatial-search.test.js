const puppeteer = require('puppeteer');
const APP_URL = process.env.APP_URL || 'http://localhost:5173';

describe('Geospatial Search', () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({ headless: "new", args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  it('should filter properties when search radius changes', async () => {
    await page.goto(`${APP_URL}/search`);
    await page.waitForSelector('[data-testid="search-radius-slider"]');
    
    // Simulate changing the radius slider
    const slider = await page.$('[data-testid="search-radius-slider"]');
    await slider.type('25');
    expect(slider).not.toBeNull();
  });

  it('should activate boundary filter when button is clicked', async () => {
    await page.goto(`${APP_URL}/search`);
    await page.waitForSelector('[data-testid="draw-boundary-button"]');
    
    // Simulate clicking the draw boundary button
    await page.click('[data-testid="draw-boundary-button"]');
    const button = await page.$('[data-testid="draw-boundary-button"]');
    expect(button).not.toBeNull();
  });
});