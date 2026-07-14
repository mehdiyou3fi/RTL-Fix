/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * content.js
 *
 * Description:
 * Handles messages and RTL style injection.
 * Restores RTL state after page refresh.
 *
 * Version:
 * 1.1.0
 * ==========================================================
 */

"use strict";

const EXTENSION_STATE_KEY = "extensionEnabled";
const STYLE_ID = "rtl-fix-style";

console.log("[RTL Fix] Content script loaded.");

/**
 * Inject RTL styles.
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
 * Remove RTL styles.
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
 * Restore saved state.
 */
async function restoreExtensionState() {

    const state = await chrome.storage.local.get(EXTENSION_STATE_KEY);

    const enabled = state[EXTENSION_STATE_KEY] ?? true;

    console.log("[RTL Fix] Restored state:", enabled);

    applyExtensionState(enabled);

}

/**
 * Listen for background messages.
 */
chrome.runtime.onMessage.addListener((message) => {

    console.log("[RTL Fix] Message:", message);

    if (message.type !== "EXTENSION_STATE_CHANGED") {
        return;
    }

    applyExtensionState(message.enabled);

});

/**
 * Initialize content script.
 */
restoreExtensionState();