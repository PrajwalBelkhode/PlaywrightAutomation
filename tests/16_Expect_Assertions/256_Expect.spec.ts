import {test, expect, Locator} from '@playwright/test'
import { escape } from 'node:querystring';

test.describe('1. Expect Assertions', () =>{
    test('Value Assertions', async() =>{

        expect(1 + 2).toBe(3);
        // expect(1 + 2).toBe(5);

        expect(false).toBeFalsy();
        expect(true).toBeTruthy();
        expect(null).toBeNull();
        expect(34).toBeGreaterThan(11);
        expect([1, 2, 3]).toEqual([1, 2, 3]);
        expect({ 'role': 'admin'}).toEqual({ 'role': 'admin'});
        expect({'age': 20, 'role': 'admin'}).toEqual({'role': 'admin', 'age': 20});
        console.log('All Expected = Actual ✅');
    });

    test('2. Locator based assertions', async({ page }) =>{
        await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');
        const heading = page.getByText('multiple element filters', {exact: true});
        await expect(heading).toBeVisible();
        await expect(heading).toContainText('filter');

        const email = page.getByRole('textbox', {name: 'Email Address'});
        await expect(email).toHaveAttribute('id', 'email');
        await expect(email).toHaveAttribute('type', 'email');
        await expect(email).toHaveAttribute('placeholder','student@thetestingacademy.com');

        const password = page.getByRole('textbox', {name: 'password'});
        await expect(password).toHaveAttribute('name', 'password');
        await expect(password).toHaveAttribute('type', 'password');
        await expect(password).toHaveAttribute('placeholder', 'Enter your password');

        const footerLinks = page.locator('footer a');
        await expect(footerLinks).toHaveCount(16);
    });

    test('3. Soft assertions and negations', async({ page }) =>{
        await page.goto('https://app.thetestingacademy.com/playwright/tables/practice.html');
        const firstName = page.getByLabel('First name');

        // soft assertions: each line records its own failure; test continues either way.
        await expect.soft(firstName).toHaveAttribute('id', 'first-name');
        await expect.soft(firstName).toBeVisible();
        await expect.soft(firstName).toHaveValue('');

        // Final: Hard assertion will run after the soft block
        await expect(firstName).toBeEnabled();
        
        await page.goto('https://app.thetestingacademy.com/playwright/webtable.html');
        await expect(page.locator('#error')).not.toBeVisible();

        const title = await page.title();
        expect(title).not.toContain('error');
    });
});