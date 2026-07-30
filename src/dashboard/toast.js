"use strict";

const Toast = {

    container: null,

    init() {

        if (this.container) {

            return;

        }

        this.container = document.createElement("div");

        this.container.id = "toast-container";

        document.body.appendChild(this.container);

    },

    show(message, type = "success") {

        this.init();

        const toast = document.createElement("div");

        toast.className = `toast ${type}`;

        toast.textContent = message;

        this.container.appendChild(toast);

        requestAnimationFrame(() => {

            toast.classList.add("show");

        });

        setTimeout(() => {

            toast.classList.remove("show");

            setTimeout(() => {

                toast.remove();

            }, 300);

        }, 3000);

    },

    success(message) {

        this.show(message, "success");

    },

    error(message) {

        this.show(message, "error");

    },

    warning(message) {

        this.show(message, "warning");

    },

    info(message) {

        this.show(message, "info");

    }

};

globalThis.Toast = Toast;