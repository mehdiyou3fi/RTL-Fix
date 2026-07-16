/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * content.js
 *
 * Description:
 * Handles extension state and messages.
 *
 * Version:
 * 2.1.0
 * ==========================================================
 */

"use strict";

console.log("[RTL Fix] Content script loaded.");

/**
 * Apply extension state.
 */
function applyExtensionState(enabled) {

    if (enabled) {

        injectStyle();

    } else {

        removeStyle();

    }

}

/**
 * Restore current site's state.
 */
async function restoreExtensionState() {

    const hostname = window.location.hostname;

    const result = await chrome.storage.local.get("enabledSites");

    const sites = result.enabledSites ?? {};

    const enabled = sites[hostname] === true;

    console.log("[RTL Fix] Restored:", hostname, enabled);

    applyExtensionState(enabled);

}

/**
 * Listen for messages.
 */
chrome.runtime.onMessage.addListener((message) => {

    if (message.type !== "EXTENSION_STATE_CHANGED") {
        return;
    }

    applyExtensionState(message.enabled);

});

/**
 * Init.
 */
restoreExtensionState();