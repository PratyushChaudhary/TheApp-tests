const homePage = require('../pageobjects/home.page');
const echoPage = require('../pageobjects/echo.page');
const loginPage = require('../pageobjects/login.page');

describe('Home Screen', () => {

    it('should display the home screen on app launch', async () => {
        const displayed = await homePage.isDisplayed();
        expect(displayed).toBe(true);
    });

    it('should display the Echo Box option in the list', async () => {
        const texts = await homePage.getAllVisibleItemTexts();
        expect(texts).toContain('Echo Box');
    });

    it('should display the Login Screen option in the list', async () => {
        const texts = await homePage.getAllVisibleItemTexts();
        expect(texts).toContain('Login Screen');
    });

    it('should navigate to Echo Box and back', async () => {
        await homePage.openEchoBox();

        const echoDisplayed = await echoPage.isDisplayed();
        expect(echoDisplayed).toBe(true);

        await echoPage.navigateBack();

        const homeDisplayed = await homePage.isDisplayed();
        expect(homeDisplayed).toBe(true);
    });

    it('should navigate to Login Screen and back', async () => {
        await homePage.openLoginScreen();

        const loginDisplayed = await loginPage.isDisplayed();
        expect(loginDisplayed).toBe(true);

        await loginPage.navigateBack();

        const homeDisplayed = await homePage.isDisplayed();
        expect(homeDisplayed).toBe(true);
    });
});