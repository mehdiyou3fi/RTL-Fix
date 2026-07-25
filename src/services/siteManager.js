/**
 * ==========================================================
 * RTL Fix
 * Site Manager
 * ==========================================================
 */

"use strict";

async function getCurrentSite() {

    const hostname = window.location.hostname;

    /*
     * Built-in websites
     */

    for (const site of Object.values(SITE_CONFIG)) {

        if (site.hosts.includes(hostname)) {

            return {

                type: "builtin",

                ...site

            };

        }

    }

    /*
     * Custom websites
     */

    const websites = await RTLStorage.getWebsites();

    const customSite = websites.find(

        site => site.hostname === hostname

    );

    if (customSite) {

        return {

            type: "custom",

            hostname,

            selectors: [

                "body"

            ]

        };

    }

    return null;

}