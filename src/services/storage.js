/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * storage.js
 *
 * Description:
 * Centralized Storage Service
 *
 * Handles:
 * - Extension settings
 * - Enabled websites
 * - Custom website profiles
 *
 * Version:
 * 2.1.0
 * ==========================================================
 */

"use strict";

console.log("===== STORAGE LOADED =====");

const ENABLED_SITES_KEY = "enabledSites";
const WEBSITES_KEY = "websites";

const RTLStorage = {

    /**
     * Read value.
     */
    async get(key) {

        const result = await chrome.storage.local.get(key);

        return result[key];

    },

    /**
     * Save value.
     */
    async set(key, value) {

        await chrome.storage.local.set({

            [key]: value

        });

    },

    /**
     * -----------------------------------------
     * Enabled Sites
     * -----------------------------------------
     */

    async getEnabledSites() {

        return (await this.get(ENABLED_SITES_KEY)) ?? {};

    },

    async isSiteEnabled(hostname) {

        const sites = await this.getEnabledSites();

        return sites[hostname] === true;

    },

    async toggleSite(hostname) {

        const sites = await this.getEnabledSites();

        if (sites[hostname]) {

            delete sites[hostname];

        } else {

            sites[hostname] = true;

        }

        await this.set(ENABLED_SITES_KEY, sites);

        return sites[hostname] === true;

    },

    /**
     * -----------------------------------------
     * Website Manager
     * -----------------------------------------
     */

    async getWebsites() {

        return (await this.get(WEBSITES_KEY)) ?? [];

    },

    async saveWebsites(websites) {

        await this.set(WEBSITES_KEY, websites);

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

        return true;

    },

    async removeWebsite(hostname) {

        const websites = await this.getWebsites();

        const filtered = websites.filter(

            site => site.hostname !== hostname

        );

        await this.saveWebsites(filtered);

    }

};

globalThis.RTLStorage = RTLStorage;