"use strict";

const DashboardModal = {

    modal: null,

    input: null,

    title: null,

    editing: null,

    init() {

        this.modal = document.getElementById("modal-overlay");

        this.input = document.getElementById("hostname-input");

        this.title = document.getElementById("modal-title");

        this.editing = document.getElementById("editing-hostname");

    },

    open() {

        this.title.textContent = "Add Website";

        this.input.value = "";

        this.editing.value = "";

        this.modal.classList.remove("hidden");

        this.input.focus();

    },

    openEdit(hostname) {

        this.title.textContent = "Edit Website";

        this.input.value = hostname;

        this.editing.value = hostname;

        this.modal.classList.remove("hidden");

        this.input.focus();

        this.input.select();

    },

    close() {

        this.modal.classList.add("hidden");

    }

};