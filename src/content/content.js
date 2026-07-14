/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * content.js
 *
 * Description:
 * Handles messages and RTL style injection.
 * ==========================================================
 */

"use strict";

console.log("[RTL Fix] Content script loaded.");

const STYLE_ID = "rtl-fix-style";

/**
 * Inject RTL style.
 */
function injectStyle() {

    if (document.getElementById(STYLE_ID)) {
        return;
    }

    const style = document.createElement("style");

    style.id = STYLE_ID;

    style.textContent = `
        html,
        body {
            direction: rtl !important;
            text-align: right !important;
        }
    `;

    document.head.appendChild(style);

    console.log("[RTL Fix] RTL Enabled.");

}

/**
 * Remove RTL style.
 */
function removeStyle() {

    const style = document.getElementById(STYLE_ID);

    if (!style) {
        return;
    }

    style.remove();

    console.log("[RTL Fix] RTL Disabled.");

}

/**
 * Listen for messages.
 */
chrome.runtime.onMessage.addListener((message) => {

    console.log("[RTL Fix] Message:", message);

    if (message.type !== "EXTENSION_STATE_CHANGED") {
        return;
    }

    if (message.enabled) {
        injectStyle();
    } else {
        removeStyle();
    }

});