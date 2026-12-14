import{test, expect, Locator, Download} from '@playwright/test'
import path from 'path'

test.describe('File Download Demo - The testing academy', () =>{
    test.beforeEach(async ({ page }) =>{
        await page.goto('https://app.thetestingacademy.com/playwright/widgets/upload-download');
    });

    test('Dynamic File download', async({ page }) =>{

        const [download] = await Promise.all([ 
        page.waitForEvent('download'),
        page.getByTestId('download-text').click()
    ]);

    expect(download.suggestedFilename()).toContain('tta-notes');
    await download.saveAs(path.join(__dirname, 'downloads', 'tta-notes.txt'));
        
    });

    test('Static File download', async({ page }) =>{
        const [StaticDownload] = await Promise.all([
            page.waitForEvent('download'),
            page.getByTestId('download-static').click()
        ]);

        await StaticDownload.saveAs(path.join(__dirname, 'downloads', StaticDownload.suggestedFilename()));
    });

    test.afterEach(async ({ page }) =>{
        await page.close();
    })
});