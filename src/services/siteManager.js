/**
 * ==========================================================
 * RTL Fix
 * Site Manager
 * ==========================================================
 */

"use strict";

/**
 * Get current website profile.
 */
async function getCurrentSite() {

    const hostname = window.location.hostname;

    /*
     * Built-in websites
     */

    if (hostname === "chat.deepseek.com") {

        return {

            hostname,

            builtin: true,

            profileId: "deepseek",

            profile: ProfileRegistry.get("deepseek")

        };

    }

    /*
     * Custom websites
     */

    const websites =
        await RTLStorage.getWebsites();

    const customSite =
        websites.find(

            site => site.hostname === hostname

        );

    if (!customSite) {

        return null;

    }

    const profileId =
        customSite.profileId ?? "basic";

    return {

        hostname,

        builtin: false,

        profileId,

        profile: ProfileRegistry.get(profileId)

    };

}

globalThis.getCurrentSite = getCurrentSite;