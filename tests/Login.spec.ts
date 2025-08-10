import { test, expect } from '@playwright/test';
import {LoginPage }from '../pages/Login';
import jsonData from '../testData/userData.json';
import { json } from 'stream/consumers';


const jsonDataUser=JSON.parse(JSON.stringify(jsonData));
test.describe('login feature',()=>{
test('Verify login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(jsonDataUser.userName, jsonDataUser.password);
    await loginPage.assertLoginPassed();
});

test('Verify login with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(jsonDataUser.invalidUserName, jsonDataUser.invalidPassword);
    await loginPage.assertLoginFailed();
});


});