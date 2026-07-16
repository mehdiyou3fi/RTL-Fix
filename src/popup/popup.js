/**
 * ==========================================================
 * RTL Fix
 * ----------------------------------------------------------
 * File:
 * popup.js
 *
 * Description:
 * Popup controller.
 * ==========================================================
 */

"use strict";

const statusText = document.getElementById("status-text");
const toggleSwitch = document.getElementById("toggle-switch");
const siteName = document.getElementById("site-name");
const siteHost = document.getElementById("site-host");

/**
 * Get active tab.
 */
async function getCurrentTab() {

    const tabs = await chrome.tabs.query({

        active: true,
        currentWindow: true

    });

    return tabs[0];

}

/**
 * Display name.
 */
function getDisplayName(hostname) {

    switch (hostname) {

        case "chat.deepseek.com":
            return "🌐 DeepSeek";

        default:
            return hostname;

    }

}

/**
 * Refresh popup.
 */
async function refreshPopup() {

    const tab = await getCurrentTab();

    if (!tab || !tab.url) {

        statusText.textContent = "Unavailable";

        toggleSwitch.checked = false;

        siteName.textContent = "-";

        siteHost.textContent = "-";

        return;

    }

    const hostname = new URL(tab.url).hostname;

    siteName.textContent = getDisplayName(hostname);

    siteHost.textContent = hostname;

    const result = await chrome.storage.local.get("enabledSites");

    const sites = result.enabledSites ?? {};

    const enabled = sites[hostname] === true;

    toggleSwitch.checked = enabled;

    statusText.textContent = enabled
        ? "Enabled"
        : "Disabled";

}

/**
 * Toggle.
 */
toggleSwitch.addEventListener("change", async () => {

    const tab = await getCurrentTab();

    if (!tab?.id || !tab.url) {
        return;
    }

    const hostname = new URL(tab.url).hostname;

    const result = await chrome.storage.local.get("enabledSites");

    const sites = result.enabledSites ?? {};

    if (toggleSwitch.checked) {

        sites[hostname] = true;

    } else {

        delete sites[hostname];

    }

    await chrome.storage.local.set({

        enabledSites: sites

    });

    try {

        await chrome.tabs.sendMessage(tab.id, {

            type: "EXTENSION_STATE_CHANGED",

            enabled: toggleSwitch.checked

        });

    } catch (e) {

        console.warn(e);

    }

    statusText.textContent = toggleSwitch.checked
        ? "Enabled"
        : "Disabled";

});

/**
 * Init.
 */
refreshPopup();