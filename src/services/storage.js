/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * storage.js
 *
 * Description:
 * Provides helper functions for reading and writing
 * extension settings using chrome.storage.local.
 *
 * Version:
 * 1.0.0
 * ==========================================================
 */

"use strict";

/**
 * Storage Manager
 *
 * Centralized access to chrome.storage.local
 */
const Storage = {

    /**
     * Read a value from storage.
     *
     * @param {string} key
     * @returns {Promise<any>}
     */
    async get(key) {

        const result = await chrome.storage.local.get(key);

        return result[key];

    },

    /**
     * Save a value to storage.
     *
     * @param {string} key
     * @param {*} value
     */
    async set(key, value) {

        await chrome.storage.local.set({

            [key]: value

        });

    },

    /**
     * Remove a value.
     *
     * @param {string} key
     */
    async remove(key) {

        await chrome.storage.local.remove(key);

    },

    /**
     * Clear all extension data.
     */
    async clear() {

        await chrome.storage.local.clear();

    }

};