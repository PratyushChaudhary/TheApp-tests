class BasePage {

    async waitForElementDisplayed(element, timeout = 10000) {
        await element.waitForDisplayed({ timeout });
        return element;
    }

    async isElementDisplayed(element, timeout = 5000) {
        try {
            await element.waitForDisplayed({ timeout });
            return true;
        } catch {
            return false;
        }
    }

    async navigateBack() {
        const backBtn = await $('~Navigate Up');
        await backBtn.waitForDisplayed({ timeout: 5000 });
        await backBtn.click();
    }
}

module.exports = BasePage;