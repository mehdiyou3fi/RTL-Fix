"use strict";

const addButton = document.getElementById("add-site-button");

const cancelButton = document.getElementById("cancel-button");

const saveButton = document.getElementById("save-button");

const hostnameInput = document.getElementById("hostname-input");

/**
 * Save website.
 */
async function saveWebsite() {

    const hostname = hostnameInput.value
        .trim()
        .toLowerCase();

    if (!hostname) {

        hostnameInput.focus();

        return;

    }

    await RTLStorage.addWebsite(hostname);

    DashboardModal.close();

    WebsiteList.render();

}

/**
 * Initialize.
 */

DashboardModal.init();

WebsiteList.init();

addButton.addEventListener(

    "click",

    () => DashboardModal.open()

);

cancelButton.addEventListener(

    "click",

    () => DashboardModal.close()

);

saveButton.addEventListener(

    "click",

    saveWebsite

);

DashboardModal.modal.addEventListener("click", (event) => {

    if (event.target === DashboardModal.modal) {

        DashboardModal.close();

    }

});

WebsiteList.render();