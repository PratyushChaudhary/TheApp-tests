const homePage = require('../pageobjects/home.page');
const echoPage = require('../pageobjects/echo.page');

describe('Echo Screen', () => {

    beforeEach(async () => {
        const onHome = await homePage.isDisplayed();
        if (onHome) {
            await homePage.openEchoBox();
        }
    });

    afterEach(async () => {
        try {
            const onEcho = await echoPage.isDisplayed();
            if (onEcho) {
                await echoPage.navigateBack();
            }
        } catch {
            try {
                await driver.back();
            } catch {
                // no-op
            }
        }
    });

    it('should display the message input field and save button', async () => {
        const inputDisplayed = await echoPage.isDisplayed();
        expect(inputDisplayed).toBe(true);

        const saveBtn = await echoPage.saveButton;
        const saveDisplayed = await saveBtn.isDisplayed();
        expect(saveDisplayed).toBe(true);
    });

    it('should save a message and display it as echoed text', async () => {
        await echoPage.saveMessage('Hello World!');

        const displayed = await echoPage.isSavedMessageDisplayed('Hello World!');
        expect(displayed).toBe(true);

        const text = await echoPage.getSavedMessageText('Hello World!');
        expect(text).toBe('Hello World!');
    });

    it('should update the echoed text when a new message is saved', async () => {
        await echoPage.saveMessage('First Message');

        const firstDisplayed = await echoPage.isSavedMessageDisplayed('First Message');
        expect(firstDisplayed).toBe(true);

        await echoPage.saveMessage('Second Message');

        const secondDisplayed = await echoPage.isSavedMessageDisplayed('Second Message');
        expect(secondDisplayed).toBe(true);
    });

    it('should handle special characters in the message', async () => {
        const specialText = 'Test!@#$%2024';
        await echoPage.saveMessage(specialText);

        const displayed = await echoPage.isSavedMessageDisplayed(specialText);
        expect(displayed).toBe(true);
    });

    it('should handle numeric-only messages', async () => {
        await echoPage.saveMessage('1234567890');

        const displayed = await echoPage.isSavedMessageDisplayed('1234567890');
        expect(displayed).toBe(true);
    });

    it('should handle a long message', async () => {
        const longText = 'A'.repeat(50);
        await echoPage.saveMessage(longText);

        const displayed = await echoPage.isSavedMessageDisplayed(longText);
        expect(displayed).toBe(true);
    });

    it('should still show input field and save button after saving', async () => {
        await echoPage.saveMessage('Check UI persists');

        const inputDisplayed = await echoPage.isDisplayed();
        expect(inputDisplayed).toBe(true);

        const saveBtn = await echoPage.saveButton;
        const saveDisplayed = await saveBtn.isDisplayed();
        expect(saveDisplayed).toBe(true);
    });

    it('should overwrite previous message with a new save', async () => {
        await echoPage.saveMessage('Old Message');

        const oldDisplayed = await echoPage.isSavedMessageDisplayed('Old Message');
        expect(oldDisplayed).toBe(true);

        await echoPage.saveMessage('New Message');

        const newDisplayed = await echoPage.isSavedMessageDisplayed('New Message');
        expect(newDisplayed).toBe(true);

        const oldGone = await echoPage.isSavedMessageDisplayed('Old Message');
        expect(oldGone).toBe(false);
    });
});