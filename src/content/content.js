/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * content.js
 *
 * Description:
 * Handles extension state and messages.
 * Style injection is delegated to styleLoader.js.
 *
 * Version:
 * 1.2.0
 * ==========================================================
 */

"use strict";

const EXTENSION_STATE_KEY = "extensionEnabled";

console.log("[RTL Fix] Content script loaded.");

/**
 * Apply extension state.
 *
 * @param {boolean} enabled
 */
function applyExtensionState(enabled) {

    if (enabled) {

        injectStyle();

    } else {

        removeStyle();

    }

}

/**
 * Restore saved extension state.
 */
async function restoreExtensionState() {

    const state = await chrome.storage.local.get(
        EXTENSION_STATE_KEY
    );

    const enabled = state[EXTENSION_STATE_KEY] ?? true;

    console.log(
        "[RTL Fix] Restored state:",
        enabled
    );

    applyExtensionState(enabled);

}

/**
 * Listen for background messages.
 */
chrome.runtime.onMessage.addListener((message) => {

    console.log(
        "[RTL Fix] Message:",
        message
    );

    if (message.type !== "EXTENSION_STATE_CHANGED") {
        return;
    }

    applyExtensionState(message.enabled);

});

/**
 * Initialize.
 */
restoreExtensionState();