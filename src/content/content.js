"use strict";

console.log("[RTL Fix] Content script loaded.");

/**
 * Refresh current page RTL state.
 */
async function refreshRTL() {

    try {

        const hostname = window.location.hostname;

        const enabled = await RTLStorage.isSiteEnabled(hostname);

        if (enabled) {

            await injectStyle();

        } else {

            removeStyle();

        }

    } catch (error) {

        console.error("[RTL Fix]", error);

    }

}

/**
 * Listen for changes from popup/background.
 */
chrome.runtime.onMessage.addListener((message) => {

    switch (message.type) {

        case "EXTENSION_STATE_CHANGED":

        case "WEBSITE_LIST_CHANGED":

        case "SYNC_EXTENSION_STATE":

            refreshRTL();

            break;

    }

});

/**
 * Refresh when storage changes
 * (works even if message was missed)
 */
chrome.storage.onChanged.addListener((changes, area) => {

    if (area !== "local") {

        return;

    }

    if (

        changes.enabledSites ||

        changes.extensionEnabled ||

        changes.websites

    ) {

        refreshRTL();

    }

});

/**
 * Initial load.
 */
refreshRTL();