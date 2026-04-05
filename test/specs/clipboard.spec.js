const homePage = require('../pageobjects/home.page');
const clipboardPage = require('../pageobjects/clipboard.page');

describe('Clipboard Demo', () => {

    beforeEach(async () => {
        const onHome = await homePage.isDisplayed();
        if (onHome) {
            await homePage.openClipboardDemo();
        }
    });

    afterEach(async () => {
        try {
            const onClipboard = await clipboardPage.isDisplayed();
            if (onClipboard) {
                await clipboardPage.navigateBack();
            }
        } catch {
            try {
                await driver.back();
            } catch {
            }
        }
    });

    it('should display all clipboard UI elements on load', async () => {
        const inputDisplayed = await clipboardPage.isDisplayed();
        expect(inputDisplayed).toBe(true);

        const input = await clipboardPage.inputField;
        expect(await input.isDisplayed()).toBe(true);

        const setBtn = await clipboardPage.setClipboardButton;
        expect(await setBtn.isDisplayed()).toBe(true);

        const refreshBtn = await clipboardPage.refreshClipboardButton;
        expect(await refreshBtn.isDisplayed()).toBe(true);
    });

    it('should show no clipboard text initially', async () => {
        const noText = await clipboardPage.isNoClipboardTextDisplayed();
        expect(noText).toBe(true);
    });

    it('should still show no clipboard text after setting but before refreshing', async () => {
        await clipboardPage.setClipboardText('TestData');

        const noText = await clipboardPage.isNoClipboardTextDisplayed();
        expect(noText).toBe(true);
    });

    it('should display clipboard text after setting and refreshing', async () => {
        await clipboardPage.setAndRefreshClipboard('HelloClipboard');

        const displayed = await clipboardPage.isClipboardTextDisplayed('HelloClipboard');
        expect(displayed).toBe(true);
    });

    it('should display correct text content after refresh', async () => {
        await clipboardPage.setAndRefreshClipboard('ExactTextCheck');

        const text = await clipboardPage.getClipboardDisplayText('ExactTextCheck');
        expect(text).toBe('ExactTextCheck');
    });

    it('should update clipboard text when new text is set and refreshed', async () => {
        await clipboardPage.setAndRefreshClipboard('FirstClip');

        const firstDisplayed = await clipboardPage.isClipboardTextDisplayed('FirstClip');
        expect(firstDisplayed).toBe(true);

        await clipboardPage.setAndRefreshClipboard('SecondClip');

        const secondDisplayed = await clipboardPage.isClipboardTextDisplayed('SecondClip');
        expect(secondDisplayed).toBe(true);
    });

    it('should hide the no clipboard text label after a successful refresh', async () => {
        await clipboardPage.setAndRefreshClipboard('SomeText');

        const noTextGone = await clipboardPage.isNoClipboardTextDisplayed();
        expect(noTextGone).toBe(false);
    });

    it('should handle numeric clipboard text', async () => {
        await clipboardPage.setAndRefreshClipboard('9876543210');

        const displayed = await clipboardPage.isClipboardTextDisplayed('9876543210');
        expect(displayed).toBe(true);
    });

    it('should navigate back to home screen', async () => {
        await clipboardPage.navigateBack();

        const homeDisplayed = await homePage.isDisplayed();
        expect(homeDisplayed).toBe(true);
    });
});