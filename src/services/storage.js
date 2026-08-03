"use strict";

console.log("===== STORAGE LOADED =====");

const EXTENSION_ENABLED_KEY = "extensionEnabled";
const ENABLED_SITES_KEY = "enabledSites";
const WEBSITES_KEY = "websites";

const RTLStorage = {

    async get(key) {

        const result =
            await chrome.storage.local.get(key);

        return result[key];

    },

    async set(key, value) {

        await chrome.storage.local.set({

            [key]: value

        });

    },

    /*
    ==========================================
    Extension
    ==========================================
    */

    async isExtensionEnabled() {

        const enabled =
            await this.get(EXTENSION_ENABLED_KEY);

        return enabled !== false;

    },

    async setExtensionEnabled(enabled) {

        await this.set(

            EXTENSION_ENABLED_KEY,

            enabled

        );

    },

    /*
    ==========================================
    Enabled Sites
    ==========================================
    */

    async getEnabledSites() {

        return (

            await this.get(ENABLED_SITES_KEY)

        ) ?? {};

    },

    async isSiteEnabled(hostname) {

        const extensionEnabled =
            await this.isExtensionEnabled();

        if (!extensionEnabled) {

            return false;

        }

        const sites =
            await this.getEnabledSites();

        return sites[hostname] === true;

    },

    async setSiteEnabled(hostname, enabled) {

        const sites =
            await this.getEnabledSites();

        if (enabled) {

            sites[hostname] = true;

        }

        else {

            delete sites[hostname];

        }

        await this.set(

            ENABLED_SITES_KEY,

            sites

        );

        const websites =
            await this.getWebsites();

        const site =
            websites.find(

                site =>
                    site.hostname === hostname

            );

        if (site) {

            site.enabled = enabled;

            await this.saveWebsites(

                websites

            );

        }

    },

    async toggleSite(hostname) {

        const enabled =

            !(await this.isSiteEnabled(

                hostname

            ));

        await this.setSiteEnabled(

            hostname,

            enabled

        );

        return enabled;

    },

    /*
    ==========================================
    Website Manager
    ==========================================
    */

    async getWebsites() {

        return (

            await this.get(WEBSITES_KEY)

        ) ?? [];

    },

    async saveWebsites(websites) {

        await this.set(

            WEBSITES_KEY,

            websites

        );

    },

    async addWebsite(hostname) {

        const websites =
            await this.getWebsites();

        const exists =
            websites.some(

                site =>
                    site.hostname === hostname

            );

        if (exists) {

            return false;

        }

        websites.push({

            hostname,

            enabled: true,

            profileId: "basic",

            createdAt: Date.now()

        });

        await this.saveWebsites(

            websites

        );

        const enabledSites =
            await this.getEnabledSites();

        enabledSites[hostname] = true;

        await this.set(

            ENABLED_SITES_KEY,

            enabledSites

        );

        return true;

    },

    async removeWebsite(hostname) {

        const websites =
            await this.getWebsites();

        await this.saveWebsites(

            websites.filter(

                site =>
                    site.hostname !== hostname

            )

        );

        const enabledSites =
            await this.getEnabledSites();

        delete enabledSites[hostname];

        await this.set(

            ENABLED_SITES_KEY,

            enabledSites

        );

    },

    /*
    ==========================================
    Profile
    ==========================================
    */

    async setWebsiteProfile(

        hostname,

        profileId

    ) {

        const websites =
            await this.getWebsites();

        const site =
            websites.find(

                site =>
                    site.hostname === hostname

            );

        if (!site) {

            return;

        }

        site.profileId = profileId;

        await this.saveWebsites(

            websites

        );

    }

};

globalThis.RTLStorage = RTLStorage;