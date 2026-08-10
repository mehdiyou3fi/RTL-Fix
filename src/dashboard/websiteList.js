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

        /*
         * Clear current list safely.
         */
        this.container.replaceChildren();

        if (websites.length === 0) {

            const emptyMessage =
                document.createElement("p");

            emptyMessage.className =
                "empty";

            emptyMessage.textContent =
                "No matching websites found.";

            this.container.appendChild(
                emptyMessage
            );

            return;

        }

        for (const site of websites) {

            const enabled =
                await RTLStorage.isSiteEnabled(
                    site.hostname
                );

            /*
             * Website card
             */
            const card =
                document.createElement("div");

            card.className =
                "website-card";

            /*
             * Website information
             */
            const info =
                document.createElement("div");

            const hostname =
                document.createElement("strong");

            hostname.textContent =
                site.hostname;

            const status =
                document.createElement("div");

            status.className =
                "website-status";

            status.textContent =
                enabled
                    ? "Enabled"
                    : "Disabled";

            info.appendChild(hostname);
            info.appendChild(status);

            /*
             * Actions
             */
            const actions =
                document.createElement("div");

            actions.className =
                "website-actions";

            /*
             * Toggle
             */
            const switchLabel =
                document.createElement("label");

            switchLabel.className =
                "switch";

            const toggle =
                document.createElement("input");

            toggle.type =
                "checkbox";

            toggle.className =
                "toggle-switch";

            toggle.dataset.host =
                site.hostname;

            toggle.checked =
                enabled;

            const slider =
                document.createElement("span");

            slider.className =
                "slider";

            switchLabel.appendChild(toggle);
            switchLabel.appendChild(slider);

            /*
             * Edit button
             */
            const editButton =
                document.createElement("button");

            editButton.className =
                "edit-button";

            editButton.dataset.host =
                site.hostname;

            editButton.textContent =
                "Edit";

            /*
             * Delete button
             */
            const deleteButton =
                document.createElement("button");

            deleteButton.className =
                "delete-button";

            deleteButton.dataset.host =
                site.hostname;

            deleteButton.textContent =
                "Delete";

            /*
             * Assemble actions
             */
            actions.appendChild(
                switchLabel
            );

            actions.appendChild(
                editButton
            );

            actions.appendChild(
                deleteButton
            );

            /*
             * Assemble card
             */
            card.appendChild(info);
            card.appendChild(actions);

            this.container.appendChild(card);

        }

        this.bindEvents();

    },

    bindEvents() {

        /*
         * Delete
         */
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

        /*
         * Toggle
         */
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

        /*
         * Edit
         */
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

    }

};