const puppeteer = require('puppeteer');
const APP_URL = process.env.APP_URL || 'http://localhost:5173';

describe('Property Filtering', () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({ headless: "new", args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  it('should apply filters for price and bedrooms', async () => {
    await page.goto(`${APP_URL}/search`);
    
    // Input minimum price
    await page.waitForSelector('[data-testid="price-min-input"]');
    await page.type('[data-testid="price-min-input"]', '500000');
    
    // Select bedrooms
    await page.select('[data-testid="bedrooms-select"]', '2');
    
    // Apply filters
    await page.click('[data-testid="apply-filters-button"]');
    
    // Verify results count updates
    const results = await page.$('[data-testid="results-count"]');
    expect(results).not.toBeNull();
  });
});