const puppeteer = require('puppeteer');
const APP_URL = process.env.APP_URL || 'http://localhost:5173';

describe('Saved Searches', () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({ headless: "new", args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  it('should display empty state message when no searches exist', async () => {
    await page.goto(`${APP_URL}/saved-searches`);
    
    // Look for the specific empty state element
    await page.waitForSelector('[data-testid="no-saved-searches"]');
    const emptyState = await page.$('[data-testid="no-saved-searches"]');
    expect(emptyState).not.toBeNull();
  });
});