const puppeteer = require('puppeteer');

const APP_URL = process.env.APP_URL || 'http://localhost:5173';

describe('Location Autocomplete', () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: "new",
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  it('should display suggestions when typing and allow selection', async () => {
    await page.goto(`${APP_URL}/search`);
    
    // Type into the autocomplete input
    await page.waitForSelector('[data-testid="location-autocomplete"]');
    await page.type('[data-testid="location-autocomplete"]', 'San');
    
    // Wait for the suggestion to appear and click it
    await page.waitForSelector('[data-testid="autocomplete-suggestion-0"]');
    await page.click('[data-testid="autocomplete-suggestion-0"]');
    
    // Verify the input value updated to the clicked suggestion
    const inputValue = await page.$eval('[data-testid="location-autocomplete"]', el => el.value);
    expect(inputValue).toContain('San Francisco');
  });
});