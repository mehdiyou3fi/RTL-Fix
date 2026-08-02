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
 * Init Toast
 */
document.addEventListener("DOMContentLoaded", () => {

    if (typeof Toast !== "undefined") {

        Toast.init();

    }

});

/**
 * Loading State
 */
function setLoading(loading) {

    toggleSwitch.disabled = loading;
    addWebsiteButton.disabled = loading;
    dashboardButton.disabled = loading;

    if (loading) {

        statusText.textContent = "Loading...";

    }

}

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

    setLoading(true);

    const tab = await getCurrentTab();

    if (!tab || !tab.url) {

        statusText.textContent = "Unavailable";

        toggleSwitch.checked = false;

        siteName.textContent = "-";

        siteHost.textContent = "-";

        setLoading(false);

        return;

    }

    const hostname = new URL(tab.url).hostname;

    siteName.textContent = getDisplayName(hostname);

    siteHost.textContent = hostname;

    const enabled =
        await RTLStorage.isExtensionEnabled();

    toggleSwitch.checked = enabled;

    statusText.textContent =
        enabled
            ? "Enabled"
            : "Disabled";

    setLoading(false);

}

/**
 * Global Toggle
 */
toggleSwitch.addEventListener("change", async () => {

    const tab = await getCurrentTab();

    await RTLStorage.setExtensionEnabled(
        toggleSwitch.checked
    );

    try {

        if (tab?.id) {

            await chrome.tabs.sendMessage(

                tab.id,

                {

                    type: "EXTENSION_STATE_CHANGED",

                    enabled: toggleSwitch.checked

                }

            );

        }

    }

    catch (error) {

        console.warn("[RTL Fix]", error);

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

        if (typeof Toast !== "undefined") {

            if (added) {

                Toast.success(
                    `"${hostname}" added successfully.`
                );

            } else {

                Toast.warning(
                    `"${hostname}" already exists.`
                );

            }

        }

    }

);

/**
 * Open dashboard.
 */
dashboardButton.addEventListener(

    "click",

    async () => {

        const tabs =
            await chrome.tabs.query({});

        const dashboardTab =
            tabs.find(

                tab =>

                    tab.url &&
                    tab.url.includes("/src/dashboard/dashboard.html")

            );

        if (dashboardTab) {

            await chrome.tabs.reload(
                dashboardTab.id
            );

            await chrome.tabs.update(
                dashboardTab.id,
                {
                    active: true
                }
            );

            await chrome.windows.update(
                dashboardTab.windowId,
                {
                    focused: true
                }
            );

            return;

        }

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