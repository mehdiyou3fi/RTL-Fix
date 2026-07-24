"use strict";

const websiteList = document.getElementById("website-list");

const addButton = document.getElementById("add-site-button");

const modal = document.getElementById("modal-overlay");

const cancelButton = document.getElementById("cancel-button");

const saveButton = document.getElementById("save-button");

const hostnameInput = document.getElementById("hostname-input");

/**
 * Render websites.
 */
async function renderWebsites() {

    const websites = await RTLStorage.getWebsites();

    if (websites.length === 0) {

        websiteList.innerHTML = `
            <p class="empty">
                No custom websites added yet.
            </p>
        `;

        return;

    }

    websiteList.innerHTML = "";

    for (const site of websites) {

        const card = document.createElement("div");

        card.className = "website-card";

        card.innerHTML = `

            <div>

                <strong>${site.hostname}</strong>

            </div>

        `;

        websiteList.appendChild(card);

    }

}

/**
 * Open modal.
 */
function openModal() {

    hostnameInput.value = "";

    modal.classList.remove("hidden");

    hostnameInput.focus();

}

/**
 * Close modal.
 */
function closeModal() {

    modal.classList.add("hidden");

}

/**
 * Save website.
 */
async function saveWebsite() {

    const hostname = hostnameInput.value.trim().toLowerCase();

    if (!hostname) {

        hostnameInput.focus();

        return;

    }

    await RTLStorage.addWebsite(hostname);

    closeModal();

    renderWebsites();

}

addButton.addEventListener("click", openModal);

cancelButton.addEventListener("click", closeModal);

saveButton.addEventListener("click", saveWebsite);

modal.addEventListener("click", (event) => {

    if (event.target === modal) {

        closeModal();

    }

});

renderWebsites();