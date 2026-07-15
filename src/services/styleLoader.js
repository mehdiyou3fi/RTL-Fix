/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * styleLoader.js
 *
 * Description:
 * Loads and removes CSS profiles.
 *
 * Version:
 * 1.0.0
 * ==========================================================
 */

"use strict";

const RTL_STYLE_ID = "rtl-fix-style";

/**
 * Inject CSS file.
 *
 * @param {string[]} cssFiles
 */
async function loadStyles(cssFiles) {

    removeStyles();

    for (const file of cssFiles) {

        const link = document.createElement("link");

        link.id = RTL_STYLE_ID + "-" + file;

        link.rel = "stylesheet";

        link.href = chrome.runtime.getURL(file);

        document.head.appendChild(link);

    }

    console.log("[RTL Fix] Styles loaded.");

}

/**
 * Remove injected CSS.
 */
function removeStyles() {

    document
        .querySelectorAll(`[id^="${RTL_STYLE_ID}"]`)
        .forEach(link => link.remove());

    console.log("[RTL Fix] Styles removed.");

}