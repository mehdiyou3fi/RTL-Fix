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
    const builtinProfile = BUILTIN_PROFILES[hostname];

    if (builtinProfile) {

        return {

            hostname,

            builtin: true,

            profile: builtinProfile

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

globalThis.getCurrentSite = getCurrentSite;