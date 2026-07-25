/**
 * ==========================================================
 * RTL Fix
 * Site Manager
 * ==========================================================
 */

"use strict";

/**
 * Built-in profiles
 */
const BUILTIN_PROFILES = {

    "chat.deepseek.com": DeepSeekProfile

};

/**
 * Get current website profile.
 */
async function getCurrentSite() {

    const hostname = window.location.hostname;

    /*
     * Built-in profile
     */
    if (BUILTIN_PROFILES[hostname]) {

        return {

            hostname,

            builtin: true,

            profile: BUILTIN_PROFILES[hostname]

        };

    }

    /*
     * Custom websites
     */
    const websites = await RTLStorage.getWebsites();

    const customSite = websites.find(

        site => site.hostname === hostname

    );

    if (!customSite) {

        return null;

    }

    return {

        hostname,

        builtin: false,

        profile: BasicProfile

    };

}