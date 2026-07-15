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
 * 0.3.0
 * ==========================================================
 */

"use strict";

const EXTENSION_STATE_KEY = "extensionEnabled";

const statusText = document.getElementById("status-text");

const toggleSwitch = document.getElementById("toggle-switch");

const siteName = document.getElementById("site-name");

const siteHost = document.getElementById("site-host");

/**
 * Return current active tab.
 */
async function getCurrentTab() {

    const tabs = await chrome.tabs.query({

        active: true,

        currentWindow: true

    });

    return tabs[0];

}

/**
 * Convert hostname to display name.
 */
function getDisplayName(hostname) {

    switch (hostname) {

        case "chat.deepseek.com":
            return "🌐 DeepSeek";

        default:
            return "Unknown Website";

    }

}

/**
 * Update popup UI.
 */
async function refreshPopup() {

    const state = await chrome.storage.local.get(EXTENSION_STATE_KEY);

    const enabled = state[EXTENSION_STATE_KEY] ?? true;

    toggleSwitch.checked = enabled;

    statusText.textContent = enabled
        ? "Enabled"
        : "Disabled";

    const tab = await getCurrentTab();

    if (!tab || !tab.url) {

        siteName.textContent = "-";

        siteHost.textContent = "-";

        return;

    }

    const hostname = new URL(tab.url).hostname;

    siteName.textContent = getDisplayName(hostname);

    siteHost.textContent = hostname;

}

/**
 * Toggle extension state.
 */
toggleSwitch.addEventListener("change", async () => {

    const enabled = toggleSwitch.checked;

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

    statusText.textContent = enabled
        ? "Enabled"
        : "Disabled";

});

/**
 * Initialize popup.
 */
refreshPopup();