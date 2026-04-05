const BasePage = require('./base.page');

class LoginPage extends BasePage {

    get usernameField() {
        return $('~username');
    }

    get passwordField() {
        return $('~password');
    }

    get loginButton() {
        return $('~loginBtn');
    }

    get errorMessage() {
        return $('android=new UiSelector().resourceId("android:id/message")');
    }

    get errorOkButton() {
        return $('android=new UiSelector().resourceId("android:id/button1")');
    }

    async enterUsername(text) {
        const field = await this.usernameField;
        await field.waitForDisplayed({ timeout: 10000 });
        await field.clearValue();
        await field.setValue(text);
    }

    async enterPassword(text) {
        const field = await this.passwordField;
        await field.waitForDisplayed({ timeout: 10000 });
        await field.clearValue();
        await field.setValue(text);
    }

    async tapLogin() {
        const btn = await this.loginButton;
        await btn.waitForDisplayed({ timeout: 10000 });
        await btn.click();
    }

    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.tapLogin();
    }

    async getErrorMessageText() {
        const el = await this.errorMessage;
        await el.waitForDisplayed({ timeout: 10000 });
        return el.getText();
    }

    async isErrorDialogDisplayed() {
        try {
            const el = await this.errorMessage;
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

    async isDisplayed() {
        return this.isElementDisplayed(this.loginButton, 5000);
    }
}

module.exports = new LoginPage();