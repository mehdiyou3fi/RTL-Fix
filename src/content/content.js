"use strict";

console.log("[RTL Fix] Content script loaded.");

async function refreshRTL() {

    const hostname = window.location.hostname;

    const enabled = await RTLStorage.isSiteEnabled(hostname);

    if (enabled) {

        await injectStyle();

    } else {

        removeStyle();

    }

}

chrome.runtime.onMessage.addListener((message) => {

    switch (message.type) {

        case "EXTENSION_STATE_CHANGED":

            refreshRTL();

            break;

        case "WEBSITE_LIST_CHANGED":

            refreshRTL();

            break;

    }

});

refreshRTL();