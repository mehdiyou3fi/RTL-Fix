/**
 * ==========================================================
 * RTL Fix
 * Storage Service
 * ==========================================================
 */

"use strict";

console.log("===== STORAGE LOADED =====");

const ENABLED_SITES_KEY = "enabledSites";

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

    }

};

globalThis.RTLStorage = RTLStorage;