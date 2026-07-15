/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * background.js
 *
 * Description:
 * Handles extension lifecycle and state management.
 *
 * Version:
 * 1.1.0
 * ==========================================================
 */

"use strict";

const EXTENSION_STATE_KEY = "extensionEnabled";

/**
 * Initialize extension.
 */
chrome.runtime.onInstalled.addListener(async () => {

    console.log("[RTL Fix] Extension installed.");

    const state = await chrome.storage.local.get(EXTENSION_STATE_KEY);

    if (state[EXTENSION_STATE_KEY] === undefined) {

        await chrome.storage.local.set({
            [EXTENSION_STATE_KEY]: true
        });

        console.log("[RTL Fix] Default state initialized.");

    }

});

/**
 * Toggle extension state.
 */
chrome.action.onClicked.addListener(async (tab) => {

    console.log("[RTL Fix] Toolbar icon clicked.");

    const current = await chrome.storage.local.get(EXTENSION_STATE_KEY);

    const enabled = !(current[EXTENSION_STATE_KEY] ?? true);

    await chrome.storage.local.set({
        [EXTENSION_STATE_KEY]: enabled
    });

    console.log("[RTL Fix] Extension enabled:", enabled);

    try {

        await chrome.tabs.sendMessage(tab.id, {
            type: "EXTENSION_STATE_CHANGED",
            enabled
        });

    } catch (error) {

        console.warn("[RTL Fix] No content script on this page.");

    }

});