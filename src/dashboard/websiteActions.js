"use strict";

const WebsiteActions = {

    input: null,

    init() {

        this.input = document.getElementById("hostname-input");

    },

    async save() {

        const hostname = this.input.value
            .trim()
            .toLowerCase();

        if (!hostname) {

            this.input.focus();

            return;

        }

        const added = await RTLStorage.addWebsite(hostname);

        if (!added) {

            this.input.select();

            return;

        }

        DashboardModal.close();

        WebsiteList.render();

    }

};