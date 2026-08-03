"use strict";

const WebsiteList = {

    container: null,

    init() {

        this.container =
            document.getElementById("website-list");

    },

    async render() {

        let websites =
            await RTLStorage.getWebsites();

        const searchInput =
            document.getElementById("search-input");

        const keyword =
            searchInput
                ? searchInput.value
                    .trim()
                    .toLowerCase()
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

        const profiles = ProfileRegistry.all();

        for (const site of websites) {

            const enabled =
                await RTLStorage.isSiteEnabled(
                    site.hostname
                );

            const profileOptions =
                profiles.map(profile => `

                    <option
                        value="${profile.id}"
                        ${site.profileId === profile.id ? "selected" : ""}>

                        ${profile.name}

                    </option>

                `).join("");

            const card =
                document.createElement("div");

            card.className =
                "website-card";

            card.innerHTML = `

                <div>

                    <strong>

                        ${site.hostname}

                    </strong>

                    <div class="website-status">

                        ${enabled ? "Enabled" : "Disabled"}

                    </div>

                    <div class="website-profile">

                        <select
                            class="profile-select"
                            data-host="${site.hostname}">

                            ${profileOptions}

                        </select>

                    </div>

                </div>

                <div class="website-actions">

                    <label class="switch">

                        <input
                            type="checkbox"
                            class="toggle-switch"
                            data-host="${site.hostname}"
                            ${enabled ? "checked" : ""}>

                        <span class="slider"></span>

                    </label>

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

                button.addEventListener(

                    "click",

                    async () => {

                        const hostname =
                            button.dataset.host;

                        const confirmed =
                            confirm(

                                `Delete "${hostname}" ?`

                            );

                        if (!confirmed) {

                            return;

                        }

                        await RTLStorage.removeWebsite(
                            hostname
                        );

                        Toast.success(
                            "Website deleted."
                        );

                        this.render();

                    }

                );

            });

        document
            .querySelectorAll(".toggle-switch")
            .forEach(toggle => {

                toggle.addEventListener(

                    "change",

                    async () => {

                        const enabled =
                            await RTLStorage.toggleSite(

                                toggle.dataset.host

                            );

                        Toast.info(

                            enabled
                                ? "Website enabled."
                                : "Website disabled."

                        );

                        this.render();

                    }

                );

            });

        document
            .querySelectorAll(".edit-button")
            .forEach(button => {

                button.addEventListener(

                    "click",

                    () => {

                        DashboardModal.openEdit(

                            button.dataset.host

                        );

                    }

                );

            });

        document
            .querySelectorAll(".profile-select")
            .forEach(select => {

                select.addEventListener(

                    "change",

                    async () => {

                        const hostname =
                            select.dataset.host;

                        const profileId =
                            select.value;

                        await RTLStorage.setWebsiteProfile(

                            hostname,

                            profileId

                        );

                        Toast.success(
                            "Profile updated."
                        );

                    }

                );

            });

    }

};