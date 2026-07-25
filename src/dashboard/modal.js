"use strict";

const DashboardModal = {

    modal: null,

    input: null,

    init() {

        this.modal = document.getElementById("modal-overlay");

        this.input = document.getElementById("hostname-input");

    },

    open() {

        this.input.value = "";

        this.modal.classList.remove("hidden");

        this.input.focus();

    },

    close() {

        this.modal.classList.add("hidden");

    }

};