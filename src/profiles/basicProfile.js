"use strict";

const BasicProfile = {

    id: "basic",

    name: "Basic",

    description: "Default RTL profile",

    css: "basic.css",

    selectors: [

        "body"

    ]

};

Object.freeze(BasicProfile);

ProfileRegistry.register(BasicProfile);