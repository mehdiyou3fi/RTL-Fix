/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * background.js
 *
 * Description:
 * Background Service Worker
 * Handles extension state (ON / OFF)
 *
 * Version:
 * 1.0.0
 * ==========================================================
 */

"use strict";

const EXTENSION_STATE_KEY = "extensionEnabled";

/**
 * Runs once when the extension is installed.
 */
chrome.runtime.onInstalled.addListener(async () => {

    const currentState = await chrome.storage.local.get(EXTENSION_STATE_KEY);

    if (currentState[EXTENSION_STATE_KEY] === undefined) {

        await chrome.storage.local.set({
            [EXTENSION_STATE_KEY]: true
        });

    }

});


/**
 * Toggle extension state when the toolbar icon is clicked.
 */
chrome.action.onClicked.addListener(async (tab) => {

    const current = await chrome.storage.local.get(EXTENSION_STATE_KEY);

    const enabled = !(current[EXTENSION_STATE_KEY] ?? true);

    await chrome.storage.local.set({
        [EXTENSION_STATE_KEY]: enabled
    });

    chrome.tabs.sendMessage(tab.id, {
        type: "EXTENSION_STATE_CHANGED",
        enabled: enabled
    });

});