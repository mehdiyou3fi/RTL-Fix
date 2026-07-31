"use strict";

const statusText = document.getElementById("status-text");
const toggleSwitch = document.getElementById("toggle-switch");
const siteName = document.getElementById("site-name");
const siteHost = document.getElementById("site-host");

const addWebsiteButton =
    document.getElementById("add-website-button");

const dashboardButton =
    document.getElementById("dashboard-button");

const githubLink =
    document.getElementById("github-link");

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

    const enabled =
        await RTLStorage.isSiteEnabled(hostname);

    toggleSwitch.checked = enabled;

    statusText.textContent =
        enabled
            ? "Enabled"
            : "Disabled";

}

/**
 * Toggle RTL.
 */
toggleSwitch.addEventListener("change", async () => {

    const tab = await getCurrentTab();

    if (!tab?.id || !tab.url) {

        return;

    }

    const hostname =
        new URL(tab.url).hostname;

    await RTLStorage.setSiteEnabled(

        hostname,

        toggleSwitch.checked

    );

    try {

        await chrome.tabs.sendMessage(

            tab.id,

            {

                type: "EXTENSION_STATE_CHANGED",

                enabled: toggleSwitch.checked

            }

        );

    }

    catch (error) {

        console.warn(

            "[RTL Fix]",

            error

        );

    }

    statusText.textContent =
        toggleSwitch.checked
            ? "Enabled"
            : "Disabled";

});

/**
 * Add current website.
 */
addWebsiteButton.addEventListener(

    "click",

    async () => {

        const tab =
            await getCurrentTab();

        if (!tab?.url) {

            return;

        }

        const hostname =
            new URL(tab.url).hostname;

        const added =
            await RTLStorage.addWebsite(

                hostname

            );

        if (added) {

            alert(

                `"${hostname}" added successfully.`

            );

        }

        else {

            alert(

                `"${hostname}" already exists.`

            );

        }

    }

);

/**
 * Open dashboard.
 */
dashboardButton.addEventListener(

    "click",

    () => {

        chrome.runtime.openOptionsPage();

    }

);

/**
 * GitHub.
 */
githubLink.href =
    "https://github.com/mehdiyou3fi";

githubLink.target = "_blank";

/**
 * Init.
 */
refreshPopup();