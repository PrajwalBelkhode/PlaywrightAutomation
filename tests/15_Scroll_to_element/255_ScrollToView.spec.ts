import {test, expect} from '@playwright/test'

test.describe('Scroll view', () =>{
    test.beforeEach(async ({ page }) =>{
        await page.goto('https://app.thetestingacademy.com/playwright/widgets/scroll')
    });

    
    test('Scrolling to view', async( { page }) =>{
        // 1. ScrollIntoViewIfNeeded — Playwright does the scroll for you
        await page.getByTestId('deep-anchor').scrollIntoViewIfNeeded();
        await page.getByTestId('deep-anchor').click();
        await page.waitForTimeout(500);

        // 2. scroll by 1000 px
        await page.evaluate(() => window.scrollBy(0, 1000));
        await page.waitForTimeout(500);

        // 3. Jump to botton
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await expect(page.getByTestId('cta-button')).toBeEnabled();
        await page.waitForTimeout(500);

        // 4. Jump to top
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(500);
    });

    test('Lazy loading', async({ page }) =>{
        await page.getByTestId('section-lazy').scrollIntoViewIfNeeded();
        await page.getByTestId('lazy-list').scrollIntoViewIfNeeded();

        const list = page.getByTestId('lazy-list').locator('li');
        const initialCount = await list.count();

        await expect.poll(async() => list.count(),{
            message: 'expected lazy list to load more items',
            timeout: 10_000
        }).toBeGreaterThan(initialCount);

        const finalCount = await list.count();
        console.log(finalCount);

        await page.waitForTimeout(2000);
    });

    test.afterEach(async ({ page }) =>{
        await page.close();
    });
});