const BasePage = require('./base.page');

class ClipboardPage extends BasePage {

    get inputField() {
        return $('~messageInput');
    }

    get setClipboardButton() {
        return $('~setClipboardText');
    }

    get refreshClipboardButton() {
        return $('~refreshClipboardText');
    }

    get noClipboardText() {
        return $('~noClipboardText');
    }

    async enterText(text) {
        const field = await this.inputField;
        await field.waitForDisplayed({ timeout: 10000 });
        await field.clearValue();
        await field.setValue(text);
    }

    async tapSetClipboard() {
        const btn = await this.setClipboardButton;
        await btn.waitForDisplayed({ timeout: 10000 });
        await btn.click();
    }

    async tapRefreshClipboard() {
        const btn = await this.refreshClipboardButton;
        await btn.waitForDisplayed({ timeout: 10000 });
        await btn.click();
    }

    async setClipboardText(text) {
        await this.enterText(text);
        await this.tapSetClipboard();
    }

    async setAndRefreshClipboard(text) {
        await this.setClipboardText(text);
        await this.tapRefreshClipboard();
    }

    async getClipboardDisplayElement(expectedText) {
        const el = await $(`~${expectedText}`);
        await el.waitForDisplayed({ timeout: 10000 });
        return el;
    }

    async getClipboardDisplayText(expectedText) {
        const el = await this.getClipboardDisplayElement(expectedText);
        return el.getText();
    }

    async isClipboardTextDisplayed(expectedText) {
        try {
            const el = await $(`~${expectedText}`);
            await el.waitForDisplayed({ timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }

    async isNoClipboardTextDisplayed() {
        try {
            const el = await this.noClipboardText;
            await el.waitForDisplayed({ timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }

    async isDisplayed() {
        return this.isElementDisplayed(this.setClipboardButton, 5000);
    }
}

module.exports = new ClipboardPage();