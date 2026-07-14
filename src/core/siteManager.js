/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * siteManager.js
 *
 * Description:
 * Detects the current website and checks
 * whether it is supported by the extension.
 *
 * Version:
 * 1.0.0
 * ==========================================================
 */

"use strict";

/**
 * Site Manager
 */
const SiteManager = {

    /**
     * Returns current hostname.
     *
     * Example:
     * chat.deepseek.com
     *
     * @returns {string}
     */
    getHostname() {

        return window.location.hostname;

    },

    /**
     * Returns current website configuration.
     *
     * @returns {object|null}
     */
    getSite() {

        const hostname = this.getHostname();

        return SUPPORTED_SITES[hostname] || null;

    },

    /**
     * Checks whether the current website
     * is supported.
     *
     * @returns {boolean}
     */
    isSupported() {

        return this.getSite() !== null;

    }

};