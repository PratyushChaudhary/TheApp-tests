const homePage = require('../pageobjects/home.page');
const webviewPage = require('../pageobjects/webview.page');

describe('Webview Demo', () => {

    beforeEach(async () => {
        const onHome = await homePage.isDisplayed();
        if (onHome) {
            await homePage.openWebviewDemo();
        }
    });

    afterEach(async () => {
        try {
            const errorShown = await webviewPage.isErrorDialogDisplayed();
            if (errorShown) {
                await webviewPage.dismissErrorDialog();
            }
        } catch {
        }

        try {
            const onWebview = await webviewPage.isDisplayed();
            if (onWebview) {
                await webviewPage.navigateBack();
            }
        } catch {
            try {
                await driver.back();
            } catch {
            }
        }
    });

    it('should display URL input, Go button, and Clear button', async () => {
        const urlInput = await webviewPage.urlInput;
        expect(await urlInput.isDisplayed()).toBe(true);

        const goBtn = await webviewPage.goButton;
        expect(await goBtn.isDisplayed()).toBe(true);

        const clearBtn = await webviewPage.clearButton;
        expect(await clearBtn.isDisplayed()).toBe(true);
    });

    it('should display please navigate text initially', async () => {
        const displayed = await webviewPage.isPleaseNavigateTextDisplayed();
        expect(displayed).toBe(true);
    });

    it('should show error dialog for disallowed URL', async () => {
        await webviewPage.navigateToUrl('https://google.com');

        const errorShown = await webviewPage.isErrorDialogDisplayed();
        expect(errorShown).toBe(true);
    });

    it('should display correct error message for disallowed URL', async () => {
        await webviewPage.navigateToUrl('https://google.com');

        const errorText = await webviewPage.getErrorTitleText();
        expect(errorText).toBe('Sorry, you are not allowed to visit that url');
    });

    it('should dismiss error dialog when OK is tapped', async () => {
        await webviewPage.navigateToUrl('https://google.com');

        await webviewPage.dismissErrorDialog();

        const errorGone = await webviewPage.isErrorDialogDisplayed();
        expect(errorGone).toBe(false);
    });

    it('should remain on webview screen after dismissing error', async () => {
        await webviewPage.navigateToUrl('https://google.com');

        await webviewPage.dismissErrorDialog();

        const stillOnWebview = await webviewPage.isDisplayed();
        expect(stillOnWebview).toBe(true);
    });

    it('should clear URL input when Clear button is tapped', async () => {
        await webviewPage.enterUrl('https://someurl.com');
        await webviewPage.tapClear();

        const inputText = await webviewPage.getUrlInputText();
        expect(inputText === '' || inputText === null || inputText === 'Enter a URL').toBeTruthy();
    });

    it('should show error for another disallowed URL', async () => {
        await webviewPage.navigateToUrl('https://github.com');

        const errorShown = await webviewPage.isErrorDialogDisplayed();
        expect(errorShown).toBe(true);
    });

    it('should load allowed URL without error', async () => {
        await webviewPage.navigateToUrl('https://appiumpro.com');

        await browser.pause(3000);

        const errorShown = await webviewPage.isErrorDialogDisplayed();
        expect(errorShown).toBe(false);
    });

    it('should hide please navigate text after loading allowed URL', async () => {
        await webviewPage.navigateToUrl('https://appiumpro.com');

        await browser.pause(3000);

        const pleaseNavShown = await webviewPage.isPleaseNavigateTextDisplayed();
        expect(pleaseNavShown).toBe(false);
    });

    it('should navigate back to home screen', async () => {
        await webviewPage.navigateBack();

        const homeDisplayed = await homePage.isDisplayed();
        expect(homeDisplayed).toBe(true);
    });
});