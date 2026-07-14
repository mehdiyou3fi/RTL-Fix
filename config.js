/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * config.js
 *
 * Description:
 * Central configuration file for the extension.
 *
 * Every supported website must be registered here.
 *
 * Version:
 * 1.0.0
 * ==========================================================
 */

"use strict";

/**
 * List of supported websites.
 *
 * Key:
 *      hostname
 *
 * Value:
 *      profile configuration
 */
export const SUPPORTED_SITES = {

    "chat.deepseek.com": {

        name: "DeepSeek",

        profile: "deepseek",

        enabled: true

    }

};

/**
 * Default Extension Settings
 */
const DEFAULT_SETTINGS = {

    enabled: true

};