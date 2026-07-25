"use strict";

const WebsiteList = {

    container: null,

    init() {

        this.container = document.getElementById("website-list");

    },

    async render() {

        const websites = await RTLStorage.getWebsites();

        if (websites.length === 0) {

            this.container.innerHTML = `
                <p class="empty">
                    No custom websites added yet.
                </p>
            `;

            return;

        }

        this.container.innerHTML = "";

        for (const site of websites) {

            const card = document.createElement("div");

            card.className = "website-card";

            card.innerHTML = `

                <div>

                    <strong>${site.hostname}</strong>

                    <div class="website-status">

                        ${site.enabled ? "🟢 Enabled" : "⚪ Disabled"}

                    </div>

                </div>

                <button
                    class="delete-button"
                    data-host="${site.hostname}">

                    Delete

                </button>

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

                    await RTLStorage.removeWebsite(

                        button.dataset.host

                    );

                    this.render();

                });

            });

    }

};