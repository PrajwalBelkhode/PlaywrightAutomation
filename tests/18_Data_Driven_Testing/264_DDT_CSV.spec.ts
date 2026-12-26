import {test, expect} from '@playwright/test';
import path from 'path';
import {readCSV} from './csvReader';
import { beforeEach } from 'node:test';
import { read } from 'fs';

test.describe('DDT Using CSV',() =>{
    test.beforeEach(async ({ page }) =>{
        await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');
    });

    test.afterEach(async ({}, testInfo) =>{
        console.log(`afterEach: ${testInfo.title} — status: ${testInfo.status}`);
    });

    const loginData = readCSV(path.join(__dirname, 'login-data.csv'));

    for (const data of loginData){
        test(`Login with ${data.description}`, async({ page }) =>{
            let textboxEmailAddress = page.getByRole("textbox", { name: "Email Address" });
            let textboxPassword = page.getByRole('textbox', {name: 'Password'});
            let buttonLoginToPracticeAccount = page.getByRole('button', {name: 'Login to Practice account'});

            await textboxEmailAddress.fill(data.username);
            await textboxPassword.fill(data.password);
            await buttonLoginToPracticeAccount.click();

            if(data.shouldPass === 'true'){
                await expect(page).not.toHaveURL(/multiple_element_filter/);
            }
            else{
                await expect(page.getByText(data.expectedError)).toBeVisible();
            }
        });
    }
})