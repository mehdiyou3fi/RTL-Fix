"use strict";

const DeepSeekProfile = {

    id: "deepseek",

    name: "DeepSeek",

    description: "RTL profile for DeepSeek",

    css: "deepseek.css",

    selectors: [

        "body"

    ]

};

Object.freeze(DeepSeekProfile);

ProfileRegistry.register(DeepSeekProfile);