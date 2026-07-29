"use strict";

const HOSTNAME_REGEX =
/^(?!:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

const WebsiteActions = {

    input: null,

    editing: null,

    init() {

        this.input =
            document.getElementById("hostname-input");

        this.editing =
            document.getElementById("editing-hostname");

    },

    async save() {

        let hostname = this.input.value
            .trim()
            .toLowerCase();

        hostname = hostname
            .replace(/^https?:\/\//, "")
            .replace(/\/.*$/, "");

        if (!HOSTNAME_REGEX.test(hostname)) {

            this.input.focus();

            this.input.select();

            return;

        }

        const oldHostname = this.editing.value;

        /*
        ==========================
        Edit Website
        ==========================
        */

        if (oldHostname) {

            const websites =
                await RTLStorage.getWebsites();

            if (

                websites.some(

                    site =>

                        site.hostname === hostname &&

                        site.hostname !== oldHostname

                )

            ) {

                this.input.focus();

                this.input.select();

                return;

            }

            for (const site of websites) {

                if (site.hostname === oldHostname) {

                    site.hostname = hostname;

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

        }

        /*
        ==========================
        Add Website
        ==========================
        */

        else {

            const added =
                await RTLStorage.addWebsite(hostname);

            if (!added) {

                this.input.focus();

                this.input.select();

                return;

            }

        }

        DashboardModal.close();

        WebsiteList.render();

    }

};