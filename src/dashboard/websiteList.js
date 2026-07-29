"use strict";

const WebsiteList = {

    container: null,

    init() {

        this.container = document.getElementById("website-list");

    },

    async render() {

        let websites = await RTLStorage.getWebsites();

        const searchInput = document.getElementById("search-input");

        const keyword = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        if (keyword) {

            websites = websites.filter(site =>

                site.hostname
                    .toLowerCase()
                    .includes(keyword)

            );

        }

        if (websites.length === 0) {

            this.container.innerHTML = `
                <p class="empty">
                    No matching websites found.
                </p>
            `;

            return;

        }

        this.container.innerHTML = "";

        for (const site of websites) {

            const enabled = await RTLStorage.isSiteEnabled(site.hostname);

            const card = document.createElement("div");

            card.className = "website-card";

            card.innerHTML = `

                <div>

                    <strong>${site.hostname}</strong>

                    <div class="website-status">

                        ${enabled ? "🟢 Enabled" : "⚪ Disabled"}

                    </div>

                </div>

                <div class="website-actions">

                    <button
                        class="toggle-button"
                        data-host="${site.hostname}">

                        ${enabled ? "Disable" : "Enable"}

                    </button>

                    <button
                        class="edit-button"
                        data-host="${site.hostname}">

                        Edit

                    </button>

                    <button
                        class="delete-button"
                        data-host="${site.hostname}">

                        Delete

                    </button>

                </div>

            `;

            this.container.appendChild(card);

        }

        this.bindEvents();

    },

    bindEvents() {

        document
            .querySelectorAll(".delete-button")
            .forEach(button => {

                button.addEventListener("click", async () => {

                    const hostname = button.dataset.host;

                    const confirmed = confirm(

                        `Delete "${hostname}" ?`

                    );

                    if (!confirmed) {

                        return;

                    }

                    await RTLStorage.removeWebsite(

                        hostname

                    );

                    this.render();

                });

            });

        document
            .querySelectorAll(".toggle-button")
            .forEach(button => {

                button.addEventListener("click", async () => {

                    await RTLStorage.toggleSite(

                        button.dataset.host

                    );

                    this.render();

                });

            });

        document
            .querySelectorAll(".edit-button")
            .forEach(button => {

                button.addEventListener("click", () => {

                    DashboardModal.openEdit(

                        button.dataset.host

                    );

                });

            });

    }

};