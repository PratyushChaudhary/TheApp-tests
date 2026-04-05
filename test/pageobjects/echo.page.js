const BasePage = require('./base.page');

class EchoPage extends BasePage {

    get inputField() {
        return $('~messageInput');
    }

    get saveButton() {
        return $('~messageSaveBtn');
    }

    async enterMessage(text) {
        const field = await this.inputField;
        await field.waitForDisplayed({ timeout: 10000 });
        await field.clearValue();
        await field.setValue(text);
    }

    async tapSave() {
        const btn = await this.saveButton;
        await btn.waitForDisplayed({ timeout: 10000 });
        await btn.click();
    }

    async saveMessage(text) {
        await this.enterMessage(text);
        await this.tapSave();
    }

    async getSavedMessageElement(expectedText) {
        const el = await $(`~${expectedText}`);
        await el.waitForDisplayed({ timeout: 10000 });
        return el;
    }

    async getSavedMessageText(expectedText) {
        const el = await this.getSavedMessageElement(expectedText);
        return el.getText();
    }

    async isSavedMessageDisplayed(expectedText) {
        try {
            const el = await $(`~${expectedText}`);
            await el.waitForDisplayed({ timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }

    async isDisplayed() {
        return this.isElementDisplayed(this.inputField, 5000);
    }
}

module.exports = new EchoPage();