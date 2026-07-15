/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * siteManager.js
 *
 * Description:
 * Detects current supported website.
 *
 * Version:
 * 1.0.0
 * ==========================================================
 */

"use strict";

/**
 * Returns current site profile.
 *
 * @returns {Object|null}
 */
function getCurrentSite() {

    const host = window.location.hostname;

    for (const site of Object.values(SITE_CONFIG)) {

        if (site.hosts.includes(host)) {

            return site;

        }

    }

    return null;

}