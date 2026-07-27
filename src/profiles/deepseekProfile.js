"use strict";

const DeepSeekProfile = {

    name: "DeepSeek",

    selectors: [

        "body"

    ]

};

Object.freeze(DeepSeekProfile);

ProfileRegistry.register(

    "chat.deepseek.com",

    DeepSeekProfile

);

globalThis.DeepSeekProfile = DeepSeekProfile;