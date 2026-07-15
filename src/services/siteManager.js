/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * siteManager.js
 *
 * Description:
 * Detect current supported website.
 *
 * Version:
 * 1.1.0
 * ==========================================================
 */

"use strict";

/**
 * Returns current website profile.
 *
 * @returns {Object|null}
 */
function getCurrentSite() {

    const hostname = window.location.hostname;

    for (const site of Object.values(SITE_CONFIG)) {

        if (site.hosts.includes(hostname)) {

            return site;

        }

    }

    return null;

}