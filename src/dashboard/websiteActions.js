"use strict";

const HOSTNAME_REGEX =
/^(?!:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

const DEFAULT_PROFILE = "basic";

const WebsiteActions = {

    input: null,

    editing: null,

    saveButton: null,

    init() {

        this.input =
            document.getElementById("hostname-input");

        this.editing =
            document.getElementById("editing-hostname");

        this.saveButton =
            document.getElementById("save-button");

    },

    async save() {

        this.saveButton.disabled = true;

        let hostname = this.input.value
            .trim()
            .toLowerCase();

        hostname = hostname
            .replace(/^https?:\/\//, "")
            .replace(/\/.*$/, "");

        if (!HOSTNAME_REGEX.test(hostname)) {

            Toast.error("Invalid hostname.");

            this.input.focus();
            this.input.select();

            this.saveButton.disabled = false;

            return;

        }

        const oldHostname = this.editing.value;

        const websites =
            await RTLStorage.getWebsites();

        if (oldHostname) {

            if (

                websites.some(

                    site =>

                        site.hostname === hostname &&

                        site.hostname !== oldHostname

                )

            ) {

                Toast.error("Website already exists.");

                this.input.focus();
                this.input.select();

                this.saveButton.disabled = false;

                return;

            }

            for (const site of websites) {

                if (site.hostname === oldHostname) {

                    site.hostname = hostname;

                    if (!site.profileId) {

                        site.profileId = DEFAULT_PROFILE;

                    }

                }

            }

            await RTLStorage.saveWebsites(websites);

            const enabled =
                await RTLStorage.isSiteEnabled(oldHostname);

            await RTLStorage.setSiteEnabled(
                oldHostname,
                false
            );

            if (enabled) {

                await RTLStorage.setSiteEnabled(
                    hostname,
                    true
                );

            }

            Toast.success("Website updated.");

        }

        else {

            if (

                websites.some(
                    site => site.hostname === hostname
                )

            ) {

                Toast.error("Website already exists.");

                this.input.focus();
                this.input.select();

                this.saveButton.disabled = false;

                return;

            }

            websites.push({

                hostname,

                enabled: true,

                profileId: DEFAULT_PROFILE,

                createdAt: Date.now()

            });

            await RTLStorage.saveWebsites(websites);

            await RTLStorage.setSiteEnabled(
                hostname,
                true
            );

            Toast.success("Website added.");

        }

        DashboardModal.close();

        WebsiteList.render();

        this.saveButton.disabled = false;

    }

};