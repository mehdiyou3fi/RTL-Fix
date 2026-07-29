"use strict";

const Dashboard = {

    init() {

        const addButton = document.getElementById("add-site-button");

        const cancelButton = document.getElementById("cancel-button");

        const saveButton = document.getElementById("save-button");

        const searchInput = document.getElementById("search-input");

        DashboardModal.init();

        WebsiteList.init();

        WebsiteActions.init();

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

            () => WebsiteActions.save()

        );

        searchInput.addEventListener(

            "input",

            () => WebsiteList.render()

        );

        DashboardModal.modal.addEventListener("click", (event) => {

            if (event.target === DashboardModal.modal) {

                DashboardModal.close();

            }

        });

        WebsiteList.render();

    }

};

Dashboard.init();