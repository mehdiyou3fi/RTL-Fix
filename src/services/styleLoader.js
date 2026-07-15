/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * styleLoader.js
 *
 * Description:
 * Injects and removes RTL styles.
 *
 * Version:
 * 1.1.0
 * ==========================================================
 */

"use strict";

const STYLE_ID = "rtl-fix-style";

/**
 * Build CSS from current site profile.
 *
 * @returns {string}
 */
function buildStyle() {

    const site = getCurrentSite();

    let css = `
        html,
        body {
            direction: rtl !important;
            text-align: right !important;
        }
    `;

    if (!site) {
        return css;
    }

    css += `

        ${site.selectors.join(",\n")}

        {
            direction: rtl !important;
            unicode-bidi: plaintext !important;
            text-align: right !important;
        }

    `;

    return css;

}

/**
 * Inject RTL styles.
 */
function injectStyle() {

    if (document.getElementById(STYLE_ID)) {
        return;
    }

    const style = document.createElement("style");

    style.id = STYLE_ID;

    style.textContent = buildStyle();

    document.head.appendChild(style);

    console.log("[RTL Fix] RTL Enabled.");

}

/**
 * Remove RTL styles.
 */
function removeStyle() {

    document.getElementById(STYLE_ID)?.remove();

    console.log("[RTL Fix] RTL Disabled.");

}