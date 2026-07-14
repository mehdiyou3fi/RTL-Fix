"use strict";

const EXTENSION_STATE_KEY = "extensionEnabled";

chrome.runtime.onInstalled.addListener(async () => {

    console.log("[RTL Fix] Extension installed.");

    const currentState = await chrome.storage.local.get(EXTENSION_STATE_KEY);

    if (currentState[EXTENSION_STATE_KEY] === undefined) {

        await chrome.storage.local.set({
            [EXTENSION_STATE_KEY]: true
        });

        console.log("[RTL Fix] Default state initialized.");

    }

});

chrome.action.onClicked.addListener(async (tab) => {

    console.log("[RTL Fix] Toolbar icon clicked.");

    const current = await chrome.storage.local.get(EXTENSION_STATE_KEY);

    const enabled = !(current[EXTENSION_STATE_KEY] ?? true);

    await chrome.storage.local.set({
        [EXTENSION_STATE_KEY]: enabled
    });

    console.log("[RTL Fix] Extension enabled:", enabled);

    chrome.tabs.sendMessage(tab.id, {
        type: "EXTENSION_STATE_CHANGED",
        enabled: enabled
    });

});