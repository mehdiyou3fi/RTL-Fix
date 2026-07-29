"use strict";

const HOSTNAME_REGEX =
/^(?!:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

const WebsiteActions = {

    input: null,

    init() {

        this.input =
            document.getElementById("hostname-input");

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

        const added =
            await RTLStorage.addWebsite(hostname);

        if (!added) {

            this.input.focus();

            this.input.select();

            return;

        }

        DashboardModal.close();

        WebsiteList.render();

    }

};