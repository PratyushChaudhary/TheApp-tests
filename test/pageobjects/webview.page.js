const BasePage = require('./base.page');

class WebviewPage extends BasePage {

    get urlInput() {
        return $('~urlInput');
    }

    get goButton() {
        return $('~navigateBtn');
    }

    get clearButton() {
        return $('~clearBtn');
    }

    get errorTitle() {
        return $('android=new UiSelector().resourceId("android:id/alertTitle")');
    }

    get errorOkButton() {
        return $('android=new UiSelector().resourceId("android:id/button1")');
    }

    get pleaseNavigateText() {
        return $('android=new UiSelector().text("Please navigate to a webpage")');
    }

    async enterUrl(url) {
        const field = await this.urlInput;
        await field.waitForDisplayed({ timeout: 10000 });
        await field.clearValue();
        await field.setValue(url);
    }

    async tapGo() {
        const btn = await this.goButton;
        await btn.waitForDisplayed({ timeout: 10000 });
        await btn.click();
    }

    async tapClear() {
        const btn = await this.clearButton;
        await btn.waitForDisplayed({ timeout: 10000 });
        await btn.click();
    }

    async navigateToUrl(url) {
        await this.enterUrl(url);
        await this.tapGo();
    }

    async getErrorTitleText() {
        const el = await this.errorTitle;
        await el.waitForDisplayed({ timeout: 10000 });
        return el.getText();
    }

    async isErrorDialogDisplayed() {
        try {
            const el = await this.errorTitle;
            await el.waitForDisplayed({ timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }

    async dismissErrorDialog() {
        const btn = await this.errorOkButton;
        await btn.waitForDisplayed({ timeout: 10000 });
        await btn.click();
    }

    async isPleaseNavigateTextDisplayed() {
        try {
            const el = await this.pleaseNavigateText;
            await el.waitForDisplayed({ timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }

    async getUrlInputText() {
        const field = await this.urlInput;
        await field.waitForDisplayed({ timeout: 10000 });
        return field.getText();
    }

    async isDisplayed() {
        return this.isElementDisplayed(this.goButton, 5000);
    }
}

module.exports = new WebviewPage();