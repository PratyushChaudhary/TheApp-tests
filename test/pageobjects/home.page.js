const BasePage = require('./base.page');

class HomePage extends BasePage {

    async listItemByText(text) {
        const selector =
            `new UiScrollable(new UiSelector().scrollable(true))` +
            `.scrollIntoView(new UiSelector().text("${text}"))`;
        return $(`android=${selector}`);
    }

    async openEchoBox() {
        const item = await this.listItemByText('Echo Box');
        await item.click();
    }

    async openLoginScreen() {
        const item = await this.listItemByText('Login Screen');
        await item.click();
    }

    async openClipboardDemo() {
        const item = await this.listItemByText('Clipboard Demo');
        await item.click();
    }

    async openWebviewDemo() {
        const item = await this.listItemByText('Webview Demo');
        await item.click();
    }

    async openDualWebviewDemo() {
        const item = await this.listItemByText('Dual Webview Demo');
        await item.click();
    }

    async openListDemo() {
        const item = await this.listItemByText('List Demo');
        await item.click();
    }

    async openPhotoDemo() {
        const item = await this.listItemByText('Photo Demo');
        await item.click();
    }

    async openGeolocationDemo() {
        const item = await this.listItemByText('Geolocation Demo');
        await item.click();
    }

    async openPickerDemo() {
        const item = await this.listItemByText('Picker Demo');
        await item.click();
    }

    async openVerifyPhoneNumber() {
        const item = await this.listItemByText('Verify Phone Number');
        await item.click();
    }

    async isDisplayed() {
        try {
            const selector = `new UiSelector().text("Echo Box")`;
            const el = await $(`android=${selector}`);
            await el.waitForDisplayed({ timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }

    async getAllVisibleItemTexts() {
        const items = await 
$$
('android.widget.TextView');
        const texts = [];
        for (const item of items) {
            const text = await item.getText();
            if (text && text.trim().length > 0) {
                texts.push(text.trim());
            }
        }
        return texts;
    }
}

module.exports = new HomePage();