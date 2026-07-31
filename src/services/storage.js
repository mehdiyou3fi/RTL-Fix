"use strict";

console.log("===== STORAGE LOADED =====");

const ENABLED_SITES_KEY = "enabledSites";
const WEBSITES_KEY = "websites";

const RTLStorage = {

    async get(key) {

        const result = await chrome.storage.local.get(key);

        return result[key];

    },

    async set(key, value) {

        await chrome.storage.local.set({

            [key]: value

        });

    },

    /*
    ==========================================
    Enabled Sites
    ==========================================
    */

    async getEnabledSites() {

        return (await this.get(ENABLED_SITES_KEY)) ?? {};

    },

    async isSiteEnabled(hostname) {

        const sites = await this.getEnabledSites();

        return sites[hostname] === true;

    },

    async setSiteEnabled(hostname, enabled) {

        const sites = await this.getEnabledSites();

        if (enabled) {

            sites[hostname] = true;

        } else {

            delete sites[hostname];

        }

        await this.set(
            ENABLED_SITES_KEY,
            sites
        );

        /*
        ------------------------------------------
        Sync Website Object
        ------------------------------------------
        */

        const websites = await this.getWebsites();

        const site = websites.find(
            site => site.hostname === hostname
        );

        if (site) {

            site.enabled = enabled;

            await this.saveWebsites(websites);

        }

    },

    async toggleSite(hostname) {

        const enabled = !(await this.isSiteEnabled(hostname));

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

        return (await this.get(WEBSITES_KEY)) ?? [];

    },

    async saveWebsites(websites) {

        await this.set(
            WEBSITES_KEY,
            websites
        );

    },

    async addWebsite(hostname) {

        const websites = await this.getWebsites();

        const exists = websites.some(
            site => site.hostname === hostname
        );

        if (exists) {

            return false;

        }

        websites.push({

            hostname,

            enabled: true,

            createdAt: Date.now()

        });

        await this.saveWebsites(websites);

        /*
        ------------------------------------------
        Automatically enable new website
        ------------------------------------------
        */

        const enabledSites = await this.getEnabledSites();

        enabledSites[hostname] = true;

        await this.set(
            ENABLED_SITES_KEY,
            enabledSites
        );

        return true;

    },

    async removeWebsite(hostname) {

        /*
        ------------------------------------------
        Remove website object
        ------------------------------------------
        */

        const websites = await this.getWebsites();

        await this.saveWebsites(

            websites.filter(
                site => site.hostname !== hostname
            )

        );

        /*
        ------------------------------------------
        Remove enabled state
        ------------------------------------------
        */

        const enabledSites = await this.getEnabledSites();

        delete enabledSites[hostname];

        await this.set(
            ENABLED_SITES_KEY,
            enabledSites
        );

    }

};

globalThis.RTLStorage = RTLStorage;