/**
 * ==========================================================
 * RTL Fix
 * Background
 * ==========================================================
 */

"use strict";

console.log("[RTL Fix] Background Loaded.");

const ENABLED_ICON = {
    16: chrome.runtime.getURL("src/assets/icons/enabled/icon16.png"),
    32: chrome.runtime.getURL("src/assets/icons/enabled/icon32.png"),
    48: chrome.runtime.getURL("src/assets/icons/enabled/icon48.png"),
    128: chrome.runtime.getURL("src/assets/icons/enabled/icon128.png")
};

const DISABLED_ICON = {
    16: chrome.runtime.getURL("src/assets/icons/disabled/icon16.png"),
    32: chrome.runtime.getURL("src/assets/icons/disabled/icon32.png"),
    48: chrome.runtime.getURL("src/assets/icons/disabled/icon48.png"),
    128: chrome.runtime.getURL("src/assets/icons/disabled/icon128.png")
};

/*
==========================================
Update Toolbar Icon
==========================================
*/

async function updateToolbarIcon() {

    const result =
        await chrome.storage.local.get("extensionEnabled");

    const enabled =
        result.extensionEnabled !== false;

    await chrome.action.setIcon({

        path: enabled
            ? ENABLED_ICON
            : DISABLED_ICON

    });

}

/*
==========================================
Install
==========================================
*/

chrome.runtime.onInstalled.addListener(async () => {

    console.log("[RTL Fix] Installed.");

    await updateToolbarIcon();

});

/*
==========================================
Startup
==========================================
*/

chrome.runtime.onStartup.addListener(async () => {

    await updateToolbarIcon();

});

/*
==========================================
Storage Change
==========================================
*/

chrome.storage.onChanged.addListener(async (changes) => {

    if (changes.extensionEnabled) {

        await updateToolbarIcon();

    }

});

/*
==========================================
Broadcast RTL State
==========================================
*/

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    if (message.type !== "SYNC_EXTENSION_STATE") {

        return;

    }

    chrome.tabs.query({}, (tabs) => {

        for (const tab of tabs) {

            if (!tab.id) {

                continue;

            }

            if (!tab.url) {

                continue;

            }

            if (
                tab.url.startsWith("chrome://") ||
                tab.url.startsWith("edge://") ||
                tab.url.startsWith("about:")
            ) {

                continue;

            }

            chrome.tabs.sendMessage(

                tab.id,

                {

                    type: "EXTENSION_STATE_CHANGED"

                },

                () => {

                    if (chrome.runtime.lastError) {

                        // Ignore tabs without content script.

                    }

                }

            );

        }

    });

    updateToolbarIcon();

    sendResponse({

        success: true

    });

    return true;

});

/*
==========================================
Init
==========================================
*/

updateToolbarIcon();