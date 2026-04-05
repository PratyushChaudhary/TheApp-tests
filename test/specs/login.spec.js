const homePage = require('../pageobjects/home.page');
const loginPage = require('../pageobjects/login.page');

describe('Login Screen', () => {

    beforeEach(async () => {
        const onHome = await homePage.isDisplayed();
        if (onHome) {
            await homePage.openLoginScreen();
        }
    });

    afterEach(async () => {
        try {
            const errorShown = await loginPage.isErrorDialogDisplayed();
            if (errorShown) {
                await loginPage.dismissErrorDialog();
            }
        } catch {
            // no-op
        }

        try {
            const onLogin = await loginPage.isDisplayed();
            if (onLogin) {
                await loginPage.navigateBack();
            }
        } catch {
            try {
                await driver.back();
            } catch {
                // no-op
            }
        }
    });

    it('should display username field, password field, and login button', async () => {
        const userField = await loginPage.usernameField;
        expect(await userField.isDisplayed()).toBe(true);

        const passField = await loginPage.passwordField;
        expect(await passField.isDisplayed()).toBe(true);

        const loginBtn = await loginPage.loginButton;
        expect(await loginBtn.isDisplayed()).toBe(true);
    });

    it('should show error dialog for invalid credentials', async () => {
        await loginPage.login('wronguser', 'wrongpass');

        const errorShown = await loginPage.isErrorDialogDisplayed();
        expect(errorShown).toBe(true);
    });

    it('should display correct error message text for invalid credentials', async () => {
        await loginPage.login('invaliduser', 'invalidpass');

        const errorText = await loginPage.getErrorMessageText();
        expect(errorText).toBe('Invalid login credentials, please try again');
    });

    it('should dismiss error dialog when OK is tapped', async () => {
        await loginPage.login('baduser', 'badpass');

        const errorShown = await loginPage.isErrorDialogDisplayed();
        expect(errorShown).toBe(true);

        await loginPage.dismissErrorDialog();

        const errorGone = await loginPage.isErrorDialogDisplayed();
        expect(errorGone).toBe(false);
    });

    it('should remain on login screen after dismissing error dialog', async () => {
        await loginPage.login('testuser', 'testpass');

        await loginPage.dismissErrorDialog();

        const stillOnLogin = await loginPage.isDisplayed();
        expect(stillOnLogin).toBe(true);
    });

    it('should show error for login with only username filled', async () => {
        await loginPage.enterUsername('onlyuser');
        await loginPage.tapLogin();

        const errorShown = await loginPage.isErrorDialogDisplayed();
        expect(errorShown).toBe(true);
    });

    it('should show error for login with only password filled', async () => {
        await loginPage.enterPassword('onlypass');
        await loginPage.tapLogin();

        const errorShown = await loginPage.isErrorDialogDisplayed();
        expect(errorShown).toBe(true);
    });

    it('should show error for login with both fields empty', async () => {
        await loginPage.tapLogin();

        const errorShown = await loginPage.isErrorDialogDisplayed();
        expect(errorShown).toBe(true);
    });

    it('should allow entering text in username field', async () => {
        await loginPage.enterUsername('alice');

        const field = await loginPage.usernameField;
        const value = await field.getText();
        expect(value).toBe('alice');
    });

    it('should mask password input', async () => {
        await loginPage.enterPassword('secret123');

        const field = await loginPage.passwordField;
        const value = await field.getText();
        expect(value).not.toBe('secret123');
    });

    it('should successfully navigate back to home from login screen', async () => {
        await loginPage.navigateBack();

        const homeDisplayed = await homePage.isDisplayed();
        expect(homeDisplayed).toBe(true);
    });
});