const path = require('path');

exports.config = {

    runner: 'local',

    specs: [
        './test/specs/**/*.spec.js'
    ],

    maxInstances: 1,

    capabilities: [{

        platformName: 'Android',

        'appium:automationName': 'UiAutomator2',

        'appium:app': path.resolve('./TheApp.apk'),

        'appium:noReset': false,

        'appium:autoGrantPermissions': true,

        'appium:newCommandTimeout': 300,
    }],

    hostname: '127.0.0.1',
    port: 4723,

    path: '/',

    waitforTimeout: 10000,

    connectionRetryTimeout: 120000,

    connectionRetryCount: 3,

    framework: 'mocha',

    mochaOpts: {
        timeout: 60000
    },

    reporters: ['spec'],

    afterTest: async function (test, context, { error, result, duration, passed, retries }) {
        if (!passed) {
            await browser.takeScreenshot();
        }
    }
};