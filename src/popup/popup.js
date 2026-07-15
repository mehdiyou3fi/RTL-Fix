/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * popup.js
 *
 * Description:
 * Popup controller.
 *
 * Version:
 * 0.2.0
 * ==========================================================
 */

"use strict";

const statusElement = document.getElementById("status");
const currentSiteElement = document.getElementById("current-site");
const toggleButton = document.getElementById("toggle-button");

const EXTENSION_STATE_KEY = "extensionEnabled";

/**
 * Get current active tab.
 */
async function getCurrentTab() {

    const tabs = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    return tabs[0];

}

/**
 * Update popup UI.
 */
async function updateUI() {

    const storage = await chrome.storage.local.get(EXTENSION_STATE_KEY);

    const enabled = storage[EXTENSION_STATE_KEY] ?? true;

    statusElement.textContent = enabled ? "🟢 Enabled" : "⚪ Disabled";

    statusElement.className = enabled ? "status enabled" : "status disabled";

    toggleButton.textContent = enabled
        ? "Disable RTL"
        : "Enable RTL";

    const tab = await getCurrentTab();

    if (tab?.url) {

        try {

            const hostname = new URL(tab.url).hostname;

            currentSiteElement.textContent = hostname;

        }

        catch {

            currentSiteElement.textContent = "-";

        }

    }

}

/**
 * Toggle extension.
 */
toggleButton.addEventListener("click", async () => {

    const storage = await chrome.storage.local.get(EXTENSION_STATE_KEY);

    const enabled = !(storage[EXTENSION_STATE_KEY] ?? true);

    await chrome.storage.local.set({
        [EXTENSION_STATE_KEY]: enabled
    });

    const tab = await getCurrentTab();

    if (tab?.id) {

        chrome.tabs.sendMessage(tab.id, {
            type: "EXTENSION_STATE_CHANGED",
            enabled
        });

    }

    updateUI();

});

/**
 * Initialize popup.
 */
updateUI();