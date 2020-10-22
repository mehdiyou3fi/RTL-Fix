/**
 * ==========================================================
 * RTL Fix
 * Background :)
 * ==========================================================
 */

"use strict";

chrome.runtime.onInstalled.addListener(() => {

    console.log("[RTL Fix] Installed.");

});

chrome.action.onClicked.addListener(async (tab) => {

    if (!tab?.id || !tab.url) {
        return;
    }

    const hostname = new URL(tab.url).hostname;

    const result = await chrome.RTLStorage.local.get("enabledSites");

    const sites = result.enabledSites ?? {};

    const enabled = !sites[hostname];

    if (enabled) {

        sites[hostname] = true;

    } else {

        delete sites[hostname];

    }

    await chrome.RTLStorage.local.set({

        enabledSites: sites

    });

    try {

        await chrome.tabs.sendMessage(tab.id, {

            type: "EXTENSION_STATE_CHANGED",

            enabled

        });

    } catch (e) {

        console.warn(e);

    }

});